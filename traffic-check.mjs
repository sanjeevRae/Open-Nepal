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
    for (let i = 0; i < 540; i++) {
      a.tick(dt, roads, [b], false);
      assert(clearance(a.box, b) > 0.95);
      checks++;
    }
    assert(a.box.speed < 0.1 && a.braking && clearance(a.box, b) < 1.9);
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
