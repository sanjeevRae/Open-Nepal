import { fabricRail } from "./textiles";
import { scooterRig } from "./scooter";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { elevation } from "./relief";
import { shadowPaint } from "./market";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { box, cyl, rod, group, put, painted, random, G, V } from "./art";
import { tree, frontage } from "./street";
import layout from "./west.json";

export type Cell = {
  street?: number[];
  setbacks?: Record<string, number[]>;
  pavement?: Record<string, number[][]>;
  shops?: Record<string, number[]>;
  poles?: number[][];
  wires?: number[][];
  trees?: number[][];
  rails?: number[][];
  stalls?: number[][];
  carts?: number[][];
  scooters?: number[][];
};
export const westCells: Record<string, Cell> = layout.cells;
export const westStops = layout.stops as [string, number, number, number][];
const models = new Map<string, T.Mesh>();
export let scooterModel:
  { scene: T.Group; material: T.MeshStandardMaterial } | undefined;

export async function loadWest() {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const [{ scene }, scooter] = await Promise.all([
    loader.loadAsync("./west.glb"),
    loader.loadAsync("./fleet/scooter.glb").catch((e) => {
      console.warn("Scooter unavailable, using fallback", e);
      return undefined;
    }),
  ]);
  for (const name of ["Scooter", "ProduceCart"]) {
    const m = scene.getObjectByName(name);
    if (!(m instanceof T.Mesh)) throw Error("Missing street model " + name);
    m.material.side = T.DoubleSide;
    models.set(name, m);
  }
  if (scooter) {
    const body = scooter.scene.getObjectByName("Body");
    const parked = scooter.scene.getObjectByName("Parked");
    if (!(
      body instanceof T.Mesh &&
      body.material instanceof T.MeshStandardMaterial &&
      parked instanceof T.Mesh &&
      scooter.scene.getObjectByName("FrontWheel") &&
      scooter.scene.getObjectByName("RearWheel") &&
      scooter.scene.getObjectByName("Fork")
    ))
      throw Error("Missing scooter rig");
    parked.removeFromParent();
    // Street transforms face +X. Moving vehicles face -Z.
    parked.geometry.rotateY(-Math.PI / 2);
    models.set("Scooter", parked);
    scooterModel = { scene: scooter.scene, material: body.material };
  }
}

export function fallbackScooter() {
  return scooterRig(models.get("Scooter")!);
}

const signs = [
  ["बिहानी चिया घर", "BIHANI TEA HOUSE", "#25625c"],
  ["हिमाल किराना पसल", "HIMAL GROCERY", "#244c7a"],
  ["आँगन खाजा घर", "AANGAN KHAJA GHAR", "#ad3429"],
  ["कपडा पसल", "COTTON & SILK", "#7a3446"],
  ["साइकल पसल", "CYCLE WORKS", "#184453"],
  ["सुनचाँदी पसल", "GOLD & SILVER", "#8d3421"],
  ["लाली बेकरी", "LALI BAKERY", "#693827"],
  ["धातुकला", "METAL CRAFTS", "#333840"],
  ["औषधि पसल", "PHARMACY", "#226b91"],
  ["मायाको भान्सा", "MAYA’S KITCHEN", "#a54826"],
  ["मःमः घर", "STEAMED MOMO", "#982d28"],
  ["साइकल मर्मत", "CYCLE REPAIR", "#204f5f"],
  ["ताजा तरकारी", "FRESH VEGETABLES", "#406537"],
  ["कालीमाटी फलफूल", "KALIMATI FRUIT", "#a33426"],
  ["आलु प्याज", "POTATO & ONION", "#7a4938"],
  ["हरियो साग", "LEAFY GREENS", "#126459"],
];
const ink = "#29292b",
  cream = "#e6d9be",
  steel = "#526062";
