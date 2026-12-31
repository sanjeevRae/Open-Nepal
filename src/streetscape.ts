import * as T from "three";
import {
  box,
  cyl,
  G,
  group,
  painted,
  panel,
  pi,
  put,
  random,
  rod,
} from "./art";
import { districtAt } from "./grid";
import { stone } from "./material";

// The image study only influences appearance. Positions come from the
// surveyed way or building edge, in the same cell as its existing mesh.
type Study = [
  sunlit: string,
  shade: string,
  detail: number,
  warmth: number,
  texture: number,
];
type Patch = [Record<number, [edge: number, clearanceDM: number]>, number[]];
let studies: Record<number, Study> = {},
  patches: Record<string, Patch> = {};
export function loadStudy([samples, lots]: [typeof studies, typeof patches]) {
  studies = samples;
  patches = lots;
}
export function study(x: number, z: number) {
  const d = districtAt(x, z);
  return d && studies[d.index];
}
export const patch = (key: string) => patches[key];

// One ribbed shutter sheet shared by the low shop bays. Baking the ribs into
// the height texture keeps even the tiniest corrugations responsive to light.
const metal = painted(384, 512, (c) => {
  const rng = random(241);
  for (let i = 0; i < 32; i++) {
    const y = i * 16;
    const g = c.createLinearGradient(0, y, 0, y + 16);
    g.addColorStop(0, "#171b1b");
    g.addColorStop(0.18, "#858984");
    g.addColorStop(0.32, "#c2c1af");
    g.addColorStop(0.76, "#868982");
    g.addColorStop(1, "#41423b");
    c.fillStyle = g;
    c.fillRect(0, y, 384, 16);
  }
  for (let i = 0; i < 1600; i++) {
    c.fillStyle = rng() < 0.28 ? "#e8dbb529" : "#3214071e";
    c.fillRect(rng() * 384, rng() * 512, 1 + rng() * 14, rng() * 2);
  }
  for (let j = 0; j < 310; j++) {
    c.fillStyle = "#431e0e20";
    c.fillRect(rng() * 384, 512 - rng() ** 3 * 95, 1 + rng() * 4, 90);
  }
});
const shutter = new T.MeshPhongMaterial({
  map: metal,
  bumpMap: metal,
  bumpScale: 0.022,
  shininess: 10,
  specular: 0x3c342b,
});
const wire = "#292526",
  steel = "#485052",
  rail = "#343636";
const cable = new T.TorusGeometry(0.21, 0.036, 5, 14);
const flowerPot = "#9d462a";
export function serviceLoop(parent: G, x: number, y: number, z: number) {
  put(parent, cable, wire, x, y, z);
  put(parent, cable, "#373331", x + 0.036, y + 0.012, z + 0.04, 0.93, 1.07, 1);
  box(parent, steel, x, y + 0.17, z + 0.03, 0.07, 0.18, 0.16);
  box(parent, "#b5a998", x + 0.07, y - 0.43, z, 0.36, 0.37, 0.14);
  box(parent, wire, x + 0.07, y - 0.4, z + 0.073, 0.25, 0.13, 0.02);
}

