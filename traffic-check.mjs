// Node 24. Exercise the same 60 Hz traffic controller as the city.
import assert from "node:assert/strict";
import {
  TrafficCar,
  body,
  clearance,
  junctions,
  blockedMove,
  pedestrian,
  bike,
} from "./src/traffic.ts";
import { fleet, cabSpec, motorbike, scooter } from "./src/fleet.ts";
import { approach, at, vehicleGap } from "./src/boarding.ts";
import { Vector3 } from "three";
const links = [
  { x: 0, z: 100, X: 0, Z: -100, angle: 0, len: 200, w: 16 },
  { x: -100, z: 0, X: 100, Z: 0, angle: Math.PI / 2, len: 200, w: 16 },
];
const roads = junctions(links);
const models = [...fleet, cabSpec, motorbike, scooter];
const dt = 1 / 60;
let checks = 0;
const center = new Vector3(12, 0, -158);
for (const spec of models) {
  for (let i = 0; i < 48; i++) {
    const yaw = i * 0.35;
    const from = at(
      center,
      yaw,
      6 * Math.cos(i * 0.97),
      6 * Math.sin(i * 0.97),
    );
    const route = approach(
      from,
      center,
      yaw,
      !spec.saddle,
      false,
      () => false,
      spec,
      true,
    );
    assert(route && route.side === 1, spec.id);
    let prev = from;
    for (const point of route.path) {
      for (let j = 0; j <= 50; j++) {
        const v = prev.clone().lerp(point, j / 50);
        assert(
          vehicleGap(v.x, v.z, center, yaw, !spec.saddle, spec) > 0.18,
          spec.id,
        );
      }
      prev = point;
    }
  }
  for (const leader of [...models, pedestrian, bike]) {
    const a = new TrafficCar(spec, 11),
      b = body({ x: -4.08, z: 2 }, 0, leader);
    const lane = { link: links[0], sign: 1 };
    assert(!a.place(lane, 98, [b]));
    assert(a.place(lane, 60, [b]));
    for (let i = 0; i < 840; i++) {
      a.tick(dt, roads, [b], false);
      assert(clearance(a.box, b) > 2.8);
      checks++;
    }
    assert(a.box.speed < 0.1 && a.braking && clearance(a.box, b) < 4.3);
    for (let i = 0; i < 90; i++) a.tick(dt, roads, [], false);
    assert(a.box.speed > 3);
    const c = new TrafficCar(spec, 11);
    assert(c.place(lane, 60, []));
    const d = new TrafficCar(leader, 6);
    assert(d.place({ link: links[1], sign: 1 }, 71, [c.box]));
    for (let i = 0; i < 720; i++) {
      c.tick(dt, roads, [d.box], false);
      d.tick(dt, roads, [c.box], false);
      assert(clearance(c.box, d.box) > 0.1);
      checks++;
    }
    assert(d.box.x > 0 && c.box.z < 0, "junction failed to clear: " + spec.id);
    const stopped = body({ x: 0, z: 0 }, 0, leader);
    const bump = body(
      { x: 0, z: spec.halfLength + leader.halfLength + 0.06 },
      0,
      spec,
    );
    assert(blockedMove(bump, { ...bump, z: bump.z - 0.2 }, stopped));
    assert(!blockedMove(bump, { ...bump, z: bump.z + 0.2 }, stopped));
  }
}
console.log(
  "PASS",
  models.length,
  "drivers",
  checks,
  "following and intersection checks",
  models.length * 48,
  "boarding routes",
);

// An ambulance, bus, two-wheeler and taxi share one lane behind a hold.
const queue = [fleet[0], fleet[3], scooter, cabSpec].map((spec, i) => {
  const car = new TrafficCar(spec, 10);
  assert(car.place({ link: links[0], sign: 1 }, 135 - 31 * i, []));
  return car;
});
const starts = [];
for (let frame = 0; frame < 1800; frame++) {
  for (const [i, car] of queue.entries()) {
    car.tick(
      dt,
      roads,
      queue.filter((o) => o !== car).map((o) => o.box),
      i === 0 && frame < 1320,
    );
    if (i) assert(clearance(queue[i - 1].box, car.box) > 2.8);
    if (frame === 1319) {
      assert(car.box.speed < 0.05);
      if (i) assert(clearance(queue[i - 1].box, car.box) < 4.4);
    }
    if (frame >= 1320 && car.box.speed > 0.1 && starts[i] === undefined)
      starts[i] = frame;
  }
}
assert(
  starts.length === 4 && starts.every((v, i) => !i || v > starts[i - 1] + 12),
);
console.log("Queue departure frames", starts);

