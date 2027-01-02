import { surfaceAt } from "./landscape";
import * as T from "three";

const size = 676,
  spacing = 40,
  compression = 0.48;
let grid: Float32Array;
export async function loadRelief() {
  const r = await fetch("./relief.f32?v=terrarium13");
  if (!r.ok) throw Error("Could not load Tilezen terrain");
  grid = new Float32Array(await r.arrayBuffer());
  if (grid.length !== size ** 2) throw Error("Missing valley elevation");
}
function sample(x: number, z: number) {
  const a = T.MathUtils.clamp((x + 11000) / spacing, 0, size - 1.001),
    b = T.MathUtils.clamp((z + 12000) / spacing, 0, size - 1.001);
  const i = Math.floor(a) + size * Math.floor(b),
    u = a % 1,
    v = b % 1;
  return (
    (grid[i] * (1 - u) + grid[i + 1] * u) * (1 - v) +
    (grid[i + size] * (1 - u) + grid[i + size + 1] * u) * v
  );
}
// The atlas uses the smoothed survey elevation, before gameplay levelling.
export function altitude(x: number, z: number) {
  return Math.round(1300 + sample(x, z) / compression);
}
// Hand-made places stand on level ground. Each pad is a rectangle with
// rounded corners. Its rim eases back to the surveyed slope.
export type Pad = {
  x: number;
  z: number;
  halfWidth: number;
  halfDepth: number;
  yaw: number;
  radius: number;
  level?: number;
  rim?: number;
};
type Level = Required<Pad> & { c: number; s: number; reach: number };
// Ground height is shared by the drawn field, roads, actors and collisions.
// All of them read the same 10 m lattice, split along the same diagonal.
const step = 10,
  cells = 32;
const lattice = new Map<number, Float32Array>();
const levels = new Map<number, Level[]>();
const survey = (x: number, z: number) => sample(x, z) / compression;
function outside(p: Level, x: number, z: number) {
  const dx = x - p.x,
    dz = z - p.z;
  const u = Math.abs(dx * p.c - dz * p.s) - p.halfWidth,
    v = Math.abs(dx * p.s + dz * p.c) - p.halfDepth;
  return Math.hypot(Math.max(0, u), Math.max(0, v)) - p.radius;
}
const bucket = (x: number, z: number) =>
  (Math.floor(x / 320) + 512) * 1024 + Math.floor(z / 320) + 512;
export function setPads(pads: Pad[]) {
  lattice.clear();
  levels.clear();
  // Neighbours that touch share one level, so a square never has a step.
  const group = pads.map((_, i) => i);
  const root = (i: number): number =>
    group[i] === i ? i : (group[i] = root(group[i]));
  const size = (p: Pad) => Math.hypot(p.halfWidth, p.halfDepth) + p.radius;
  const fixed = (p: Pad) => p.level !== undefined;
  for (let i = 0; i < pads.length; i++)
    for (let j = 0; j < i; j++) {
      const a = pads[i],
        b = pads[j];
      if (Math.hypot(a.x - b.x, a.z - b.z) < size(a) + size(b) + 18)
        group[root(i)] = root(j);
    }
  const height = new Map<number, [number, number]>();
  pads.forEach((p, i) => {
    const r = root(i),
      total = height.get(r) ?? [0, 0];
    const weight = size(p) ** 2 * (fixed(p) ? 1e6 : 1);
    total[0] += weight * (p.level ?? survey(p.x, p.z));
    total[1] += weight;
    height.set(r, total);
  });
  pads.forEach((p, i) => {
    const [sum, weight] = height.get(root(i))!;
    const level = sum / weight;
    let drop = 0;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4,
        r = size(p) + 15;
      drop = Math.max(
        drop,
        Math.abs(
          survey(p.x + r * Math.cos(a), p.z + r * Math.sin(a)) - level,
        ),
      );
    }
    const rim = p.rim ?? T.MathUtils.clamp(drop * 17, 40, 190);
    const q: Level = {
      ...p,
      level,
      rim,
      c: Math.cos(p.yaw),
      s: Math.sin(p.yaw),
      reach: size(p) + 15 + rim,
    };
    for (let x = q.x - q.reach - 320; x < q.x + q.reach + 320; x += 320)
      for (let z = q.z - q.reach - 320; z < q.z + q.reach + 320; z += 320) {
        const key = bucket(x, z);
        if (!levels.has(key)) levels.set(key, []);
        if (!levels.get(key)!.includes(q)) levels.get(key)!.push(q);
      }
  });
}
function node(x: number, z: number) {
  const h = survey(x, z);
  let sum = 0,
    weight = 0,
    full = 0;
  for (const p of levels.get(bucket(x, z)) ?? []) {
    // One lattice diagonal of margin keeps the whole pad level.
    const d = outside(p, x, z) - 15;
    if (d >= p.rim) continue;
    const w = 1 - T.MathUtils.smoothstep(d, 0, p.rim);
    const pull = w / (1.00001 - w);
    sum += p.level * pull;
    weight += pull;
    full = Math.max(full, w);
  }
  return weight ? h + (sum / weight - h) * full : h;
}
function corner(i: number, j: number) {
  const a = Math.floor(i / cells),
    b = Math.floor(j / cells);
  const key = (a + 512) * 1024 + b + 512;
  let block = lattice.get(key);
  if (!block) {
    if (lattice.size > 900) lattice.delete(lattice.keys().next().value!);
    lattice.set(key, (block = new Float32Array(cells * cells).fill(NaN)));
  }
  const k = (i - a * cells) * cells + j - b * cells;
  let h = block[k];
  if (h !== h) h = block[k] = node(i * step, j * step);
  return h;
}
// Metres above 1300 m. Horizontal and vertical scales are both 1:1.
export function elevation(x: number, z: number) {
  if (!grid) return 0;
  const a = x / step,
    b = z / step,
    i = Math.floor(a),
    j = Math.floor(b),
    u = a - i,
    v = b - j;
  const B = corner(i, j + 1),
    D = corner(i + 1, j);
  if (u + v < 1) {
    const A = corner(i, j);
    return A + u * (D - A) + v * (B - A);
  }
  const C = corner(i + 1, j + 1);
  return C + (1 - u) * (B - C) + (1 - v) * (D - C);
}

