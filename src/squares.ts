import { frieze, archedDoor, offering, jaali, valance } from "./ornament";
// Original structures. Dimensions are in metres, the local entrance faces +Z.
import * as T from "three";
import { box, cyl, rod, ball, group, G, pi, put } from "./art";
import { stone, lime, goldLeaf, scanned, texture } from "./material";
import { tile, masonry } from "./nepali";
import { faceShape, scalp } from "./figure";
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
    // Follow the swept eave at each rafter and add aged copper drip edges.
    const rafters = Math.max(8, Math.round((2 * r) / 0.39));
    for (let j = 0; j < rafters; j++) {
      const u = ((j + 0.5) / rafters) * 2 - 1;
      const [x, y, z] = pt(u, 0);
      const q = pt(u, 0.28);
      rod(
        face,
        trim,
        [x, y - 0.087, z + 0.04],
        [q[0], q[1] - 0.07, q[2]],
        0.046,
        1,
        5,
      );
      cyl(
        face,
        copper,
        x,
        y - 0.087,
        z + 0.062,
        0.049,
        0.051,
        0.95,
        7,
      ).rotation.x = pi / 2;
    }
    if (r > 2.5) {
      frieze(face, -0.185, r + 0.038, 1.56 * r, 0.184);
      valance(face, -0.25, r + 0.027, 1.53 * r, 0.228);
    }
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
      const span = (2 * r) / bays;
      for (const [y, a] of [
        [0.48, 0.293],
        [h - 0.62, 0.318],
        [h - 0.52, 0.412],
      ])
        box(f, wood, x, y, r, a, 0.092, a);
      if (!open) {
        put(
          f,
          screen,
          jaali,
          x + span / 2,
          h / 2,
          r - 0.032,
          span - 0.21,
          h - 0.69,
        );
        for (const j of [1, 2])
          box(f, trim, x + (span * j) / 3, h / 2, r, 0.056, h - 0.61, 0.086);
        box(f, trim, x + span / 2, h * 0.373, r, span - 0.18, 0.096, 0.09);
      } else {
        for (const sign of [-1, 1])
          rod(
            f,
            trim,
            [x, h - 0.75, r],
            [x + sign * span * 0.32, h - 0.27, r],
            0.085,
            0.67,
            6,
          );
      }
    }
    for (const dh of [0.09, 0.36, h - 0.23, h - 0.05])
      box(f, dh === 0.36 ? trim : wood, 0, dh, r, r * 2 + 0.36, 0.15, 0.31);
    if (open) {
      const entrance = group(f);
      entrance.scale.setScalar(h / 4);
      archedDoor(entrance, core / entrance.scale.x + 0.152);
      for (const s of [-1, 1])
        offering(f, s * (core - 0.51), 0.04, core + 0.536, 0.59);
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
// Eight stones across and sixteen courses down in stone.webp. Map the
// visible riser to one course even when the solid block extends to grade.
const stairStone = new T.MeshStandardMaterial({
  map: stone.map,
  bumpMap: stone.map,
  bumpScale: 0.018,
  roughness: 0.83,
  color: 0xead8bf,
});
function stair(
  g: G,
  top: number,
  z: number,
  w: number,
  d: number,
  rise: number,
  row: number,
  solid = false,
) {
  const h = solid ? top : rise + 0.01;
  const slab = new T.BoxGeometry(w, h, d);
  const { position, normal, uv } = slab.attributes;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      y = position.getY(i),
      Z = position.getZ(i) + z;
    const horizontal = Math.abs(normal.getY(i)) > 0.5;
    const u = Math.abs(normal.getX(i)) > 0.5 ? Z : x;
    const v = horizontal
      ? Z / 6.4
      : (row + 0.02 + 0.96 * (1 + (y - h * 0.5) / rise)) / 16;
    uv.setXY(i, (u / 6.4 + (row % 2) / 16) / 5, v / 5);
  }
  put(g, slab, stairStone, 0, top - h * 0.5, z);
  // The overhanging nose casts a small shadow on the course beneath.
  box(g, edging, 0, top - 0.038, z, w + 0.042, 0.041, d + 0.042);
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
      box(pedestal, cutStone, 0, 0.28, 0, 1.6, 0.56, 1.64);
      box(pedestal, edging, 0, 0.094, 0, 1.75, 0.176, 1.79);
      box(pedestal, ashlar, 0, 0.499, 0, 1.73, 0.122, 1.76);
      frieze(pedestal, 0.317, 0.826, 1.48, 0.214, true);
      guardian(pedestal, j);
    }
  }
  // Each flight projects beyond the riser behind it.
  for (let j = 0; j < 50; j++) {
    const z = 17.43 - j * 0.255,
      y = (j + 1) * 0.2;
    stair(g, y, z, 5, 0.267, 0.2, j, true);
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
    stair(g, 0.31 + 0.3 * j, 0, 21.6 - j, 21.6 - j, 0.3, j);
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

// Scalloped spandrels cut out of a continuous lintel, seen against the
// recessed inner sanctum. Cache the three bay widths for the Patan tiers.
const screen = new T.PlaneGeometry();
const arches = new Map<number, T.BufferGeometry>();
function arcade(g: G, x: number, z: number, width: number) {
  let b = arches.get(width);
  if (!b) {
    const s = new T.Shape();
    const r = width * 0.5;
    s.moveTo(-r, 0.76);
    s.lineTo(-r, 0);
    for (let i = 0; i < 7; i++) {
      const at = (j: number) =>
        new T.Vector2(
          -r * Math.cos((j * pi) / 7),
          0.571 * Math.sin((j * pi) / 7),
        );
      const a = at(i),
        q = at(i + 1);
      s.quadraticCurveTo((a.x + q.x) * 0.56, (a.y + q.y) / 2 + 0.116, q.x, q.y);
    }
    s.lineTo(r, 0.76);
    s.closePath();
    b = new T.ExtrudeGeometry(s, {
      depth: 0.32,
      bevelThickness: 0.021,
      bevelSize: 0.014,
      bevelSegments: 1,
      curveSegments: 4,
    });
    arches.set(width, b);
  }
  put(g, b, cutStone, x, 2.394, z - 0.166);
  for (const side of [-1, 1]) {
    const X = x + side * width * 0.35;
    const rosette = group(g, X, 2.924, z + 0.181);
    cyl(rosette, edging, 0, 0, 0, 0.095, 0.042, 1, 9).rotation.x = pi / 2;
    cyl(rosette, cutStone, 0, 0, 0.024, 0.061, 0.041, 0.72, 9).rotation.x =
      pi / 2;
  }
}
const cutStone = new T.MeshPhongMaterial({
  map: stone.map,
  color: 0xf3e4ce,
  bumpMap: lime.map,
  bumpScale: 0.014,
  specular: 0x14110c,
  shininess: 7,
});
const edging = new T.MeshLambertMaterial({ map: stone.map, color: 0x927960 });
const crownMetal = new T.MeshStandardMaterial({
  map: goldLeaf.map,
  color: 0xffcc76,
  roughness: 0.45,
  metalness: 0.34,
});

// A fluted stone shikhara with a curving profile and stepped courses.
// Interleaved relief bands leave highlights on alternating vertical ribs.
function pinnacle(g: G, x: number, y: number, z: number, r: number, h: number) {
  const f = group(g, x, y, z);
  const central = r > 2;
  const rings = central ? 16 : 8,
    ribs = central ? 16 : 8;
  const profile = (t: number) => r * (1 - 0.73 * t ** 1.72);
  const pos: number[] = [],
    uv: number[] = [],
    indices: number[] = [];
  const segments = ribs * 4;
  for (let j = 0; j <= rings; j++) {
    const t = j / rings;
    for (let k = 0; k <= segments; k++) {
      const theta = (2 * pi * k) / segments;
      const radius = profile(t) * [1, 0.94, 0.91, 0.94][k % 4];
      const i = pos.length / 3;
      pos.push(
        radius * Math.sin(theta),
        t * h * 0.802,
        radius * Math.cos(theta),
      );
      uv.push((k / segments) * 1.35, t * 1.4);
      if (j && k)
        indices.push(
          i - segments - 2,
          i - segments - 1,
          i,
          i - segments - 2,
          i,
          i - 1,
        );
    }
    if (j > 0 && j < rings) {
      const course = j % 4 === 0;
      cyl(
        f,
        course ? cutStone : ashlar,
        0,
        h * 0.802 * t,
        0,
        profile(t) * (course ? 1.04 : 1.002),
        h * (course ? 0.013 : 0.006),
        0.98,
        ribs * 2,
      );
    }
  }
  const b = new T.BufferGeometry();
  b.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  b.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  b.setIndex(indices);
  b.computeVertexNormals();
  put(f, b, cutStone, 0, 0, 0);
  if (central) {
    for (let j = 0; j < 8; j++) {
      const side = group(f, 0, 0, 0, (j * pi) / 4);
      for (let i = 0; i < 3; i++) {
        const t = 0.138 + i * 0.181;
        const q = group(side, 0, h * 0.802 * t, profile(t) - 0.065);
        q.rotation.x = -0.14 - i * 0.075;
        box(q, edging, 0, 0, 0, 0.7, 0.95, 0.135);
        box(q, ashlar, 0, -0.03, 0.087, 0.56, 0.77, 0.113);
        frieze(q, 0, 0.155, 0.49, 0.42, true);
        for (const s of [-1, 1])
          box(q, cutStone, s * 0.336, 0.459, 0.1, 0.74, 0.1, 0.21).rotation.z =
            -s * 0.61;
        box(q, cutStone, 0, -0.51, 0.067, 0.93, 0.127, 0.235);
      }
    }
  }
  for (const [t, rad, dh, ratio] of [
    [0.79, 0.33, 0.035, 1.04],
    [0.812, 0.46, 0.028, 0.94],
    [0.84, 0.38, 0.042, 0.81],
    [0.859, 0.4, 0.018, 0.95],
  ])
    cyl(f, cutStone, 0, t * h, 0, r * rad, dh * h, ratio, ribs * 2);
  for (let k = 0; k < ribs; k++) {
    const a = (k * 2 * pi) / ribs;
    ball(
      f,
      ashlar,
      0.32 * r * Math.cos(a),
      0.836 * h,
      0.32 * r * Math.sin(a),
      0.164 * r,
      0.049 * h,
      0.164 * r,
    );
  }
  cyl(f, crownMetal, 0, h * 0.887, 0, r * 0.226, h * 0.052, 1.34, 16);
  ball(f, crownMetal, 0, h * 0.92, 0, r * 0.52, h * 0.072, r * 0.52);
  cyl(f, crownMetal, 0, h * 0.964, 0, r * 0.13, h * 0.102, 0.02, 12);
}
export function krishna(g: G) {
  for (let j = 0; j < 6; j++)
    stair(g, 0.385 + j * 0.38, 0, 14 - j * 0.64, 14 - j * 0.64, 0.38, j);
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
        for (const y of [0.51, 0.68, 2.45])
          cyl(f, cutStone, x, y, r, 0.239, 0.105, 1.052, 10);
        arcade(f, x + half, r, half * 2);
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

// The five cast memorials use the game's neutral head meshes as a
// sculpting base. They are symbolic figures, not identified portraits.
const patina = new T.MeshPhongMaterial({
  map: texture("hammered", 0.87),
  color: 0x66584c,
  specular: 0x92816a,
  shininess: 16,
  side: T.DoubleSide,
});
function castPortrait(g: G, x: number, y: number, i: number) {
  const f = group(g, x, y, 0);
  box(f, cutStone, 0, 0.105, 0, 1.32, 0.21, 1.18);
  box(f, ashlar, 0, 0.361, 0, 1.08, 0.36, 1.06);
  box(f, cutStone, 0, 0.56, 0, 1.25, 0.092, 1.17);
  for (const side of [-1, 1])
    box(f, patina, 0, 0.355, side * 0.54, 0.76, 0.224, 0.034);
  const torso = new T.LatheGeometry(
    [
      [0.38, 0.6],
      [0.39, 0.68],
      [0.424, 0.81],
      [0.57, 0.988],
      [0.55, 1.069],
      [0.46, 1.137],
      [0.24, 1.21],
      [0.162, 1.26],
      [0.147, 1.427],
    ].map(([a, b]) => new T.Vector2(a, b)),
    22,
  );
  put(f, torso, patina, 0, 0, 0, 1, 1, 0.647);
  for (const s of [-1, 1]) {
    rod(
      f,
      patina,
      [s * 0.22, 1.235, 0.12],
      [s * 0.079, 0.84, 0.25],
      0.043,
      0.62,
    );
    rod(
      f,
      patina,
      [s * 0.175, 1.242, 0.157],
      [s * 0.31, 1.15, 0.198],
      0.056,
      0.93,
    );
  }
  const head = group(f, 0, 1.37, 0, pi + (i - 2) * 0.065);
  head.scale.setScalar(1.92);
  const face = faceShape([2, 5, 4, 1, 6][i]);
  put(head, face, patina, 0, -0.757, 0);
  put(head, scalp(face, i), "#42382f", 0, -0.757, 0);
  for (const s of [-1, 1]) {
    ball(head, patina, s * 0.093, 0.145, -0.016, 0.035, 0.064, 0.031);
    if (i % 2)
      rod(
        head,
        patina,
        [0, 0.103, -0.13],
        [s * 0.044, 0.092, -0.112],
        0.012,
        0.57,
        6,
      );
  }
  if (i !== 1) {
    const cap = cyl(head, patina, 0, 0.278, -0.016, 0.116, 0.102, 0.89, 14);
    cap.rotation.z = (i - 1) * 0.074;
    cyl(head, patina, 0, 0.237, -0.016, 0.118, 0.016, 0.98, 14);
  }
}

// Sweep bevelled bands from foot to apex as a single piece. Building both
// sides in local coordinates preserves the winding through the static bake.
function memorialArch(
  g: G,
  x: number,
  y: number,
  r: number,
  h: number,
  width: number,
) {
  const f = group(g, x, y, 0);
  const section = (offset: number) => {
    const a: T.Vector2[] = [];
    for (let step = -24; step <= 24; step++) {
      const s = step < 0 ? -1 : 1;
      const t = 1 - Math.abs(step) / 24;
      a.push(
        new T.Vector2(
          s * (r + offset) * (1 - t ** 1.75),
          (h + offset) * (1 - (1 - t) ** 1.4),
        ),
      );
    }
    return a;
  };
  for (const [lo, hi, depth, mt] of [
    [-0.5, 0.5, 1.45, cutStone],
    [-0.49, -0.387, 1.55, ashlar],
    [0.35, 0.51, 1.56, ashlar],
    [-0.34, -0.3, 1.512, edging],
    [0.27, 0.3, 1.512, edging],
  ] as const) {
    const s = new T.Shape([
      ...section(lo * width),
      ...section(hi * width).reverse(),
    ]);
    const geo = new T.ExtrudeGeometry(s, {
      depth,
      bevelThickness: 0.013,
      bevelSize: 0.009,
      bevelSegments: 1,
    });
    put(f, geo, mt, 0, 0, -depth / 2);
  }
  for (const s of [-1, 1])
    for (let i = 1; i < 11; i++) {
      const t = i / 11;
      const X = s * r * (1 - t ** 1.75),
        Y = h * (1 - (1 - t) ** 1.4);
      const bead = box(f, ashlar, X, Y, 0, width * 0.58, 0.032, 1.472);
      bead.rotation.z = Math.atan2(
        s * r * 1.75 * t ** 0.75,
        h * 1.4 * (1 - t) ** 0.4,
      );
    }
}

export function shahidGate(g: G) {
  // Preserve the open N/S approaches and existing circular fence clearance.
  for (let i = 0; i < 48; i++) {
    const a = (i * pi) / 24;
    if (Math.abs(Math.sin(a)) < 0.31) continue;
    const f = group(g, 0, 0, 0, a);
    box(f, ashlar, 0, 0.21, 14.2, 1.89, 0.43, 0.49);
    box(f, cutStone, 0, 0.43, 14.2, 1.91, 0.092, 0.56);
    box(f, cutStone, 0, 0.81, 14.2, 0.29, 1.34, 0.31);
    box(f, edging, 0, 1.49, 14.2, 0.38, 0.1, 0.37);
    for (const y of [0.57, 1.22])
      box(f, "#453e34", 0, y, 14.2, 1.9, 0.064, 0.067);
    for (let j = -2; j <= 2; j++)
      box(f, "#413f37", j * 0.36, 0.88, 14.2, 0.039, 0.93, 0.039);
    // Low clipped planting around the existing fence.
    for (let j = 0; j < 3; j++) {
      const q = (i * 3 + j) % 5;
      ball(
        f,
        ["#435736", "#677233", "#384e30", "#566a36", "#59653b"][q],
        (j - 1) * 0.56,
        0.28,
        13.46,
        0.92,
        0.65 + 0.054 * q,
        0.86,
      );
      for (let u = -1; u <= 1; u++)
        ball(
          f,
          u === 0 ? "#cc6420" : "#eda82e",
          (j - 1) * 0.56 + 0.19 * u,
          0.57 + 0.028 * q,
          13.21 + 0.1 * u,
          0.12,
          0.132,
          0.119,
          true,
        );
    }
  }
  const path = group(g, 0, 0.063, 0);
  box(path, ashlar, 0, -0.095, 0, 5.85, 0.186, 27.88);
  for (const s of [-1, 1]) {
    for (const x of [2.94, 2.74])
      box(path, edging, s * x, -0.043, 0, 0.11, 0.094, 27.82);
    for (const x of [6, 12.13]) {
      const w = x === 6 ? 1.72 : 1.36;
      for (const [y, r, h] of [
        [0.12, 0.43, 0.24],
        [0.31, 0.22, 0.16],
        [0.92, 0, 1.11],
        [1.46, 0.16, 0.136],
        [1.57, 0.3, 0.11],
      ])
        box(g, y === 0.92 ? ashlar : cutStone, s * x, y, 0, w + r, h, 1.84 + r);
      for (const z of [-0.93, 0.93])
        frieze(
          group(g, s * x, 0, 0, z < 0 ? pi : 0),
          0.934,
          Math.abs(z),
          w * 0.85,
          0.332,
          true,
        );
    }
    memorialArch(g, s * 9.04, 1.48, 2.98, 2.85, 0.787);
    for (const [y, h, w] of [
      [4.18, 0.19, 6.54],
      [4.39, 0.29, 6.74],
      [4.59, 0.113, 6.97],
    ])
      box(g, y === 4.39 ? edging : cutStone, s * 9.07, y, 0, w, h, 1.85);
    for (let i = 0; i < 2; i++)
      castPortrait(g, s * (7.82 + i * 2.42), 4.63, s < 0 ? i : 3 + i);
    box(g, cutStone, s * 1.85, 9.43, 0, 0.57, 3.64, 1.62);
    for (const y of [8.49, 10.65])
      box(g, ashlar, s * 1.85, y, 0, 0.74, 0.19, 1.81);
  }
  memorialArch(g, 0, 0.79, 6.14, 7.08, 1.168);
  box(g, cutStone, 0, 8, 0, 4.69, 0.61, 2.017);
  memorialArch(g, 0, 8.28, 1.74, 2.56, 0.47);
  castPortrait(g, 0, 8.33, 2);
  box(g, ashlar, 0, 11.04, 0, 6.54, 0.48, 1.87);
  const pediment = new T.Shape([
    new T.Vector2(-3.1, 0),
    new T.Vector2(0, 1.28),
    new T.Vector2(3.1, 0),
  ]);
  put(
    g,
    new T.ExtrudeGeometry(pediment, { depth: 1.28, bevelEnabled: false }),
    cutStone,
    0,
    11.24,
    -0.64,
  );
  for (const s of [-1, 1]) {
    rod(g, ashlar, [0, 12.57, 0], [s * 3.4, 11.19, 0], 0.27, 1, 8).scale.z =
      0.99;
    const front = group(g, 0, 0, 0, s > 0 ? 0 : pi);
    frieze(front, 11.03, 0.94, 6.28, 0.25, true);
    frieze(front, 8, 1.017, 4.5, 0.31, true);
    cyl(front, crownMetal, 0, 11.72, 0.673, 0.304, 0.132, 1, 18).rotation.x =
      pi / 2;
  }
  finial(g, 12.57, 1.08);
}
