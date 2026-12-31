import * as T from "three";
import { frieze, valance, offering, jaali } from "./ornament";
// Original exterior interpretations. Local dimensions are scaled onto the OSM rectangle.
import { G, panel, put, box, ball, cyl, group, pi, rod } from "./art";
import { texture, stone, lime, goldLeaf } from "./material";
import { masonry } from "./nepali";
import { flags } from "./street";
const timber = "#45231c",
  red = "#922e21",
  shadow = "#211914",
  gold = "#c58936";

const trimWood = "#793c20";
const silverwork = new T.MeshPhongMaterial({
  map: texture("hammered"),
  color: 0xd4e1ff,
  shininess: 48,
  specular: 0xa5aeb7,
});
const gildedRoof = new T.MeshPhongMaterial({
  map: texture("hammered", 5, 1),
  bumpMap: goldLeaf.map,
  bumpScale: 0.036,
  color: 0xffdc83,
  specular: 0xc48b39,
  shininess: 31,
  side: T.DoubleSide,
});
const bronzeMetal = new T.MeshPhongMaterial({
  map: texture("hammered", 2, 2),
  color: 0xa27048,
  specular: 0x83532e,
  shininess: 28,
  side: T.DoubleSide,
});
// Section from the inner lip through the skirt and shoulder to the crown.
const casting = new T.LatheGeometry(
  [
    [0.62, 0.015],
    [0.72, 0],
    [0.76, 0.065],
    [0.74, 0.13],
    [0.65, 0.16],
    [0.572, 0.35],
    [0.478, 0.934],
    [0.44, 1.04],
    [0.29, 1.143],
    [0.137, 1.172],
    [0.136, 1.26],
    [0.001, 1.26],
  ].map(([x, y]) => new T.Vector2(x, y)),
  28,
);
export function talejuBell(g: G) {
  for (const s of [-1, 1]) {
    const f = group(g, 3.18 * s, 0, 0);
    for (const j of [0, 1, 2])
      box(
        f,
        stone,
        0,
        0.159 + j * 0.29,
        0,
        1.68 - j * 0.25,
        0.321,
        1.57 - j * 0.21,
      );
    box(f, timber, 0, 3.48, 0, 0.64, 5.38, 0.683);
    for (const level of [0.98, 1.21, 4.79, 5.59, 5.86])
      box(f, bronzeMetal, 0, level, 0, 0.746, 0.165, 0.78);
    for (const side of [-1, 1]) {
      rod(f, timber, [0, 4.36, 0], [side * 1.322, 5.98, 0], 0.17, 1, 4);
      box(f, red, 0, 3.003, side * 0.349, 0.227, 3.23, 0.07);
    }
  }
  box(g, timber, 0, 6.133, 0, 8.92, 0.583, 0.964);
  box(g, timber, 0, 6.54, 0, 9.31, 0.253, 1.365);
  for (const side of [0, pi])
    frieze(group(g, 0, 0, 0, side), 6.132, 0.5, 8.83, 0.46);
  for (const s of [-1, 1])
    rod(g, bronzeMetal, [0, 4.647, 0], [s * 0.48, 5.94, 0], 0.085);
  put(g, casting, bronzeMetal, 0, 1.57, 0, 2.45, 2.45, 2.45);
  for (const [h, r] of [
    [0.37, 1.66],
    [0.54, 1.566],
    [1.998, 1.264],
    [2.145, 1.238],
    [2.493, 1.13],
  ])
    cyl(g, goldLeaf, 0, 1.57 + h, 0, r, 0.072, 1, 36);
  for (let i = 0; i < 18; i++) {
    const p = group(g, 0, 0, 0, (i * pi) / 9);
    ball(p, bronzeMetal, 0, 3.814, 1.2, 0.211, 0.23, 0.147);
  }
  cyl(g, bronzeMetal, 0, 1.866, 0, 0.084, 1.29);
  ball(g, bronzeMetal, 0, 1.313, 0, 0.474, 0.523, 0.474);
}

