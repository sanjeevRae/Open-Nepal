import { Vector3 } from "three";
import { approach, at, vehicleGap } from "./src/boarding.ts";
import assert from "node:assert/strict";
const center = new Vector3(46.5, 11, -540.3);
let total = 0;
for (const car of [false, true]) {
  for (let yaw = -3.1; yaw < 3.14; yaw += 0.31) {
    for (let i = 0; i < 32; i++) {
      const start = at(
        center,
        yaw,
        4 * Math.cos(i * 0.19635),
        4 * Math.sin(i * 0.19635),
      );
      const path = approach(start, center, yaw, car, false, () => false);
      assert(path);
      if (car) assert.equal(path.side, 1);
      let before = start;
      for (const point of path.path) {
        for (let j = 0; j < 100; j++) {
          const p = before.clone().lerp(point, j / 100);
          assert(vehicleGap(p.x, p.z, center, yaw, car) > 0.185);
        }
        before = point;
      }
      total++;
    }
    for (const side of [1, -1]) {
      const stand = at(center, yaw, 3.6 * side, 0);
      const wall = (x, z) =>
        side *
          ((x - center.x) * Math.cos(yaw) + (z - center.z) * Math.sin(yaw)) <
        -(car ? 1.04 : 0.58);
      assert.equal(approach(stand, center, yaw, car, false, wall)?.side, side);
      assert.equal(approach(stand, center, yaw, car, true, wall)?.side, side);
      assert(!approach(stand, center, yaw, car, true, () => true));
      assert(!approach(stand, center, yaw, car, false, () => true));
    }
  }
}
console.log(
  total,
  "parked vehicle approach angles and 84 wall / blocked side cases passed",
);
