import { holyGround, precinctHit, replacedSite, temple } from "./precinct";
import { palaceHit } from "./palace";
import { hasReplacement } from "./localModels";
import { frieze, valance, offering } from "./ornament";
import { buddhaPark, parkX, parkZ, inPark } from "./buddhaPark";
import { swayambhu, summitHit, summitWheel } from "./swayambhu";
import { kasthamandap, krishna, dharahara } from "./squares";
import { elevation as terrain } from "./relief";
import { goldenTemple, civic, talejuBell } from "./monuments";
import { triplePagoda } from "./nepali";
import * as T from "three";
import sites from "./sites.json";
import {
  put,
  painted,
  panel,
  group,
  G,
  V,
  bake,
  pi,
  box,
  cyl,
  rod,
  ball,
} from "./art";
import { flags, pagoda, stupa, tree } from "./street";
import { scanned, texture, stone, lime, goldLeaf } from "./material";
import { random } from "./art";

const tours = [
  [
    "Pashupatinath",
    "पशुपतिनाथ",
    "The two-tiered gilded pagoda stands on the west bank of the Bagmati. View the temple from the public approach.",
  ],
  [
    "Hiranya Varna Mahavihar",
    "हिरण्यवर्ण महाविहार",
    "Patan’s Golden Temple is a Buddhist monastery in Kwa Bahal.",
  ],
  [
    "Narayanhiti Palace Museum",
    "नारायणहिटी दरबार",
    "The former royal palace opened as a museum after Nepal became a republic.",
  ],
  [
    "Shechen Gompa",
    "शेचेन गुम्बा",
    "A Tibetan Buddhist monastery north of the great stupa at Boudha.",
  ],
  [
    "Jagan Nath Temple",
    "जगन्नाथ मन्दिर",
    "Look for the timber roof struts on this temple in Kathmandu Durbar Square.",
  ],
  [
    "Jaisi Deval Temple",
    "जैसीदेवल",
    "The raised temple platform marks an old route south from Basantapur.",
  ],
  [
    "Maju Dega Mandir",
    "माजु देगः",
    "This elevated temple overlooks the bustle of Kathmandu Durbar Square.",
  ],
  [
    "Durbar High School",
    "दरबार हाई स्कुल",
    "The long school facade faces Rani Pokhari.",
  ],
  [
    "seto machendra bahal",
    "सेतो मच्छिन्द्रनाथ",
    "Jana Bahal is associated with the annual Seto Machhindranath chariot procession.",
  ],
  [
    "Tridevi Temple",
    "त्रिदेवी मन्दिर",
    "A courtyard shrine at the approach to Thamel.",
  ],
  [
    "Taleju Temple",
    "तलेजु मन्दिर",
    "This temple belongs to the royal precinct of Patan.",
  ],
  [
    "Gopinath Temple",
    "गोपीनाथ मन्दिर",
    "Part of the historic temple ensemble around Hanuman Dhoka.",
  ],
].flatMap(([name, local, note]) => {
  const s = sites.find((site) => site.name === name);
  if (name === "Pashupatinath")
    return [
      {
        name,
        local,
        note,
        x: temple.x,
        z: temple.z,
        approach: [2727, -1185.56],
      },
    ];
  return s?.view
    ? [{ name, local, note, x: s.x, z: s.z, approach: s.view }]
    : [];
});
export const destinations = [
  ...tours,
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
    approach: [-2895.5, -1648.9],
    note: "The eastern stairway leads past the Vajra, between the Pratapur and Anantapur towers. Walk clockwise around the stupa to turn the prayer wheels.",
  },
  {
    name: "Kasthamandap",
    local: "काष्ठमण्डप",
    x: -1402.2,
    z: -435.9,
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
  return (
    holyGround(x, z) +
    terrain(x, z) +
    Math.max(0, Math.min(36, (118 - r) * 0.4))
  );
}
export function specialBuilding(x: number, z: number) {
  return sites.some(
    ({ bounds: [a, b, c, d] }) =>
      Math.abs(x - (a + c) / 2) < 1.4 && Math.abs(z - (b + d) / 2) < 1.4,
  );
}
export const boudhaDistance = (x: number, z: number) =>
  Math.hypot(x - 4141.6, z + 2376.1);
