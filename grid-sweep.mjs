import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const dir = "qa-output/grid";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 480, height: 360 } });
  const errors = [];
  page.on("pageerror", (err) => {
    errors.push(err.message);
    console.log(err.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 320));
    if (m.text().startsWith("Sweep")) console.log(m.text());
  });
  await page.goto("http://localhost:5173/?test");
  await page.waitForFunction(() => window.inspectGame?.().ready, null, {
    timeout: 120000,
  });
  await page.keyboard.press("Escape");
  const rows = await page.evaluate(async () => {
    const { districts, districtAt } = await import("/src/grid.ts");
    const { World, data } = await import("/src/world.ts");
    const { Raycaster } =
      await import("/node_modules/three/src/core/Raycaster.js");
    const grassRay = new Raycaster(undefined, undefined, 0, 128);
    grassRay.ray.direction.set(0, -1, 0);
    const { V, G } = await import("/src/art.ts");
    const { elevation } = await import("/src/heritage.ts");
    const { Drive } = await import("/src/motion.ts");
    const { body, bike, taxi } = await import("/src/traffic.ts");
    const { Foot } = await import("/src/foot.ts");
    const m = window.gameMap;
    const road = new Set(),
      walk = new Set(),
      anchor = districts.find((t) => t.id === "I19");
    const target = new V(anchor.x, 0, anchor.z);
    for (const walking of [false, true]) {
      for (const d of districts) {
        if (!d.width) continue;
        const from = new V(d.x, 0, d.z);
        const line = m.routes.route(
          from,
          target,
          (p) => m.near(p, false, false, walking),
          walking,
        );
        if (line.length) (walking ? walk : road).add(d.id);
      }
    }
    console.log("Sweep routes " + road.size + " drive " + walk.size + " walk");
    const [keys] = await data("index");
    const infill = await data("infill");
    let newBuildings = 0;
    const corrections = await data("clearance");
    let trimmed = 0,
      removed = 0;
    const w = new World(new G(), new Set(keys));
    const results = [];
    const spans = new Map();
    const pause = () => new Promise((resolve) => setTimeout(resolve, 0));
    // Build a separate real neighbourhood without submitting it to WebGL. Visit
    // successive columns in alternating directions for local cache reuse.
    for (let r = 0; r < 32; r++) {
      const row = districts.slice(32 * r, 32 * r + 32);
      if (r % 2) row.reverse();
      for (const d of row) {
        const { x, z, angle, id } = d;
        const p = new V(x, 0, z);
        w.update(p, true);
        let tries = 0;
        while (w.pending.size) {
          await pause();
          for (let i = 0; i < 9 && w.pending.size; i++) w.tick();
          if (++tries > 500) throw new Error("streaming timed out in " + id);
        }
        for (const [key, cell] of w.loaded) {
          if (!cell.full || spans.has(key)) continue;
          spans.set(key, cell.mesh.userData.utilitySpans ?? 0);
          // Confirm that supplemental geometry reached the live collision
          // layer. Count matching outlines, including across cell boundaries.
          if (corrections[key]) {
            const blocks = new Set(cell.blocks.map(({ a }) => a.join(",")));
            const original = w.cache.get(key)[1];
            for (const [n, outline] of Object.entries(corrections[key])) {
              if (outline.length && blocks.has(outline.join(","))) trimmed++;
              const old = original[Number(n)].map((v) => v / 2).join(",");
              if (!outline.length && !blocks.has(old)) removed++;
            }
          }
          if (infill[key]) {
            const footprints = new Set(cell.blocks.map(({ a }) => a.join(",")));
            for (const [, ...points] of infill[key])
              if (footprints.has(points.map((v) => v / 2).join(",")))
                newBuildings++;
          }
        }
        const ok =
          [...w.want.keys()].every((k) => w.loaded.get(k)?.full) &&
          w.loaded.has(Math.floor(x / 240) + "_" + Math.floor(z / 240));
        const reasons = [];
        // Flat park geometry must never hide the road or the player on hills.
        const ground = elevation(x, z);
        grassRay.ray.origin.set(x, ground + 128, z);
        for (const { mesh } of w.loaded.values()) {
          for (const child of mesh.children) {
            if (child.material?.name !== "park lawn") continue;
            if (
              grassRay
                .intersectObject(child, false)
                .some((hit) => hit.point.y > ground + 0.05)
            )
              reasons.push("raised grass");
          }
        }
        if (!ok) reasons.push("loading");
        if (d.connected !== road.has(id) || !!d.width !== walk.has(id))
          reasons.push("route");
        if (districtAt(x, z) !== d || !Number.isFinite(elevation(x, z)))
          reasons.push("position");
        if (w.blocked(x, z, 0.96)) reasons.push("spawn");
        const foot = new Foot(),
          q = p.clone();
        foot.reset(angle);
        const keysHeld = new Set(["w"]);
        for (let f = 0; f < 90; f++)
          foot.move(1 / 60, angle, keysHeld, q, (u, v) => w.blocked(u, v));
        if (p.distanceTo(q) < 2) reasons.push("walk");
        for (const car of [false, true]) {
          const drive = new Drive();
          let yaw = angle,
            speed = 0;
          const q = p.clone();
          for (let f = 0; f < 60; f++) {
            const last = speed;
            speed += 9 / 60;
            yaw += drive.update(1 / 60, speed, last, 0, car, false);
            q.x += (Math.sin(yaw) * speed) / 60;
            q.z -= (Math.cos(yaw) * speed) / 60;
            if (w.vehicleBlocked(body(q, yaw, car ? taxi : bike))) {
              reasons.push(car ? "car" : "bike");
              break;
            }
          }
        }
        results.push([
          id,
          x,
          z,
          d.width,
          +road.has(id),
          +walk.has(id),
          w.loaded.size,
          reasons.join("|") || "pass",
        ]);
      }
      console.log(
        "Sweep " +
          results.length +
          " starts · " +
          results.filter((row) => row.at(-1) !== "pass").length +
          " exceptions",
      );
    }
    console.log(
      "Sweep trimmed colliders",
      trimmed,
      "suppressed outlines",
      removed,
    );
    if (!trimmed || !removed)
      throw Error("Building corrections did not reach streamed areas");
    console.log("Sweep Google building colliders", newBuildings);
    if (!newBuildings) throw Error("No Open Buildings colliders loaded");
    const active = [...spans.values()].filter((n) => n > 0);
    if (!active.length || active.some((n) => !Number.isInteger(n) || n > 14))
      throw new Error("Invalid overhead connections");
    console.log(
      "Sweep utility spans " +
        active.reduce((a, b) => a + b, 0) +
        " in " +
        active.length +
        " of " +
        spans.size +
        " streamed cells",
    );
    for (const k of [...w.loaded.keys()]) w.remove(k);
    if (w.blocks.size) throw Error("Stale colliders");
    return results;
  });
  const issues = rows.filter((r) => r.at(-1) !== "pass");
  writeFileSync(
    dir + "/streaming.csv",
    "tile,x,z,road_width,driving_route,walking_route,cells_loaded,checks\n" +
      rows.map((r) => r.join(",")).join("\n") +
      "\n",
  );
  console.log("Exceptions", issues.slice(0, 20));
  assert.equal(rows.length, 1024);
  assert.deepEqual(errors, []);
  assert.equal(issues.length, 0);
} finally {
  await browser.close();
}
