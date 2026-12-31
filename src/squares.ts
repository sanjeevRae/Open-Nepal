import { frieze, archedDoor, offering } from "./ornament";
// Original structures. Dimensions are in metres, the local entrance faces +Z.
import * as T from "three";
import { box, cyl, rod, ball, group, G, pi, put } from "./art";
import { stone, lime, goldLeaf, scanned } from "./material";
import { tile, masonry } from "./nepali";
import { guardian } from "./sculpture";

const wood = "#38211a",
  trim = "#69432e",
  copper = "#9e6642",
  dark = "#1e1716";
const brick = scanned("red_bricks_04", 9, 0.81, 0xbf9885);
const clay = new T.MeshLambertMaterial({
  map: tile.map,
  side: T.DoubleSide,
  color: 0xe5c1a6,
});
const ashlar = new T.MeshLambertMaterial({ map: stone.map, color: 0xe9c59d });
const white = new T.MeshLambertMaterial({ map: lime.map, color: 0xfff7e4 });

// Each face is a pitched trapezoid. Lift the hip rafters near the four corners.
function eaves(g: G, base: number, r: number, neck: number, rise: number) {
  const pos: number[] = [],
    uv: number[] = [],
    idx: number[] = [];
  const pt = (u: number, t: number) => {
    const a = r + (neck - r) * t;
    return [
      u * a,
      rise * (0.68 * t + 0.32 * t * t) + 0.036 * r * u ** 6 * (1 - t) ** 2,
      a,
    ];
  };
  for (let j = 0; j <= 5; j++)
    for (let i = 0; i <= 20; i++) {
      const k = pos.length / 3;
      pos.push(...pt(i / 10 - 1, j / 5));
      uv.push((i * r) / 65, j / 5);
      if (i && j) idx.push(k - 22, k - 21, k, k - 22, k, k - 1);
    }
  const sheet = new T.BufferGeometry();
  sheet.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  sheet.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  sheet.setIndex(idx);
  sheet.computeVertexNormals();
  for (let side = 0; side < 4; side++) {
    const face = group(g, 0, base, 0, (side * pi) / 2);
    put(face, sheet, clay, 0, 0, 0);
    for (let i = -5; i < 5; i++) {
      const a = pt(i / 5, 0),
        b = pt((i + 1) / 5, 0);
      rod(
        face,
        wood,
        [a[0], a[1] - 0.1, r],
        [b[0], b[1] - 0.1, r],
        0.135,
        1,
        6,
      );
      rod(face, copper, a, b, 0.06, 1, 5);
      if (i % 2 === 0) {
        cyl(face, wood, a[0], a[1] - 0.3, r, 0.022, 0.35, 1, 5);
        cyl(face, "#bb8841", a[0], a[1] - 0.51, r, 0.091, 0.14, 0.35, 8);
      }
    }
    for (let i = 0; i < 5; i++)
      rod(face, trim, pt(1, i / 5), pt(1, (i + 1) / 5), 0.104, 1, 6);
    rod(
      face,
      copper,
      pt(1, 0),
      [r + 0.12, 0.036 * r + 0.44, r + 0.12],
      0.117,
      0.15,
    );
    const reach = r - neck;
    for (let i = -4; i <= 4; i++) {
      const u = i / 4;
      const a = [u * (neck - 0.13), -Math.min(reach * 0.7, 1.52), neck],
        b = [u * (r - 0.24), pt(u, 0)[1] - 0.14, r - 0.26];
      rod(face, wood, a, b, 0.104, 0.73, 6);
      rod(
        face,
        trim,
        [a[0], a[1] + 0.23, a[2]],
        [b[0], b[1] + 0.08, b[2]],
        0.052,
        1,
        6,
      );
    }
  }
}
function gallery(
  g: G,
  y: number,
  h: number,
  r: number,
  bays: number,
  open: boolean,
) {
  const core = open ? r * 0.54 : r - 0.15;
  box(g, open ? masonry : dark, 0, y + h / 2, 0, core * 2, h, core * 2);
  for (let k = 0; k < 4; k++) {
    const f = group(g, 0, y, 0, (k * pi) / 2);
    frieze(f, h - 0.185, r + 0.167, r * 2 + 0.3, 0.303);
    if (open) frieze(f, 0.31, r + 0.164, r * 2, 0.22);
    for (let i = 0; i < bays; i++) {
      const x = r * ((2 * i) / bays - 1);
      box(f, wood, x, h / 2, r, 0.21, h, 0.21);
      box(f, trim, x, h - 0.41, r, 0.51, 0.29, 0.4);
      box(f, trim, x, 0.24, r, 0.3, 0.46, 0.3);
      if (!open)
        for (let j = 1; j <= 5; j++)
          box(
            f,
            trim,
            x + (j * r) / (bays * 3),
            h / 2,
            r - 0.04,
            0.04,
            h - 0.5,
            0.051,
          );
    }
    for (const dh of [0.09, 0.36, h - 0.23, h - 0.05])
      box(f, dh === 0.36 ? trim : wood, 0, dh, r, r * 2 + 0.36, 0.15, 0.31);
    if (open) {
      box(f, dark, 0, h * 0.43, core, 0.91, h * 0.86, 0.09);
      for (let i = -2; i <= 2; i++)
        box(f, trim, i * 0.16, h * 0.4, core + 0.06, 0.05, h * 0.78, 0.1);
    }
  }
}
function finial(g: G, y: number, h: number) {
  const f = group(g, 0, y, 0);
  f.scale.y = h / 2;
  cyl(f, goldLeaf, 0, 0.32, 0, 0.47, 0.64, 0.49, 16);
  for (let j = 0; j < 4; j++)
    ball(
      f,
      goldLeaf,
      0,
      0.63 + j * 0.23,
      0,
      0.66 - j * 0.09,
      0.35,
      0.66 - j * 0.09,
    );
  cyl(f, goldLeaf, 0, 1.56, 0, 0.17, 0.88, 0.035, 16);
}
export function nyatapola(g: G) {
  for (let j = 0; j < 5; j++) {
    const y = j * 2,
      r = 13.5 - j * 1.55;
    box(g, brick, 0, y + 1, 0, 2 * r, 2.02, 2 * r);
    for (const dy of [0.18, 1.68, 1.91])
      box(
        g,
        dy === 1.91 ? stone : "#773f30",
        0,
        y + dy,
        0,
        2 * r + 0.26,
        0.17,
        2 * r + 0.26,
      );
    for (const sign of [-1, 1]) {
      const pedestal = group(g, sign * 3.54, y + 2, r - 0.64);
      box(pedestal, stone, 0, 0.28, 0, 1.6, 0.56, 1.64);
      guardian(pedestal, j);
    }
  }
  // Each flight projects beyond the riser behind it.
  for (let j = 0; j < 50; j++) {
    const z = 17.43 - j * 0.255,
      y = (j + 1) * 0.2;
    box(g, stone, 0, y / 2, z, 5, y, 0.267);
    for (const s of [-1, 1])
      box(g, ashlar, s * 2.59, y / 2 + 0.17, z, 0.32, y + 0.33, 0.27);
  }
  const levels = [10, 16, 20.5, 24.3, 27.9, 31.55];
  for (let i = 0; i < 5; i++) {
    const y = levels[i],
      h = levels[i + 1] - y,
      cap = h * 0.31;
    gallery(g, y, h - cap, 4.87 - 0.85 * i, i === 0 ? 6 : 4, i === 0);
    eaves(
      g,
      y + h - cap,
      [7.8, 6.19, 4.64, 3.36, 2.22][i],
      i === 4 ? 0.15 : 4.08 - 0.85 * i,
      cap,
    );
  }
  finial(g, 31.55, 1.68);
}
export function kasthamandap(g: G) {
  for (let j = 0; j < 3; j++)
    box(g, stone, 0, 0.15 + 0.3 * j, 0, 21.6 - j, 0.32, 21.6 - j);
  for (let i = 0; i < 3; i++) {
    const y = [0.9, 7.6, 12.05][i],
      h = [4.25, 2.94, 2.6][i],
      r = [8.2, 6, 3.3][i];
    gallery(g, y, h, r, [10, 8, 6][i], i === 0);
    eaves(
      g,
      y + h,
      [11, 8.15, 5][i],
      [6.1, 3.39, 0.32][i],
      [2.45, 1.51, 2.2][i],
    );
    if (i === 0)
      for (let k = 0; k < 4; k++) {
        const f = group(g, 0, y, 0, (k * pi) / 2);
        box(f, wood, 0, 1.18, r, 2 * r, 0.14, 0.18);
        for (let j = -30; j <= 30; j++)
          box(f, trim, (j * r) / 30, 0.63, r, 0.043, 1.24, 0.065);
      }
  }
  finial(g, 16.85, 1.37);
}