let boards: T.MeshLambertMaterial;
const panels: T.PlaneGeometry[] = [];
export function sign(
  g: G,
  i: number,
  w: number,
  h: number,
  y: number,
  z: number,
) {
  boards ??= new T.MeshLambertMaterial({
    map: painted(1024, 2048, (c) => {
      const r = random(12);
      signs.forEach(([ne, en, bg], j) => {
        const y = 128 * j;
        c.fillStyle = bg;
        c.fillRect(0, y, 1024, 128);
        c.lineWidth = 3;
        c.strokeStyle = j % 2 ? "#e6b051" : cream;
        c.strokeRect(9, y + 5, 1006, 117);
        c.textAlign = "center";
        c.fillStyle = "#fff1d5";
        c.font = '700 68px "Noto Sans Devanagari"';
        c.fillText(ne, 512, y + 74, 974);
        c.fillStyle = j % 2 ? "#ffcf79" : "#f2efe3";
        c.font = "800 29px Barlow";
        c.fillText(en, 512, y + 110, 945);
        c.fillStyle = "#3e28182e";
        for (let k = 0; k < 470; k++)
          c.fillRect(r() * 1024, y + r() * 128, 1 + r() * 4, r() * 5);
      });
    }),
    emissive: 0x20190f,
    emissiveIntensity: 0.28,
  });
  if (!panels[i]) {
    const b = (panels[i] = new T.PlaneGeometry()),
      uv = b.getAttribute("uv");
    for (let j = 0; j < 4; j++)
      uv.setY(j, (15 - i + 0.018 + 0.964 * uv.getY(j)) / 16);
  }
  box(g, ink, 0, y, z - 0.064, w + 0.046, h + 0.044, 0.11);
  put(g, panels[i], boards, 0, y, z, w, h, 1);
}

export function westShop(
  parent: G,
  edge: number[],
  height: number,
  style: number,
) {
  const [x, z, yaw, span, depth] = edge,
    g = group(parent, x, 0, z, yaw),
    w = span - 0.15,
    n = Math.max(1, Math.round(w / 3.45)),
    bay = w / n;
  const r = random(style),
    facade = Math.floor(r() * 12),
    top = Math.min(3.24, height - 0.08);
  const shade = signs[facade][2];
  box(g, ink, 0, 1.28, 0.065, w, 2.56, 0.17);
  box(g, "#938478", 0, 0.108, depth * 0.23, w, 0.216, depth * 0.55);
  for (let i = 0; i < n; i++) {
    const X = (i + 0.5 - n / 2) * bay;
    frontage(
      g,
      i === 0
        ? [2, 4, 2, 1, 5, 0, 4, 0, 7, 2, 2, 5][facade]
        : [1, 3, 4, 5, 6, 7][Math.floor(6 * r())],
      X,
      1.313,
      0.156,
      bay - 0.09,
      2.17,
    );
    if (!i && facade === 3 && bay > 2 && depth > 0.58)
      fabricRail(g, X, bay - 0.35, 0.41, style);
    // Partially lowered, rolled-steel shutters with a separate bottom rail.
    if (i && (style + i) % 3 === 0) {
      const depth = 0.186;
      const slats = 8 + (style % 11);
      const enamel = ["#64807b", "#617783", "#957866", "#717977"][style % 4];
      box(
        g,
        enamel,
        X,
        2.397 - slats * 0.055,
        depth,
        bay - 0.135,
        slats * 0.11,
        0.032,
      );
      for (let j = 1; j <= slats; j++)
        box(
          g,
          j === slats ? ink : "#405053",
          X,
          2.397 - j * 0.11,
          depth + 0.024,
          bay - 0.136,
          j === slats ? 0.055 : 0.013,
          0.021,
        );
    }
    box(g, steel, X - bay / 2, 1.33, 0.19, 0.114, 2.44, 0.124);
  }
  box(g, steel, w / 2, 1.33, 0.19, 0.114, 2.44, 0.124);
  const awning = r() > 0.19,
    front = awning ? depth : 0.32;
  if (awning) {
    const tint =
      r() < 0.5 ? shade : ["#176b64", "#a14b3b", "#bf8949"][style % 3];
    box(g, tint, 0, 2.47, depth * 0.5, w, 0.055, depth * 1.02).rotation.x =
      0.21;
    box(g, tint, 0, 2.397 - depth * 0.107, depth, w, 0.153, 0.038);
    box(g, cream, 0, 2.346 - depth * 0.107, depth + 0.021, w, 0.023, 0.012);
    if (style % 3 === 0) {
      const bands = Math.ceil(w / 0.52);
      for (let j = 0; j < bands; j++) {
        const px = w * ((j + 0.5) / bands - 0.5);
        box(
          g,
          cream,
          px,
          2.504,
          depth * 0.5,
          0.19,
          0.015,
          depth * 1.02,
        ).rotation.x = 0.21;
        box(
          g,
          cream,
          px,
          2.4 - depth * 0.107,
          depth + 0.024,
          0.19,
          0.14,
          0.011,
        );
      }
    }
    for (const s of [-1, 1])
      rod(
        g,
        ink,
        [s * (w * 0.5 - 0.1), 1.98, 0.14],
        [s * (w * 0.5 - 0.1), 2.47 - depth * 0.107, depth],
        0.024,
        1,
        4,
      );
  }
  const h = Math.min(0.76, top - 2.43);
  sign(
    g,
    facade,
    Math.min(w - 0.1, 4.2 + r() * 3.3),
    h,
    top - h / 2,
    front + 0.07,
  );
  if (height > 4.65 && depth > 0.95 && style % 4 === 1) {
    const blade = group(g, w * 0.45, 3.64, 0.73, Math.PI / 2);
    box(blade, ink, 0, 0.39, 0, 1.66, 0.064, 0.071);
    box(blade, shade, 0, 0, 0, 1.44, 0.62, 0.12);
    for (const side of [0, Math.PI])
      sign(group(blade, 0, 0, 0, side), facade, 1.42, 0.58, 0, 0.064);
  }
  if (height > 5.85 && depth > 0.75 && r() > 0.35) {
    const b = Math.min(w, 3 + 4 * r());
    box(g, "#b7a896", 0, 3.32, depth / 2, b, 0.18, depth);
    for (let j = 0; j <= Math.ceil(b / 0.34); j++) {
      box(
        g,
        ink,
        b * (j / Math.ceil(b / 0.34) - 0.5),
        3.86,
        depth - 0.04,
        0.033,
        0.98,
        0.033,
      );
    }
    for (const y of [3.58, 4.29])
      box(g, steel, 0, y, depth - 0.041, b, 0.061, 0.066);
  }
}

