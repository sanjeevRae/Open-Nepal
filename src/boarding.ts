import type { VehicleSpec } from "./fleet";
import { MathUtils, Vector3 as V } from "three";
import type { Foot } from "./foot";

export const boardingRange = 8;
type Blocked = (x: number, z: number) => boolean;
export const turn = (a: number, b: number, t: number) =>
  a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;

// The local front of each GLB is -Z. Use the whole parked footprint so a
// player approaching from the bonnet or rear wheel walks round it.
export function vehicleGap(
  x: number,
  z: number,
  center: V,
  yaw: number,
  car: boolean,
  spec?: VehicleSpec,
) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  const right = (x - center.x) * c + (z - center.z) * s;
  const back = (z - center.z) * c - (x - center.x) * s;
  return Math.max(
    Math.abs(right) - (spec?.halfWidth ?? (car ? 0.84 : 0.365)),
    Math.abs(back) - (spec?.halfLength ?? (car ? 2.08 : 1.18)),
  );
}
export function at(center: V, yaw: number, right: number, back: number) {
  const s = Math.sin(yaw),
    c = Math.cos(yaw);
  return new V(
    center.x + right * c - back * s,
    0,
    center.z + right * s + back * c,
  );
}

// Visibility graph of the two boarding marks and four bumper corners.
// A blocked side can be bypassed, but never cut a line through a parked
// vehicle, the boundary, a hedge, a building or moving traffic.
export function approach(
  start: V,
  center: V,
  yaw: number,
  car: boolean,
  leaving: boolean,
  blocked: Blocked,
  spec?: VehicleSpec,
  occupied = false,
  downSide = 0,
) {
  const point = (x: number, z: number) => at(center, yaw, x, z);
  const x = spec ? spec.halfWidth + 0.38 : car ? 1.26 : 0.72,
    z = spec
      ? spec.saddle
        ? spec.seatZ
        : spec.doorZ + spec.doorWidth + 0.108
      : car
        ? 0.325
        : 0.23;
  const clear = (p: V) => !blocked(p.x, p.z);
  const gap = (v: V) => vehicleGap(v.x, v.z, center, yaw, car, spec);
  function visible(from: V, to: V) {
    const steps = Math.ceil(from.distanceTo(to) / 0.115);
    const minGap = Math.min(0.215, gap(from));
    const p = new V();
    for (let i = 1; i <= steps; i++) {
      p.lerpVectors(from, to, i / steps);
      if (!clear(p) || gap(p) < minGap - 0.001) return false;
    }
    return true;
  }
  const sides = downSide
    ? [downSide]
    : occupied
      ? [1]
      : car
        ? [1, -1]
        : [-1, 1];
  const nodes = [start.clone().setY(0)];
  for (const side of [1, -1]) {
    for (const dir of [-1, 1]) {
      const p = point(
        side * (spec ? x + 0.06 : car ? 1.24 : 0.77),
        dir * (spec ? spec.halfLength + 0.43 : car ? 2.48 : 1.54),
      );
      if (clear(p)) nodes.push(p);
    }
  }
  const routes: { side: number; path: V[]; cost: number; stand: V }[] = [];
  for (const side of sides) {
    const stand = downSide ? point(side * 1.32, 0.035) : point(side * x, z);
    if (downSide && !visible(stand, point(side * 0.72, 0.23))) continue;
    if (!clear(stand)) continue;
    // Sweep the trailing edge of the door, or clear room for the boot.
    let free = true;
    for (let i = 0; i <= 8; i++) {
      const a = (1.11 * i) / 8;
      const p = car
        ? point(
            side *
              ((spec ? spec.halfWidth * 0.84 : 0.752) +
                Math.sin(a) * (spec?.doorWidth ?? 1.04)),
            (spec?.doorZ ?? -0.823) + Math.cos(a) * (spec?.doorWidth ?? 1.04),
          )
        : point(side * (0.44 + (0.35 * i) / 8), 0.55);
      if (!clear(p)) {
        free = false;
        break;
      }
    }
    if (!free) continue;
    if (
      occupied &&
      (!visible(stand, point(side * (x + 1.06), z + 0.22)) ||
        !visible(stand, point(side * (x + 0.12), z + 0.89)))
    )
      continue;
    if (leaving) {
      const away = point(
        side * (spec ? x + 0.74 : car ? 1.94 : 1.48),
        z + 0.16,
      );
      return { side, stand, path: visible(stand, away) ? [away] : [] };
    }
    const points = [...nodes, stand],
      end = points.length - 1;
    const dist = points.map(() => Infinity),
      prev = points.map(() => -1),
      seen = new Set<number>();
    dist[0] = 0;
    while (true) {
      let j = -1;
      for (let i = 0; i < points.length; i++)
        if (!seen.has(i) && dist[i] < (j < 0 ? Infinity : dist[j])) j = i;
      if (j < 0 || j === end) break;
      seen.add(j);
      for (let k = 1; k < points.length; k++) {
        const d = dist[j] + points[j].distanceTo(points[k]);
        if (!seen.has(k) && d < dist[k] && visible(points[j], points[k])) {
          dist[k] = d;
          prev[k] = j;
        }
      }
    }
    if (prev[end] < 0) continue;
    const path: V[] = [];
    for (let i = end; i > 0; i = prev[i]) path.unshift(points[i]);
    routes.push({ side, path, cost: dist[end], stand });
    if (car) break; // right-hand drive, use the other side only if obstructed
  }
  return routes.sort((a, b) => a.cost - b.cost)[0];
}

