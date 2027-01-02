import { arrivals, parts } from "./precinct";
import { garden, palaceYaw } from "./palaceSite";
import { flyover, skybridges } from "./crossings";
// Metres in the same projected coordinates as the map tiles. GLBs face +Z.
// Site dimensions and pedestal offsets are fitted for gameplay.
import sites from "./sites.json";
import streets from "./local-streets.json";
import shops from "./local-shops.json";

export type Place = {
  id: string;
  x: number;
  z: number;
  yaw: number;
  height: number;
  width?: number;
  depth?: number;
  lift: number;
  range: number;
  lot?: string;
  site?: string;
  actor?: import("three").Group;
};
export const places: Place[] = [];
export const lots = new Map<string, Place>();
function place(
  id: string,
  x: number,
  z: number,
  yaw: number,
  height: number,
  width?: number,
  depth?: number,
  lift = 0,
  range = 64,
) {
  const p: Place = { id, x, z, yaw, height, width, depth, lift, range };
  places.push(p);
  return p;
}
function landmark(
  name: string,
  id: string,
  height: number,
  w?: number,
  d?: number,
  base = 0,
  yaw?: number,
) {
  const s = sites.find((o) => o.name === name && o.w > 10)!;
  const p = place(
    id,
    s.x,
    s.z,
    yaw ?? s.angle,
    height,
    w ?? s.w,
    d ?? s.d,
    -base,
    name === "Dharahara" ? 560 : 335,
  );
  p.site = name;
}
landmark(
  "Narayanhiti Palace Museum",
  "narayanhiti",
  15.75,
  42,
  78,
  0.3,
  palaceYaw + Math.PI / 2,
);
place("palace-garden", garden.x, garden.z, palaceYaw, 9.4, 80, 61, -0.3, 335);
landmark("Dharahara", "dharahara", 79, 33, 33, 2.6);
for (const [id, x, z, yaw, h, w, d, base, range] of parts)
  place("pas-" + id, x, z, yaw, h, w, d, -base, range);
for (const [x, z] of [
  [2672, -1193],
  [2672, -1178],
  [2718, -1198],
  [2718, -1173],
  [2816, -1096],
  [2866, -1089],
  [3090, -1341],
  [3540, -1490],
  [2947, -505],
  [3843, -871],
  [3840, -879],
])
  place("heritage-lamp", x, z, 0, 5.2, 2.1, 0.62, 0, 105);
landmark("Krishna Mandir", "krishna", 17.4, 16, 16, 0.71);
landmark("Durbar High School", "school", 19, 90.3, 17.5, 0.44);
landmark("Taleju Bell", "bell", 6.6, 6.5, 5.4, 0.37);
place("buddhas", -3530.6, -1779.3, -1.694, 13.85, 29, 10, -0.54, 325).site =
  "Buddha Park";
place("boudha-gate", 4118.7, -2294, -0.346, 10.3, 10.5, 10.5, -1.24, 192);
place("prayer-wall", 4119.6, -2310, -1.24, 2.3, 6.6, 1.22, -0.06, 105);

// Fit the surveyed sites in metres. The pond mesh includes the east
// pavilion and walls. The separate raised shelter sits on the south walk.
place("sahid-gate", -495.6, 45.9, 0, 16.6, 29.8, 29.8, -0.3, 355).site =
  "Shahid Gate";
export const pondSite = place(
  "kamalpokhari",
  519.34,
  -1192.03,
  -0.14936,
  9.55,
  140,
  93,
  -0.55,
  380,
);
pondSite.site = "Kamal Pokhari";
place(
  "kamalpokhari-pavilion",
  498.14,
  -1138.58,
  -0.14936,
  5.97,
  8.1,
  6.3,
  -0.12,
  182,
);
place("balen", 505.9, -1136.4, 1.03, 1.77, undefined, undefined, 0, 65);

function building(
  key: string,
  id: string,
  x: number,
  z: number,
  yaw: number,
  w: number,
  d: number,
  h: number,
) {
  const p = place(
    id,
    x,
    z,
    yaw,
    h,
    w,
    d,
    id === "nepal-army"
      ? -2.2
      : id === "labim"
        ? -3.85
        : id === "star"
          ? -1.08
          : -0.08,
    w > 20 ? 350 : 165,
  );
  p.lot = key;
  lots.set(key, p);
}
building("-2_1:56", "nepal-army", -306, 280, 3.54, 68, 34.68, 28.8);
building("2_-5:108", "city-center", 638.85, -1049.13, 2.92, 61.75, 56, 30);
building("1_-4:329", "star", 301.52, -749.4, 1.32 + Math.PI, 38.64, 17.4, 28);
building("-2_10:0", "labim", -291.65, 2523.97, 2.63, 72, 56, 26);
const floors: Record<string, number> = {
  tea: 6.4,
  momo: 11.8,
  house: 10.9,
  flats: 14.6,
  "house-1": 13.75,
  "house-2": 11.8,
  "house-3": 20.4,
  "house-4": 15.3,
  "house-5": 10.8,
};
for (const [key, id, x, z, y, w, d] of shops as [
  string,
  string,
  number,
  number,
  number,
  number,
  number,
][]) {
  building(key, id, x, z, y, w, d, floors[id]);
}