const contactPlane = new T.PlaneGeometry().rotateX(-Math.PI / 2);
function shade(g: G, x: number, z: number, yaw: number, w: number, d: number) {
  put(g, contactPlane, shadowPaint, x, 0.058, z, w, 1, d).rotation.y = yaw;
}
const timber = new T.MeshLambertMaterial({
  map: painted(512, 192, (c) => {
    const r = random(37);
    for (let i = 0; i < 6; i++) {
      const y = i * 32;
      c.fillStyle = ["#72472c", "#885a36", "#915b38", "#78482c"][
        Math.floor(r() * 4)
      ];
      c.fillRect(0, y, 512, 32);
      for (let j = 0; j < 155; j++) {
        c.fillStyle = r() > 0.5 ? "#e9ce931e" : "#28170723";
        c.fillRect(r() * 512, y + 30 * r(), r() * 80, 0.3 + r() * 2);
      }
      c.fillStyle = "#2c211b";
      c.fillRect(0, y + 29, 512, 3);
      for (const x of [10, 244, 501]) c.fillRect(x, y + 14, 4, 5);
    }
  }),
});
const produce = new T.IcosahedronGeometry(0.083);

function stall(g: G, i: number) {
  const color = ["#40666c", "#784535", "#5c737d", "#416258"][i % 4];
  for (const side of [-1, 1]) {
    for (const end of [-1, 1])
      box(g, "#675143", side * 1.55, 1.31, end * 0.88, 0.096, 2.62, 0.096);
    box(g, color, 0, 2.659, side * 0.591, 3.82, 0.085, 1.25).rotation.x =
      0.22 * side;
    box(g, steel, 0, 2.489, side * 1.19, 3.82, 0.103, 0.06);
  }
  box(g, ink, 0, 1.32, -0.912, 3.11, 2.44, 0.08);
  frontage(g, i % 3 ? 3 : 4, 0, 1.375, -0.859, 3.02, 2.2);
  sign(g, 12 + (i % 4), 3.04, 0.53, 2.2, 0.997);
  shade(g, 0, 0, 0, 5.71, 3.92);
  const r = random(i);
  const slats = i % 3 ? timber : "#334b51";
  box(g, slats, 0, 0.493, 0.51, 2.91, 0.803, 0.79);
  for (const side of [-1, 1]) {
    const x = side * 1.435;
    box(g, timber, x, 0.49, 0.91, 0.088, 0.85, 0.066);
    rod(g, "#77604d", [x, 1.81, 0.875], [0.68 * x, 2.45, 0.875], 0.034, 1, 4);
  }
  for (let j = 0; j < 4; j++) {
    const x = (j - 1.5) * 0.706;
    const bin = group(g, x, 0.978, 0.531, r() * 0.069 - 0.034);
    bin.rotation.x = 0.093 + r() * 0.19;
    box(
      bin,
      ["#93582b", "#23513e", "#834333", "#36545d"][(i + j) % 4],
      0,
      0,
      0,
      0.675,
      0.192,
      0.65,
    );
    box(bin, "#251c19", 0, 0.03, 0.33, 0.244, 0.045, 0.012);
    box(bin, "#d49d62", 0, 0.084, 0.333, 0.66, 0.022, 0.027);
    const colors = [
      ["#c83b21", "#bb2818"],
      ["#73893d", "#a6b13c"],
      ["#eaa035", "#e58022"],
      ["#93422a", "#94403f"],
    ][(i + j) % 4];
    for (let col = 0; col < 4; col++)
      for (let row = 0; row < 3; row++)
        put(
          bin,
          produce,
          colors[+(r() < 0.5)],
          (col - 1.5) * 0.15,
          0.112 + r() * 0.062,
          (row - 1) * 0.18,
          1,
          0.8 + r() * 0.4,
          1,
        );
  }
}

