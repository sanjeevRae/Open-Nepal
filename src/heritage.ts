import * as T from "three";
import sites from "./sites.json";
import { group, G, V, bake, pi, box, cyl, rod, ball } from "./art";
import { flags, pagoda, stupa, tree } from "./street";
import { stone, lime, goldLeaf } from "./material";
import { random } from "./art";

export const destinations = [
  {
    name: "Boudha",
    local: "बौद्धनाथ",
    x: 4141.6,
    z: -2376.1,
    approach: [4141.6, -2329.1],
    note: "The great stupa is the heart of Boudha. Pilgrims follow the circular kora path clockwise, turning prayer wheels along the outer wall.",
  },
  {
    name: "Swayambhunath",
    local: "स्वयम्भूनाथ",
    x: -2919.4,
    z: -1654.4,
    approach: [-2895, -1648],
    note: "The hilltop stupa looks out over the Kathmandu Valley. The gilded towers on the terrace are called shikharas.",
  },
  {
    name: "Kasthamandap",
    local: "काष्ठमण्डप",
    x: -1401.4,
    z: -443.1,
    approach: [-1378, -439],
    note: "Kathmandu takes its name from this timber pavilion. The square has long been a crossroads for traders.",
  },
  {
    name: "Krishna Mandir",
    local: "कृष्ण मन्दिर",
    x: 489.5,
    z: 2922.6,
    approach: [502, 2943],
    note: "Stone pillars and a cluster of gilded pinnacles distinguish this shrine in Patan Durbar Square.",
  },
  {
    name: "Dharahara",
    local: "धरहरा",
    x: -771.5,
    z: -60.1,
    approach: [-745, -57],
    note: "The tower at Sundhara was rebuilt after the 2015 earthquake. Its circular balcony overlooks the city.",
  },
  {
    name: "Chabahil Stupa",
    local: "चारुमती विहार",
    x: 2551.44,
    z: -1758.98,
    approach: [2569, -1757],
    note: "The stupa is associated with Charumati. Walk clockwise around the prayer wheels.",
  },
  {
    name: "Northern Ashok Stupa",
    local: "अशोक स्तूप",
    x: 747.2,
    z: 2533,
    approach: [761, 2553],
    note: "One of four stupas traditionally marking Patan’s cardinal directions, near the northern approach to the old city.",
  },
];
export const radius = (x: number, z: number) =>
  Math.hypot(x + 2919.4, z + 1654.4);
// A playable approximation of the hill. The slope and stair treads share a profile.
export function elevation(x: number, z: number) {
  const r = radius(x, z);
  return Math.max(0, Math.min(36, (118 - r) * 0.4));
}
export function specialBuilding(x: number, z: number) {
  return sites.some(
    ({ bounds: [a, b, c, d] }) =>
      Math.abs(x - (a + c) / 2) < 1.4 && Math.abs(z - (b + d) / 2) < 1.4,
  );
}
export const boudhaDistance = (x: number, z: number) =>
  Math.hypot(x - 4141.6, z + 2376.1);
export function monumentHit(x: number, z: number) {
  if (boudhaDistance(x, z) < 40) return true;
  for (const s of sites) {
    const a = x - s.x,
      b = z - s.z;
    if (Math.abs(a) > 18 || Math.abs(b) > 18) continue;
    if (
      s.name.includes("Stupa") ||
      s.name === "Swayambhunath" ||
      s.name === "Dharahara"
    ) {
      if (Math.hypot(a, b) < s.w * 0.5) return true;
    } else if (
      Math.abs(a * Math.cos(s.angle) - b * Math.sin(s.angle)) < s.w * 0.45 &&
      Math.abs(b * Math.cos(s.angle) + a * Math.sin(s.angle)) < s.d * 0.45
    )
      return true;
  }
  return false;
}
const carved = new T.MeshLambertMaterial({ map: lime.map, color: 0xb79e85 });
const bronze = "#bf8239",
  wood = "#48221b",
  sand = "#bca088";
