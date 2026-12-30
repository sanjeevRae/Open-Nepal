// Validate a closed OSM circuit using the runtime steering and turning limits.
// This is a fixed-step physics test. Live traffic and renderer are tested separately.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { Drive } from "./src/motion.ts";
const path = JSON.parse(readFileSync("qa-output/grid/ring.json"));
const lengths = [0];
for (let n = 1; n < path.length; n++) {
  const [x, z] = path[n],
    [a, b] = path[n - 1];
  lengths.push(lengths.at(-1) + Math.hypot(x - a, z - b));
}
const total = lengths.at(-1);
assert.deepEqual(path[0], path.at(-1));
assert(total > 27000 && total < 28000);
function get(s) {
  const d = (s + total) % total;
  let lo = 0,
    hi = path.length - 1;
  while (hi - lo > 1) {
    const mid = (hi + lo) >> 1;
    if (lengths[mid] <= d) lo = mid;
    else hi = mid;
  }
  const [a, b] = path[lo],
    [c, e] = path[hi],
    r = (d - lengths[lo]) / (lengths[hi] - lengths[lo]);
  return [a + (c - a) * r, b + (e - b) * r];
}
for (const car of [true, false]) {
  const samples = [];
  const drive = new Drive(),
    dt = 1 / 60,
    speed = 4;
  let [x, z] = path[0],
    yaw = Math.atan2(get(4)[0] - x, z - get(4)[1]);
  let worst;
  let s = 0,
    steer = 0,
    peak = 0,
    frames = 0;
  for (; s < total - 0.1 && frames < 500000; frames++) {
    const [a, b] = get(s + 4);
    const delta = Math.atan2(a - x, z - b) - yaw;
    const turn = Math.atan(
      (2 * (car ? 2.62 : 1.63) * Math.sin(delta)) / Math.hypot(a - x, b - z),
    );
    const control = Math.max(
      -1,
      Math.min(1, (turn * (1 + 0.024 * speed)) / (car ? 0.57 : 0.44)),
    );
    steer += (control - steer) * (1 - Math.exp(-dt * 10));
    yaw += drive.update(dt, speed, speed, steer, car, false);
    x += Math.sin(yaw) * speed * dt;
    z -= Math.cos(yaw) * speed * dt;
    if (frames % 6 === 0) samples.push([x * 2, z * 2]);
    let best = Infinity,
      p = s;
    for (let i = -1; i <= 6; i++) {
      const at = s + i * 0.05,
        [cx, cz] = get(at),
        error = Math.hypot(cx - x, cz - z);
      if (error < best) {
        best = error;
        p = at;
      }
    }
    s = p;
    if (best > peak) worst = [s, x, z];
    peak = Math.max(peak, best);
  }
  console.log(car ? "car" : "bike", {
    total,
    progress: s,
    worst,
    peak,
    frames,
  });
  writeFileSync(
    "qa-output/grid/" + (car ? "car" : "bike") + ".json",
    JSON.stringify(samples),
  );
  assert(s >= total - 0.1 && peak + (car ? 1 : 0.4) < 8);
}