export function monumentHit(x: number, z: number, clearance = 0) {
  if (precinctHit(x, z, clearance)) return true;
  if (palaceHit(x, z, clearance)) return true;
  if (inPark(x, z, clearance)) return true;
  if (radius(x, z) < 130) return summitHit(x + 2919.4, z + 1654.4, clearance);
  if (boudhaDistance(x, z) < 40) return true;
  for (const s of sites) {
    if (replacedSite(s.name)) continue;
    const a = x - s.x,
      b = z - s.z;
    if (
      Math.abs(a) + Math.abs(b) > s.w + s.d ||
      s.name === "Narayanhiti Palace Museum"
    )
      continue;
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
// Geometry and baked procedural textures adapted from photorealistic_3d_boudhanath_stupa.html.
// Preserve the game's 40 m kora wall and its existing 45 m checkpoint circle.
const niches = 147;
let activeWheel = -1,
  spinStart = 0;
export function besideWheels(p: V) {
  return (
    boudhaDistance(p.x, p.z) < 42.6 || summitWheel(p.x + 2919.4, p.z + 1654.4)
  );
}
export function turnWheels(p: V) {
  if (summitWheel(p.x + 2919.4, p.z + 1654.4, true)) return;
  activeWheel =
    (Math.round((Math.atan2(p.x - 4141.6, p.z + 2376.1) * niches) / (2 * pi)) +
      niches) %
    niches;
  spinStart = performance.now();
}
// Request the small stupa maps alongside the initial street textures. Loading
// on first approach used to leave a black dome through the arrival shot.
const floor = new T.MeshLambertMaterial({ map: texture("stone", 23, 23) });
const hammered = new T.MeshPhongMaterial({
  map: texture("hammered"),
  shininess: 24,
  specular: 0xe8af5a,
});
const face = new T.MeshLambertMaterial({
  map: texture("harmika"),
  emissive: 0x382514,
});
// Stretch the upper saffron arches down to the visible part of the hemisphere.
const dome = texture("dome", 1, 0.55);
dome.offset.y = 0.45;
const plaster = new T.MeshLambertMaterial({ map: dome, emissive: 0x302714 });
function boudha(scene: T.Scene) {
  const g = group(scene, 4141.6, terrain(4141.6, -2376.1), -2376.1);
  cyl(g, floor, 0, -0.083, 0, 52, 0.24, 1, 96);
  const a = group(g);
  a.scale.set(0.97, 0.91, 0.97);
  // Stepped mandala terraces and votive chaityas.
  for (const [i, [w, projection, depth, y, h]] of [
    [49, 28, 3.8, 0, 2.35],
    [41, 23.5, 3.1, 2.35, 2.1],
    [34.4, 19.8, 2.5, 4.45, 1.85],
  ].entries()) {
    box(a, lime, 0, y + h / 2, 0, w, h, w);
    box(a, "#d4cbb8", 0, y + h, 0, w + 0.2, 0.14, w + 0.2);
    for (let j = 0; j < 4; j++) {
      const side = group(a, 0, y, 0, (j * pi) / 2);
      box(side, lime, 0, h / 2, (w + depth) / 2, projection, h, depth);
      box(
        side,
        "#d4cbb8",
        0,
        h,
        (w + depth) / 2,
        projection + 0.32,
        0.14,
        depth + 0.2,
      );
      if (i === 2) continue;
      const finial = group(side, w * 0.454, h, w * 0.454);
      cyl(finial, lime, 0, 0.83, 0, 1.21, 1.66, 0.73);
      ball(finial, lime, 0, 1.68, 0, 1.93, 1.88, 1.93);
      cyl(finial, hammered, 0, 3.18, 0, 0.52, 1.71, 0.06);
    }
  }
  for (let i = 0; i < 12; i++)
    box(a, lime, 0, 0.26 + i * 0.52, 29.8 - i * 0.86, 5.6, 0.52, 0.92);
  cyl(a, lime, 0, 7.3, 0, 19, 2, 18.6 / 19, 80);
  for (let i = 0; i < 108; i++) {
    const niche = group(a, 0, 0, 0, (i * pi) / 54);
    box(niche, wood, 0, 7.36, 18.88, 0.76, 1.1, 0.26);
    box(niche, bronze, 0, 7.95, 18.91, 0.85, 0.1, 0.38);
  }
  put(
    a,
    new T.SphereGeometry(18.5, 72, 32, 0, 2 * pi, 0, pi / 2),
    plaster,
    0,
    8.15,
    0,
    1,
    0.65,
    1,
  );
  box(a, hammered, 0, 22.16, 0, 6.35, 4.48, 6.35);
  for (let i = 0; i < 4; i++)
    panel(group(a, 0, 0, 0, (i * pi) / 2), face, 0, 21.7, 3.182, 6.35, 3.65);
  const red = "#b92d28",
    blue = "#213d76";
  box(a, red, 0, 23.85, 0, 7.45, 0.88, 7.45);
  box(a, blue, 0, 24.42, 0, 7.25, 0.65, 7.25);
  for (let j = 0; j < 4; j++) {
    const band = group(a, 0, 0, 0, (j * pi) / 2);
    frieze(band, 24.41, 3.634, 7.24, 0.34);
    valance(band, 23.93, 3.741, 7.48, 0.46);
    for (const s of [-1, 1])
      box(band, hammered, s * 3.14, 21.72, 3.22, 0.13, 3.57, 0.146);
  }
  for (let i = 0; i < 13; i++) {
    const w = 5.25 - (i * 3.75) / 12,
      y = 24.75 + i * 0.56;
    box(a, hammered, 0, y + 0.24, 0, w, 0.48, w);
    box(a, "#8a4e14", 0, y + 0.52, 0, w * 0.9, 0.08, w * 0.9);
  }
  cyl(a, "#ffb422", 0, 32.39, 0, 2.45, 0.72, 0.94, 24);
  cyl(a, red, 0, 32.91, 0, 2.52, 0.52, 0.96, 24);
  cyl(a, blue, 0, 33.28, 0, 2.58, 0.42, 0.97, 24);
  cyl(a, hammered, 0, 34.04, 0, 2.68, 1.1, 0.92, 28);
  cyl(a, hammered, 0, 35.04, 0, 2.55, 1.1, 0.01, 28);
  cyl(a, hammered, 0, 36.89, 0, 0.32, 2.6, 0.01, 12);
  for (const x of [-1, 1])
    for (const z of [-1, 1])
      rod(a, bronze, [1.72 * x, 34.42, 1.72 * z], [0, 37.51, 0], 0.048);
  // The projecting ribs, hanging rim and gold fringe sit above the flag ties.
  for (let j = 0; j < 36; j++) {
    const f = group(a, 0, 0, 0, (j * pi) / 18);
    rod(f, hammered, [0, 35.61, 0.214], [0, 34.568, 2.537], 0.046, 1, 5);
    cyl(f, bronze, 0, 33.561, 2.625, 0.019, 0.648, 1, 5);
    cyl(f, hammered, 0, 33.215, 2.625, 0.093, 0.146, 0.33, 7);
    if (j % 3 === 0) {
      rod(f, hammered, [0, 19.788, 3.64], [0, 18.464, 9.18], 0.042, 1, 6);
      cyl(f, hammered, 0, 18.472, 9.18, 0.181, 0.284, 0.42, 7);
    }
  }
  const shrine = group(g, -13, 0, 31, -0.4);
  box(shrine, lime, 0, 2.6, 0, 9.2, 5.2, 6.2);
  box(shrine, red, 0, 4.95, 0, 9.4, 1.05, 6.4);
  box(shrine, wood, 0, 1.5, 3.12, 2.2, 3, 0.35);
  frieze(shrine, 4.99, 3.215, 9.38, 0.47);
  for (const s of [-1, 1]) offering(shrine, s * 1.54, 0.055, 3.4);
  const cap = group(shrine, 0, 6.25, 0);
  cap.scale.set(1.15, 0.85, 0.78);
  cyl(cap, "#4e4746", 0, 0, 0, 6.8, 1.8, 0.01, 4).rotation.y = pi / 4;
  cyl(g, lime, 0, 1.38, 0, 39.44, 2.76, 1, 147);
  cyl(g, lime, 0, 2.84, 0, 39.79, 0.26, 1, 147);
  for (let i = 0; i < niches; i++) {
    const wall = group(g, 0, 0, 0, (i * 2 * pi) / niches);
    box(wall, "#281915", 0, 1.32, 39.46, 1.41, 1.48, 0.14);
    box(wall, "#781f17", 0, 2.12, 39.55, 1.55, 0.19, 0.52).rotation.x = 0.18;
    for (const y of [0.81, 1.79])
      box(wall, bronze, 0, y, 39.62, 1.41, 0.07, 0.24);
    frieze(wall, 2.4, 39.51, 1.57, 0.265);
    if (i % 3 === 0) {
      cyl(wall, lime, 0, 3.19, 39.44, 0.42, 0.49, 0.63, 8);
      cyl(wall, lime, 0, 3.72, 39.44, 0.24, 0.69, 0.06, 8);
    }
  }
  for (let i = 0; i < 24; i++) {
    const angle = ((i + 0.5) * pi) / 12;
    const pole = group(g, 0, 0, 0, angle);
    cyl(pole, wood, 0, 5.25, 39.23, 0.059, 5.25, 1, 6);
    box(pole, i % 2 ? "#962417" : "#c98516", 0, 6.75, 39.25, 0.69, 2.16, 0.058);
    flags(
      g,
      [Math.sin(angle) * 2.3, 31.3, Math.cos(angle) * 2.3],
      [Math.sin(angle) * 39.23, 7.82, Math.cos(angle) * 39.23],
      0.68,
    );
  }
  bake(g);
  // One draw for all 588 prayer wheels. Only animate the four touched by the player.
  const brass = painted(128, 128, (c) => {
    const grad = c.createLinearGradient(0, 0, 128, 0);
    for (const [i, color] of [
      "#945319",
      "#f2c65c",
      "#b06226",
      "#ebbb5b",
      "#945319",
    ].entries())
      grad.addColorStop(i / 4, color);
    c.fillStyle = grad;
    c.fillRect(0, 0, 128, 128);
    c.fillStyle = "#613513";
    for (const y of [9, 17, 42, 86, 112, 119]) c.fillRect(0, y, 128, 3);
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.arc(11 + i * 21, 65, 8, 0, 2 * pi);
      c.strokeStyle = "#804620";
      c.lineWidth = 4;
      c.stroke();
    }
  });
  const wheels = new T.InstancedMesh(
    new T.CylinderGeometry(0.138, 0.138, 0.83, 10),
    new T.MeshPhongMaterial({ map: brass, shininess: 26 }),
    niches * 4,
  );
  const m = new T.Matrix4();
  const spin = (i: number, t: number) => {
    const angle = (i * pi * 2) / niches;
    for (let j = 0; j < 4; j++) {
      const x = (j - 1.5) * 0.336;
      m.makeRotationY(angle + t);
      m.setPosition(
        Math.sin(angle) * 39.68 + Math.cos(angle) * x,
        1.3,
        Math.cos(angle) * 39.68 - Math.sin(angle) * x,
      );
      wheels.setMatrixAt(4 * i + j, m);
    }
    wheels.instanceMatrix.needsUpdate = true;
  };
  for (let i = 0; i < niches; i++) spin(i, 0);
  wheels.onBeforeRender = () => {
    if (activeWheel < 0) return;
    const t = Math.min(1, (performance.now() - spinStart) / 2100);
    spin(activeWheel, pi * 6 * (1 - (1 - t) ** 3));
    if (t === 1) activeWheel = -1;
  };
  g.add(wheels);
  return g;
}
export const trailPoint = (t: number, dir = 1) => {
  const r = 118 - t * 90,
    a = dir * (1 - t) * 2.57;
  return new V(-2919.4 + r * Math.cos(a), t * 36, -1654.4 + r * Math.sin(a));
};
const courtyardStone = new T.MeshLambertMaterial({
  map: texture("stone", 15, 15),
});
const hillGrass = new T.MeshLambertMaterial({
  map: texture("surfaces/grass_ground_Diffuse", 45, 10),
  color: 0xadb774,
});
// One draw for the full flight. Continuous metre-scale UVs keep the grain
// consistent across risers, bevels and the alternating joints of the slabs.
function stairStone(parent: G) {
  const positions: number[] = [],
    uv: number[] = [],
    colors: number[] = [],
    indices: number[] = [];
  const rng = random(542);
  const run = 90 / 365,
    rise = 36 / 365;
  for (let i = 0; i < 365; i++) {
    const x = 118 - i * run,
      y = rise * (i + 1);
    const joints =
      i % 2 ? [-3.2, -2.4, -0.8, 0.8, 2.4, 3.2] : [-3.2, -1.6, 0, 1.6, 3.2];
    for (let j = 1; j < joints.length; j++) {
      const l = joints[j - 1],
        r = joints[j],
        tint = 0.68 + rng() * 0.28;
      function strip(
        x0: number,
        y0: number,
        x1: number,
        y1: number,
        light: number,
      ) {
        const base = positions.length / 3;
        for (const [u, v] of [
          [x0, y0],
          [x1, y1],
        ]) {
          for (const z of [l, l + 0.014, r - 0.014, r]) {
            positions.push(u, v, z);
            uv.push((118 - u + v) * 0.36, z * 0.36);
            const c = tint * light * (z === l || z === r ? 0.28 : 1);
            colors.push(c, c * 0.91, c * 0.81);
          }
        }
        for (let k = base; k < base + 3; k++)
          indices.push(k, k + 4, k + 1, k + 1, k + 4, k + 5);
      }
      strip(x, y - rise, x, y - 0.015, 0.55);
      strip(x, y - 0.015, x - 0.016, y, 1.13);
      strip(x - 0.016, y, x - run, y, 1);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const stone = scanned("concrete_pavement", 1);
  stone.vertexColors = true;
  const mesh = new T.Mesh(geo, stone);
  mesh.receiveShadow = true;
  parent.add(mesh);
}
function hill(scene: T.Scene) {
  const g = group(scene, -2919.4, terrain(-2919.4, -1654.4), -1654.4),
    rng = random(24);
  cyl(g, hillGrass, 0, 17.91, 0, 118, 36, 28 / 118, 128);
  cyl(g, courtyardStone, 0, 35.87, 0, 28, 0.29, 1, 80);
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
  for (const side of [-1, 1]) {
    const z = 3.12 * side;
    for (let i = 0; i <= 45; i++) {
      const x = 118 - i * 2,
        y = i * 0.8;
      box(g, "#675b4d", x, y + 0.08, z, 0.24, 0.32, 0.24);
      cyl(g, "#4a3731", x, y + 0.65, z, 0.057, 1.06, 1, 10);
      for (const h of [0.26, 0.61, 1.09])
        cyl(g, "#ba8c53", x, y + h, z, 0.074, 0.058, 1, 10);
      if (i % 6 === 0) {
        cyl(g, "#44322a", x, y + 1.23, z, 0.17, 0.12, 0.78, 8);
        cyl(g, "!#ffd69b", x, y + 1.39, z, 0.125, 0.23, 1, 8);
        cyl(g, "#73513b", x, y + 1.57, z, 0.228, 0.16, 0.21, 8);
        ball(g, bronze, x, y + 1.68, z, 0.043, 0.078, 0.043);
      } else cyl(g, "#bd905d", x, y + 1.18, z, 0.075, 0.062, 0.65, 10);
    }
    for (const h of [0.59, 1.115])
      rod(
        g,
        h > 1 ? "#b48a52" : "#685448",
        [118, h, z],
        [28, 36 + h, z],
        h > 1 ? 0.053 : 0.028,
      );
  }
  bake(g);
  stairStone(g);
  swayambhu(g);
  return g;
}
export function heritage(scene: T.Scene) {
  let park: T.Group | undefined;
  let bauddha: T.Object3D | undefined, terrace: T.Object3D | undefined;
  const models = new Map<(typeof sites)[number], T.Object3D>();
  return (p: V) => {
    const nearPark = Math.hypot(p.x - parkX, p.z - parkZ) < 320;
    if (nearPark && !park) park = buddhaPark(scene);
    if (park) park.visible = nearPark && !hasReplacement("Buddha Park");
    if (boudhaDistance(p.x, p.z) < 355 && !bauddha) bauddha = boudha(scene);
    if (bauddha) bauddha.visible = boudhaDistance(p.x, p.z) < 355;
    if (radius(p.x, p.z) < 420 && !terrace) terrace = hill(scene);
    if (terrace) terrace.visible = radius(p.x, p.z) < 420;
    let built = 0;
    for (const s of sites) {
      if (replacedSite(s.name) || radius(s.x, s.z) < 28) continue; // Replaced by the supplied summit models.
      const distance = Math.hypot(p.x - s.x, p.z - s.z);
      const existing = models.get(s);
      const replaced = hasReplacement(s.name) && s.w > 10;
      if (existing) {
        if (distance > 560) {
          scene.remove(existing);
          existing.traverse((o) => {
            if (o instanceof T.Mesh) o.geometry.dispose();
          });
          models.delete(s);
        }
        existing.visible = distance < 330 && !replaced;
        continue;
      }
      if (replaced || distance > 330 || (built >= 1 && distance > 45)) continue;
      built++;
      const g = group(scene, s.x, elevation(s.x, s.z), s.z, s.angle);
      let size = 12,
        height = 1;
      if (
        s.name === "Pashupatinath" ||
        s.name === "Hiranya Varna Mahavihar" ||
        s.name === "Shechen Gompa"
      ) {
        goldenTemple(g, s.name !== "Pashupatinath");
        size = 16;
        height = s.name === "Pashupatinath" ? 1.32 : 0.93;
      } else if (
        s.name === "Narayanhiti Palace Museum" ||
        s.name === "Durbar High School"
      ) {
        const palace = s.name.startsWith("Narayanhiti");
        civic(g, palace);
        g.scale.set(s.w / (palace ? 54 : 90), 1, s.d / 17);
        models.set(s, bake(g));
        continue;
      } else if (s.name === "Dharahara") {
        dharahara(g);
        size = 13.2;
      } else if (s.name === "Kasthamandap") {
        kasthamandap(g);
        size = 21.6;
      } else if (s.name === "Krishna Mandir" && s.w > 10) {
        krishna(g);
        size = 14;
      } else if (s.name === "Taleju Bell") {
        talejuBell(g);
        size = 9.31;
      } else if (/Swayambhunath|Stupa|Chaitya/i.test(s.name)) {
        stupa(g);
        size = 18;
        height = s.w / 18;
      } else if (/Shikhara|Krishna|Chyasim/.test(s.name)) {
        shikhara(g);
        size = 14;
        height = Math.max(0.65, s.w / 14);
      } else if (
        /Hariti|Taleju Temple|Narayan Mandir|Viswonath|Hari Shankar|Kageshwor|Jagan Nath|Jaisi|Shiva Parvati|Gopinath|Tridevi|Dhumbarai|Nawadurga|Devi|Bhairav|Goraknath/.test(
          s.name,
        )
      ) {
        triplePagoda(g);
        size = 9.2;
        height = Math.min(1.54, Math.sqrt(s.w * s.d) / size);
      } else {
        pagoda(g);
        height = Math.min(1.4, Math.sqrt(s.w * s.d) / 12);
      }
      g.scale.set(s.w / size, height, s.d / size);
      models.set(s, bake(g));
    }
  };
}