function shikhara(g: G) {
  for (let j = 0; j < 4; j++)
    box(g, stone, 0, j * 0.38 + 0.18, 0, 14 - j, 0.39, 14 - j);
  for (let k = 0; k < 3; k++) {
    const w = 10.6 - k * 2.1,
      y = 1.52 + k * 3.38;
    box(g, carved, 0, y + 1.48, 0, w * 0.56, 3, w * 0.56);
    for (let side = 0; side < 4; side++) {
      const face = group(g, 0, y, 0, (side * pi) / 2);
      box(face, wood, 0, 1.28, w * 0.286, 1.62, 2.58, 0.16);
      for (let s of [-1, 1])
        box(face, bronze, s * 0.91, 1.36, w * 0.302, 0.095, 2.72, 0.1);
      for (let j = -3; j <= 3; j++) {
        box(face, bronze, j * 0.213, 1.24, w * 0.305, 0.035, 2.35, 0.05);
        box(face, wood, j * 1.04, 2.84, w * 0.46, 0.26, 0.35, 1.35);
      }
      for (let j = -2; j <= 2; j++) {
        const x = (j * w) / 4;
        cyl(face, carved, x, 1.46, w / 2, 0.205, 2.95, 1, 8);
        for (let h of [0.23, 2.66])
          box(face, "#80665a", x, h, w / 2, 0.57, 0.32, 0.57);
        if (k === 2 && j !== 0) {
          cyl(face, carved, x, 4.62, w / 2, 0.81, 2.61, 0.21, 8);
          cyl(face, bronze, x, 6.14, w / 2, 0.24, 0.74, 0.05, 8);
        }
      }
    }
    box(g, "#715348", 0, y + 3, 0, w + 1, 0.37, w + 1);
    box(g, sand, 0, y + 3.28, 0, w + 1.47, 0.2, w + 1.47);
  }
  for (let i = 0; i < 9; i++)
    cyl(g, carved, 0, 12 + i * 0.99, 0, 3.33 - i * 0.282, 1.03, 0.89, 12);
  cyl(g, goldLeaf, 0, 21.95, 0, 0.87, 2.6, 0.05);
}
function tower(g: G) {
  cyl(g, lime, 0, 32, 0, 6.6, 64, 0.71, 40);
  for (let i = 0; i < 12; i++) {
    const y = 2 + i * 5.25,
      r = 6.6 - y * 0.03;
    cyl(g, "#c1aca0", 0, y, 0, r + 0.16, 0.32, 1, 36);
    for (let j = 0; j < 8; j++) {
      const slot = group(g, 0, y, 0, (j * pi) / 4);
      box(slot, "#e0cbaf", 0, 2.32, r - 0.03, 1.51, 2.9, 0.18);
      box(slot, "#213345", 0, 2.32, r + 0.09, 1.16, 2.56, 0.09);
      box(slot, "#d9c9b8", 0, 2.36, r + 0.15, 0.068, 2.51, 0.05);
    }
  }
  for (let y of [61, 62, 63.5, 67])
    cyl(g, lime, 0, y, 0, y < 65 ? 7 : 5.2, 0.37, 1, 36);
  cyl(g, "#3c4954", 0, 65, 0, 4.88, 4, 1, 40);
  for (let i = 0; i < 40; i++) {
    const f = group(g, 0, 0, 0, (i * pi) / 20);
    cyl(f, "white", 0, 64, 4.91, 0.14, 6);
    cyl(f, wood, 0, 62.75, 6.89, 0.065, 1.6);
  }
  cyl(g, lime, 0, 68, 0, 5, 2.6, 0.69, 36);
  cyl(g, goldLeaf, 0, 71.2, 0, 3.62, 4.6, 0.03, 32);
}
function boudha(scene: T.Scene) {
  const g = group(scene, 4141.6, 0, -2376.1);
  cyl(g, stone, 0, -0.083, 0, 52, 0.24, 1, 96);
  // The stepped plinth inside the ring of prayer wheels.
  for (let i = 0; i < 4; i++) {
    const w = 51 - i * 5;
    box(g, lime, 0, 0.85 + 1.64 * i, 0, w, 1.68, w);
    for (let j = 0; j < 4; j++) {
      const a = group(g, 0, 1.64 * i, 0, (j * pi) / 2);
      box(a, lime, 0, 0.84, w * 0.5, w * 0.52, 1.66, 5.5);
      box(a, "#c9bfb3", 0, 1.59, w * 0.5, w * 0.54, 0.13, 5.8);
      const finial = group(a, w * 0.48, 1.66, w * 0.48);
      cyl(finial, lime, 0, 0.83, 0, 1.21, 1.66, 0.73);
      ball(finial, lime, 0, 1.68, 0, 1.93, 1.88, 1.93);
      cyl(finial, bronze, 0, 3.18, 0, 0.52, 1.71, 0.06);
    }
  }
  stupa(group(g, 0, 5.2, 0), 24).scale.set(2.49, 1.6, 2.49);
  for (let i = 0; i < 108; i++) {
    const a = group(g, 0, 0, 0, (i * pi) / 54);
    box(a, lime, 0, 1.9, 39, 2.37, 3.8, 1.3);
    box(a, lime, 0, 3.76, 39, 2.43, 0.28, 1.67);
    box(a, wood, 0, 1.54, 39.68, 1.38, 1.39, 0.11);
    cyl(a, bronze, 0, 1.52, 39.74, 0.45, 1.12, 1, 8);
    box(
      a,
      i % 6 ? "#ab371d" : "#ffaf19",
      0,
      2.32,
      39.86,
      1.64,
      0.18,
      0.71,
    ).rotation.x = 0.29;
    if (i % 9 === 4) {
      cyl(a, wood, 0, 6.06, 39, 0.077, 5.1, 1, 6);
      box(a, i % 2 ? "#962417" : "#c98516", 0, 7.37, 39, 0.81, 2.54, 0.058);
    }
  }
  return bake(g);
}
export const trailPoint = (t: number, dir = 1) => {
  const r = 118 - t * 90,
    a = dir * (1 - t) * 2.57;
  return new V(-2919.4 + r * Math.cos(a), t * 36, -1654.4 + r * Math.sin(a));
};
function hill(scene: T.Scene) {
  const g = group(scene, -2919.4, 0, -1654.4),
    rng = random(24);
  cyl(g, "#6a7546", 0, 17.91, 0, 118, 36, 28 / 118, 128);
  cyl(g, stone, 0, 35.87, 0, 28, 0.29, 1, 80);
  for (let j = 0; j < 365; j++)
    box(
      g,
      stone,
      118 - ((j + 0.5) * 90) / 365,
      (36 * j) / 365 - 0.045,
      0,
      0.25,
      0.27,
      6.4,
    );
  for (const side of [-1, 1]) {
    for (let i = 0; i < 114; i++) {
      const p = trailPoint(i / 114, side),
        q = trailPoint((i + 1) / 114, side);
      if (Math.abs(p.z + 1654.4) < 4.4) continue;
      const path = group(
        g,
        (p.x + q.x) / 2 + 2919.4,
        (p.y + q.y) / 2 - 0.12,
        (p.z + q.z) / 2 + 1654.4,
        Math.atan2(q.x - p.x, q.z - p.z),
      );
      box(
        path,
        "#af916d",
        0,
        0,
        0,
        3.36,
        0.61,
        p.distanceTo(q) + 0.24,
      ).rotation.x = -Math.asin((q.y - p.y) / p.distanceTo(q));
      if (i % 9 === 0) {
        cyl(path, wood, side * 1.33, 1, 0, 0.097, 2.26, 1, 6);
        box(path, "#194841", side * 1.33, 1.76, 0, 1.2, 0.53, 0.14);
        box(path, "#ffd370", side * 1.33, 1.76, 0.08, 0.71, 0.11, 0.02);
      }
    }
  }
  for (let j = 0; j < 7; j++) {
    const x = 112 - 12 * j,
      y = (118 - x) * 0.4;
    for (const s of [-1, 1]) {
      cyl(g, wood, x, y + 2, 4 * s, 0.083, 4.9);
      box(g, stone, x, y + 0.54, s * 4, 1.26, 1.34, 1.24);
      cyl(g, bronze, x, y + 1.67, 4 * s, 0.57, 1, 0.25);
    }
    flags(g, [x, y + 4.4, -4], [x, y + 4.4, 4], 0.39);
  }
  for (let j = 0; j < 100; j++) {
    const a = rng() * (pi * 2 - 0.34) + 0.17,
      r = 35 + rng() * 75;
    if (Math.abs(Math.min(a, 2 * pi - a) - ((r - 28) / 90) * 2.57) * r < 3)
      continue;
    const t = group(
      g,
      r * Math.cos(a),
      (118 - r) * 0.4 - 0.35,
      r * Math.sin(a),
    );
    tree(t, 0, 0, rng);
  }
  for (let s of [-1, 1]) {
    for (let j = 0; j <= 15; j++) {
      const x = 118 - j * 6,
        y = j * 2.4;
      cyl(g, wood, x, y + 0.58, s * 3.17, 0.112, 1.5);
      if (j)
        rod(
          g,
          bronze,
          [x, y + 1.25, 3.17 * s],
          [x + 6, y - 1.15, 3.17 * s],
          0.086,
        );
    }
  }
  return bake(g);
}
export function heritage(scene: T.Scene) {
  let bauddha: T.Object3D | undefined, terrace: T.Object3D | undefined;
  const models = new Map<(typeof sites)[number], T.Object3D>();
  return (p: V) => {
    if (boudhaDistance(p.x, p.z) < 355 && !bauddha) bauddha = boudha(scene);
    if (bauddha) bauddha.visible = boudhaDistance(p.x, p.z) < 355;
    if (radius(p.x, p.z) < 420 && !terrace) terrace = hill(scene);
    if (terrace) terrace.visible = radius(p.x, p.z) < 420;
    let built = 0;
    for (const s of sites) {
      const distance = Math.hypot(p.x - s.x, p.z - s.z);
      const existing = models.get(s);
      if (existing) {
        existing.visible = distance < 330;
        continue;
      }
      if (distance > 330 || (built >= 1 && distance > 45)) continue;
      built++;
      const g = group(scene, s.x, elevation(s.x, s.z), s.z, s.angle);
      let size = 12,
        height = 1;
      if (s.name === "Dharahara") {
        tower(g);
        size = 13.2;
      } else if (s.name === "Taleju Bell") {
        for (const i of [-1, 1]) box(g, wood, i * 3.2, 3, 0, 0.54, 6, 0.55);
        box(g, wood, 0, 6, 0, 8, 0.54, 0.54);
        cyl(g, bronze, 0, 3.29, 0, 1.85, 3.5, 0.33, 22);
        ball(g, bronze, 0, 1.41, 0, 0.6, 0.7, 0.6);
      } else if (/Swayambhunath|Stupa|Chaitya/.test(s.name)) {
        stupa(g);
        size = 18;
        height = s.w / 18;
      } else if (/Shikhara|Krishna|Chyasim/.test(s.name)) {
        shikhara(g);
        size = 14;
        height = Math.max(0.65, s.w / 14);
      } else {
        pagoda(g);
        height = Math.min(1.4, Math.sqrt(s.w * s.d) / 12);
      }
      g.scale.set(s.w / size, height, s.d / size);
      models.set(s, bake(g));
    }
  };
}
