import type { Body } from "./traffic";

export type Block = {
  a: number[];
  h?: number;
  x: number;
  z: number;
  X: number;
  Z: number;
};

// A little space for mirrors, body roll, projecting sills and the step between
// physics samples. Test the four sides, including the rear swing on a turn.
const standOff = 0.25;
export function overlapsWall(
  b: Body,
  blocks: Map<number, Set<Block>>,
  pad = standOff,
) {
  const c = Math.cos(b.yaw),
    s = Math.sin(b.yaw);
  const w = b.halfWidth + pad,
    l = b.halfLength + pad;
  const rx = Math.abs(c) * w + Math.abs(s) * l,
    rz = Math.abs(s) * w + Math.abs(c) * l;
  const left = b.x - rx,
    right = b.x + rx,
    top = b.z - rz,
    bottom = b.z + rz;
  for (let x = Math.floor(left / 32); x <= Math.floor(right / 32); x++)
    for (let z = Math.floor(top / 32); z <= Math.floor(bottom / 32); z++) {
      const cell = blocks.get(x * 4096 + z);
      if (!cell) continue;
      for (const wall of cell) {
        if (wall.X < left || wall.x > right || wall.Z < top || wall.z > bottom)
          continue;
        const a = wall.a;
        let dx = a[a.length - 2] - b.x,
          dz = a[a.length - 1] - b.z;
        let u = dx * c + dz * s,
          v = dz * c - dx * s;
        let inside = false;
        for (let i = 0; i < a.length; i += 2) {
          dx = a[i] - b.x;
          dz = a[i + 1] - b.z;
          const U = dx * c + dz * s,
            V = dz * c - dx * s;
          // The rectangle axes and the edge normal are the three possible
          // separating axes for a segment vs box. Works on concave lots too.
          if (
            Math.min(u, U) <= w &&
            Math.max(u, U) >= -w &&
            Math.min(v, V) <= l &&
            Math.max(v, V) >= -l &&
            Math.abs(u * V - v * U) <= w * Math.abs(V - v) + l * Math.abs(U - u)
          )
            return true;
          if (v > 0 !== V > 0 && u < ((U - u) * v) / (V - v)) inside = !inside;
          u = U;
          v = V;
        }
        if (inside) return true;
      }
    }
  return false;
}
