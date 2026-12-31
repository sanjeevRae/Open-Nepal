import { frieze, valance, offering } from "./ornament";
// Original exterior interpretations. Local dimensions are scaled onto the OSM rectangle.
import { G, box, ball, cyl, group, pi, rod } from "./art";
import { stone, lime, goldLeaf } from "./material";
import { masonry } from "./nepali";
import { flags } from "./street";
const timber = "#45231c",
  red = "#922e21",
  shadow = "#211914",
  gold = "#c58936";

function canopy(g: G, y: number, span: number, rise: number) {
  const roof = cyl(
    g,
    goldLeaf,
    0,
    y + rise / 2,
    0,
    span / Math.SQRT2,
    rise,
    0.34,
    4,
  );
  roof.rotation.y = pi / 4;
  box(g, timber, 0, y - 0.15, 0, span + 0.1, 0.32, span + 0.1);
  box(g, gold, 0, y + 0.035, 0, span + 0.14, 0.11, span + 0.14);
  for (let k = 0; k < 4; k++) {
    const wall = group(g, 0, y, 0, (k * pi) / 2);
    for (let j = -7; j <= 7; j++) {
      const a = (j * span) / 14;
      rod(
        wall,
        "#edd492",
        [a, 0.045, span / 2],
        [a * 0.34, rise + 0.04, span * 0.17],
        0.027,
      );
      if (j === 7) continue;
      cyl(wall, gold, a, -0.33, span / 2, 0.025, 0.36, 1, 6);
      cyl(wall, goldLeaf, a, -0.6, span / 2, 0.118, 0.21, 0.5, 8);
    }
    const r = span / 2;
    frieze(wall, -0.132, r + 0.061, span, 0.24);
    valance(wall, -0.26, r + 0.058, span, 0.305);
    rod(
      wall,
      gold,
      [r - 0.1, 0.04, r - 0.1],
      [r + 0.38, 0.49, r + 0.38],
      0.077,
    );
    ball(wall, gold, r + 0.38, 0.5, r + 0.38, 0.2, 0.22, 0.2);
  }
}
function spire(g: G, y: number) {
  for (let n = 0; n < 5; n++) {
    const d = 1.45 - 0.17 * n;
    ball(g, goldLeaf, 0, y + 0.31 + n * 0.51, 0, d, 0.7, d);
    cyl(g, gold, 0, y + 0.56 + n * 0.51, 0, d * 0.55, 0.16);
  }
  cyl(g, goldLeaf, 0, y + 3.01, 0, 0.32, 1.31, 0.02);
}
export function goldenTemple(g: G, monastery = false) {
  for (let n = 0; n < 6; n++)
    box(g, stone, 0, 0.122 + 0.24 * n, 0, 16 - n * 0.8, 0.25, 16 - n * 0.8);
  for (let k = 0; k < (monastery ? 3 : 2); k++) {
    const y = 1.44 + k * 6,
      r = 5.2 - k * 1.51;
    box(g, k === 0 ? masonry : timber, 0, y + 2.27, 0, r * 2, 4.56, r * 2);
    for (let j = 0; j < 4; j++) {
      const f = group(g, 0, y, 0, (j * pi) / 2);
      for (let s = -3; s <= 3; s++) {
        const x = (s * (r - 0.22)) / 3;
        if (!s) continue;
        box(f, timber, x, 2.1, r + 0.13, 0.27, 4.38, 0.35);
        for (const row of [0.17, 0.48, 3.54, 3.79])
          box(f, gold, x, row, r + 0.14, 0.33, 0.11, 0.41);
        rod(f, timber, [x, 2.83, r + 0.15], [x * 1.23, 4.41, r + 1.96], 0.113);
      }
      frieze(f, 4.15, r + 0.34, 2 * r, 0.36);
      if (!k)
        for (const sign of [-1, 1])
          offering(f, sign * r * 0.69, 0, r + 0.46, 0.94);
      const silver = monastery ? goldLeaf : "#d6c7ae";
      box(f, shadow, 0, 1.58, r + 0.074, r * 1.09, 3.12, 0.25);
      for (let i = -1; i <= 1; i++) {
        const x = i * r * 0.31;
        box(f, silver, x, 1.55, r + 0.23, r * 0.266, 2.98, 0.19);
        for (const h of [0.64, 1.54, 2.47]) {
          box(f, timber, x, h, r + 0.345, r * 0.208, 0.79, 0.058);
          box(f, silver, x, h, r + 0.387, r * 0.18, 0.7, 0.059);
          ball(f, gold, x, h, r + 0.443, 0.21, 0.26, 0.09);
        }
      }
      box(f, gold, 0, 3.19, r + 0.31, r * 1.12, 0.11, 0.13);
      for (let i = -5; i <= 5; i++)
        ball(
          f,
          goldLeaf,
          i * r * 0.105,
          3.3 + 0.58 * Math.cos(i * 0.29),
          r + 0.34,
          0.39,
          0.47,
          0.21,
        );
    }
    canopy(g, y + 4.46, 2 * r + 4.5, 2.25);
  }
  spire(g, monastery ? 20.08 : 14.08);
  // Rows of butter lamps and a pair of brass standards flank the entrance.
  for (const side of [-1, 1]) {
    const x = side * 4.8;
    cyl(g, stone, x, 1.51, 5.71, 0.46, 0.36, 0.78);
    cyl(g, gold, x, 2.81, 5.71, 0.093, 2.53, 0.68);
    for (const h of [1.84, 3.17, 3.95])
      cyl(g, goldLeaf, x, h, 5.71, 0.16, 0.13, 1.67);
    ball(g, gold, x, 4.21, 5.71, 0.32, 0.49, 0.32);
    for (let j = 0; j < 8; j++) {
      const X = side * (1.82 + j * 0.511);
      cyl(g, timber, X, 0.78, 7.31, 0.13, 0.16, 1.14, 8);
      cyl(g, goldLeaf, X, 0.927, 7.31, 0.072, 0.16, 2.18, 10);
    }
  }
  if (monastery) {
    for (const s of [-1, 1]) flags(g, [s * 9, 4.9, 8], [0, 19, 0], 0.35);
    for (const side of [-1, 1]) {
      const f = group(g, side * 6, 0, 0, (side * pi) / 2);
      box(f, timber, 0, 2.2, 0.24, 8.1, 1.83, 0.54);
      for (let k = -6; k <= 6; k++) {
        const x = k * 0.59;
        cyl(f, goldLeaf, x, 2.16, 0.63, 0.244, 0.85, 1, 12);
        for (const h of [1.81, 2.51])
          cyl(f, gold, x, h, 0.63, 0.26, 0.082, 1, 12);
      }
    }
  }
}
// A columned civic facade and the palace's broad projecting roof.
export function civic(g: G, palace: boolean) {
  const stonework = palace ? "#d39e79" : lime;
  const floors = palace ? 2 : 3;
  const width = palace ? 54 : 90;
  box(g, stonework, 0, floors * 2.1, 0, width, 4.2 * floors, 17);
  for (let side of [0, pi]) {
    const f = group(g, 0, 0, 0, side);
    for (let j = 0; j < floors; j++) {
      const y = j * 4.2;
      box(f, "#a69783", 0, y + 0.21, 8.61, width, 0.39, 0.47);
      box(f, lime, 0, y + 4.02, 8.8, width + 0.32, 0.37, 1.1);
      for (let x = 2 - width / 2; x < width / 2; x += 4) {
        box(f, shadow, x, y + 2.09, 8.6, 2.03, 2.93, 0.29);
        for (let k = -1; k <= 1; k++)
          box(f, "#32404c", x + k * 0.57, y + 2.12, 8.8, 0.48, 2.46, 0.094);
        box(f, stonework, x, y + 2.96, 8.89, 2.13, 0.092, 0.2);
        const X = x - 1.9;
        cyl(f, stonework, X, y + 2.1, 9.13, 0.27, 3.79, 0.92);
        for (const h of [0.31, 3.67])
          box(f, lime, X, y + h, 9.16, 0.74, 0.31, 0.74);
      }
    }
    for (let i = 0; i < 4; i++)
      box(f, stone, 0, 0.086 + i * 0.17, 10.7 - i * 0.49, 12, 0.18, 1);
  }
  if (palace) {
    box(g, red, 0, 8.7, 0, 56, 0.6, 20);
    const crown = group(g, 0, 8.86, 0);
    box(crown, timber, 0, 2.5, 0, 11, 5, 11);
    canopy(crown, 5, 19, 4);
    box(crown, red, 0, 10.5, 0, 6, 3, 6);
    canopy(crown, 12, 10, 2.85);
    spire(crown, 14.86);
  } else {
    box(g, "#645552", 0, 12.91, 0, 91, 0.64, 18);
    for (const x of [-37, 0, 37]) box(g, lime, x, 13.71, 0, 14, 1.15, 18);
  }
}
