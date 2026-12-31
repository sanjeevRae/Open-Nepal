import { box, group, rod, type G } from "./art";

// The packed footbridge runs from (4399.5, 2810.5) to (4397, 2842.5).
// The four approach footways run along the outer pavements. Dimensions
// above ground are estimates. Keep both highway carriageways at grade.
const cx = 4398.25,
  cz = 2826.5,
  length = Math.hypot(2.5, 32);
const half = length / 2,
  yaw = Math.atan2(-2.5, 32);
const rise = 6,
  run = 10.8,
  landing = 1.5,
  steps = 36;
const steel = "#324f58",
  edge = "#d89d43",
  slab = "#a39c8f";
export function crossing(g: G) {
  const root = group(g, cx, 0, cz, yaw);
  box(root, slab, 0, rise - 0.1, 0, 3, 0.2, length + 2);
  for (const side of [-1, 1]) {
    const x = side * 1.39;
    box(root, steel, x, rise - 0.38, 0, 0.18, 0.53, length + 1.9);
    box(root, edge, x, rise - 0.26, 0, 0.2, 0.09, length + 2);
    for (const h of [0.24, 0.64, 1.11])
      box(root, steel, x, rise + h, 0, 0.065, 0.07, length - 2);
    for (let n = 0; n <= 21; n++)
      box(
        root,
        steel,
        x,
        rise + 0.55,
        (length - 2) * (n / 21 - 0.5),
        0.064,
        1.13,
        0.064,
      );
    const z = half * side;
    box(root, slab, 0, (rise - 0.6) / 2, z, 0.95, rise - 0.6, 1.04);
    box(root, steel, 0, rise - 0.48, z, 3.1, 0.59, 1.33);
    for (const h of [0.3, 0.72, 1.11])
      box(root, steel, 0, rise + h, z + side, 3, 0.07, 0.07);
    for (const s of [-1, 1]) {
      const step = run / steps;
      for (let i = 0; i < steps; i++)
        box(
          root,
          slab,
          s * (landing + (i + 0.5) * step),
          rise * (1 - (i + 0.5) / steps),
          z,
          step + 0.012,
          rise / steps + 0.015,
          2,
        );
      for (const e of [-1, 1]) {
        const Z = z + e * 0.95;
        const rail = (k: number, h: number) => [
          s * (landing + run * k),
          rise * (1 - k) + h,
          Z,
        ];
        for (const h of [-0.16, 0.58, 1.1])
          rod(root, steel, rail(0, h), rail(1, h), h < 0 ? 0.14 : 0.045, 1, 6);
        for (let i = 0; i <= 9; i++) {
          const [x, y] = rail(i / 9, 0);
          box(root, steel, x, y + 0.49, Z, 0.07, 1.25, 0.07);
        }
      }
      box(
        root,
        steel,
        s * (landing + run / 2),
        rise / 4,
        z,
        0.34,
        rise / 2,
        0.55,
      );
    }
  }
}

// Follow a stair only from its foot or from the deck. Crossing below the
// bridge must leave the player at road level, even when jumping.
export function crossingHeight(x: number, z: number, previous: number) {
  const a = x - cx,
    b = z - cz;
  if (Math.abs(a) > 16 || Math.abs(b) > 20) return 0;
  const across = Math.abs((a * 32 + b * 2.5) / length),
    along = Math.abs((b * 32 - a * 2.5) / length);
  const height =
    across <= landing && along <= half + 1
      ? rise
      : Math.abs(along - half) <= 1
        ? Math.max(0, rise * (1 - (across - landing) / run))
        : 0;
  if (previous === 0 && height > 0.28) return 0;
  return Math.min(height, rise);
}
