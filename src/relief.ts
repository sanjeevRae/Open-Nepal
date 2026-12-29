import * as T from "three";
let grid: Float32Array;
export async function loadRelief() {
  const r = await fetch("./relief.f32");
  grid = new Float32Array(await r.arrayBuffer());
  if (grid.length !== 676 ** 2) throw Error("Missing valley elevation");
}
export function elevation(x: number, z: number) {
  const a = T.MathUtils.clamp((x + 11000) / 40, 0, 674.999),
    b = T.MathUtils.clamp((z + 12000) / 40, 0, 674.999);
  const i = Math.floor(a) + 676 * Math.floor(b),
    u = a % 1,
    v = b % 1;
  return (
    (grid[i] * (1 - u) + grid[i + 1] * u) * (1 - v) +
    (grid[i + 676] * (1 - u) + grid[i + 677] * u) * v
  );
}
export function contour(mesh: T.Mesh) {
  const p = mesh.geometry.attributes.position;
  for (let i = 0; i < p.count; i++)
    p.setY(i, p.getY(i) + elevation(p.getX(i), p.getZ(i)));
  p.needsUpdate = true;
  mesh.geometry.computeBoundingSphere();
}
