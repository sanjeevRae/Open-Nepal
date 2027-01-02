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
export function elevation(x: number, z: number) {
  // Keep hand-authored walks, plazas and missions on their original grade.
  const blend = T.MathUtils.smoothstep(
    Math.max(Math.abs(x), Math.abs(z)),
    4350,
    5350,
  );
  return blend && grid ? blend * sample(x, z) : 0;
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
export function contour(mesh: T.Mesh) {
  const p = mesh.geometry.attributes.position;
  for (let i = 0; i < p.count; i++)
    p.setY(i, p.getY(i) + elevation(p.getX(i), p.getZ(i)));
  p.needsUpdate = true;
  mesh.geometry.computeBoundingSphere();
}