// Test the two levels separately, including both stair landings.
const { flyover, skybridges, bridgeBase, flyoverHeight, stairHeight } =
  await import("./src/crossings.ts");
function traverse(site, level, points) {
  let previous = 0,
    peak = 0;
  for (let i = 1; i < points.length; i++) {
    const [a, b] = points[i - 1],
      [c, d] = points[i],
      steps = Math.ceil(Math.hypot(a - c, b - d) / 0.08);
    for (let k = 1; k <= steps; k++) {
      const x = a + ((c - a) * k) / steps,
        z = b + ((d - b) * k) / steps;
      const next = level(
        site.x + x * Math.cos(site.yaw) + z * Math.sin(site.yaw),
        site.z - x * Math.sin(site.yaw) + z * Math.cos(site.yaw),
        previous,
      );
      assert(Math.abs(next - previous) < 0.31);
      previous = next;
      peak = Math.max(peak, next);
    }
  }
  assert(previous === 0);
  return peak;
}
for (const sign of [-1, 1]) {
  assert(
    traverse(flyover, flyoverHeight, [
      [sign * 2, -85 * sign],
      [sign * 2, 85 * sign],
    ]) > 5,
  );
}
let walks = 0;
for (const b of skybridges) {
  const world = { x: 0, z: 0, yaw: 0 };
  for (const [index, path] of b.paths.entries()) {
    const opposite = b.paths[(index + b.paths.length / 2) % b.paths.length];
    const points = [...path, ...opposite.slice(0, -1).reverse()].map((p) => [
      p.x,
      p.z,
    ]);
    assert(traverse(world, stairHeight, points) > 6);
    assert(bridgeBase(path[1].x, path[1].z, 0.6, true));
    assert.equal(stairHeight(path.at(-1).x, path.at(-1).z, 0), 0);
    walks++;
  }
  for (const pier of b.pillars) assert(bridgeBase(pier.x, pier.z, 0.25, false));
  // Test fully loaded truck width on both sides of the road centre.
  for (const side of [-1, 1]) {
    const v = side * 2.1;
    for (let d = -12; d <= 12; d += 0.25) {
      const x =
        b.x +
        (b.id === "skybridge-3"
          ? v
          : d * Math.cos(b.yaw) + v * Math.sin(b.yaw));
      const z =
        b.z +
        (b.id === "skybridge-3"
          ? d
          : -d * Math.sin(b.yaw) + v * Math.cos(b.yaw));
      assert.equal(stairHeight(x, z, 0), 0);
      assert(!bridgeBase(x, z, 1.54, true), b.id + " truck lane");
    }
  }
}
assert.equal(walks, 18);
console.log("Clear skybridge approaches", walks);
assert.equal(
  traverse(flyover, flyoverHeight, [
    [-14, 0],
    [14, 0],
  ]),
  0,
);
console.log("PASS flyover and stairs in both directions and underneath");

// The heads on one approach match both the curb and overhead lenses.
// All vehicle sizes must stop behind the same line and move off on green.
const { registerHead, signalSpeed, signalLenses, updateSignals } =
  await import("./src/signals.ts");
registerHead(-6, 0, 0);
for (const [time, light, cross] of [
  [0, 2, 0],
  [11, 1, 0],
  [14, 0, 0],
  [15, 0, 2],
  [26, 0, 1],
  [29, 0, 0],
  [30, 2, 0],
]) {
  updateSignals(time);
  for (const [yaw, state] of [
    [0, light],
    [Math.PI, light],
    [Math.PI / 2, cross],
  ]) {
    const brightness = signalLenses(yaw).map((m) =>
      Math.max(m.color.r, m.color.g, m.color.b),
    );
    assert.equal(brightness.indexOf(Math.max(...brightness)), state);
  }
}
for (const spec of models) {
  const car = new TrafficCar(spec, 10);
  assert(car.place({ link: links[0], sign: 1 }, 68, []));
  updateSignals(16);
  for (let i = 0; i < 400; i++)
    car.tick(dt, roads, [], false, undefined, signalSpeed(car.box));
  assert(
    car.box.speed < 0.025 &&
      car.box.z - spec.halfLength > 1 &&
      car.box.z - spec.halfLength < 1.3,
    spec.id,
  );
  assert.equal(signalSpeed({ ...car.box, yaw: Math.PI }), Infinity);
  assert.equal(signalSpeed({ ...car.box, x: 12 }), Infinity);
  updateSignals(31);
  for (let i = 0; i < 170; i++)
    car.tick(dt, roads, [], false, undefined, signalSpeed(car.box));
  assert(car.box.z < 0 && car.box.speed > 5);
}
console.log("PASS all fleet sizes brake for red and resume on green");