// Dimensions also drive the oriented footprint checks. Only the feet of
// the gate and the backs of open shelters obstruct the player.
export const sizes: Record<string, [number, number, number, number?]> = {
  lamp: [7, 2.68, 1.46],
  "heritage-lamp": [5.4, 2.1, 0.62],
  pole: [6.1, 2.68, 1.18],
  signal: [6.2, 3.82, 1.16],
  "booth-a": [3.4, 3, 3, -0.26],
  "booth-b": [3.4, 3.16, 3.16, -0.21],
  "stop-blue": [3.47, 4.48, 1.52],
  "stop-green": [3.46, 5, 2.85],
  shelter: [3.92, 5, 3.1],
  divider: [0.9, 1.12, 0.41],
  cone: [0.82, 1, 0.57],
  tree: [2.79, 6.5, 1.38],
  grass: [0.72, 3.9, 0.92],
  hiti: [3.12, 3.4, 5, -0.14],
  falcha: [4.5, 5.9, 3.9, -0.14],
  lion: [2.04, 3.44, 2.75, -0.09],
  pyramid: [5.8, 8.9, 8.9, -0.32],
  fountain: [2.15, 11.8, 12.8, -0.42],
  chaitya: [3.3, 2, 2, -0.1],
  "prayer-wall": [2.42, 6.95, 1.4, -0.06],
};
// Keep the south promenade open through the middle, with planting
// along the wall and lights facing the walk. Offsets follow the shoreline.
for (const u of [-49, -32, -22, -4, 14, 36, 46]) {
  const c = Math.cos(pondSite.yaw),
    s = Math.sin(pondSite.yaw);
  const id =
    u === -22 || u === -4 || u === 14 || u === 46 ? "heritage-lamp" : "tree";
  const [h, w, d] = sizes[id];
  place(
    id,
    pondSite.x + u * c + 48.4 * s,
    pondSite.z - u * s + 48.4 * c,
    pondSite.yaw,
    h,
    w,
    d,
    0,
    122,
  );
  if (id === "tree")
    place(
      "grass",
      pondSite.x + u * c + 49.45 * s,
      pondSite.z - u * s + 49.45 * c,
      pondSite.yaw,
      ...sizes.grass,
    );
}
for (const [id, x, z, angle] of streets as [string, number, number, number][]) {
  const [h, w, d, base] = sizes[id];
  place(id, x, z, angle, h, w, d, base, w > 8 ? 220 : 107);
}
for (const [x, z] of [
  [-710, -353.8],
  [-738, -356.6],
  [-768, -359.5],
  [-804, -363.5],
  [-835, -366.9],
  [-859, -369.6],
])
  place("heritage-lamp", x, z, -0.108, 5.4, 2.1, 0.62, 0, 112);
place("cone", 1339.7, 3770.73, -0.4324, 0.82);
place("cone", 1336.55, 3769.2, -0.4324, 0.82);

// Animated groups have a shared actor reference instead of a static duplicate.
// Moving traffic, residents and the player continue to use skinned rigs.
place("bishesh", -577.5, -859.7, 1.25, 1.71);
place("students", -577.6, -862.4, 1.96, 1.48);
place("conductor", -578.1, -628.6, -1.31, 1.72);
place("student", -578.19, -630.72, -1.88, 1.65);
place("local", -578.26, -632, 1.74, 1.77);
place("couple", 499.25, 2925.62, 1.38, 1.78);
place("boju", 2840.7, -1155.5, 1.24, 1.54);
place("basket", -1217.34, -475.9, 1.61, 1.72);
place("porter", -1215.57, -476.7, -1.25, 1.94);
place("jeni", -277.4, 2496, 2.7, 1.75);
// The summit and its stairs use the coordinates of the supplied HTML court.
// Keep the navigable centre of each entrance free between the two guardians.
export const courtScale = 0.61;
export const shrinePieces: { x: number; z: number; w: number; d: number }[] =
  [];
function shrine(
  id: string,
  x: number,
  z: number,
  height: number,
  w: number,
  d: number,
  turn = false,
  lift = -0.045,
) {
  place(
    id,
    -2919.4 + x * courtScale,
    -1654.4 + z * courtScale,
    turn ? Math.PI / 2 : 0,
    height,
    w,
    d,
    lift,
    82,
  );
  shrinePieces.push({
    x,
    z,
    w: (turn ? d : w) / (2 * courtScale),
    d: (turn ? w : d) / (2 * courtScale),
  });
}
for (const side of [-1, 1]) {
  shrine("guardian", 41, 6 * side, 2.1, 1.02, 1.72, true, 0.52);
  shrine("guardian", -24 + side * 3.6, -20.5, 2.1, 1.02, 1.72, false, 0.52);
}
for (const [x, z, s] of [
  [-12, -24, 1],
  [20, -20, 0.9],
  [20, 20, 0.9],
])
  shrine("bell", x, z, 3.03 * s, 2.43 * s, 1.94 * s);