// The Patan shrine has twenty smaller pinnacles around the central shikhara.
function pinnacle(g: G, x: number, y: number, z: number, r: number, h: number) {
  const f = group(g, x, y, z);
  for (let i = 0; i < 9; i++) {
    const radius = r * (1 - 0.64 * (i / 9) ** 2),
      level = (i * h) / 11;
    cyl(f, ashlar, 0, level + h / 22, 0, radius, h / 10.7, 0.93, 12);
    cyl(f, "#624e3f", 0, level, 0, radius * 1.04, h / 68, 1, 12);
  }
  cyl(f, ashlar, 0, h * 0.84, 0, 0.57 * r, h * 0.08, 0.83, 16);
  ball(f, goldLeaf, 0, h * 0.91, 0, r * 0.58, h * 0.088, r * 0.58);
  cyl(f, goldLeaf, 0, h * 0.964, 0, 0.16 * r, h * 0.092, 0.02, 10);
}
export function krishna(g: G) {
  for (let j = 0; j < 6; j++)
    box(g, stone, 0, 0.19 + j * 0.38, 0, 14 - j * 0.64, 0.39, 14 - j * 0.64);
  for (let k = 0; k < 3; k++) {
    const y = 2.28 + k * 3.47,
      r = [5.18, 4.15, 2.82][k],
      bays = [8, 6, 4][k];
    box(g, ashlar, 0, y + 1.66, 0, r * 1.05, 3.32, r * 1.05);
    for (let side = 0; side < 4; side++) {
      const f = group(g, 0, y, 0, (side * pi) / 2);
      frieze(f, 3.23, r + 0.51, 2 * r + 1, 0.21, true);
      if (k === 0)
        for (const sign of [-1, 1]) offering(f, sign * 2, 0, r + 0.365, 0.73);
      box(f, "#241d1b", 0, 1.36, 0.53 * r, 1.16, 2.73, 0.08);
      for (let j = 0; j < bays; j++) {
        const x = r * ((2 * j) / bays - 1),
          half = r / bays;
        if (k > 0 || Math.abs(x + half) > 1.4) {
          box(f, ashlar, x + half, 0.87, r, half * 2, 0.145, 0.188);
          for (const off of [-0.48, 0, 0.48])
            cyl(f, ashlar, x + half + off * half, 0.46, r, 0.053, 0.81, 1, 6);
        }
        cyl(f, ashlar, x, 1.55, r, 0.172, 3.1, 1, 8);
        for (const dh of [0.27, 2.72])
          box(f, ashlar, x, dh, r, 0.48, 0.57, 0.5);
        for (const s of [-1, 1]) {
          const beam = box(
            f,
            ashlar,
            x + half + s * half * 0.5,
            2.73,
            r,
            1.22 * half,
            0.32,
            0.45,
          );
          beam.rotation.z = -s * 0.49;
        }
      }
    }
    for (const [dy, extent] of [
      [3.03, 0.4],
      [3.23, 1],
      [3.4, 1.37],
    ])
      box(g, ashlar, 0, y + dy, 0, 2 * r + extent, 0.22, 2 * r + extent);
    if (k === 0)
      for (let j = 0; j < 12; j++) {
        const s = group(g, 0, y + 3.46, 0, (Math.floor(j / 3) * pi) / 2);
        pinnacle(s, r * (((j % 3) * 2) / 3 - 1), 0, r, 0.57, 2.19);
      }
    if (k === 1)
      for (let j = 0; j < 8; j++) {
        const s = group(g, 0, y + 3.46, 0, (Math.floor(j / 2) * pi) / 2);
        pinnacle(s, ((j % 2) - 1) * r, 0, r, 0.71, 3.34);
      }
  }
  for (let j = 0; j < 16; j++) {
    const f = group(g, 0, 12.68, 0, (j * pi) / 8);
    rod(f, ashlar, [0, 0, 2.72], [0, 4.5, 2.47], 0.144, 1, 6);
    rod(f, ashlar, [0, 4.5, 2.47], [0, 8.38, 1.25], 0.144, 0.76, 6);
  }
  pinnacle(g, 0, 12.68, 0, 2.81, 10.5);
}
// Recessed arches follow the taper of the shaft. The voussoirs share the
// limestone material and sit forward of the darker inner return.
const archProfile = new T.TorusGeometry(0.514, 0.083, 5, 16, pi);
const fanlight = new T.CircleGeometry(0.495, 16, 0, pi);
const blueGlass = new T.MeshPhongMaterial({
  map: lime.map,
  color: 0x223440,
  specular: 0x635344,
  shininess: 26,
});
function towerOpening(parent: G, r: number, base: boolean) {
  const g = group(parent, 0, base ? 2.13 : 2.37, r - 0.074);
  g.rotation.x = -0.0372;
  const h = base ? 1.82 : 1.49;
  box(g, ashlar, 0, h * 0.5, 0.015, 1.235, h + 0.074, 0.122);
  box(g, blueGlass, 0, h * 0.5, 0.086, 0.956, h, 0.052);
  put(g, fanlight, blueGlass, 0, h, 0.118);
  put(g, archProfile, white, 0, h, 0.142);
  for (const side of [-1, 1]) {
    box(g, white, 0.543 * side, h / 2, 0.152, 0.136, h, 0.19);
    box(g, ashlar, 0.549 * side, h - 0.025, 0.201, 0.209, 0.127, 0.206);
  }
  box(g, white, 0, -0.044, 0.175, 1.47, 0.13, 0.337);
  box(g, ashlar, 0, -0.162, 0.098, 1.319, 0.097, 0.269);
  box(g, white, 0, h + 0.509, 0.168, 0.16, 0.245, 0.194);
  box(g, "#887459", 0, h * 0.5, 0.126, 0.051, h, 0.042);
  box(g, "#887459", 0, h, 0.126, 1.01, 0.068, 0.059);
  if (base)
    for (let j = -1; j <= 1; j++)
      box(g, wood, j * 0.333, 0.375, 0.272, 0.036, 0.754, 0.034);
  if (base) box(g, wood, 0, 0.755, 0.272, 1.016, 0.04, 0.041);
}