// Bake relief once into the navigation atlas. Finite differences in real
// metres give a fixed northwest light even when the minimap turns.
export function shadeTerrain(ctx: CanvasRenderingContext2D) {
  if (!grid) return;
  const surface = document.createElement("canvas");
  surface.width = surface.height = size;
  const g = surface.getContext("2d")!;
  const image = g.createImageData(size, size);
  for (let z = 1; z < size - 1; z++) {
    for (let x = 1; x < size - 1; x++) {
      const i = x + z * size;
      const dx = (grid[i + 1] - grid[i - 1]) / (2 * spacing * compression);
      const dz =
        (grid[i + size] - grid[i - size]) / (2 * spacing * compression);
      const light = (0.54 * dx + 0.54 * dz + 0.65) / Math.hypot(1, dx, dz);
      const hill = T.MathUtils.clamp(grid[i] / 140, 0, 1);
      const v = 20 * (light - 0.65);
      const kind = surfaceAt(x * spacing - 11000, z * spacing - 12000) >> 5;
      const woods = +(kind === 1),
        fields = +(kind === 2),
        water = +(kind === 5);
      image.data[4 * i] =
        37 + v + 2 * hill - woods * 9 + fields * 14 - water * 11;
      image.data[4 * i + 1] =
        41 + v + 13 * hill + woods * 10 + fields * 7 + water * 13;
      image.data[4 * i + 2] = 39 + v + 6 * hill - fields * 5 + water * 28;
      image.data[4 * i + 3] = 255;
    }
  }
  g.putImageData(image, 0, 0);
  ctx.save();
  ctx.clip();
  ctx.drawImage(
    surface,
    -11000 - spacing / 2,
    -12000 - spacing / 2,
    size * spacing,
    size * spacing,
  );
  ctx.restore();
}
// A road quad can span several facets of the ground. Cut it along the
// lattice only where the facets really fold, so flat areas stay cheap.
const fold = 0.014;
function strays(p: number[], q: number[]) {
  const dx = q[0] - p[0],
    dz = q[2] - p[2],
    n = Math.ceil(Math.hypot(dx, dz) / 5);
  if (n < 2) return false;
  const h = elevation(p[0], p[2]),
    H = elevation(q[0], q[2]);
  for (let i = 1; i < n; i++) {
    const t = i / n;
    if (
      Math.abs(elevation(p[0] + dx * t, p[2] + dz * t) - h - (H - h) * t) > fold
    )
      return true;
  }
  return false;
}
const fits = (ring: number[][]) =>
  !ring.some(
    (p, i) =>
      strays(p, ring[(i + 1) % ring.length]) ||
      (i > 1 && i < ring.length - 1 && strays(ring[0], p)),
  );
// Three families of lattice lines: constant x, constant z, and diagonals.
const across = [
  (p: number[]) => p[0] / step,
  (p: number[]) => p[2] / step,
  (p: number[]) => (p[0] + p[2]) / step,
];
// Lay flat-authored triangles on the ground. Rows are x, y, z followed by
// any other values that interpolate along with the position.
export function drape(rows: number[][], index: number[]) {
  const out: number[] = [];
  function lay(ids: number[]) {
    const ring = ids.map((i) => rows[i]);
    let best = 0,
      line = 0,
      axis = across[0];
    if (!fits(ring))
      for (const f of across) {
        const v = ring.map(f),
          lo = Math.ceil(Math.min(...v) + 0.01),
          hi = Math.floor(Math.max(...v) - 0.01);
        if (hi - lo + 1 > best) {
          best = hi - lo + 1;
          line = Math.floor((lo + hi) / 2);
          axis = f;
        }
      }
    if (!best) {
      for (let i = 2; i < ids.length; i++) out.push(ids[0], ids[i - 1], ids[i]);
      return;
    }
    const below: number[] = [],
      above: number[] = [];
    ids.forEach((id, i) => {
      const next = ids[(i + 1) % ids.length];
      const d = axis(rows[id]) - line,
        e = axis(rows[next]) - line;
      if (d <= 0) below.push(id);
      if (d >= 0) above.push(id);
      if (d * e >= 0) return;
      const t = d / (d - e),
        to = rows[next];
      const cut = rows.push(rows[id].map((v, k) => v + (to[k] - v) * t)) - 1;
      below.push(cut);
      above.push(cut);
    });
    if (below.length > 2) lay(below);
    if (above.length > 2) lay(above);
  }
  for (let i = 0; i < index.length; i += 3)
    lay([index[i], index[i + 1], index[i + 2]]);
  return out;
}
