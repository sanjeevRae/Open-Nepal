// Run with Node 22.18+ from the repository root.
import assert from "node:assert/strict";
import { skybridges, stairHeight, bridgeBase } from "./src/crossings.ts";

// Independent measurements on the eight lower plinths of skybridge-3.
// Distance from the approach point to the first riser and height in metres.
const plinths = [
  [1.96, 0.27],
  [2.87, 0.16],
  [2.16, 0.16],
  [2.28, 0.14],
  [5.08, 0.21],
  [1.61, 0.26],
  [2.3, 0.22],
  [1.72, 0.25],
];
for (const bridge of skybridges) {
  const ratna = bridge.id === "skybridge-3";
  if (ratna) assert.equal(bridge.paths.length, plinths.length);
  for (const [index, path] of bridge.paths.entries()) {
    const label = bridge.name + " entrance " + (index + 1);
    const [a, b] = path;
    assert(bridgeBase(a.x, a.z, 0.6, true), label);
    if (ratna) {
      const [distance, height] = plinths[index];
      const f = (distance - 0.45) / Math.hypot(b.x - a.x, b.z - a.z);
      const ground = stairHeight(
        a.x + f * (b.x - a.x),
        a.z + f * (b.z - a.z),
        0,
      );
      assert(Math.abs(height - ground) < 0.035, label + " landing height");
    }
    let y = 0;
    const steps = [...path, ...path.slice(0, -1).reverse()];
    for (const [j, end] of steps.entries()) {
      if (!j) continue;
      const start = steps[j - 1];
      const dx = end.x - start.x,
        dz = end.z - start.z;
      const n = Math.ceil(Math.hypot(dx, dz) / 0.13);
      for (let k = 1; k <= n; k++) {
        const x = start.x + (dx * k) / n,
          z = start.z + (dz * k) / n;
        const next = stairHeight(x, z, y);
        assert(Math.abs(y - next) <= 0.32, label + " height jump");
        assert(
          Math.abs(next - (start.y + ((end.y - start.y) * k) / n)) < 0.035,
          label + " surface mismatch",
        );
        y = next;
      }
    }
    assert.equal(y, 0, label + " descent");
  }
  console.log(bridge.name, bridge.paths.length, "approaches passed");
}