for (const [x, z, s] of [
  [-32, 0, 1.2],
  [-32, -10, 0.85],
  [7, -36, 1.1],
  [17, -33, 1.25],
  [22, 28, 1.05],
  [-17, 33, 1.1],
  [-28, 29, 1.18],
])
  shrine("chaitya", x, z, 2.94 * s, 1.83 * s, 1.83 * s);
place("monkey", -2897.6, -1657.2, 1.69, 0.76);
place("monkey", -2896.3, -1657.8, 1.17, 0.59);
place("dog-a", -270, -654.18, 1.77, 0.48);
place("dog-b", -185.16, -572.74, 1.6, 0.62);
for (const [id, u, v, yaw, h] of [
  ["panipuri", -10.52, -13, 1.42, 1.78],
  ["manish", -9.27, -12, -2.33, 1.79],
  ["elder", 10.22, -16, -1.52, 1.73],
  ["dog-a", -9.83, -18, 0.66, 0.49],
  ["grass", 11.22, -22, -Math.PI / 2, 0.8],
  ["tree", -11.24, -26, Math.PI / 2, 2.35],
] as [string, number, number, number, number][]) {
  const a = 0.105;
  place(
    id,
    -3658 + u * Math.cos(a) - v * Math.sin(a),
    -1175 + v * Math.cos(a) + u * Math.sin(a),
    yaw - a,
    h,
    undefined,
    undefined,
    0.14,
  );
}
for (const b of skybridges)
  place(b.id, b.x, b.z, b.yaw, b.height, b.width, b.depth, b.lift, b.range);
place(
  "gwarko",
  flyover.x + 1.25 * Math.cos(flyover.yaw),
  flyover.z - 1.25 * Math.sin(flyover.yaw),
  flyover.yaw,
  10.6,
  25,
  158,
  -1,
  335,
);

// Stand on a public approach. Last two coordinates are the look target.
export const sights: [string, number, number, number, number, number?][] = [
  ["Ring Road · Panipuri", -3660.1, -1187, -3667, -1189],
  ["Ratna Park · Bus stop", -584.5, -631, -577, -630],
  ["Ratna Park · Chiya", -270.8, -658, -271.8, -651, 0.16],
  ["Bagbazar · Momo", -187.8, -568, -185.96, -577, 0.2],
  ["Durbar High School", -563.5, -859.7, -590, -861, 0.34],
  ["Boudha · Gateway", 4115.2, -2283.7, 4118.7, -2294, 0.37],
  ["Swayambhu · Monkeys", -2894.3, -1654.1, -2897.6, -1657.2],
  ["Buddha Park", -3553.9, -1781.8, -3530.6, -1779.3, 0.16],
  [
    "Pashupatinath",
    ...(arrivals[1].slice(1) as [number, number, number, number, number]),
  ],
  ...arrivals,
  ["Patan · Krishna Mandir", 505.5, 2929.4, 489.5, 2922.6, 0.42],
  ["Patan · Taleju Bell", 471, 2984, 483.8, 2987.4, 0.18],
  ["Patan · Dhunge dhara", 510.5, 2954.4, 517, 2954.4],
  ["Basantapur · Prayer wheels", -1225, -476, -1225, -485],
  ["Dharahara", -784, -110, -771.5, -60, 0.66],
  ["New Road · Street lamps", -700, -359, -758, -361, 0.1],
  ["Star Mall", 272.5, -758.5, 299, -753, 0.49],
  ["City Centre", 648, -1093, 638, -1049, 0.29],
  ["Labim Mall", -265, 2498, -291, 2523, 0.48],
  ...skybridges.map((b) => b.arrival),
  ["Gwarko · Flyover", 1250.65, 3623.93, 1197, 3697, 0.04],
  ["Kamalpokhari · South walk", 515.25, -1138.03, 519.34, -1192.03, 0.04],
  ["Kamalpokhari · Pavilion", 507.14, -1131.16, 498.14, -1138.58, 0.13],
  ["Shahid Gate", -491.4, 70.1, -495.6, 45.9, 0.31],
  ["Kamalpokhari · Shop houses", 611, -1174, 615, -1157.75, 0.39],
  ["Bhadrakali · Army building", -323.8, 237.7, -306, 280, 0.3],
  ["Gwarko · Homes", 1231.6, 3727.2, 1225.5, 3738.25, 0.29],
  ["Gaushala · Traffic police booth", 2281.7, -840.3, 2286.6, -852.7, 0.12],
  ["Swayambhu · East junction", -2651.7, -1551.1, -2661.2, -1544.25, 0.12],
  ["Ratna Park · Traffic lights", -479.4, -963.5, -494, -960.8, 0.1],
  ["Narayanhiti · Garden gate", -201.95, -1547.79, -197.25, -1585.5, 0.09],
  ["Narayanhiti · Palace courtyard", -192.56, -1630.4, -189.59, -1654.22, 0.17],
];