// Reuse material and vertex buffers across cells. Only the placement buffers
// belong to the streamed tile. Apply elevation to positions, never to the GLB.
// Spot identity comes from the persistent map data, not from a streamed
// mesh. A taken scooter must not reappear when its tile is rebuilt.
export const vacant = new WeakSet<number[]>();
export type ScooterSpot = { point: number[]; sync: () => void };
export function westStreet(
  cell: Cell,
  g: G,
  mesh: G,
  blocks: { a: number[]; x: number; z: number; X: number; Z: number }[],
  nearFixture: (x: number, z: number) => boolean,
) {
  function block(x: number, z: number, h: number, w: number, d: number) {
    const c = Math.cos(h),
      s = Math.sin(h),
      u = (Math.abs(w * c) + Math.abs(d * s)) / 2,
      v = (Math.abs(w * s) + Math.abs(d * c)) / 2;
    const a: number[] = [];
    for (const [p, q] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ])
      a.push(x + (p * w * c + q * d * s) / 2, z + (q * d * c - p * w * s) / 2);
    const outline = { a, x: x - u, z: z - v, X: x + u, Z: z + v };
    blocks.push(outline);
    return outline;
  }
  for (const [x, z, h] of cell.rails ?? []) {
    const t = group(g, x, 0, z, h);
    for (const u of [-2.16, 0, 2.16]) {
      box(t, ink, u, 0.56, 0, 0.083, 1.12, 0.086);
      box(t, cream, u, 0.88, 0, 0.087, 0.2, 0.09);
    }
    for (const y of [0.38, 0.7, 1.05])
      box(t, steel, 0, y, 0, 4.4, 0.049, 0.052);
    block(x, z, h, 4.42, 0.18);
  }
  for (const [x, z, h] of cell.poles ?? []) {
    const t = group(g, x, 0, z, h);
    cyl(t, "#948e84", 0, 3.87, 0, 0.169, 7.74, 0.59, 8);
    for (const y of [0.32, 0.93, 1.54])
      cyl(t, ink, 0, y, 0, 0.177 - y * 0.008, 0.32, 1, 7);
    box(t, steel, 0, 7.34, 0, 0.13, 0.11, 1.61);
    for (const s of [-1, 1]) cyl(t, ink, 0, 7.46, s * 0.67, 0.076, 0.204, 1, 6);
    box(t, ink, 0, 5.64, 0.18, 0.29, 0.43, 0.17);
    rod(t, steel, [0, 4.82, 0], [0, 5.82, -1.86], 0.052);
    box(t, steel, 0, 5.81, -1.96, 0.34, 0.15, 0.72);
    box(t, "!#ffe4a5", 0, 5.73, -1.96, 0.294, 0.05, 0.57);
    mesh.userData.lamps.push(new V(x, 0, z));
    block(x, z, h, 0.33, 0.33);
    shade(g, x, z, h, 1.4, 1.3);
  }
  for (const [x, z, u, v] of cell.wires ?? []) {
    const d = Math.hypot(u - x, v - z);
    const qa = elevation(x, z),
      qb = elevation(u, v);
    for (const [s, height, sag] of [
      [-0.64, 7.49, 0.57],
      [0.64, 7.49, 0.53],
      [0, 5.71, 0.93],
      [0.08, 5.62, 0.62],
    ]) {
      const pt = (t: number) => [
        x + (u - x) * t - ((v - z) / d) * s,
        qa + (qb - qa) * t + height - 4 * sag * t * (1 - t),
        z + (v - z) * t + ((u - x) / d) * s,
      ];
      for (let j = 0; j < 5; j++)
        rod(
          g,
          "#18191b",
          pt(j / 5),
          pt((j + 1) / 5),
          s ? 0.021 : 0.036,
          1,
          4,
        ).userData.base = 0;
    }
  }
  for (const [x, z] of cell.trees ?? []) {
    if (nearFixture(x, z)) continue;
    tree(g, x, z, random(Math.round(x * 73 + z * 59)));
    block(x, z, 0, 0.38, 0.38);
    shade(g, x, z, 0, 3.2, 3.25);
  }
  for (const [x, z, h] of cell.stalls ?? []) {
    stall(group(g, x, 0, z, h), Math.abs(Math.round(x * 73 + z * 59)));
    block(x, z, h, 3.22, 1.91);
  }
  const stands: ScooterSpot[] = [];
  function populate(
    name: string,
    points: number[][],
    w: number,
    d: number,
    y: number,
  ) {
    const model = models.get(name);
    if (!model || !points.length) return;
    const batch = new T.InstancedMesh(
      model.geometry,
      model.material,
      points.length,
    );
    const mat = new T.Matrix4();
    points.forEach(([x, z, h], i) => {
      batch.setMatrixAt(
        i,
        mat.makeRotationY(h).setPosition(x, y + elevation(x, z), z),
      );
      const outline = block(x, z, h, w, d);
      if (name !== "Scooter") {
        shade(g, x, z, h, 1.9 * w, 2.5 * d);
        return;
      }
      const shape = outline.a,
        parked = mat.clone(),
        point = points[i];
      const shadow = new T.InstancedMesh(contactPlane, shadowPaint, 1);
      shadow.setMatrixAt(
        0,
        new T.Matrix4()
          .makeRotationY(h)
          .scale(new V(1.9 * w, 1, 2.5 * d))
          .setPosition(x, y + elevation(x, z) + 0.021, z),
      );
      mesh.add(shadow);
      function sync() {
        const empty = vacant.has(point);
        shadow.visible = !empty;
        outline.a = empty ? [] : shape;
        batch.setMatrixAt(
          i,
          empty ? new T.Matrix4().makeScale(0, 0, 0) : parked,
        );
        batch.instanceMatrix.needsUpdate = true;
        batch.boundingSphere = null;
      }
      stands.push({ point, sync });
      sync();
    });
    batch.name = name;
    batch.castShadow = batch.receiveShadow = true;
    mesh.add(batch);
  }
  populate("ProduceCart", cell.carts ?? [], 1.9, 1.05, 0.015);
  populate("Scooter", cell.scooters ?? [], 1.9, 0.84, 0.037);
  return stands;
}
