import {
  arrivals,
  pinOffset,
  precinctSpan,
  trails,
  holyGround,
  precinctHit,
  bridges,
  areas,
} from "./src/precinct.ts";
import assert from "node:assert/strict";
assert.equal(arrivals.length, 12);
for (const [name, x, z] of arrivals) assert(!precinctHit(x, z, 0), name);
assert.equal(areas.length, 12);
assert.equal(bridges.length, 3);
assert(precinctHit(2820.5, -1061.5, 0), "No walking across open water");
assert(precinctHit(areas[1].x, areas[1].z, 0), "Respect the sanctuary");
for (const b of bridges) {
  for (let i = -b.half; i <= b.half; i += 0.125) {
    const x = b.x + i * b.c,
      z = b.z - i * b.s;
    assert(!precinctHit(x, z, 0.28), "Open bridge");
    assert(
      Math.abs(
        holyGround(x, z) - b.h * Math.min(1, (b.half - Math.abs(i)) / 9),
      ) < 0.001,
      "Deck height",
    );
  }
  for (const sign of [-1, 1])
    assert(
      precinctHit(b.x + b.s * b.r * sign, b.z + b.c * b.r * sign, 0),
      "Solid rail",
    );
}
for (const [i, line] of trails.entries()) {
  let len = 0,
    prev = holyGround(...line[0]),
    worst = 0,
    peak = prev;
  for (let j = 1; j < line.length; j++) {
    const [x, z] = line[j - 1],
      dx = line[j][0] - x,
      dz = line[j][1] - z,
      d = Math.hypot(dx, dz);
    len += d;
    const n = Math.ceil(d / 0.12);
    for (let k = 1; k <= n; k++) {
      const a = x + (dx * k) / n,
        b = z + (dz * k) / n,
        y = holyGround(a, b);
      assert(!precinctHit(a, b, 0), "Obstructed trail " + i + " at " + [a, b]);
      assert(Math.abs(y - prev) < 0.24, "Height discontinuity at " + [a, b]);
      worst = Math.max(worst, Math.abs(y - prev));
      prev = y;
      peak = Math.max(peak, y);
    }
  }
  console.log(
    i,
    Math.round(len) + " m",
    peak.toFixed(2),
    "peak",
    worst.toFixed(3),
    "step",
  );
}

// Keep neighbouring stops distinct at the detailed map and radar scales.
for (const big of [true, false]) {
  const scale = big ? 880 / precinctSpan : 0.61;
  const pts = arrivals.map(([, x, z], i) => {
    const [dx, dz] = pinOffset(i + 1, big);
    return [x * scale + dx, z * scale + dz];
  });
  for (const [i, [x, z]] of pts.entries())
    for (const [a, b] of pts.slice(i + 1)) {
      assert(Math.hypot(x - a, z - b) > 36, "Overlapping stop markers");
    }
}
