import * as T from "three";
import { box, cyl, group, painted, panel, pi, put, random, rod } from "./art";
import { goldLeaf, stone } from "./material";

// Repeat a relief module at a consistent physical scale. Recesses and highlights
// come from the same pattern so raking light follows the carved edges.
function relief(stonework: boolean) {
  const map = painted(768, 192, (c) => {
    const deep = stonework ? "#544a42" : "#311810",
      mid = stonework ? "#9f8e7c" : "#a14c23",
      rim = stonework ? "#e2d4bd" : "#f9c166";
    c.fillStyle = deep;
    c.fillRect(0, 0, 768, 192);
    const line = (y: number, h: number) => {
      const gradient = c.createLinearGradient(0, y, 0, y + h);
      gradient.addColorStop(0, rim);
      gradient.addColorStop(0.28, mid);
      gradient.addColorStop(1, deep);
      c.fillStyle = gradient;
      c.fillRect(0, y, 768, h);
    };
    for (const y of [1, 17, 154, 176]) line(y, 16);
    for (let i = 0; i < 4; i++) {
      c.save();
      c.translate(96 + i * 192, 94);
      c.lineWidth = 7;
      c.strokeStyle = mid;
      c.beginPath();
      c.moveTo(-96, 0);
      c.quadraticCurveTo(0, -129, 96, 0);
      c.quadraticCurveTo(0, 129, -96, 0);
      c.stroke();
      c.strokeStyle = rim;
      c.lineWidth = 2;
      c.stroke();
      for (let j = 0; j < 12; j++) {
        c.rotate(pi / 6);
        const grad = c.createLinearGradient(0, -56, 0, -11);
        grad.addColorStop(0, rim);
        grad.addColorStop(1, mid);
        c.fillStyle = grad;
        c.beginPath();
        c.moveTo(0, -11);
        c.quadraticCurveTo(24, -32, 0, -55);
        c.quadraticCurveTo(-24, -32, 0, -11);
        c.fill();
        c.beginPath();
        c.moveTo(0, -44);
        c.lineTo(-4, -20);
        c.strokeStyle = deep;
        c.stroke();
      }
      const heart = c.createRadialGradient(-4, -5, 0, 0, 0, 19);
      heart.addColorStop(0, rim);
      heart.addColorStop(1, deep);
      c.fillStyle = heart;
      c.beginPath();
      c.arc(0, 0, 17, 0, pi * 2);
      c.fill();
      c.restore();
    }
    const r = random(452);
    for (let i = 0; i < 8200; i++) {
      c.fillStyle = r() > 0.48 ? "#20150c48" : "#ffffff1b";
      c.fillRect(768 * r(), 192 * r(), 1 + 2 * r(), 1 + 4 * r());
    }
  });
  return new T.MeshStandardMaterial({
    map,
    bumpMap: map,
    bumpScale: 0.012,
    metalness: stonework ? 0.02 : 0.28,
    roughness: stonework ? 0.86 : 0.55,
  });
}
const woodRelief = relief(false),
  stoneRelief = relief(true);
const strips = new Map<number, T.PlaneGeometry>();
export function frieze(
  g: T.Object3D,
  y: number,
  z: number,
  w: number,
  h: number,
  stonework = false,
) {
  const repeats = Math.max(1, Math.round(w / (4 * h)));
  let plane = strips.get(repeats);
  if (!plane) {
    plane = new T.PlaneGeometry();
    const uv = plane.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * repeats);
    strips.set(repeats, plane);
  }
  put(g, plane, stonework ? stoneRelief : woodRelief, 0, y, z, w, h);
}

// Pleated fabric below the metal roof. Geometric folds keep the silhouette
// readable from street level without an alpha shadow pass.
const silk = painted(256, 256, (c) => {
  const grad = c.createLinearGradient(0, 0, 256, 0);
  for (let j = 0; j <= 8; j++)
    grad.addColorStop(j / 8, j % 2 ? "#af3023" : "#6e1619");
  c.fillStyle = grad;
  c.fillRect(0, 0, 256, 256);
  for (const [y, h, color] of [
    [3, 14, "#d9a654"],
    [185, 27, "#203954"],
    [215, 12, "#f5c970"],
    [239, 9, "#ce9635"],
  ] as const) {
    c.fillStyle = color;
    c.fillRect(0, y, 256, h);
  }
  c.fillStyle = "#ffdb83";
  for (let j = 0; j < 8; j++) {
    c.save();
    c.translate(j * 32 + 16, 122);
    c.rotate(pi / 4);
    c.fillRect(-6, -6, 12, 12);
    c.restore();
  }
});
const cloth = new T.MeshLambertMaterial({ map: silk, side: T.DoubleSide });
export function valance(
  g: T.Object3D,
  y: number,
  z: number,
  w: number,
  drop: number,
) {
  const n = Math.max(3, Math.round(w / 1.07));
  const plane = new T.PlaneGeometry(w, drop, 8 * n, 1);
  const { position: p, uv } = plane.attributes;
  for (let i = 0; i < p.count; i++) {
    const x = uv.getX(i) * n;
    p.setZ(i, 0.038 * Math.cos(8 * pi * x));
    if (!uv.getY(i))
      p.setY(i, p.getY(i) + drop * 0.35 * (Math.cos(2 * pi * x) + 1) * 0.5);
    uv.setX(i, x);
  }
  plane.computeVertexNormals();
  put(g, plane, cloth, 0, y - drop * 0.5, z);
}