export type Transfer = NonNullable<ReturnType<typeof approach>> & {
  car: boolean;
  leaving: boolean;
  spec?: VehicleSpec;
  exchange: boolean;
  helmet?: boolean;
  yaw: number;
  center: V;
  phase: "walk" | "lift" | "seat" | "away";
  pickup?: boolean;
  progress: number;
  elapsed: number;
  stuck: number;
  facing: number;
  startHeading: number;
};

// Both people share a single timeline. The person outside opens the
// door, makes room, pulls the occupant out and only then takes the seat.
export function exchangeAt(t: Transfer) {
  const q = t.leaving ? 1 - t.progress : t.progress;
  const ramp = (a: number, b: number) => MathUtils.smoothstep(q, a, b);
  // At a saddle the old rider clears the seat before anyone steps over.
  if (!t.car)
    return {
      q,
      pull: ramp(0, 0.155) * (1 - ramp(0.33, 0.56)),
      exit: 1 - ramp(0.16, 0.5),
      shove: ramp(0.38, 0.69),
      enter: ramp(0.57, 1),
    };
  const enter =
    0.37 * Math.min(1, q / 0.2) + 0.63 * Math.max(0, (q - 0.56) / 0.44);
  const exit = 1 - ramp(0.215, 0.545);
  const pull = ramp(0.15, 0.31) * (1 - ramp(0.49, 0.61));
  const shove = ramp(0.44, 0.63);
  return { q, enter, exit, pull, shove };
}
export function expelled(t: Transfer) {
  return at(t.stand, t.yaw, t.side * 1.06, 0.22).setY(t.center.y);
}

// The first part of mounting is dedicated to the helmet. Play it
// backwards after planting both feet on dismount.
export const gearFraction = 0.46;
export function mountProgress(t: Transfer) {
  return t.helmet
    ? MathUtils.clamp((t.progress - gearFraction) / (1 - gearFraction), 0, 1)
    : t.progress;
}
export function transferDuration(t: Transfer) {
  return t.exchange ? 3.82 : t.car ? 2.25 : t.helmet ? 2.72 : 1.54;
}
export function advanceTransfer(
  t: Transfer,
  dt: number,
  foot: Foot,
  player: V,
  blocked: Blocked,
) {
  t.elapsed += dt;
  if (t.phase === "walk" || t.phase === "away") {
    const dest = t.path[0];
    const before = player.distanceTo(dest);
    if (before > 0.026) {
      const metres = foot.approach(dt, player, dest, blocked);
      t.stuck = metres > 0.0001 ? 0 : t.stuck + dt;
      if (t.stuck > 0.35 || t.elapsed > 18)
        return t.leaving ? "done" : "blocked";
      if (player.distanceTo(dest) > 0.026) return;
    }
    player.copy(dest);
    t.path.shift();
    if (t.path.length) return;
    if (t.leaving) return "done";
    t.phase = t.pickup ? "lift" : "seat";
    t.facing = foot.facing;
    foot.velocity.set(0, 0, 0);
  }
  if (t.phase === "lift") {
    t.progress = Math.min(1, t.progress + dt / 1.85);
    const inwards = MathUtils.smoothstep(t.progress, 0.45, 0.93);
    const mounting = at(t.center, t.yaw, t.side * 0.72, 0.23);
    player.lerpVectors(t.stand, mounting, inwards).setY(0);
    if (t.progress >= 1) {
      t.stand.copy(mounting);
      t.phase = "seat";
      t.progress = 0;
      t.facing = t.yaw;
    }
    return;
  }
  const duration = transferDuration(t);
  t.progress = MathUtils.clamp(
    t.progress + (t.leaving ? -dt : dt) / duration,
    0,
    1,
  );
  // Move the gameplay origin over the same interval as the animated hips.
  const motion = t.exchange ? exchangeAt(t) : undefined;
  const settle = MathUtils.smoothstep(
    motion ? (t.leaving ? motion.exit : motion.enter) : mountProgress(t),
    t.car ? 0.355 : 0.18,
    t.car ? 0.82 : 0.81,
  );
  player.lerpVectors(t.stand, t.center, settle).setY(0);
  if (motion && t.leaving) player.lerp(expelled(t), motion.shove).setY(0);
  if (t.leaving && t.progress <= 0) {
    foot.reset(t.facing);
    if (t.path.length) {
      t.phase = "away";
      return;
    }
    return "done";
  }
  if (!t.leaving && t.progress >= 1) return "done";
}
