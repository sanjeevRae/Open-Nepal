import { BufferGeometry, BufferAttribute } from "three";
// @ts-expect-error Three bundles the WASM simplifier without declarations.
import { MeshoptSimplifier } from "three/addons/libs/meshopt_simplifier.module.js";
export const readySimplifier = MeshoptSimplifier.ready;

// Keep one set of attributes, including skin weights and texture coordinates,
// and a much smaller triangle index for distant copies of the same scan.
export function distantGeometry(geo: BufferGeometry, triangles: number) {
  const p = geo.attributes.position,
    ids = geo.index!;
  const xyz = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    xyz[i * 3] = p.getX(i);
    xyz[i * 3 + 1] = p.getY(i);
    xyz[i * 3 + 2] = p.getZ(i);
  }
  const [lod] = MeshoptSimplifier.simplify(
    ids.array,
    xyz,
    3,
    Math.min(ids.count, triangles * 3),
    0.032,
    ["Permissive"],
  );
  const far = new BufferGeometry();
  for (const [k, attr] of Object.entries(geo.attributes))
    far.setAttribute(k, attr);
  far.setIndex(new BufferAttribute(lod, 1));
  geo.addEventListener("dispose", () => far.dispose());
  return far;
}

// Join coincident UV seams as well as shared triangle indices. A cut just
// below the sleeves isolates forearms without also moving the hips.
export function meshIslands(geometry: BufferGeometry, cut = Infinity) {
  const p = geometry.attributes.position;
  const root = Uint32Array.from({ length: p.count }, (_, i) => i);
  function find(i: number) {
    while (root[i] !== i) {
      root[i] = root[root[i]];
      i = root[i];
    }
    return i;
  }
  const same = new Map<string, number>();
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) > cut) continue;
    const key = p.getX(i) + "," + p.getY(i) + "," + p.getZ(i);
    const start = same.get(key);
    if (start === undefined) same.set(key, i);
    else root[i] = start;
  }
  const ids = geometry.index!.array;
  for (let j = 0; j < ids.length; j += 3) {
    const a = ids[j],
      b = ids[j + 1],
      c = ids[j + 2];
    if (Math.max(p.getY(a), p.getY(b), p.getY(c)) > cut) continue;
    root[find(b)] = find(a);
    root[find(c)] = find(a);
  }
  return root.map((_, i) => find(i));
}