// Four swept sheets meet on raised hip rafters. Both the standing seams and
// the bells follow the curvature of the eave, including the upturned corners.
function canopy(g: G, y: number, span: number, rise: number) {
  const r = span / 2;
  const at = (u: number, v: number, offset = 0) => {
    const reach = r * (1 - 0.66 * v);
    const lift = 0.34 * Math.pow(u, 6) * (1 - v);
    return [u * reach, rise * (0.56 * v + 0.44 * v * v) + lift + offset, reach];
  };
  const vertices: number[] = [],
    indices: number[] = [],
    uv: number[] = [];
  for (let row = 0; row <= 6; row++)
    for (let col = 0; col <= 24; col++) {
      const i = vertices.length / 3;
      vertices.push(...at(col / 12 - 1, row / 6));
      uv.push(col / 24, row / 6);
      if (row && col) indices.push(i - 26, i - 25, i, i - 26, i, i - 1);
    }
  const sheet = new T.BufferGeometry();
  sheet.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  sheet.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  sheet.setIndex(indices);
  sheet.computeVertexNormals();
  box(g, timber, 0, y - 0.164, 0, span, 0.333, span);
  for (let k = 0; k < 4; k++) {
    const f = group(g, 0, y, 0, (k * pi) / 2);
    put(f, sheet, gildedRoof, 0, 0, 0);
    frieze(f, -0.148, r + 0.021, span, 0.25);
    valance(f, -0.272, r + 0.055, span, 0.308);
    for (let j = -12; j <= 12; j++) {
      const u = j / 12,
        x = r * u;
      if (j < 12) {
        rod(f, gold, at(u, 0), at(u + 1 / 12, 0), 0.088, 1, 6);
        if (!(j % 2)) {
          const length = 0.422 + at(u, 0)[1];
          cyl(
            f,
            bronzeMetal,
            x,
            -0.181,
            r + 0.118,
            0.015,
            length + 0.441,
            1,
            5,
          );
          put(
            f,
            casting,
            bronzeMetal,
            x,
            -0.771,
            r + 0.118,
            0.197,
            0.197,
            0.197,
          );
          cyl(f, gold, x, -0.805, r + 0.118, 0.019, 0.135, 1, 5);
        }
      }
      if (j === -12) continue;
      for (let i = 0; i < 3; i++) {
        const heavy = j === 12;
        rod(
          f,
          heavy ? gold : "#c98830",
          at(u, i / 3, 0.019),
          at(u, (i + 1) / 3, 0.019),
          heavy ? 0.116 : 0.024,
          1,
          heavy ? 7 : 4,
        );
      }
    }
    const tip = [r + 0.44, 0.946, r + 0.44];
    rod(f, gold, at(1, 0), tip, 0.134, 0.24, 8);
    ball(f, gildedRoof, tip[0], tip[1], tip[2], 0.168, 0.224, 0.168);
    for (let i = 0; i < 3; i++) {
      const x = r - 0.14 - i * 0.173;
      rod(
        f,
        gold,
        [x, 0.21, x],
        [x + 0.041, 0.64 - i * 0.132, x + 0.041],
        0.075,
        0.12,
        5,
      );
    }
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
      if (k > 0) {
        // Recessed timber lattice and gilded mullions under the upper eave.
        box(f, shadow, 0, 2.086, r + 0.222, r * 1.57, 2.733, 0.18);
        for (let i = -2; i <= 2; i++) {
          const x = r * i * 0.301;
          panel(f, jaali, x, 2.08, r + 0.326, r * 0.281, 2.362);
          box(f, trimWood, x + r * 0.149, 2.08, r + 0.357, 0.086, 2.486, 0.16);
        }
        for (const y of [0.77, 1.214, 2.954, 3.352])
          box(f, gold, 0, y, r + 0.366, r * 1.56, 0.086, 0.15);
        frieze(f, 0.57, r + 0.34, r * 1.62, 0.318);
        continue;
      }
      const silver = monastery ? goldLeaf : silverwork;
      box(f, shadow, 0, 1.58, r + 0.074, r * 1.09, 3.12, 0.25);
      for (let i = -1; i <= 1; i++) {
        const x = i * r * 0.31;
        for (const t of [-1, 1]) {
          const jamb = x + t * r * 0.144;
          box(f, gildedRoof, jamb, 1.51, r + 0.358, 0.102, 3.06, 0.125);
          for (const y of [0.192, 2.92])
            box(f, goldLeaf, jamb, y, r + 0.367, 0.171, 0.204, 0.17);
        }
        box(f, silver, x, 1.55, r + 0.23, r * 0.266, 2.98, 0.19);
        for (const h of [0.64, 1.54, 2.47]) {
          box(f, timber, x, h, r + 0.345, r * 0.208, 0.79, 0.058);
          box(f, silver, x, h, r + 0.387, r * 0.18, 0.7, 0.059);
          ball(f, gold, x, h, r + 0.443, 0.21, 0.26, 0.09);
          for (const t of [-1, 1]) {
            box(
              f,
              bronzeMetal,
              x + r * 0.075 * t,
              h,
              r + 0.428,
              0.043,
              0.631,
              0.036,
            );
            box(
              f,
              bronzeMetal,
              x,
              h + 0.292 * t,
              r + 0.428,
              r * 0.15,
              0.04,
              0.038,
            );
          }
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
  const summit = monastery ? 20.08 : 14.08;
  spire(g, summit);
  for (let i = 0; i < 4; i++) {
    const c = group(g, 0, summit, 0, (i * pi) / 2);
    const finial = group(c, 1.237, 0, 1.237);
    finial.scale.setScalar(0.415);
    spire(finial, 0);
    rod(c, gold, [0, 2.316, 0], [1.236, 1.237, 1.236], 0.026, 1, 6);
    box(c, gildedRoof, 0, 0.051, 1.253, 2.67, 0.17, 0.25);
  }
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
