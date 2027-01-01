import { MathUtils, Vector3 } from "three";
import { gait } from "./acting";
import type { human } from "./art";
import { at, expelled, turn, type Transfer } from "./boarding";
import { cycleLength } from "./foot";

type Actor = ReturnType<typeof human>;
const { smoothstep, lerp } = MathUtils;

// Keep the owner in world coordinates after the exchange. In particular the
// door follows the vehicle, while the owner can only get there on foot.
export class Owner {
  point: Vector3;
  yaw: number;
  escape: number;
  phase = 0;
  pace = 0;
  stuck = 0;
  elapsed = 0;
  distance = 0;
  constructor(
    t: Transfer,
    public retaliate: boolean,
  ) {
    this.point = expelled(t);
    this.yaw = t.yaw + 0.67;
    this.escape = t.yaw + 0.38;
  }
  move(dt: number, goal: Vector3, blocked: (x: number, z: number) => boolean) {
    this.elapsed += dt;
    const d = Math.hypot(goal.x - this.point.x, goal.z - this.point.z);
    if (this.elapsed > 6 || d > 12 || this.stuck > 0.65) this.retaliate = false;
    // Recover from the shove, take a few strides away, then turn to pursue.
    const chase = this.retaliate && this.elapsed > 1.12;
    const run = this.retaliate || this.distance < 12;
    const target = chase
      ? Math.atan2(goal.x - this.point.x, this.point.z - goal.z)
      : this.escape;
    const speed =
      this.elapsed < 0.35
        ? 0
        : chase
          ? Math.min(4.65, d * 4)
          : run
            ? 3.65
            : 1.56;
    let moved = 0;
    for (const offset of [0, 0.55, -0.55, 1.2, -1.2, 1.75, -1.75, Math.PI]) {
      const a = target + offset;
      const q = at(this.point, a, 0, -speed * dt);
      if (blocked(q.x, q.z)) continue;
      this.yaw = turn(this.yaw, a, Math.min(1, dt * 13));
      if (!chase) this.escape = a;
      this.point.x = q.x;
      this.point.z = q.z;
      moved = speed * dt;
      break;
    }
    this.stuck = moved || speed < 0.1 ? 0 : this.stuck + dt;
    this.distance += moved;
    this.pace = lerp(this.pace, moved / dt, Math.min(1, dt * 14));
    this.phase += (2 * Math.PI * moved) / cycleLength(1, this.sprint);
    return chase && d < 0.24 && this.elapsed > 2.85;
  }
  get sprint() {
    return smoothstep(this.pace, 1.7, 4.5);
  }
  pose(driver: Actor) {
    const { g, torso } = driver;
    g.position.copy(this.point);
    g.rotation.set(0, -this.yaw, 0);
    for (const joint of driver.joints) joint.rotation.set(0, 0, 0);
    torso.position.set(0, 0.92, 0);
    g.position.y += gait(
      driver,
      this.phase,
      Math.min(1, this.pace / 1.55),
      this.sprint,
    );
    torso.rotation.set(
      -0.04 - 0.19 * this.sprint - 0.28 * Math.max(0, 1 - this.elapsed * 2),
      0.11 * Math.sin(this.phase),
      0,
    );
  }
}

export const fallDuration = 2.65;
// The feet are the rig origin. Roll onto the hip, brace on the lower arm,
// bring a knee forward and transfer weight onto both feet before standing.
export function recoverPose(
  actor: Actor,
  remaining: number,
  side: number,
  yaw: number,
) {
  const t = fallDuration - remaining;
  const drop = smoothstep(t, 0, 0.47);
  const brace = smoothstep(t, 0.86, 1.66);
  const rise = smoothstep(t, 1.59, 2.53);
  const down = drop * (1 - brace),
    kneel = brace * (1 - rise);
  const { g, limbs, joints, torso, ankles } = actor;
  const arm = side > 0 ? 2 : 0;
  g.rotation.set(-0.12 * down, -yaw, -side * down * 1.49, "YXZ");
  g.position.y += 0.81 * (1 - drop) + 0.19 * down - 0.44 * kneel;
  torso.rotation.set(
    -0.19 * down - 0.83 * kneel,
    side * 0.23 * kneel,
    -side * 0.09 * down,
  );
  for (const i of [0, 2]) {
    const near = i === arm;
    const bend = near ? 1.85 : 1.52;
    limbs[i].rotation.set(
      (near ? 0.62 : -0.54) * down + (near ? 0.77 : 1.23) * kneel,
      0,
      (i ? 1 : -1) * (0.69 * down + 0.25 * kneel),
    );
    joints[i].rotation.x = 0.22 + (near ? 0.15 : 0.67) * kneel + 0.45 * down;
    limbs[i + 1].rotation.x +=
      (near ? 0.26 : 0.86) * down + (near ? 0.63 : 1.5) * kneel;
    joints[i + 1].rotation.x -= (near ? 0.51 : 1.02) * down + bend * kneel;
    ankles[i / 2].rotation.x += (near ? 1.1 : 0.1) * kneel;
  }
}
