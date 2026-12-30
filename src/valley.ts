import { parkX, parkZ } from "./buddhaPark";
import { patanShrine } from "./patan";
import { fit } from "./survey";
import { nyatapola, shahidGate } from "./squares";
import { statue } from "./sculpture";
import * as T from "three";
import { group, box, cyl, rod, ball, pi, V, bake, G } from "./art";
import { stupa, tieredTemple as pagoda } from "./street";
import { stone, lime, goldLeaf } from "./material";
import detailed from "./sites.json";
import { elevation } from "./relief";

// Site centres in projected OSM coordinates. Radii are gameplay clearances.
export const sites: [string, number, number, number, string][] = [
  ["Boudhanath Stupa", 4138.4, -2380, 35, "boudha"],
  ["Buddha Park", parkX, parkZ, 11, "park"],
  ["Swayambhunath", -2919.4, -1654.4, 13, "stupa"],
  ["Pashupatinath Temple", 2826.4, -1159.5, 11, "gold"],
  ["Mahabouddha Temple", 704.2, 3435, 5, "terracotta"],
  ["Rudra Varna Mahavihar", 713.1, 3521, 7, "vihara"],
  ["Yog Narendra Malla Column", 494.6, 2959.1, 1.6, "column"],
  ["Nyatapola Temple", 10784.1, 3167.8, 14, "five"],
  ["Kasthamandap", -1402.2, -435.9, 12, "hall"],
  ["Shahid Gate", -495.6, 45.9, 13, "gate"],
  ["Dharahara", -771.5, -60.1, 9, "tower"],
  ["Changu Narayan", 10638.6, -1811.2, 8, "double"],
  ["Krishna Mandir", 489.5, 2922.6, 7, "stone"],
  ["Taleju Bhawani", -1187.4, -543.2, 15, "triple"],
  ["Patan Taleju", 515, 2969.3, 9, "triple"],
  ["Nama Buddha", 2724.7, -3227.7, 12, "stupa"],
];
export type Point = [
  number,
  number,
  number,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
];
export const features = new Map<string, Point[]>();
export const directory: Point[] = [];
export function loadSites(points: Point[]) {
  for (const p of points) {
    const [x, z, w, name, b, h, m, l] = p;
    if (name) directory.push(p);
    if (
      !p[12] &&
      !p[13] &&
      l !== "street_lamp" &&
      !["temple", "stupa", "shrine", "pagoda"].includes(b) &&
      m !== "stupa" &&
      h !== "monument"
    )
      continue;
    if (Math.hypot(x + 495.6, z - 45.9) < 1) continue;
    if (
      (!p[12] &&
        sites.some(([, a, d, r]) => Math.hypot(a - x, d - z) < r + 2)) ||
      Math.hypot(x - 2551, z + 1759) < 10
    )
      continue;
    if (
      !p[12] &&
      detailed.some(
        (s) =>
          Math.hypot(x - s.x, z - s.z) <
          Math.min(12, Math.max(s.w, s.d) * 0.45),
      )
    )
      continue;
    if (w > 50) continue;
    const key = Math.floor(x / 240) + "_" + Math.floor(z / 240);
    if (!features.has(key)) features.set(key, []);
    features.get(key)!.push(p);
  }
}
// Prefer the interactive journal models where the two datasets overlap.
export const additional = sites.filter(
  ([, x, z, , type]) =>
    type !== "park" &&
    (x > 5000 ||
      (!detailed.some((s) => Math.hypot(x - s.x, z - s.z) < 10) &&
        x !== 4138.4)),
);
const brass = "#bd8541",
  timber = "#40261e";
