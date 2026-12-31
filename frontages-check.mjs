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
  const file = id
    .split("_")
    .map((n) => Math.floor(n / 4))
    .join("_");
  if (!bundles.has(file)) bundles.set(file, map(file));
  const [roads, houses] = bundles.get(file)[id];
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