// Attachments stop inside the measured setback. No new collision walls or
// paving obstacles are placed in an entrance or on a navigation line.
export function streetHouse(
  parent: G,
  left: T.Vector2,
  right: T.Vector2,
  h: number,
  floors: number,
  clear: number,
  seed: number,
  home: boolean,
  flat: boolean,
  hasShop: boolean,
) {
  const w = left.distanceTo(right),
    x = (left.x + right.x) / 2,
    z = (left.y + right.y) / 2;
  if (w < 4.5 || h < 2.65 || floors < 1) return;
  const profile = study(x, z),
    detail = profile?.[2] ?? 38;
  const f = group(
    parent,
    x,
    0,
    z,
    Math.atan2(left.y - right.y, right.x - left.x),
  );
  const rand = random(seed + 89);
  const L = w / 2 - 0.18,
    step = h / floors,
    depth = Math.min(0.77, clear * 0.88);
  const cream = profile?.[seed % 2 === 0 ? 0 : 1] ?? "#dfd2b8";
  const trim = ["#8e7865", "#785043", "#556970", "#526763"][seed % 4];
  if (!hasShop) {
    box(f, "#64544a", 0, 0.13, 0.033, w, 0.26, 0.085);
    const n = Math.max(1, Math.round(w / 3.7)),
      bay = w / n;
    if (!home && rand() < 0.54 && step > 2.6 && bay < 5) {
      const X = ((seed % 2 ? 1 : -1) * (w - bay)) / 2;
      const H = Math.min(2.34, step - 0.52);
      box(f, wire, X, H / 2 + 0.14, 0.036, bay - 0.05, H + 0.19, 0.096);
      panel(f, shutter, X, H / 2 + 0.18, 0.096, bay - 0.28, H);
      for (const s of [-1, 1])
        box(
          f,
          trim,
          X + s * (bay / 2 - 0.103),
          0.15 + H / 2,
          0.104,
          0.115,
          H + 0.12,
          0.095,
        );
      box(f, steel, X, 0.18, 0.124, bay - 0.21, 0.078, 0.056);
      box(f, trim, X, H + 0.21, 0.12, bay - 0.04, 0.175, 0.2);
      box(f, stone, X, 0.084, depth * 0.47, bay - 0.08, 0.165, depth);
    }
    for (let i = 1; i < Math.min(floors, 5); i++) {
      const y = i * step;
      box(f, trim, 0, y - 0.09, 0.051, w - 0.042, 0.135, 0.105);
      box(f, cream, 0, y + 0.005, 0.079, w, 0.083, 0.167);
      if (i === 1 && depth > 0.4 && rand() < 0.5) {
        const len = Math.min(w - 0.54, 6.94);
        box(f, cream, 0, y + 0.16, depth * 0.47, len, 0.194, depth);
        for (const l of [y + 0.42, y + 1.08])
          box(f, rail, 0, l, depth - 0.045, len, 0.053, 0.052);
        for (let j = 0; j <= 10; j++)
          box(
            f,
            rail,
            len * (j / 10 - 0.5),
            y + 0.652,
            depth - 0.045,
            0.035,
            0.9,
            0.038,
          );
        if (seed % 3 !== 0)
          for (let j = 0; j < 3; j++) {
            const X = -len * 0.41 + j * 0.334;
            cyl(f, flowerPot, X, y + 0.387, depth * 0.48, 0.102, 0.26, 1.36, 7);
            for (let s = -1; s < 2; s++)
              cyl(
                f,
                s ? "#465435" : "#718447",
                X + s * 0.069,
                y + 0.61,
                depth * 0.47,
                0.079,
                0.256,
                0.26,
                5,
              ).rotation.z = -0.42 * s;
          }
      }
    }
  }
  if (flat) {
    box(f, trim, 0, h + 0.203, -0.092, w, 0.41, 0.182);
    box(f, cream, 0, h + 0.439, -0.085, w + 0.033, 0.093, 0.273);
    box(f, cream, 0, h - 0.06, 0.059, w + 0.06, 0.131, 0.168);
  }
  const s = seed % 2 ? 1 : -1;
  cyl(f, "#746d62", L * s, h / 2, 0.125, 0.051, h - 0.14, 1, 6);
  for (let i = 1; i < floors; i++)
    box(f, rail, L * s, i * step, 0.126, 0.14, 0.065, 0.127);
  if (h > 5 && rand() < 0.32 + detail * 0.007) {
    serviceLoop(f, s * (L - 0.35), 4.08, 0.14);
    rod(f, wire, [s * (L - 0.36), 4.24, 0.125], [0, 4.01, 0.175], 0.021, 1, 4);
    rod(f, wire, [0, 4.01, 0.175], [-s * L, 4.34, 0.125], 0.024, 1, 4);
  }
}