function spire(g: G, x: number, y: number, z: number, s: number) {
  const q = group(g, x, y, z);
  q.scale.setScalar(s);
  for (let j = 0; j < 9; j++) {
    let r = 1.4 * (1 - (j / 11) ** 1.6);
    cyl(q, stone, 0, j * 0.44, 0, r, 0.47, 0.88, 8);
    cyl(q, "#ad9a86", 0, j * 0.44 + 0.15, 0, r + 0.04, 0.1, 1, 8);
  }
  cyl(q, brass, 0, 4.35, 0, 0.45, 1.35, 0.03);
}
function mandir(g: G) {
  for (let i = 0; i < 3; i++) {
    const w = 12 - i * 2.6,
      h = 0.8 + i * 3.6;
    box(g, stone, 0, h, 0, w, 1, w);
    box(g, "#ab9380", 0, h + 0.56, 0, w + 0.5, 0.2, w + 0.5);
    box(g, stone, 0, h + 2, 0, w * 0.53, 3, w * 0.53);
    for (let k = 0; k < 4; k++) {
      let f = group(g, 0, h, 0, (k * pi) / 2);
      for (let j = -2; j <= 2; j++) {
        let x = (j * (w - 1)) / 4;
        cyl(f, stone, x, 2, w / 2 - 0.42, 0.24, 2.9, 1, 8);
        for (let y of [0.84, 3.15])
          box(f, stone, x, y, w / 2 - 0.42, 0.78, 0.41, 0.76);
      }
      if (i > 0)
        for (let j of [-1, 0]) spire(f, j * w * 0.41, 0, w * 0.45, 0.55);
    }
  }
  spire(g, 0, 11.5, 0, 2.24);
}
function build(g: G, type: string, r: number) {
  if (type === "stone") {
    mandir(g);
    return;
  }
  if (type === "boudha") {
    for (let i = 0; i < 3; i++) {
      const w = 56 - 7 * i;
      for (let j = 0; j < 2; j++)
        box(
          g,
          lime,
          0,
          1.15 + i * 2.3,
          0,
          j ? w : w + 11,
          2.32,
          j ? w + 11 : w,
        );
    }
    for (let i = 0; i < 4; i++) {
      const f = group(g, 0, 0, 0, (i * pi) / 2);
      for (let j = 0; j < 31; j++) {
        box(f, stone, 0, 0.11 + j * 0.22, 35 - j * 0.44, 5, 0.24, 0.5);
        for (let sign of [-1, 1])
          box(
            f,
            lime,
            sign * 2.8,
            0.6 + j * 0.22,
            35 - j * 0.44,
            0.65,
            1.25,
            0.51,
          );
      }
    }
    stupa(group(g, 0, 6.84, 0), 8).scale.set(2.18, 1.54, 2.18);
  } else if (type === "stupa") stupa(g, 8).scale.setScalar(r / 9);
  else {
    if (type === "five") {
      nyatapola(g);
      return;
    }
    const hall = type === "hall";
    const q = group(g, 0, 0, 0);
    q.scale.set(r / 5.7, hall ? 0.89 : type === "gold" ? 1.78 : 1.31, r / 5.7);
    pagoda(q, ["gold", "double"].includes(type) ? 2 : 3, type === "gold");
  }
}
export function monuments(scene: T.Scene) {
  const roots = additional.map(([, x, z, r, type]) => {
    const g = group(scene, x, elevation(x, z), z);
    if (["terracotta", "vihara", "column"].includes(type)) {
      patanShrine(g, type);
      bake(g);
      return g;
    }
    if (type === "gate") {
      shahidGate(g);
      bake(g);
      return g;
    }
    if (type === "five") {
      g.rotation.y = -0.3474;
      g.scale.set(21.7 / 27, 1, 26.7 / 27);
      box(g, stone, 0, -1.99, 0, 27.2, 4, 27.2);
    } else {
      if (type === "double") g.rotation.y = -0.252;
      cyl(g, stone, 0, -1.95, 0, r * 1.25, 4, 1, 48);
    }
    build(g, type, r);
    bake(g);
    return g;
  });
  return (p: V) => {
    for (const g of roots)
      g.visible = Math.hypot(p.x - g.position.x, p.z - g.position.z) < 450;
  };
}
export function lamp(g: G, x: number, z: number, yaw: number) {
  const q = group(g, x, 0, z, yaw);
  cyl(q, "#55585a", 0, 3.6, 0, 0.105, 7.4, 0.55, 7);
  cyl(q, "#343334", 0, 0.56, 0, 0.17, 1.18, 0.87, 7);
  rod(q, "#646466", [0, 7.15, 0], [1.68, 7.68, 0], 0.055);
  rod(q, "#525353", [0, 6.61, 0], [1.18, 7.51, 0], 0.031);
  box(q, "#313332", 1.86, 7.68, 0, 1.07, 0.14, 0.39);
  box(q, "!#ffde99", 1.86, 7.59, 0, 0.96, 0.05, 0.32);
}
export function feature(g: G, p: Point) {
  const [x, z, w, name, b, h, m, l] = p;
  if (l === "street_lamp") {
    lamp(g, x, z, 0);
    return;
  }
  const q = group(g, x, 0, z),
    s = T.MathUtils.clamp(w || 4, 2, 15);
  if (p[12] || ["bust", "statue"].includes(p[13])) {
    statue(q, name, p.includes("bust"));
    return;
  }
  if (b === "stupa" || m === "stupa") {
    q.scale.setScalar(s / 18);
    cyl(q, lime, 0, 1, 0, 9, 2, 0.84, 20);
    ball(q, lime, 0, 2, 0, 13, 12, 13);
    box(q, "#f9da91", 0, 9, 0, 3, 3, 3);
    cyl(q, goldLeaf, 0, 14, 0, 2.8, 8, 0.04, 16);
  } else if (b === "temple" || b === "shrine" || b === "pagoda") {
    const dims = fit[Math.round(10 * x) + ":" + Math.round(10 * z)];
    if (dims) {
      q.rotation.y = dims[0];
      q.scale.set(
        dims[1] / 12,
        Math.min(1.62, Math.sqrt(dims[1] * dims[2]) / 12),
        dims[2] / 12,
      );
    } else q.scale.setScalar(s / 12);
    pagoda(
      q,
      name === "Bhairabnath Temple" || b === "pagoda" ? 3 : w > 10 ? 2 : 1,
    );
  } else if (h === "monument") {
    box(q, stone, 0, 0.42, 0, 2, 0.86, 2);
    box(q, timber, 0, 1.7, 0, 1.36, 1.88, 1.36);
    cyl(q, brass, 0, 3.97, 0, 0.6, 2.7, 0.09, 6);
  }
}
