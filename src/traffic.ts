import type { Link } from "./map";

export type Size = { halfWidth: number; halfLength: number };
export const bike = { halfWidth: 0.48, halfLength: 1.2 };
export const taxi = { halfWidth: 0.95, halfLength: 2.1 };

export const pedestrian = { halfWidth: 0.26, halfLength: 0.26 };
type Point = { x: number; z: number };
export type Body = Point & Size & { yaw: number; speed: number };
export function body(p: Point, yaw: number, size: Size, speed = 0): Body {
  return {
    x: p.x,
    z: p.z,
    yaw,
    halfWidth: size.halfWidth,
    halfLength: size.halfLength,
    speed,
  };
}
// Separating axes of both oriented rectangles, in metres. Positive means clear.
export function clearance(a: Body, b: Body) {
  const dx = b.x - a.x,
    dz = b.z - a.z;
  const c = Math.abs(Math.cos(a.yaw - b.yaw)),
    s = Math.abs(Math.sin(a.yaw - b.yaw));
  function axes(p: Body, q: Body) {
    const sin = Math.sin(p.yaw),
      cos = Math.cos(p.yaw);
    return Math.max(
      Math.abs(dx * cos + dz * sin) -
        p.halfWidth -
        q.halfWidth * c -
        q.halfLength * s,
      Math.abs(dx * sin - dz * cos) -
        p.halfLength -
        q.halfLength * c -
        q.halfWidth * s,
    );
  }
  return Math.max(axes(a, b), axes(b, a));
}
export function blockedMove(from: Body, to: Body, other: Body) {
  // Reject only outside the whole swept rectangle, including a long bus
  // rotating into the side of another vehicle or crossing a thin obstacle.
  const radius =
    to.halfWidth + to.halfLength + other.halfWidth + other.halfLength + 0.11;
  if (
    other.x < Math.min(from.x, to.x) - radius ||
    other.x > Math.max(from.x, to.x) + radius ||
    other.z < Math.min(from.z, to.z) - radius ||
    other.z > Math.max(from.z, to.z) + radius
  )
    return false;
  let previous = clearance(from, other);
  return sweptHit(from, to, (pose) => {
    const gap = clearance(pose, other);
    // Allow existing contacts to separate, never let them deepen again.
    if (gap < 0.105 && gap <= previous + 1e-7) return true;
    previous = gap;
    return false;
  });
}

export function followingSpeed(self: Body, other: Body, cruise: number) {
  const dx = other.x - self.x,
    dz = other.z - self.z;
  if (dx * dx + dz * dz > 2025) return cruise;
  const sin = Math.sin(self.yaw),
    cos = Math.cos(self.yaw);
  const ahead = dx * sin - dz * cos;
  if (ahead <= 0) return cruise;
  const angle = other.yaw - self.yaw,
    c = Math.cos(angle),
    s = Math.sin(angle);
  const across = dx * cos + dz * sin;
  const width =
    self.halfWidth +
    Math.abs(c) * other.halfWidth +
    Math.abs(s) * other.halfLength;
  const gap =
    ahead -
    self.halfLength -
    Math.abs(s) * other.halfWidth -
    Math.abs(c) * other.halfLength;
  // Once the nose is across the stop line, clear the junction even if
  // a yielding vehicle sits just outside the lane's comfort margin.
  if (Math.abs(s) > 0.65 && gap < 0.5 && Math.abs(across) > width + 0.1)
    return cruise;
  if (Math.abs(across) > width + 0.25) {
    // Give way to crossing traffic that will reach the intersection first.
    const lateral = s * other.speed;
    if (Math.abs(lateral) < 0.5 || lateral * across >= 0 || gap < 0)
      return cruise;
    const eta = (Math.abs(across) - width) / Math.abs(lateral);
    if (
      eta > 1.65 ||
      eta > gap / Math.max(1, self.speed) ||
      Math.abs(across + (lateral * ahead) / Math.max(self.speed, 1)) > width + 1
    )
      return cruise;
  }
  const lead = Math.max(0, other.speed * c);
  // Keep a bumper gap even behind a stopped bicycle. Require a little
  // extra space before moving off so the whole queue doesn't start at once.
  const buffer = 2.85 + self.halfLength * 0.18;
  const space = Math.max(0, gap - buffer);
  if (self.speed < 0.05 && space < 0.52) return 0;
  return Math.min(
    cruise,
    Math.sqrt(lead * lead + 10 * space),
    space / 1.55 + lead * 0.1,
  );
}

export type Lane = { link: Link; sign: number };
export function lanePosition(lane: Lane, t: number) {
  const { link: l, sign } = lane;
  const yaw = l.angle + (sign < 0 ? Math.PI : 0);
  const laneOffset = Math.min(4.08, l.w * 0.26);
  return {
    x: l.x + Math.sin(l.angle) * t - laneOffset * Math.cos(yaw),
    z: l.z - Math.cos(l.angle) * t - laneOffset * Math.sin(yaw),
    yaw,
  };
}
export function junctions(links: Link[]) {
  const result = new Map<string, Link[]>();
  for (const l of links)
    if (l.w >= 7) {
      for (const key of [l.x + "," + l.z, l.X + "," + l.Z]) {
        if (!result.has(key)) result.set(key, []);
        result.get(key)!.push(l);
      }
    }
  return result;
}
function onward({ link: l, sign }: Lane, roads: ReturnType<typeof junctions>) {
  const x = sign > 0 ? l.X : l.x,
    z = sign > 0 ? l.Z : l.z;
  let best: Lane | undefined,
    score = -0.45;
  for (const next of roads.get(x + "," + z) ?? []) {
    if (next === l) continue;
    const direction = next.x === x && next.z === z ? 1 : -1;
    const value =
      sign * direction * Math.cos(l.angle - next.angle) -
      (next.w === l.w ? 0 : 0.16);
    if (value > score) {
      best = { link: next, sign: direction };
      score = value;
    }
  }
  return best;
}

