// Narayanhiti. Both scans use the same north axis after turning the
// palace's -X gate towards the garden. Dimensions here are in metres.
import * as T from "three";
import { box, group, bake } from "./art";
import { stone, lime, goldLeaf } from "./material";

import { garden, palaceYaw } from "./palaceSite";
export { garden, palaceYaw } from "./palaceSite";
const c = Math.cos(palaceYaw),
  s = Math.sin(palaceYaw);

// The scan's front flight, landing and upper terrace have different
// slopes. The return flight ends before the east-west path.
export function gardenSteps(x: number, z: number) {
  const dx = x - garden.x,
    dz = z - garden.z;
  if (Math.abs(dx) > 10 || dz > -12 || dz < -36) return 0;
  const u = dx * c - dz * s,
    v = dz * c + dx * s;
  if (u < 0.58 || u > 4.9 || v > -15.25 || v < -34.1) return 0;
  if (v > -19.5) return ((-15.25 - v) * 1.74) / 4.25;
  if (v > -22.25) return 1.74;
  if (v > -23.25) return 1.74 + (-22.25 - v) * 0.47;
  if (v > -30.5) return 2.21;
  return ((34.1 + v) * 2.21) / 3.6;
}

// The paths, side exits and inner court stay open even while streaming.
export function palaceHit(x: number, z: number, r: number) {
  if (Math.abs(x + 193) > 54 || Math.abs(z + 1620) > 83) return false;
  const court = z < -1625;
  const dx = x - (court ? -188.65 : garden.x),
    dz = z - (court ? -1654.1 : garden.z);
  const u = dx * c - dz * s,
    v = dz * c + dx * s;
  const rect = (l: number, h: number, a: number, b: number) =>
    u > l - r && u < h + r && v > a - r && v < b + r;
  if (court) {
    return (
      rect(-35, -34, -19, 19) ||
      rect(33.7, 35, -19, 19) ||
      rect(-35, 35, -19, -18) ||
      rect(-35, -3.05, 17.7, 19.1) ||
      rect(2.15, 35, 17.7, 19.1) ||
      rect(4.6, 18.1, 17, 19.7) ||
      // The four wings surround an open court. The gateway through the
      // south wing aligns with the mapped footpath from the south.
      rect(-21.8, 27.2, -15.8, -8.1) ||
      rect(-21.8, -11.4, -9, 6) ||
      rect(-20.6, -14.6, -21, -14) ||
      rect(8.7, 17.3, -14, 6) ||
      rect(-21.8, -3.05, 1, 6.5) ||
      rect(1.15, 17.3, 1, 6.5)
    );
  }
  return (
    rect(-37.4, -35.9, -28, 26) ||
    rect(35.9, 37.4, -28, 26) ||
    rect(-37, -3.1, 24.1, 26) ||
    rect(3.1, 37, 24.1, 26) ||
    rect(-37, -24, -26, -23.7) ||
    rect(29, 37, -26, -23.7) ||
    rect(-19, 0.58, -30.5, -21.6) ||
    rect(4.9, 24, -30.5, -21.6) ||
    rect(-1, 0.58, -22, -15) ||
    rect(4.9, 6, -22, -15) ||
    Math.hypot(u - 2.55, v + 12) < 2.77 + r ||
    Math.hypot(u + 20.3, v + 6.45) < 2.9 + r ||
    Math.hypot(u - 27.5, v + 6.45) < 2.9 + r ||
    Math.hypot(u + 19.8, v - 11.7) < 3.55 + r
  );
}

let tunnel: T.Group | undefined, stairs: T.Group | undefined;
export function gardenPaths(root: T.Group) {
  if (stairs) {
    root.add(stairs);
    return;
  }
  const g = group(root);
  g.scale.set(1 / root.scale.x, 1 / root.scale.y, 1 / root.scale.z);
  g.position.y = 0.3 / root.scale.y;
  for (let i = 0; i < 12; i++) {
    const h = (2.28 * (12 - i)) / 12;
    box(g, stone, 2.74, h / 2, -30.65 - 0.3 * i, 4.4, h, 0.305);
  }
  for (const u of [-21.5, 26.5]) box(g, stone, u, 0.032, -26, 5, 0.105, 10.2);
  box(g, stone, 0, 0.02, 34.3, 6, 0.06, 7.65);
  bake(g);
  stairs = g;
}
// Line the opening cut by tools/palace-paths.mjs. A recessed ceiling
// keeps the chase camera below the roof.
export function arcade(root: T.Group) {
  if (tunnel) {
    root.add(tunnel);
    return;
  }
  const base = group(root, 0, 0, 0, -Math.PI / 2);
  base.scale.set(1 / root.scale.z, 1 / root.scale.y, 1 / root.scale.x);
  base.position.y = 0.3 / root.scale.y;
  const g = group(base, -0.95, 0, 3.8);
  box(g, stone, 0, 0.03, 0, 4.55, 0.105, 10.5);
  box(g, "#502d20", 0, 4.51, 0, 4.66, 0.21, 9.2);
  for (const side of [-1, 1]) {
    box(g, lime, side * 2.25, 2.23, 0, 0.28, 4.49, 9.25);
    box(g, stone, side * 2.14, 0.39, 0, 0.21, 0.78, 9.26);
    for (const t of [-4.5, -1.5, 1.5, 4.5]) {
      box(g, "#703820", side * 2.06, 2.25, t, 0.27, 4.48, 0.29);
      box(g, goldLeaf, side * 2.06, 3.86, t, 0.36, 0.105, 0.36);
    }
    box(g, "#582f22", 0, 4.28, side * 4.5, 4.73, 0.41, 0.35);
    box(g, goldLeaf, 0, 4.21, side * 4.51, 4.75, 0.08, 0.37);
  }
  bake(g);
  tunnel = base;
}