export function dharahara(g: G) {
  for (let i = 0; i < 10; i++)
    cyl(g, stone, 0, 0.09 + 0.18 * i, 0, 12.6 - 0.55 * i, 0.19, 1, 48);

  // Paved apron, inset radial joints and an entrance facing the plaza.
  cyl(g, stone, 0, 0.011, 0, 17.35, 0.082, 1, 96);
  for (let j = 0; j < 48; j++) {
    const axis = group(g, 0, 0, 0, (pi * j) / 24);
    box(axis, "#705d4b", 0, 0.058, 14.94, 0.07, 0.015, 4.79);
    for (const r of [13.09, 16.89])
      box(axis, "#b4a081", 0, 0.057, r, r * 0.132, 0.012, 0.21);
  }
  archedDoor(group(g, 0, 1.795, 0), 6.53);
  // Concentric paving bands and a continuous carved bed under the gallery.
  for (const r of [13.28, 15.63, 16.62]) {
    const band = new T.RingGeometry(r - 0.086, r + 0.086, 96);
    put(g, band, "#79523d", 0, 0.071, 0).rotation.x = -pi / 2;
  }
  for (let i = 0; i < 10; i++) {
    const radius = 12.615 - 0.55 * i;
    cyl(
      g,
      i % 2 ? ashlar : stone,
      0,
      0.175 + 0.18 * i,
      0,
      radius,
      0.044,
      1,
      64,
    );
  }
  for (let i = 0; i < 32; i++) {
    const f = group(g, 0, 0, 0, (i * pi) / 16);
    frieze(f, 53.305, 4.666, 0.94, 0.568, true);
    box(f, ashlar, 0, 53.866, 4.634, 0.23, 0.245, 0.312);
  }
  // 72 m to the tip including the bronze mast.
  cyl(g, white, 0, 27.5, 0, 6.6, 55, 0.69, 64);
  for (let i = 0; i < 9; i++) {
    const y = 1 + i * 6.06,
      r = 6.6 - (2.046 * y) / 55;
    for (const d of [0, 0.27])
      cyl(g, white, 0, y + d, 0, r + 0.15, 0.19, 1, 48);
    for (let j = 0; j < 8; j++) {
      const slot = group(g, 0, y, 0, (j * pi) / 4 + ((i % 2) * pi) / 8);
      if (i || j !== 0) towerOpening(slot, r, i === 0);
    }
  }
  for (let i = 0; i < 6; i++)
    cyl(g, white, 0, 54 + i * 0.34, 0, 4.74 + 0.39 * i, 0.37, 1.08, 48);
  cyl(g, "#2e363e", 0, 57.6, 0, 4.67, 3.6, 1, 48);
  for (let j = 0; j < 40; j++) {
    const f = group(g, 0, 55.7, 0, (j * pi) / 20);
    rod(f, white, [0, -1.92, 4.62], [0, -0.19, 6.37], 0.094, 1, 6);
    box(f, ashlar, 0, -1.82, 4.665, 0.23, 0.41, 0.231);
    cyl(f, white, 0, 1.8, 4.68, 0.114, 3.6, 1, 8);
    cyl(f, wood, 0, 0.8, 6.87, 0.055, 1.58, 1, 6);
    box(f, wood, 0, 1.59, 6.87, 1.14, 0.08, 0.095);
    box(f, wood, 0, 0.41, 6.87, 1.14, 0.08, 0.095);
    for (const s of [-1, 1])
      rod(
        f,
        "#705c49",
        [-0.53, 0.99 - s * 0.55, 6.87],
        [0.53, 0.99 + s * 0.55, 6.87],
        0.029,
        1,
        5,
      );
    box(f, white, 0, -0.26, 6.52, 0.34, 0.52, 0.65);
  }
  for (let i = 0; i < 3; i++)
    cyl(g, white, 0, 59.4 + i * 0.29, 0, 5.1 - i * 0.24, 0.32, 1, 48);
  ball(g, white, 0, 60.08, 0, 9.14, 10.62, 9.14);
  cyl(g, goldLeaf, 0, 65.82, 0, 1.18, 2, 0.24, 24);
  cyl(g, "#644028", 0, 69.4, 0, 0.18, 5.2, 0.18, 12);
  for (let j = 0; j < 7; j++)
    cyl(g, goldLeaf, 0, 66.77 + j * 0.64, 0, 0.33 - j * 0.03, 0.18, 1, 12);
}