export class TrafficCar {
  box: Body;
  lane?: Lane;
  travel = 0;
  braking = false;
  steering = 0;
  retry = 0;
  stopped = 0;
  cruise: number;
  taken = false;
  constructor(size: Size, cruise: number) {
    this.box = body({ x: 0, z: 0 }, 0, size);
    this.cruise = cruise;
  }
  place(
    lane: Lane,
    t: number,
    obstacles: Body[],
    blocked?: (b: Body) => boolean,
  ) {
    const p = lanePosition(lane, t);
    const candidate = body(p, p.yaw, this.box, this.cruise);
    if (blocked?.(candidate)) return false;
    // Reject births inside a moving driver's headway in either direction.
    for (const b of obstacles) {
      if (
        clearance(candidate, b) < 4 ||
        followingSpeed(candidate, b, this.cruise) < this.cruise ||
        (b.speed > 0 && followingSpeed(b, candidate, b.speed) < b.speed)
      )
        return false;
    }
    Object.assign(this.box, p, { speed: this.cruise });
    this.lane = lane;
    this.stopped = this.steering = 0;
    this.braking = false;
    return true;
  }
  // Called in vehicle order at 60 Hz. Each commit is visible to later cars
  // in the same tick, so two drivers can't reserve the same gap.
  tick(
    dt: number,
    roads: ReturnType<typeof junctions>,
    obstacles: Body[],
    stop: boolean,
    blocked?: (b: Body) => boolean,
    roadLimit = Infinity,
  ) {
    if (!this.lane || this.taken) return;
    const b = this.box;
    let { link, sign } = this.lane;
    let t =
      (b.x - link.x) * Math.sin(link.angle) -
      (b.z - link.z) * Math.cos(link.angle);
    let remaining = sign > 0 ? link.len - t : t;
    let next = remaining < 16 ? onward(this.lane, roads) : undefined;
    if (remaining < 0.15 && next) {
      this.lane = next;
      ({ link, sign } = next);
      t =
        (b.x - link.x) * Math.sin(link.angle) -
        (b.z - link.z) * Math.cos(link.angle);
      remaining = sign > 0 ? link.len - t : t;
      next = onward(this.lane, roads);
    }
    const look = 2.45 + b.speed * 0.32;
    let target = lanePosition(this.lane, t + sign * look);
    let desired = stop ? 0 : Math.min(this.cruise, roadLimit);
    if (remaining < 16 && !next)
      desired = Math.min(desired, Math.max(0, remaining - 1.4));
    if (next && remaining < look) {
      const distance = Math.min(next.link.len, look - remaining);
      target = lanePosition(
        next,
        next.sign > 0 ? distance : next.link.len - distance,
      );
    }
    const delta = Math.atan2(target.x - b.x, b.z - target.z) - b.yaw;
    const turn = Math.atan2(Math.sin(delta), Math.cos(delta));
    desired = Math.min(desired, 11 / (1 + Math.abs(turn) * 2.5));
    for (const obstacle of obstacles)
      desired = Math.min(desired, followingSpeed(b, obstacle, desired));
    // Brake before a blocked link. Do not project straight through a bend.
    if (blocked && desired > 0 && Math.abs(turn) < 0.14) {
      const ahead = Math.min(
        Math.max(0, remaining),
        Math.max(2, (b.speed * b.speed) / 12 + 1.5),
      );
      if (
        ahead > 0 &&
        blocked({
          ...b,
          x: b.x + (Math.sin(b.yaw) * ahead) / 2,
          z: b.z - (Math.cos(b.yaw) * ahead) / 2,
          halfLength: b.halfLength + ahead / 2,
        })
      )
        desired = 0;
    }
    const speed = Math.max(
      0,
      b.speed +
        Math.max(-(stop ? 17 : 8) * dt, Math.min(3 * dt, desired - b.speed)),
    );
    const distance = speed * dt;
    const yaw =
      b.yaw +
      Math.max(
        -distance * 0.42,
        Math.min(distance * 0.42, (2 * Math.sin(turn) * distance) / look),
      );
    const candidate = {
      ...b,
      x: b.x + Math.sin(yaw) * distance,
      z: b.z - Math.cos(yaw) * distance,
      yaw,
      speed,
    };
    this.braking = desired < b.speed - 0.12 || speed < 0.25;
    if (
      obstacles.some((other) => blockedMove(b, candidate, other)) ||
      (blocked && speed > 0 && sweptHit(b, candidate, blocked))
    ) {
      b.speed = 0;
      this.braking = true;
    } else {
      Object.assign(b, candidate);
      this.travel += distance;
    }
    this.steering = Math.max(-0.46, Math.min(0.46, turn));
    this.stopped = b.speed < 0.05 ? this.stopped + dt : 0;
  }
}

// Bound the distance traveled by the fastest corner, even in reverse.
// The spacing is smaller than the safety margin around the entire body.
export function sweptHit(from: Body, to: Body, hit: (pose: Body) => boolean) {
  const dx = to.x - from.x,
    dz = to.z - from.z,
    angle = to.yaw - from.yaw;
  const travel =
    Math.hypot(dx, dz) +
    Math.abs(angle) * Math.hypot(to.halfLength, to.halfWidth);
  const steps = Math.ceil(travel / 0.2);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (
      hit({
        ...to,
        x: from.x + t * dx,
        z: from.z + t * dz,
        yaw: from.yaw + t * angle,
      })
    )
      return true;
  }
  return hit(to);
}
