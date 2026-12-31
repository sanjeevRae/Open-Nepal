// Verifies the shipped reference-derived layer without needing private images.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
const read = (p) => JSON.parse(readFileSync("src/" + p + ".json", "utf8"));
const map = (id) =>
  JSON.parse(gunzipSync(readFileSync("public/map/" + id + ".bin")));
const west = read("west"),
  patan = read("patan"),
  grid = read("grid");
const [tones, cells] = map("frontages");
const [survey] = map("detail");
const bundles = new Map();
const counts = {};
const shops = [];
function sourceCell(id) {
  const file = id
    .split("_")
    .map((n) => Math.floor(n / 4))
    .join("_");
  if (!bundles.has(file)) bundles.set(file, map(file));
  return bundles.get(file)[id];
}

const [profiles, lots] = map("streetscape");
assert.equal(Object.keys(profiles).length, 590);
assert.equal(Object.keys(tones).length, 688);
// V16 is the handoff between the second and third inventories.
// Check each row separately, including the Z to AA transition.
const rows = Array(32).fill(0);
for (const key of Object.keys(profiles)) {
  const i = Number(key);
  assert(tones[i]);
  if (i >= 687) rows[Math.floor(i / 32)]++;
}
assert.deepEqual(rows.slice(21), [17, 30, 29, 24, 28, 26, 26, 27, 25, 27, 26]);
for (const i of [687, 817, 850, 1023]) assert(profiles[i]);
for (const i of [832, 919]) assert.equal(profiles[i], undefined);
for (const [index, sample] of Object.entries(profiles)) {
  assert(grid.tiles[index] && sample.length === 8);
  assert(
    [sample[0], sample[1], sample[5]].every((c) => /^#[0-9a-f]{6}$/.test(c)),
  );
  assert(
    sample
      .slice(2, 5)
      .concat(sample.slice(6))
      .every((i) => Number.isInteger(i) && i >= 0 && i <= 100),
  );
}
let fronts = 0,
  tips = 0;
for (const [id, [faces, ends]] of Object.entries(lots)) {
  const [roads, houses] = sourceCell(id);
  assert(Object.keys(faces).length <= 18);
  for (const [index, [edge, clearance]] of Object.entries(faces)) {
    assert(
      Number.isInteger(edge) && edge >= 0 && edge * 2 < houses[index].length,
    );
    assert(!cells[id]?.shops?.[index] && clearance >= 1 && clearance <= 11);
    fronts++;
  }
  assert.equal(new Set(ends).size, ends.length);
  for (const end of ends) {
    const ix = Math.floor(end / 2);
    const tags = survey[id]?.[0]?.[ix];
    const width = tags?.[0] / 10 || roads[ix][0];
    assert(Number.isInteger(end) && !tags?.[4] && width >= 2.5 && width <= 7);
    tips++;
  }
}
console.log(
  Object.keys(lots).length,
  "street cells",
  fronts,
  "candidate walls",
  tips,
  "lane ends",
);
assert.equal(fronts, 28002);
assert.equal(tips, 6093);
for (const index in tones) {
  const record = tones[index];
  assert(grid.tiles[index] && record.length === 3);
  assert(record.every((x) => Number.isInteger(x) && x >= 0 && x <= 100));
}
for (const [id, props] of Object.entries(cells)) {
  assert(
    !(id in west.cells || id in patan),
    "Overlapping authored street in " + id,
  );
  for (const [kind, items] of Object.entries(props))
    counts[kind] = (counts[kind] ?? 0) + Object.keys(items).length;
  const [roads, houses] = sourceCell(id);
  for (const ix of props.street ?? []) {
    const [, x, z, u, v] = roads[ix];
    assert(!survey[id]?.[0]?.[ix]?.[4], "Sidewalk on bridge");
    for (const [side, a, b] of props.pavement[ix]) {
      assert(
        Math.abs(side) === 1 &&
          a >= 0 &&
          b > a &&
          b <= Math.hypot(x - u, z - v) / 2 + 0.001,
        id + " pavement",
      );
    }
  }
  for (const [ix, [x, z, yaw, w, depth]] of Object.entries(props.shops ?? {})) {
    const ring = houses[ix];
    let valid = false;
    for (let j = 0; j < ring.length; j += 2) {
      const dx = ring[j] / 2 - x,
        dz = ring[j + 1] / 2 - z;
      if (
        Math.abs(dx * Math.sin(yaw) + dz * Math.cos(yaw)) < 0.012 &&
        Math.abs(Math.hypot(dx, dz) - w / 2) < 0.002
      )
        valid = true;
    }
    assert(valid && depth > 0.4 && depth < 1.3, id + " shop " + ix);
    shops.push([x, z]);
  }
  for (const kind of ["poles", "trees", "rails", "scooters"]) {
    for (const [x, z] of props[kind] ?? [])
      assert(
        !grid.tiles.some(([a, b]) => (a - x) ** 2 + (b - z) ** 2 < 64),
        id + " " + kind + " spawn clearance",
      );
  }
}
for (const [name, x, z] of [
  ["Swayambhunath", -2919, -1654],
  ["Buddha Park", -3531, -1779],
  ["Boudha", 4142, -2376],
  ["Pashupatinath", 2826, -1160],
  west.stops[2],
  west.stops[9],
  ["Krishna Mandir", 490, 2923],
  ["Kasthamandap", -1401, -443],
  ["Dharahara", -771, -60],
  ["Nyatapola", 10784, 3168],
]) {
  const near = shops.filter(([a, b]) => Math.hypot(a - x, b - z) < 300);
  assert(near.length > 0, "Missing nearby street detail at " + name);
  console.log(name, near.length, "nearby frontages");
}
console.log(
  Object.keys(tones).length,
  "district palettes",
  Object.keys(cells).length,
  "cells",
  counts,
);

assert.equal(counts.shops, 10807);
assert.equal(counts.street, 12937);
assert.equal(counts.scooters, 1718);

// AF32 used to disappear under grass from a kilometre-wide polygon.
// Check the global lattice and make sure the compressed bands still cover it.
const meadowRows = map("meadows");
for (const [row, edges] of Object.entries(meadowRows)) {
  assert(Math.abs(+row) <= 550 && edges.length % 2 === 0);
  assert(
    edges.every(
      (n, i) =>
        Number.isInteger(n) &&
        n >= -550 &&
        n <= 551 &&
        (!i || n > edges[i - 1]),
    ),
  );
}
assert(
  meadowRows[547].some(
    (a, i, row) => i % 2 === 0 && a <= 550 && row[i + 1] > 550,
  ),
);
// AD20 has a bend directly in front of the arrival. Keep the building
// outside both carriageways and their footways.
const corner = cells["4_19"].setbacks[53];
const [roads] = sourceCell("4_19");
assert.equal(corner.length, 8);
for (const i of [57, 58]) {
  const [, a, b, c, d] = roads[i];
  const u = c - a,
    v = d - b;
  const width = survey["4_19"][0][i][0] / 10;
  for (let j = 0; j < corner.length; j += 2) {
    const x = corner[j] * 2 - a,
      z = corner[j + 1] * 2 - b;
    const t = Math.max(0, Math.min(1, (x * u + z * v) / (u * u + v * v)));
    assert(Math.hypot(x - u * t, z - v * t) / 2 >= width / 2 + 1.19);
  }
}