// Shahid Gate. The four portraits sit on the wings below the central niche.
export function shahidGate(g: G) {
  const granite = new T.MeshLambertMaterial({
    map: stone.map,
    color: 0xd9c3a1,
  });
  // Low perimeter with clear entrances on the north and south sides.
  for (let i = 0; i < 48; i++) {
    const a = (i * pi) / 24;
    if (Math.abs(Math.sin(a)) < 0.31) continue;
    const f = group(g, 0, 0, 0, a);
    box(f, granite, 0, 0.21, 14.2, 1.89, 0.43, 0.49);
    box(f, granite, 0, 0.81, 14.2, 0.29, 1.34, 0.31);
    box(f, "#453e34", 0, 1.22, 14.2, 1.9, 0.064, 0.067);
    for (let j = -2; j <= 2; j++)
      box(f, "#413f37", j * 0.36, 0.88, 14.2, 0.039, 0.93, 0.039);
  }
  const bust = (x: number, y: number) => {
    const f = group(g, x, y, 0);
    const bronze = "#3e3025";
    box(f, granite, 0, 0.19, 0, 1.04, 0.39, 1.13);
    cyl(f, bronze, 0, 0.58, 0, 0.31, 0.43, 0.79, 8);
    ball(f, bronze, 0, 0.86, 0, 1, 0.55, 0.52);
    ball(f, bronze, 0, 1.34, 0, 0.47, 0.63, 0.48);
    cyl(f, bronze, 0, 1.61, 0, 0.265, 0.26, 0.95, 10);
    for (const sign of [-1, 1])
      rod(f, bronze, [0, 1.38, sign * 0.19], [0, 1.3, sign * 0.28], 0.052);
  };
  const arch = (
    x: number,
    y: number,
    half: number,
    h: number,
    wall: number,
  ) => {
    for (const s of [-1, 1]) {
      const f = group(g, x, y, 0);
      f.scale.x = s;
      // Fit a pointed arch with block voussoirs following its tangent.
      for (let i = 0; i < 16; i++) {
        const pt = (n: number) => [
          half * (1 - n ** 1.65),
          h * (1 - (1 - n) ** 1.43),
        ];
        const [u, v] = pt(i / 16),
          [a, b] = pt((i + 1) / 16);
        const q = box(
          f,
          granite,
          (u + a) / 2,
          (v + b) / 2,
          0,
          wall,
          Math.hypot(b - v, a - u) + 0.16,
          1.46,
        );
        q.rotation.z = Math.atan2(u - a, b - v);
      }
    }
  };
  for (const s of [-1, 1]) {
    box(g, granite, s * 6, 0.61, 0, 1.64, 1.22, 2.12);
    box(g, granite, s * 12.13, 1.45, 0, 1.22, 2.9, 1.6);
    arch(s * 9.04, 1.5, 2.84, 2.98, 0.81);
    box(g, granite, s * 9.25, 4.27, 0, 6.74, 0.47, 1.67);
    for (let i = 0; i < 2; i++) bust(s * (7.86 + i * 2.2), 4.5);
    box(g, granite, s * 1.85, 9.43, 0, 0.57, 3.64, 1.62);
  }
  arch(0, 0.63, 6.14, 7.28, 1.17);
  box(g, granite, 0, 8, 0, 4.03, 0.6, 1.87);
  arch(0, 8.26, 1.74, 2.56, 0.47);
  bust(0, 8.3);
  box(g, granite, 0, 11.04, 0, 6.54, 0.48, 1.72);
  for (const s of [-1, 1])
    rod(g, granite, [0, 12.45, 0], [s * 3.21, 11.14, 0], 0.28, 1, 6);
  finial(g, 12.31, 1.13);
}