// Cast bronze offering lamp on a stepped stone foot, inside the monument plinth.
export function offering(
  parent: T.Object3D,
  x: number,
  y: number,
  z: number,
  scale = 1,
) {
  const g = group(parent, x, y, z);
  g.scale.setScalar(scale);
  const bronze = "#765027";
  cyl(g, stone, 0, 0.146, 0, 0.388, 0.292, 0.86, 8);
  cyl(g, bronze, 0, 0.41, 0, 0.28, 0.24, 0.4, 12);
  cyl(g, bronze, 0, 0.95, 0, 0.086, 0.98, 0.79, 12);
  for (const h of [0.56, 0.71, 1.19, 1.33])
    cyl(g, goldLeaf, 0, h, 0, 0.155, 0.08, 0.78);
  for (const h of [1.48, 1.88]) {
    const r = h < 1.5 ? 0.39 : 0.255;
    cyl(g, bronze, 0, h - 0.09, 0, 0.108, 0.18, r / 0.108, 16);
    cyl(g, goldLeaf, 0, h, 0, r, 0.047, 1, 16);
    for (let j = 0; j < 8; j++) {
      const a = (j * pi) / 4;
      cyl(
        g,
        "!#ffb641",
        0.83 * r * Math.sin(a),
        h + 0.072,
        0.83 * r * Math.cos(a),
        0.029,
        0.096,
        0.04,
        5,
      );
    }
  }
  cyl(g, bronze, 0, 1.8, 0, 0.07, 0.74, 0.44);
  cyl(g, goldLeaf, 0, 2.24, 0, 0.095, 0.26, 0.06);
}
export function archedDoor(g: T.Object3D, z: number) {
  const wood = "#40261d",
    rim = "#ddc7a1";
  box(g, wood, 0, 1.28, z, 1.89, 2.56, 0.19);
  cyl(g, wood, 0, 2.52, z, 0.945, 0.175, 1, 32).rotation.x = pi / 2;
  for (const s of [-1, 1]) {
    box(g, rim, s * 1.02, 1.26, z, 0.18, 2.54, 0.26);
    box(g, "#9d8163", s * 0.45, 1.28, z + 0.1, 0.82, 2.38, 0.05);
    for (let i = 0; i < 3; i++)
      box(g, wood, s * 0.45, 0.5 + i * 0.78, z + 0.14, 0.69, 0.64, 0.06);
  }
  const pt = (j: number, r: number) => [
    r * Math.cos((j * pi) / 16),
    2.52 + r * Math.sin((j * pi) / 16),
    z + 0.05,
  ];
  for (let j = 0; j < 16; j++) {
    rod(g, rim, pt(j, 1.025), pt(j + 1, 1.025), 0.126, 1, 8);
    if (j % 2 === 1) rod(g, "#bd9252", [0, 2.52, z + 0.12], pt(j, 0.94), 0.033);
  }
}

// Shared pierced timber screens for the long street walls around temple courts.
export const jaali = new T.MeshLambertMaterial({
  map: painted(384, 384, (c) => {
    c.fillStyle = "#140f0d";
    c.fillRect(0, 0, 384, 384);
    for (const slope of [-1, 1])
      for (let i = -384; i < 768; i += 27) {
        c.beginPath();
        c.moveTo(0, i);
        c.lineTo(384, i + slope * 384);
        c.strokeStyle = "#4b291b";
        c.lineWidth = 8;
        c.stroke();
        c.strokeStyle = "#885232";
        c.lineWidth = 2;
        c.stroke();
      }
    for (let i = 0; i <= 3; i++) {
      const x = i * 128;
      c.fillStyle = "#2c180f";
      c.fillRect(x - 11, 0, 22, 384);
      c.fillStyle = "#784022";
      c.fillRect(x - 4, 0, 6, 384);
    }
    for (const y of [0, 78, 310, 384]) {
      c.fillStyle = "#271611";
      c.fillRect(0, y - 10, 384, 20);
      c.fillStyle = "#995d33";
      c.fillRect(0, y - 8, 384, 4);
    }
  }),
});

export function courtWall(
  g: T.Object3D,
  w: number,
  h: number,
  levels: number,
  door: boolean,
) {
  const wood = "#45241a";
  const count = Math.max(1, Math.round(w / 3.24)),
    bay = w / count;
  box(g, wood, 0, h - 0.14, 0, w + 0.16, 0.22, 0.38);
  box(g, "#977560", 0, 0.21, 0, w, 0.42, 0.25);
  if (w < 1.5 || h < 1.9) return;
  for (let floor = 0; floor < Math.min(4, levels); floor++) {
    const height = h / levels,
      y = height * (floor + 0.49);
    if (floor) box(g, wood, 0, height * floor, 0, w, 0.113, 0.22);
    for (let i = 0; i < count; i++) {
      const x = bay * (i + 0.5) - w * 0.5;
      const entrance = door && !floor && i === Math.floor(count / 2);
      const width = Math.min(entrance ? 1.48 : 2.27, bay * 0.71);
      const tall = Math.min(
        entrance ? 2.28 : 1.54,
        height * (entrance ? 0.81 : 0.5),
      );
      const cy = entrance ? tall / 2 + 0.14 : y;
      box(g, wood, x, cy, 0.065, width + 0.19, tall + 0.18, 0.17);
      if (entrance) {
        for (const s of [-1, 1])
          box(
            g,
            "#72452e",
            x + s * width * 0.256,
            cy,
            0.157,
            width * 0.477,
            tall,
            0.06,
          );
        frieze(group(g, x, 0, 0), cy + tall / 2, 0.2, width + 0.35, 0.21);
      } else {
        panel(g, jaali, x, cy, 0.16, width, tall);
        box(g, wood, x, cy - tall / 2 - 0.08, 0.145, width + 0.36, 0.14, 0.37);
      }
    }
  }
}
