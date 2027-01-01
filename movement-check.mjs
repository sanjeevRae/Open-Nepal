// Start Vite on port 5173. Exercise the actual rig and controller without the city renderer.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage();
  await page.route("**/motion-test", (route) =>
    route.fulfill({ contentType: "text/html", body: "<body></body>" }),
  );
  await page.goto("http://localhost:5173/motion-test");
  const metrics = await page.evaluate(async () => {
    const { loadBhattay } = await import("/src/bhattay.ts");
    const { stride } = await import("/src/acting.ts");
    const { Foot } = await import("/src/foot.ts");
    const { walker } = await loadBhattay();
    const mesh = walker.g.getObjectByName("Bhattay");
    walker.g.updateMatrixWorld(true);
    // Locate the hands in bind space independently of the exported weights.
    // Transform each vertex back into its elbow frame after skinning.
    const { position } = mesh.geometry.attributes;
    const vec = () => walker.g.position.clone().set(0, 0, 0);
    const hands = [0, 2].map((joint) => {
      const elbow = walker.joints[joint],
        points = [];
      for (let i = 0; i < position.count; i++) {
        const v = vec().fromBufferAttribute(position, i);
        if (
          (joint === 0 ? -v.x : v.x) > 0.232 &&
          v.y > 0.807 &&
          v.y < 0.975 &&
          v.z > -0.137 &&
          v.z < 0.008
        )
          points.push([i, elbow.worldToLocal(mesh.localToWorld(v))]);
      }
      return { elbow, points };
    });
    let wristError = 0,
      frames = 0;
    const foot = new Foot(),
      root = vec(),
      keys = new Set(),
      v = vec();
    const checkHands = () => {
      walker.g.updateMatrixWorld(true);
      mesh.skeleton.update();
      for (const { elbow, points } of hands) {
        const relative = elbow.matrixWorld
          .clone()
          .invert()
          .multiply(mesh.matrixWorld);
        for (const [i, rest] of points) {
          mesh.getVertexPosition(i, v).applyMatrix4(relative);
          wristError = Math.max(wristError, v.distanceTo(rest));
        }
      }
    };
    const update = () => {
      const speed = foot.move(1 / 60, 0, keys, root, () => false);
      walker.g.position.copy(root);
      walker.g.position.y = foot.height + stride(walker, foot, frames++ / 60);
      checkHands();
      return speed;
    };
    const cycles = [];
    for (const run of [false, true]) {
      keys.add("w");
      if (run) keys.add("shift");
      for (let i = 0; i < 90; i++) update();
      let drift = 0,
        soleGap = 0,
        doubleSupport = 0,
        flight = 0,
        speed = 0,
        samples = 0;
      const planted = [null, null];
      for (let i = 0; i < 156; i++) {
        speed = update();
        let support = 0;
        for (let j = 0; j < 2; j++) {
          const ankle = walker.ankles[j];
          const heel = ankle.localToWorld(vec().set(0, -0.088, 0.078));
          const toe = ankle.localToWorld(vec().set(0, -0.088, -0.204));
          const height = Math.min(heel.y, toe.y);
          if (height < 0.006) support++;
          soleGap = Math.max(soleGap, -height);
          // While the sole lies flat the foot should stay fixed in world Z.
          if (Math.abs(heel.y - toe.y) < 0.0001 && Math.abs(height) < 0.002) {
            if (planted[j] !== null) {
              samples++;
              drift = Math.max(drift, Math.abs(heel.z - planted[j]));
            } else planted[j] = heel.z;
          } else planted[j] = null;
        }
        if (!support) flight++;
        if (support === 2) doubleSupport++;
      }
      cycles.push({ speed, drift, soleGap, doubleSupport, flight, samples });
    }
    foot.jump();
    let peak = 0,
      compression = 0;
    for (let i = 0; i < 68; i++) {
      update();
      peak = Math.max(peak, foot.height);
      compression = Math.max(compression, foot.land);
    }
    keys.clear();
    for (let i = 0; i < 95; i++) update();
    // Sample the real skin on both sides and through the switch to driving.
    const { poseTransfer, seated, driving } =
      await import("/src/boardingPose.ts");
    const center = vec().set(20, 15, 355),
      yaw = 1.53;
    let boardingFrames = 0,
      lowestSole = Infinity,
      footwell = Infinity,
      snap = 0;
    const soles = () =>
      Math.min(
        ...walker.ankles.flatMap((ankle) =>
          [0.078, -0.204].map(
            (z) => ankle.localToWorld(vec().set(0, -0.088, z)).y - center.y,
          ),
        ),
      );
    const still = new Foot();
    for (const car of [false, true]) {
      for (const side of [-1, 1]) {
        const count = car ? 135 : 93;
        for (let n = 0; n <= count; n++) {
          walker.g.position.copy(center);
          walker.g.rotation.set(0, -yaw, 0);
          walker.g.position.y += stride(walker, still, n / 60);
          poseTransfer(
            walker,
            { car, side, center, yaw, facing: yaw, progress: n / count },
            false,
            true,
            center.y,
          );
          checkHands();
          lowestSole = Math.min(lowestSole, soles());
          boardingFrames++;
        }
        if (car) {
          const previous = walker.ankles.map((ankle) =>
            ankle.getWorldPosition(vec()),
          );
          seated(walker, true, false, 1);
          checkHands();
          footwell = Math.min(footwell, soles());
          walker.ankles.forEach((ankle, i) => {
            snap = Math.max(
              snap,
              ankle.getWorldPosition(vec()).distanceTo(previous[i]),
            );
          });
        }
      }
    }
    // Cancel the automatic return after a crash. No dismount or boarding
    // animation runs to clear the grip and footrest poses in this path.
    const { human } = await import("/src/art.ts");
    const { loadFigures } = await import("/src/figure.ts");
    const { recoverPose, fallDuration } = await import("/src/recovery.ts");
    const { fleet, scooter } = await import("/src/fleet.ts");
    await loadFigures();
    let recoveryError = 0;
    const vehicle = {
      position: vec(),
      quaternion: walker.g.quaternion.clone().identity(),
    };
    for (const actor of [walker, human(false, true)]) {
      const { g, joints, ankles } = actor;
      const stance = () => {
        g.rotation.set(0, 0, 0);
        g.position.set(0, stride(actor, still, 0), 0);
        return ankles.map((a) => a.getWorldPosition(vec()));
      };
      for (const joint of joints) joint.rotation.set(0, 0, 0);
      const rest = stance();
      for (const spec of [
        scooter,
        ...fleet.filter((v) => ["hero", "cycle"].includes(v.id)),
      ]) {
        for (const side of [-1, 1]) {
          driving(actor, vehicle, spec, side, actor !== walker, 1, side * 0.25);
          for (let i = 0; i < fallDuration * 60; i++) {
            stance();
            recoverPose(actor, fallDuration - i / 60, side, 0);
          }
          const feet = stance();
          recoveryError = Math.max(
            recoveryError,
            ...feet.map((ankle, i) => ankle.distanceTo(rest[i])),
            ...joints.map((j) => Math.hypot(j.rotation.y, j.rotation.z)),
          );
        }
      }
    }
    return {
      recoveryError,
      boardingFrames,
      lowestSole,
      footwell,
      snap,
      vertices: hands.map((h) => h.points.length),
      frames,
      wristError,
      cycles,
      peak,
      compression,
      height: foot.height,
      stopped: foot.gait,
    };
  });
  console.log(metrics);
  assert(metrics.recoveryError < 1e-6, "Riding pose persisted after a fall");
  assert(metrics.vertices.every((n) => n > 400) && metrics.wristError < 1e-5);
  assert(
    metrics.lowestSole > -0.006 &&
      metrics.footwell > 0.15 &&
      metrics.snap < 0.001,
  );
  const [walk, run] = metrics.cycles;
  assert(
    walk.speed > 1.6 &&
      walk.speed < 2 &&
      walk.doubleSupport > 10 &&
      !walk.flight,
  );
  assert(run.speed > 6 && !run.doubleSupport && run.flight > 30);
  for (const c of [walk, run])
    assert(c.samples > 4 && c.drift < 0.001 && c.soleGap < 0.006);
  assert(
    metrics.peak > 0.75 &&
      metrics.compression === 1 &&
      metrics.height === 0 &&
      metrics.stopped < 0.001,
  );
} finally {
  await browser.close();
}
