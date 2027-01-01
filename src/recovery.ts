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

// Pedestrians start with planted feet. Keep the impact and get-up clocks
// separate so an offer of help only shortens the time spent on the ground.
export const standTime = 1.84;
export function pedestrianFall(
  actor: Actor,
  age: number,
  remaining: number,
  side: number,
) {
  const { g, torso, limbs, joints, ankles } = actor;
  const impact = smoothstep(age, 0, 0.18);
  const drop = smoothstep(age, 0.11, 0.72);
  const recoil = impact * (1 - drop);
  const settle = Math.sin(Math.PI * smoothstep(age, 0.72, 0.98));
  const brace = 1 - smoothstep(remaining, 1.04, standTime);
  const push = 1 - smoothstep(remaining, 0.54, 1.18);
  const up = 1 - smoothstep(remaining, 0.04, 0.76);
  const down = drop * (1 - brace);
  const prop = brace * (1 - push);
  const knee = push * (1 - up);
  const roll =
    1.558 * down + 0.74 * prop + 0.09 * knee + 0.16 * recoil - 0.068 * settle;
  const breath = Math.sin(age * 4) * down;
  g.rotation.z = -side * roll;
  torso.rotation.set(
    -0.31 * recoil - 0.24 * down - 0.015 * breath - 0.61 * prop - 0.84 * knee,
    side * (0.14 * recoil + 0.23 * down + 0.28 * prop + 0.07 * knee),
    -side * (0.11 * recoil + 0.025 * down),
  );
  for (const i of [0, 2]) {
    const sign = i - 1,
      near = sign === side;
    // Protect the head with the lower forearm. Plant the opposite foot
    // forward while the supporting arm presses off the pavement.
    const arm = limbs[i].rotation,
      leg = limbs[i + 1].rotation;
    const weight = impact * (1 - up);
    arm.x = lerp(
      arm.x,
      (near ? 0.83 : 1.14) * recoil +
        (near ? 0.94 : 0.59) * down +
        (near ? 0.49 : 1.22) * prop +
        (near ? 0.88 : 1.31) * knee,
      weight,
    );
    arm.z = lerp(
      arm.z,
      sign *
        (0.56 * recoil +
          (near ? -0.36 : 0.19) * down +
          (near ? 0.55 : 0.12) * prop +
          0.21 * knee),
      weight,
    );
    joints[i].rotation.x = lerp(
      joints[i].rotation.x,
      0.37 + 0.54 * down + 0.37 * prop + 0.28 * knee,
      weight,
    );
    leg.x +=
      0.34 * recoil +
      (near ? 0.36 : 1.03) * down +
      (near ? 0.55 : 1.32) * prop +
      (near ? 0.53 : 1.42) * knee;
    joints[i + 1].rotation.x -=
      0.61 * recoil +
      (near ? 0.74 : 1.25) * down +
      (near ? 1.26 : 1.59) * prop +
      (near ? 1.93 : 1.87) * knee;
    ankles[i / 2].rotation.x +=
      0.21 * recoil + 0.19 * down + 0.48 * prop + (near ? 1.15 : 0.46) * knee;
  }
  g.position.y +=
    g.scale.y *
    (0.012 * recoil +
      0.268 * down +
      0.038 * settle -
      0.005 * prop -
      0.367 * knee);
}
