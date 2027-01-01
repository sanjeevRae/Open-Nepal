// Run with Node 24. Exercise the same spatial query, swept turns and
// traffic controller used by the game. All coordinates are in metres.
import assert from "node:assert/strict";
import { overlapsWall } from "./src/wallCollision.ts";
import { body, sweptHit, TrafficCar, junctions } from "./src/traffic.ts";
import { fleet, motorbike, scooter, cabSpec } from "./src/fleet.ts";

function wall(a) {
  const xs = a.filter((_, i) => !(i % 2)),
    zs = a.filter((_, i) => i % 2);
  const b = {
    a,
    x: Math.min(...xs),
    z: Math.min(...zs),
    X: Math.max(...xs),
    Z: Math.max(...zs),
  };
  const index = new Map();
  for (let x = Math.floor(b.x / 32); x <= Math.floor(b.X / 32); x++)
    for (let z = Math.floor(b.z / 32); z <= Math.floor(b.Z / 32); z++)
      index.set(x * 4096 + z, new Set([b]));
  return (pose) => overlapsWall(pose, index);
}

const link = { x: 0, z: 50, X: 0, Z: -50, len: 100, angle: 0, w: 12 };
const lane = { link, sign: 1 },
  roads = junctions([link]);
const models = [...fleet, cabSpec, motorbike, scooter];
for (const size of models) {
  const at = (x, z, yaw = 0) => body({ x, z }, yaw, size);
  const boundary = wall([32, 1, 42, 1, 42, 10, 32, 10]);
  assert(boundary(at(32 - size.halfWidth, 5)), "side across a grid seam");
  assert(!boundary(at(31.6 - size.halfWidth, 5)));
  assert(boundary(at(35, 1 - size.halfLength)), "rear");
  assert(boundary(at(35, 10 + size.halfLength)), "nose");
  assert(sweptHit(at(27, 5), at(49, 5), boundary), "fast lateral slip");
  const thin = wall([-7, -0.04, 2, -0.04, 2, 0.04, -7, 0.04]);
  assert(thin(at(0, 0)), "edge crosses the full chassis");
  assert(sweptHit(at(0, 12), at(0, -12), thin));
  const car = new TrafficCar(size, 10);
  assert(!car.place(lane, 50, [], thin), "spawn");
  assert(car.place(lane, 25, [], thin));
  for (let n = 0; n < 360; n++) {
    car.tick(1 / 60, roads, [], false, thin);
    assert(!thin(car.box), size.id);
    assert(car.box.z > size.halfLength);
  }
  assert(car.braking && car.box.speed === 0, size.id);
  for (let n = 0; n < 200; n++) car.tick(1 / 60, roads, [], false);
  assert(car.box.z < 0, "resumes on clear path");
}
const bus = fleet.find((v) => v.id === "local-bus");
const start = body({ x: 0, z: 0 }, 0, bus),
  end = { ...start, yaw: Math.PI * 0.5 };
const post = wall([2.9, -3.1, 3.1, -3.1, 3.1, -2.9, 2.9, -2.9]);
assert(
  !post(start) && !post(end) && sweptHit(start, end, post),
  "turning through corner",
);
const courtyard = wall([
  -8, -8, 8, -8, 8, 8, 4, 8, 4, -3, -4, -3, -4, 8, -8, 8,
]);
assert(!courtyard(body({ x: 0, z: 2 }, 0, cabSpec)));
assert(courtyard(body({ x: 5.8, z: 2 }, 0, motorbike)));
assert(wall([-14, -14, -14, 14, 14, 14, 14, -14])(start), "contained");
console.log(
  "Wall and traffic checks passed for",
  models.length,
  "vehicle types",
);
