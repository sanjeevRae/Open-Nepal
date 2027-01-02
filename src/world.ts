import { precinctScene } from "./precinctScene";
import { onPath, precinctHit, holyGround } from "./precinct";
import precinctLots from "./precinct-lots.json";
const covered: Record<string, number[]> = precinctLots;
import { groundGrass, groundTones, surfaceAt, horizon } from "./landscape";
import { altitude } from "./relief";
import { gardenSteps } from "./palace";
import {
  projectShadows,
  receiveGroundLight,
  setProjection,
} from "./groundLight";
import {
  Architecture,
  building,
  streetEdge,
  readyBays,
  type House,
  type Extra,
} from "./architecture";
import { overlapsWall, type Block } from "./wallCollision";
import { body, type Body } from "./traffic";
import {
  localHit,
  streamModels,
  lotFallback,
  registerFixtures,
  fixtureClearance,
} from "./localModels";
import { lots } from "./neighborhoods";
import { overpass, bridgeBase } from "./crossings";
import { crossing } from "./kaushaltar";
import { setts, hatch, footShade } from "./lane";
import { Distribution } from "./distribution";
import {
  loadStudy,
  patch,
  streetHouse,
  study,
  bazaarFront,
  runoff,
} from "./streetscape";
import { courtWall } from "./ornament";
import { tile as roofTile } from "./nepali";
import { type Cell, westCells, westShop, westStreet } from "./west";
import { coverage, districtAt, districtKeys } from "./grid";
import { inPark } from "./buddhaPark";
import {
  patanTiles,
  patanShop,
  streetscape,
  pondMaterial,
  lanes as patanStops,
} from "./patan";
import openGrounds from "./commons.json";
import { survey, signal } from "./survey";
import { scanned, pavers, gravel, pavement, stone } from "./material";
import { institution, boards, campusWall, medical } from "./campus";
import {
  features,
  feature,
  additional,
  sites as valleySites,
  lamp,
  monuments,
} from "./valley";
import { local, canopy, hedge } from "./street";
import { drape, elevation as terrain } from "./relief";
export let tags: Record<string, Record<number, number>> = {};
export function setTags(t: typeof tags) {
  tags = t;
}
import { newari, hillHouse } from "./nepali";
import {
  coat,
  kitAt,
  kitFloors,
  kitLook,
  shelves,
  storey,
  trades,
} from "./kits";
import {
  boudhaDistance,
  heritage,
  monumentHit,
  specialBuilding,
  elevation,
  radius,
} from "./heritage";
import * as T from "three";
import { painted, random, box, cyl, ball, group, G, V, pi, bake } from "./art";
import { road, roadSky, texture, facades, paintLines } from "./material";
import {
  courtyard,
  alignMarket,
  along,
  district,
  storefront,
  tree,
  stupa,
  pagoda,
} from "./street";
// Unpainted buildings use a per-district mix. Surveyed finishes always take precedence.
type Tones = Record<number, [warm: number, green: number, pale: number]>;
let tones: Tones = {},
  extraStreets: Record<string, Cell> = {};
// Hillside land use on the terrain's 10 m lattice. Row spans use an
// exclusive end column. Mapped parks override the broader land cover.
const meadowRows: Record<number, number[]> = {};
export async function loadFrontages() {
  const [fronts, analysis, meadows] = await Promise.all([
    data("frontages"),
    data("streetscape"),
    data("meadows"),
    data("fixtures")
      .then(registerFixtures)
      .catch((e) => console.warn("Roadside models unavailable", e)),
  ]);
  [tones, extraStreets] = fronts;
  loadStudy(analysis);
  Object.assign(meadowRows, meadows);
}
const precincts = valleySites.filter(([, , , , type]) =>
  [
    "five",
    "hall",
    "gold",
    "stone",
    "triple",
    "double",
    "terracotta",
    "vihara",
  ].includes(type),
);
const courtBrick = scanned("red_bricks_04", 1, 1, 0xbd8665);
const roofClay = new T.MeshLambertMaterial({
  map: roofTile.map,
  side: T.DoubleSide,
  color: 0xe0c5a8,
});
const earthen = ["#dca086", "#c9826c", "#de9d7b", "#bf7963"];
const limewash = ["#f9ead4", "#ede2d1", "#fff4e1", "#ddded9"];
const plaster = [
  "#ee9b72",
  "#ffdda7",
  "#a9d8d1",
  "#efd8bd",
  "#c66850",
  "#eeba87",
  "#c5b3a6",
  "#f5eded",
];
function streetFinish(x: number, z: number, style: number) {
  const district = districtAt(x, z);
  const palette = district && tones[district.index];
  if (palette) {
    const [warm, , pale] = palette;
    const pick = (style >>> 7) % 100;
    if (pick < 10 + warm * 0.55) return earthen[style % 4];
    const sample = study(x, z);
    if (sample && pick > 62) return sample[style & 8 ? 1 : 0];
    if (pick > 90 - pale * 0.48) return limewash[style % 4];
  }
  return plaster[style % 8];
}
export type Path = number[];
export async function data(k: string) {
  const version =
    k === "clearance" || k === "fixtures"
      ? "alleys3"
      : k === "frontages" || k === "meadows"
        ? "terrain1"
        : k === "streetscape"
          ? "street3"
          : "valley1";
  const r = await fetch("./map/" + k + ".bin?v=" + version);
  if (!r.ok || !r.body) throw Error("Map tile " + k);
  return new Response(
    r.body.pipeThrough(new DecompressionStream("gzip")),
  ).json();
}
type TileData = [Path[], Path[], Path[], Path[], number[]];
// Keep all OSM indices intact. The supplemental layer is keyed by the
// same 240 m cells. Each row stores estimated decimetres, then half-metre XZ.
let estimates: Record<string, Path> = {};
let infill: Record<string, Path[]> = {};
// Optional illustrative paths, indexed by the local (supplemental) house ID.
// [front edge, curb X and Z in half metres, path half-width in decimetres].
type Approach = [number, number, number, number];
let approaches: Record<string, Record<number, Approach>> = {};
// Empty ring = duplicate or no usable building left. All other rows are in
// metres, in the same coordinate space as the West Kathmandu setbacks.
let clearance: Record<string, Record<number, Path>> = {};
// Openings along each road for the centre, + side and - side, then crossings.
// All values are decimetres from the first point. See tools/junctions.py.
type Opening = [number[], number[], number[], number[]];
let openings: Record<string, Record<number, Opening>> = {};
let footbridges: Record<string, number[]> = {};
const none: number[] = [];
function clearSpans(gaps: number[], from: number, to: number) {
  const out: [number, number][] = [];
  for (let i = 0; i < gaps.length; i += 2) {
    const a = gaps[i] / 10,
      b = gaps[i + 1] / 10;
    if (b <= from || a >= to) continue;
    if (a > from + 0.02) out.push([from, a]);
    from = b;
  }
  if (to > from + 0.02) out.push([from, to]);
  return out;
}
export async function loadBuildings() {
  let junctions: [typeof openings, typeof footbridges];
  [infill, approaches, clearance, estimates, junctions] = await Promise.all([
    data("infill"),
    data("approaches").catch(() => ({})),
    data("clearance").catch((e) => {
      console.warn("Building corrections unavailable", e);
      return {};
    }),
    data("estimates").catch((e) => {
      console.warn("Height estimates unavailable", e);
      return {};
    }),
    data("junctions").catch((e) => {
      console.warn("Junction shapes unavailable", e);
      return [{}, {}];
    }),
  ]);
  [openings, footbridges] = junctions;
}
const bundles = new Map<string, Promise<Record<string, TileData>>>();
async function chunk(k: string) {
  const id = k
    .split("_")
    .map((n) => Math.floor(+n / 4))
    .join("_");
  if (!bundles.has(id)) {
    if (bundles.size >= 12) bundles.delete(bundles.keys().next().value!);
    bundles.set(
      id,
      data(id).catch((e) => {
        bundles.delete(id);
        throw e;
      }),
    );
  }
  const original = (await bundles.get(id)!)[k];
  const additions = infill[k];
  if (!original || !additions) return original;
  const [roads, houses, rivers, parks, heights] = original;
  return [
    roads,
    houses.concat(additions.map((row) => row.slice(1))),
    rivers,
    parks,
    heights.concat(additions.map((row) => row[0])),
  ] as TileData;
}
const walls = new T.MeshLambertMaterial({
  side: T.DoubleSide,
  vertexColors: true,
  map: texture("valley-fronts"),
});
const base = new T.MeshLambertMaterial({
  vertexColors: true,
  side: T.DoubleSide,
});
const grass = scanned("grass_ground", 2.34, 2.34, 0xc0e3aa);
grass.name = "park lawn";
// One land-use polygon can span several kilometres. Interpolating its
// corner heights can put a flat sheet above the player on a valley floor.
// Use the terrain itself for any park that reaches the elevation blend.
const onHillside = (ring: number[]) => ring.some((c) => Math.abs(c) > 8700);
const commons: Record<string, number[][]> = openGrounds;
const cobbles = new T.MeshLambertMaterial({
  map: texture("stone", 1.38),
  side: T.DoubleSide,
  vertexColors: true,
});
let pond: T.ShaderMaterial;
// Roofs and walls share one level base per building. Everything else in a
// cell follows the ground.
let houseBase = NaN;
// Stone paving belongs to the old towns and courts. Each row is a centre
// with its half extents in metres. Other open ground is dusty earth.
const pavedTowns = [
  [-1130, -630, 400, 330],
  [-850, -1560, 190, 260],
  [500, 2950, 330, 380],
  [10700, 3080, 560, 380],
  [-4200, 2480, 190, 190],
  [4141, -2376, 130, 130],
  [2850, -1180, 210, 190],
  [-3658, -1215, 34, 130],
];
function pavedAt(x: number, z: number) {
  let d = Infinity;
  for (const [a, b, u, v] of pavedTowns)
    d = Math.min(
      d,
      Math.hypot(
        Math.max(0, Math.abs(x - a) - u),
        Math.max(0, Math.abs(z - b) - v),
      ),
    );
  return 1 - T.MathUtils.smoothstep(d, 0, 50);
}
// The floor meets the street at the front door. The back of a house on a
// slope is dug in, or stands on a plinth.
function floorLevel(pts: T.Vector2[], x: number, z: number, roads: number[][]) {
  const sign = T.ShapeUtils.isClockWise(pts) ? 1 : -1;
  const i = streetEdge(pts, sign, x, z, roads);
  if (i < 0) return terrain(x, z);
  const p = pts[i],
    q = pts[(i + 1) % pts.length];
  return Math.max(terrain(p.x, p.y), terrain(q.x, q.y));
}
// A turned rectangle that stops people and vehicles.
function footprint(
  x: number,
  z: number,
  yaw: number,
  u: number,
  v: number,
  h: number,
): Block {
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  const a = [
    [-u, -v],
    [-u, v],
    [u, v],
    [u, -v],
  ].flatMap(([i, j]) => [x + i * c + j * s, z + j * c - i * s]);
  const xs = a.filter((_, i) => !(i % 2)),
    zs = a.filter((_, i) => i % 2);
  return {
    a,
    h,
    x: Math.min(...xs),
    z: Math.min(...zs),
    X: Math.max(...xs),
    Z: Math.max(...zs),
  };
}
// Open corners where traders sit, away from every line of travel.
const chowks = [
  [-789, -831, 30],
  [-1024, -667, 32],
  [-905, -748, 22],
  [-1318, -470, 34],
];
function bazaar(
  ii: number,
  jj: number,
  roadway: number[][],
  blocks: Block[],
  extras: Extra[],
) {
  const X = ii * 240,
    Z = jj * 240;
  if (X + 240 < -1500 || X > -700 || Z + 240 < -930 || Z > -330) return;
  const rng = random(ii * 977 + jj * 31 + 5);
  const solid = (x: number, z: number) =>
    blocks.some(
      (b) => x > b.x && x < b.X && z > b.z && z < b.Z && contains(b.a, x, z),
    );
  const lane = (x: number, z: number) => {
    let best = Infinity;
    for (const [, a, b, c, d] of roadway) {
      const dx = (c - a) / 2,
        dz = (d - b) / 2;
      const t = T.MathUtils.clamp(
        ((x - a / 2) * dx + (z - b / 2) * dz) / (dx * dx + dz * dz || 1),
        0,
        1,
      );
      best = Math.min(best, Math.hypot(x - a / 2 - t * dx, z - b / 2 - t * dz));
    }
    return best;
  };
  const stalls: Extra[] = [];
  const pitch = (x: number, z: number, yaw: number, shade = false) => {
    if (x < X + 4 || x > X + 236 || z < Z + 4 || z > Z + 236) return;
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    for (const u of [-1.1, 0, 1.1])
      for (const v of [-0.95, 0, 0.75]) {
        const a = x + u * c + v * s,
          b = z + v * c - u * s;
        if (
          solid(a, b) ||
          lane(a, b) < 1.55 ||
          precinctHit(a, b, 0.6) ||
          monumentHit(a, b, 0.6)
        )
          return;
      }
    if (stalls.some(([, a, b]) => Math.hypot(a - x, b - z) < 2.9)) return;
    const east = x > -900;
    // Asan sells food and flowers. Cloth and beads gather at Indra Chowk.
    const pick = rng();
    const id =
      x < -1200
        ? pick < 0.66
          ? "Souvenirs"
          : pick < 0.86
            ? "Crafts"
            : "Garments"
        : east
          ? pick < 0.45
            ? "Produce"
            : pick < 0.74
              ? "Grains"
              : "Flowers"
          : pick < 0.5
            ? "Garments"
            : trades[Math.floor(rng() * 5)];
    stalls.push([id, x, z, yaw, 1, 0.01]);
    if (shade && rng() < 0.3)
      stalls.push(["Umbrella", x - 0.86 * s, z - 0.86 * c, yaw, 1, 0]);
  };
  for (const [w, a, b, c, d] of roadway) {
    const x = a / 2,
      z = b / 2,
      dx = (c - a) / 2,
      dz = (d - b) / 2,
      len = Math.hypot(dx, dz);
    if (kitAt(x + dx / 2, z + dz / 2) !== "bazaar" || len < 3) continue;
    const ux = dx / len,
      uz = dz / len;
    for (let t = 1.6; t < len; t += 3.3)
      for (const side of [-1, 1]) {
        if (rng() > 0.66 || w < 3) continue;
        for (const off of [2.6, 3.2, 4]) {
          const before = stalls.length;
          pitch(
            x + ux * t - uz * side * off,
            z + uz * t + ux * side * off,
            Math.atan2(uz * side, -ux * side),
          );
          if (stalls.length > before) break;
        }
      }
    // Flags cross the lane where both sides have a wall to tie them to.
    for (let t = 4 + rng() * 5; t < len; t += 13) {
      const reach = (side: number) => {
        for (let s = 1; s < 7.5; s += 0.3)
          if (solid(x + ux * t - uz * side * s, z + uz * t + ux * side * s))
            return s;
        return 0;
      };
      const l = reach(-1),
        r = reach(1);
      if (!l || !r || w < 3) continue;
      const mid = (r - l) / 2;
      extras.push([
        "Bunting",
        x + ux * t - uz * mid,
        z + uz * t + ux * mid,
        Math.atan2(-ux, -uz),
        l + r,
        6.1 + rng() * 1.2,
      ]);
    }
  }
  for (const [cx, cz, radius] of chowks)
    for (let a = -radius; a < radius; a += 3.4)
      for (let b = -radius; b < radius; b += 3.4) {
        if (
          a * a + b * b > radius * radius ||
          rng() > (cx < -1200 ? 0.3 : 0.62)
        )
          continue;
        const px = cx + a + rng(),
          pz = cz + b + rng();
        pitch(px, pz, Math.atan2(cx - px, cz - pz) + (rng() - 0.5) * 0.7, true);
      }
  for (const row of stalls) {
    extras.push(row);
    const [id, x, z, yaw] = row;
    if (id === "Umbrella") continue;
    blocks.push(footprint(x, z, yaw, 0.92, 0.55, 0.7));
  }
}
function settle(props: G) {
  for (const o of props.children)
    o.position.y += o.userData.base ?? terrain(o.position.x, o.position.z);
}
class Faces {
  constructor(private solid = false) {}
  b: number[] = [];
  p: number[] = [];
  u: number[] = [];
  c: number[] = [];
  i: number[] = [];
  add(
    points: number[][],
    color: string,
    uv: number[] = [],
    idx = [0, 1, 2, 0, 2, 3],
  ) {
    const off = this.p.length / 3,
      t = new T.Color(color);
    for (let [x, y, z] of points) {
      this.p.push(x, y, z);
      this.b.push(this.solid ? houseBase : NaN);
      this.c.push(t.r, t.g, t.b);
      if (!uv.length) this.u.push(x / 8, z / 8);
    }
    if (uv.length) this.u.push(...uv);
    for (let i of idx) this.i.push(off + i);
  }
  build(root: G, mt: T.Material, shadow = false) {
    if (!this.i.length) return;
    const ground: number[] = [],
      raised: number[] = [];
    for (let i = 0; i < this.i.length; i += 3)
      (this.b[this.i[i]] === this.b[this.i[i]] ? raised : ground).push(
        this.i[i],
        this.i[i + 1],
        this.i[i + 2],
      );
    if (ground.length) {
      const rows: number[][] = [];
      for (let i = 0; i < this.b.length; i++)
        rows.push([
          ...this.p.slice(i * 3, i * 3 + 3),
          ...this.c.slice(i * 3, i * 3 + 3),
          ...this.u.slice(i * 2, i * 2 + 2),
        ]);
      const count = rows.length;
      const laid = drape(rows, ground);
      for (let i = count; i < rows.length; i++) {
        const [x, y, z, r, g, b, u, v] = rows[i];
        this.p.push(x, y, z);
        this.c.push(r, g, b);
        this.u.push(u, v);
        this.b.push(NaN);
      }
      this.i = raised.concat(laid);
    }
    for (let i = 0; i < this.b.length; i++) {
      const floor = this.b[i],
        k = i * 3;
      const h = terrain(this.p[k], this.p[k + 2]);
      this.p[k + 1] += floor !== floor ? h : floor;
    }
    let b = new T.BufferGeometry();
    b.setIndex(this.i);
    for (let [k, v] of Object.entries({
      position: this.p,
      color: this.c,
      uv: this.u,
    }))
      b.setAttribute(k, new T.Float32BufferAttribute(v, k == "uv" ? 2 : 3));
    b.computeVertexNormals();
    let m = new T.Mesh(b, mt);
    m.castShadow = shadow;
    m.receiveShadow = true;
    root.add(m);
  }
}
export function contains(a: number[], x: number, z: number) {
  let c = false;
  for (let i = 0, j = a.length - 2; i < a.length; j = i, i += 2)
    if (
      a[i + 1] > z != a[j + 1] > z &&
      x < ((a[j] - a[i]) * (z - a[i + 1])) / (a[j + 1] - a[i + 1]) + a[i]
    )
      c = !c;
  return c;
}

// A correction can change the order and number of corners. Fit existing
// shop trim only to the part of its original wall that still exists.
function fitFront(edge: Path | undefined, pts: T.Vector2[]) {
  if (!edge) return;
  const [x, z, yaw, w, ...rest] = edge;
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  let best: Path | undefined;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i],
      b = pts[(i + 1) % pts.length];
    if (
      Math.abs((a.x - x) * s + (a.y - z) * c) > 0.065 ||
      Math.abs((b.x - x) * s + (b.y - z) * c) > 0.065
    )
      continue;
    const u = (a.x - x) * c - (a.y - z) * s,
      v = (b.x - x) * c - (b.y - z) * s;
    const lo = Math.max(-w / 2, Math.min(u, v)),
      hi = Math.min(w / 2, Math.max(u, v));
    if (hi - lo < Math.max(2.8, best?.[3] ?? 0)) continue;
    const t = (lo + hi) / 2;
    best = [x + t * c, z - t * s, yaw, hi - lo, ...rest];
  }
  return best;
}

function tile(
  k: string,
  [roads, houses, rivers, parks, heights]: TileData,
  full: boolean,
) {
  const [ii, jj] = k.split("_").map(Number),
    r = random(ii * 1234 + jj + 1111);
  const poi = features.get(k) ?? [];
  const lotStudy = patch(k);
  const details: House[] = [];
  const plantings: number[][] = [];
  const extras: Extra[] = [];
  const openShops = new Faces(true);
  const driveways: number[][] = [];
  const network = new Distribution();
  const aprons = new Faces(),
    ironwork = new Faces(),
    ambientShade = new Faces();
  const streetDetails = full ? (westCells[k] ?? extraStreets[k]) : undefined;
  const shops = full ? patanTiles[k]?.shops : undefined;
  const [ways, properties, plazas, fixtures] = survey[k] ?? [{}, {}, [], []];
  const brickWalls = new Faces(true),
    hips = new Faces(true);
  const asphalt = new Faces(),
    brickLane = new Faces(),
    dirt = new Faces(),
    concrete = new Faces();
  // Brick paving in traditional pedestrian courts. The surrounding lot geometry stays intact.
  for (const [cx, cz, yaw, w, d] of [
    [704.2, 3435, -0.55, 18, 17],
    [713.1, 3521, -0.55, 23, 23],
    [10777, 3185, -0.3474, 44, 44],
    [-1401, -436, -0.2, 42, 44],
    [496, 2920, -0.262, 33, 69],
    [10638, -1811, -0.252, 32, 33],
  ]) {
    if (Math.floor(cx / 240) !== ii || Math.floor(cz / 240) !== jj) continue;
    const pos = ([u, v]: number[]) => [
      cx + u * Math.cos(yaw) + v * Math.sin(yaw),
      0.036,
      cz + v * Math.cos(yaw) - u * Math.sin(yaw),
    ];
    // Tessellate so the pavement follows hills rather than floating above the DEM.
    for (let a = -w / 2; a < w / 2; a += 4)
      for (let b = -d / 2; b < d / 2; b += 4) {
        const A = Math.min(a + 4, w / 2),
          B = Math.min(b + 4, d / 2);
        brickLane.add(
          [
            [a, b],
            [A, b],
            [A, B],
            [a, B],
          ].map(pos),
          "white",
          [a, b, A, b, A, B, a, B].map((value) => value / 8),
        );
      }
  }
  const ground = (mat: number) =>
    mat === 2 ? brickLane : mat === 3 ? dirt : mat === 4 ? concrete : asphalt;
  for (const [mat, ...ring] of plazas) {
    const pts: T.Vector2[] = [];
    for (let j = 0; j < ring.length; j += 2)
      pts.push(new T.Vector2(ring[j] / 2, ring[j + 1] / 2));
    const indices = T.ShapeUtils.triangulateShape(pts, []).flat();
    if (indices.length)
      ground(mat === 1 ? 4 : mat).add(
        pts.map((p) => [p.x, 0.016, p.y]),
        "white",
        [],
        indices,
      );
  }
  // Respect surveyed widths without changing the road-class codes used by routing.
  const roadway = roads.map((row, i) => {
    if (
      (row[1] > -7400 && row[1] < -7200) ||
      (row[3] > -7400 && row[3] < -7200)
    ) {
      row = [...row];
      alignMarket(row, 1);
    }
    const dm = ways[i]?.[0];
    if (!dm) {
      // Keep navigation classes intact. Only widen the *rendered* bed of
      // untagged alleys, matching the safe margins in tools/clearance.py.
      const [w, a, b, c, d] = row;
      if (
        ways[i]?.[4] ||
        (w !== 2 && w !== 3) ||
        (a > 4240 && a < 8840 && b > -3820 && b < -200)
      )
        return row;
      return [w === 2 ? 3.3 : 4.35, a, b, c, d];
    }
    const [, a, b, c, d] = row;
    const q = along((a + c) / 4, (b + d) / 4);
    if (Math.abs(q.x) < 26 && q.z > -220 && q.z < 40) return row;
    return [dm / 10, a, b, c, d];
  });
  let mesh = new G(),
    publicFront = new Faces(true),
    patterned = new Faces(true),
    reflection = new Faces(),
    lawns = new Faces(),
    top = new Faces(true),
    front = new Faces(true),
    markings = new Faces(),
    lanes = new Faces(),
    weathered = new Faces(true),
    props = new G(),
    yard = new G(),
    blocks: Block[] = [];
  // Leave the playing fields and parade grounds open.
  for (const ring of commons[k] ?? []) {
    if (onHillside(ring)) continue;
    const pts: T.Vector2[] = [];
    for (let j = 0; j < ring.length; j += 2)
      pts.push(new T.Vector2(ring[j] / 2, ring[j + 1] / 2));
    const indices = T.ShapeUtils.triangulateShape(pts, []).flat();
    if (indices.length)
      lawns.add(
        pts.map((p) => [p.x, -0.081, p.y]),
        "white",
        [],
        indices,
      );
  }
  mesh.userData.lamps = [];
  mesh.userData.roads = roadway;
  for (const [x, z, , , , , , l] of poi)
    if (l === "street_lamp") mesh.userData.lamps.push(new V(x, 0, z));
  // The same OSM junction can be described by several road segments.
  // Keep roadside trees off the paved strips, including neighbouring lanes.
  const nearFixture = fixtureClearance(ii * 240 + 120, jj * 240 + 120);
  function avoidTree(px: number, pz: number) {
    if (onPath(px, pz, 3.2) || precinctHit(px, pz, 2)) return true;
    if (
      nearFixture(px, pz) ||
      Math.hypot(px + 495.6, pz - 45.9) < 17 ||
      boudhaDistance(px, pz) < 52 ||
      radius(px, pz) < 118 ||
      inPark(px, pz, 17) ||
      Math.hypot(px + 2792, pz + 1654.4) < 15 ||
      Math.hypot(px - 2551.44, pz + 1758.98) < 19
    )
      return true;
    return roadway.some(([w, a, b, c, d]) => {
      const dx = c - a,
        dz = d - b,
        x = 2 * px - a,
        z = 2 * pz - b;
      const t = T.MathUtils.clamp(
        (x * dx + z * dz) / (dx * dx + dz * dz || 1),
        0,
        1,
      );
      return (x - t * dx) ** 2 + (z - t * dz) ** 2 < (w + 1) ** 2;
    });
  }
  // Metres from a point to the nearest drawn road edge.
  const fromKerb = (px: number, pz: number) =>
    Math.min(
      ...roadway.map(([w, a, b, c, d]) => {
        const dx = (c - a) / 2,
          dz = (d - b) / 2;
        const t = T.MathUtils.clamp(
          ((px - a / 2) * dx + (pz - b / 2) * dz) / (dx * dx + dz * dz || 1),
          0,
          1,
        );
        return Math.hypot(px - a / 2 - t * dx, pz - b / 2 - t * dz) - w / 2;
      }),
    );
  const verges: number[][] = [];
  for (let [pos, [w, a, b, c, d]] of [...rivers, ...roadway].entries()) {
    const wi = pos - rivers.length;
    const [, surface, laneCount, sidewalk, bridge, oneway] = ways[wi] ?? [
      0, 0, 0, 0, 0, 0,
    ];
    // This is a pedestrian overpass, not a surface crossing. Its railings
    // must not be rendered across the two carriageways below.
    if (bridge && (overpass(k, wi) || footbridges[k]?.includes(wi))) continue;
    if (k === "18_11" && wi === 43 && bridge) {
      crossing(props);
      continue;
    }
    let x = a / 2,
      z = b / 2,
      dx = (c - a) / 2,
      dz = (d - b) / 2,
      len = Math.hypot(dx, dz);
    if (!len) continue;
    let ux = dx / len,
      uz = dz / len;
    const pt = (s: number, t: number, y: number) => [
      x + ux * t - uz * s,
      y,
      z + uz * t + ux * s,
    ];
    // Kerbs, drains, footpaths and paint stop where another road opens.
    const opening = wi < 0 ? undefined : openings[k]?.[wi];
    const gapsAt = (s: number) =>
      !opening
        ? none
        : Math.abs(s) < w / 2 - 0.55
          ? opening[0]
          : opening[s > 0 ? 1 : 2];
    const quad = (
      s: number,
      width: number,
      y: number,
      col: string,
      f = markings,
      start = -0.3,
      end = len + 0.3,
    ) =>
      f.add(
        [
          pt(s - width / 2, start, y),
          pt(s + width / 2, start, y),
          pt(s + width / 2, end, y),
          pt(s - width / 2, end, y),
        ],
        col,
      );
    const strip: typeof quad = (
      s,
      width,
      y,
      col,
      f = markings,
      start = -0.3,
      end = len + 0.3,
    ) => {
      for (const [a, b] of clearSpans(gapsAt(s), start, end))
        quad(s, width, y, col, f, a, b);
    };
    if (wi < 0) {
      quad(0, w, -0.025, "#528995", reflection, -3, len + 3);
      continue;
    }
    const sample = study(x + dx / 2, z + dz / 2);
    // Only infer materials on otherwise unclassified local lanes.
    const courtyardLane =
      !surface && !bridge && w <= 5 && sample && sample[4] >= 19;
    const oldLane =
      x > -1500 && x < -765 && z > -930 && z < -330 && w <= 5 && !bridge;
    const bazaarLane =
      !bridge && w < 7.5 && kitAt(x + dx / 2, z + dz / 2) === "bazaar";
    const paving = bazaarLane
      ? aprons
      : surface
        ? ground(surface)
        : oldLane
          ? aprons
          : courtyardLane
            ? sample[6] >= 29
              ? aprons
              : sample[3] >= 45
                ? brickLane
                : concrete
            : w < 5
              ? lanes
              : asphalt;
    const apronTone = sample && sample[3] > 28 ? "#fff3dc" : "#e4e7e8";
    quad(
      0,
      w,
      0.002,
      paving === aprons ? apronTone : "white",
      paving,
      -w * 0.12,
      len + w * 0.12,
    );
    const count = laneCount || (w >= 12 ? 4 : w >= 6 ? 2 : 1);
    if (paving === asphalt) {
      let offset = asphalt.c.length - 12;
      for (const side of [-1, 1, 1, -1]) {
        asphalt.c[offset] = side;
        asphalt.c[offset + 1] = count * 0.5;
        asphalt.c[offset + 2] = sample ? 0.17 + sample[3] * 0.008 : 0.46;
        offset += 3;
      }
    }
    // A terminal lane ends in a fan of pavers with a stone threshold,
    // instead of a square slice of asphalt meeting the terrain.
    if (lotStudy?.[1].length && !bridge && w <= 7)
      for (const end of [0, 1]) {
        if (!lotStudy[1].includes(wi * 2 + end)) continue;
        const t = end ? len : 0,
          dir = end ? 1 : -1;
        const edge = (i: number, radius: number) =>
          pt(
            w * 0.54 * Math.cos((i * pi) / 12),
            t + dir * (w * radius * Math.sin((i * pi) / 12) - 0.15),
            0.013,
          );
        for (let i = 0; i < 12; i++) {
          aprons.add(
            [pt(0, t - dir * 0.15, 0.013), edge(i, 0.51), edge(i + 1, 0.51)],
            "white",
            [],
            [0, 1, 2],
          );
          if (full)
            top.add(
              [
                edge(i, 0.51),
                edge(i + 1, 0.51),
                edge(i + 1, 0.544),
                edge(i, 0.544),
              ],
              i % 2 ? "#7f7266" : "#93816f",
            );
        }
        if (full) strip(0, w, 0.015, "#766759", top, t - 0.22, t + 0.12);
      }
    if (!full) continue;
    if (bazaarLane) {
      // Flagged wall to wall, with one covered stone drain down the middle.
      quad(0, 0.34, 0.006, "#7d7265", top, 0, len);
      for (const s of [-1, 1])
        quad(s * 0.19, 0.035, 0.008, "#3b332c", top, 0, len);
      for (let t = 0.5; t < len; t += 0.92)
        quad(0, 0.34, 0.009, "#453c34", top, t, t + 0.025);
      if (!fixtures.some(([i]) => i === wi)) continue;
    }
    if (
      w >= 9 &&
      len > 9 &&
      !bridge &&
      kitAt(x + dx / 2, z + dz / 2) === "avenue"
    )
      for (const side of [-1, 1])
        for (const [a, b] of clearSpans(gapsAt((side * w) / 2), 2, len - 2))
          for (let t = a + 2.4; t < b - 1; t += 9.5) {
            const [px, , pz] = pt(side * (w / 2 + 0.5), t, 0);
            extras.push([
              "Planter",
              px,
              pz,
              Math.atan2(-uz, ux) + pi / 2,
              1,
              0.04,
            ]);
          }
    if (oldLane && len > 5.5 && w >= 2.8) {
      for (const side of [-1, 1]) {
        const offset = side * (w / 2 - 0.27);
        strip(offset, 0.24, 0.009, "#67584d", top, 0.32, len - 0.32);
        strip(offset, 0.19, 0.011, "#9b8976", top, 0.32, len - 0.32);
        for (let k = 1; k < len - 0.45; k += 1.07)
          strip(offset, 0.2, 0.013, "#584c42", top, k, k + 0.024);
      }
    }
    const detailed = streetDetails?.street?.includes(wi);
    const painted = (paving === asphalt || surface === 4) && w >= 5;
    const authored = along(x + dx / 2, z + dz / 2);
    const market =
      Math.abs(authored.x) < 24 && authored.z > -202 && authored.z < 29;
    // Match the texture in the side bands while preserving surveyed
    // roadway materials and leaving intersections and bridges clear.
    const walkSurface = sample && sample[6] >= 29 ? aprons : concrete;
    if (
      !bridge &&
      (detailed || sample || market) &&
      len > 12 &&
      w > 3.5 &&
      (wi + ii + jj) % 3 === 0
    ) {
      const u = (wi % 2 ? 1 : -1) * (w * 0.5 - 0.88),
        v = len * (0.36 + 0.23 * (wi % 2));
      const radius = 0.384;
      ironwork.add(
        [
          pt(u - radius, v - radius, 0.017),
          pt(u + radius, v - radius, 0.017),
          pt(u + radius, v + radius, 0.017),
          pt(u - radius, v + radius, 0.017),
        ],
        "#fff",
        [0, 0, 1, 0, 1, 1, 0, 1],
      );
      for (const s of [-1, 1])
        strip(u + s * 0.41, 0.04, 0.016, "#62594e", top, v - 0.41, v + 0.41);
    }
    // Unsurveyed local streets. Keep the shoulder just below the road
    // surface so adjoining lanes can cross it without painting over asphalt.
    const localLane =
      !market &&
      !detailed &&
      !bridge &&
      !sidewalk &&
      roads[wi][0] >= 4 &&
      w >= 4 &&
      houses.length >= 3;
    if (localLane && len >= 8) {
      const side = (wi + ii + jj) % 2 ? 1 : -1;
      const n = Math.max(1, Math.round(len / 23));
      for (let j = 0; j < n; j++) {
        const t = ((j + 0.5) * len) / n;
        const [a, , b] = pt(side * (w * 0.5 + 1.04), t, -0.01);
        const [u, , v] = pt(-side * (w * 0.5 + 1.89), t * 0.84, 0);
        verges.push([a, b, Math.atan2(-uz, ux), u, v]);
      }
    }
    if (!market) {
      for (const side of [-1, 1]) {
        const foot = sidewalk
          ? !!(sidewalk & (side < 0 ? 1 : 2))
          : detailed || (w >= 8 && len > 18);
        if (!foot && localLane && len > 1.8) {
          const edge = w * 0.5;
          const width = w >= 5 ? 1.34 : 0.93;
          strip(
            side * (edge + width * 0.5),
            width,
            -0.015,
            walkSurface === aprons ? apronTone : "#e4dfd4",
            walkSurface,
            -0.24,
            len + 0.24,
          );
          strip(side * (edge + 0.082), 0.164, -0.008, "#534c43", top, 0, len);
          strip(side * (edge + 0.235), 0.14, -0.006, "#bbae98", top, 0, len);
          strip(
            side * (edge + width + 0.21),
            0.5,
            -0.065,
            "#ada18f",
            dirt,
            0,
            len,
          );
          if (len > 9) {
            const t = len * (side === 1 ? 0.29 : 0.71);
            for (let j = 0; j < 7; j++)
              strip(
                side * (edge + 0.09),
                0.17,
                -0.004,
                "#a79e8e",
                top,
                t + j * 0.088,
                t + j * 0.088 + 0.039,
              );
          }
        }
        if (foot) {
          if (detailed && !bridge) {
            const offset = (side * w) / 2;
            for (const [which, from, to] of streetDetails?.pavement?.[wi] ??
              []) {
              if (which !== side) continue;
              strip(
                offset + side * 0.81,
                1.64,
                0.041,
                walkSurface === aprons ? apronTone : "white",
                walkSurface,
                from,
                to,
              );
              strip(
                offset - side * 0.097,
                0.17,
                0.023,
                "#493f36",
                top,
                from,
                to,
              );
              const segments = Math.ceil((to - from) / 1.46);
              for (let p = 0; p < segments; p++) {
                const start = from + ((to - from) * p) / segments,
                  end = from + ((to - from) * (p + 1)) / segments;
                const color = (p + wi) % 2 ? "#323031" : "#e7e2d2";
                strip(
                  offset + side * 0.087,
                  0.175,
                  0.098,
                  color,
                  top,
                  start,
                  end,
                );
                for (const [a, b] of clearSpans(gapsAt(offset), start, end))
                  top.add(
                    [
                      pt(offset, a, 0),
                      pt(offset, b, 0),
                      pt(offset, b, 0.098),
                      pt(offset, a, 0.098),
                    ],
                    color,
                  );
              }
            }
            continue;
          }
          strip(
            side * (w / 2 + 0.81),
            1.64,
            0.041,
            walkSurface === aprons ? apronTone : "white",
            walkSurface,
            0,
            len,
          );
          strip(side * (w / 2 + 0.081), 0.17, 0.063, "#b3a493", top, 0, len);
          strip(side * (w / 2 - 0.097), 0.17, 0.023, "#493f36", top, 0, len);
          for (const [a, b] of clearSpans(gapsAt(side * w), 0, len))
            top.add(
              [
                pt((side * w) / 2, a, 0),
                pt((side * w) / 2, b, 0),
                pt((side * w) / 2, b, 0.067),
                pt((side * w) / 2, a, 0.067),
              ],
              "#817260",
            );
        }
        if (bridge) {
          const edge = side * (w / 2 + (foot ? 1.58 : 0.19));
          for (const h of [0.18, 0.66, 1.04]) {
            top.add(
              [
                pt(edge, 0, h),
                pt(edge, len, h),
                pt(edge, len, h - 0.16),
                pt(edge, 0, h - 0.16),
              ],
              "#afa593",
            );
            strip(edge, 0.19, h, "#cdc2b3", top, 0, len);
          }
          for (let t = 0; t < len; t += 3.75) {
            const [px, , pz] = pt(edge, t, 0);
            box(props, "#aca496", px, 0.54, pz, 0.18, 1.08, 0.18);
          }
        }
      }
    }
    if ((market || detailed || (sample && w >= 5)) && !bridge && len > 8) {
      // Flush cast-iron rainwater grates at the kerb. Work in the same
      // coordinate frame as road paint to follow slopes and changes of width.
      for (const side of [-1, 1]) {
        const kerb = side * (w / 2 - 0.266);
        const depth = side === 1 ? 0.32 : 0.66;
        for (let t = depth * Math.min(21, len); t < len - 1.6; t += 19) {
          strip(kerb, 0.41, 0.031, "#574d41", top, t - 0.47, t + 0.47);
          strip(kerb, 0.346, 0.033, "#1d1c1c", top, t - 0.437, t + 0.437);
          for (let n = -4; n <= 4; n++)
            strip(
              kerb,
              0.349,
              0.037,
              "#655f56",
              top,
              t + n * 0.09 - 0.022,
              t + n * 0.09 + 0.022,
            );
        }
        if (!sidewalk && !detailed && !market && w < 7) {
          strip(
            side * (w / 2 - 0.087),
            0.176,
            0.014,
            "#63574e",
            top,
            0.24,
            len - 0.24,
          );
          strip(
            side * (w / 2 + 0.075),
            0.156,
            0.029,
            "#968576",
            top,
            0.24,
            len - 0.24,
          );
        }
      }
    }
    if (painted && count > 1) {
      for (let side of [-1, 1])
        strip(
          side * (w / 2 - 0.29),
          0.113,
          0.024,
          detailed ? "#e8c66a" : "#f1eede",
        );
      for (let line = 1; line < count; line++) {
        const across = (line / count - 0.5) * w;
        if (line * 2 === count && !oneway)
          strip(across, w >= 10 ? 0.142 : 0.112, 0.026, "#e1b65b");
        else
          for (let i = 0; i < len; i += 6.8)
            strip(
              across,
              0.129,
              0.027,
              "#f9f6e7",
              markings,
              i,
              Math.min(i + 2.9, len),
            );
      }
    }
    const zebra = (t: number) => {
      for (let u = -w / 2 + 0.63; u < w / 2 - 0.29; u += 0.83)
        quad(u, 0.41, 0.052, "#fff4dc", markings, t - 1.58, t + 1.58);
    };
    for (const [index, end, kind] of fixtures) {
      if (index !== wi) continue;
      if (kind === 2) {
        const [px, , pz] = pt(
          (end ? 1 : -1) * (w / 2 + 0.41),
          end ? len : 0,
          0,
        );
        signal(props, px, pz, Math.atan2(ux, uz) + (end ? 0 : Math.PI));
      } else {
        zebra(end ? len : 0);
      }
    }
    for (const t of opening?.[3] ?? none) zebra(t / 10);
    if (!detailed && w >= 7 && len > 14) {
      const side = r() < 0.5 ? -1 : 1;
      const p = pt(side * (w / 2 + 2.1), len / 2, 0);
      if (!avoidTree(p[0], p[2]) && along(p[0], p[2]).length() > 200)
        tree(props, p[0], p[2], r);
      const light = pt(-side * (w / 2 + 1.25), len / 2, 0);
      if (
        w >= 8 &&
        len >= 20 &&
        along(light[0], light[2]).length() > 205 &&
        !avoidTree(light[0], light[2])
      ) {
        lamp(
          props,
          light[0],
          light[2],
          Math.atan2(light[2] - z - dz * 0.5, x + dx * 0.5 - light[0]),
        );
        mesh.userData.lamps.push(new V(light[0], 0, light[2]));
      }
    }
  }
  const corrections = clearance[k];
  const firstExtra = houses.length - (infill[k]?.length ?? 0);
  let entrances = 0,
    drainpipes = 0;
  let traditional = 0,
    tanks = 0;
  let firstPart = 0;
  const finishHouse = () => {
    if (houseBase !== houseBase) return;
    for (let i = firstPart; i < props.children.length; i++)
      props.children[i].userData.base ??= houseBase;
    houseBase = NaN;
  };
  const neighbours = kitAt(ii * 240 + 120, jj * 240 + 120) ? houses : [];
  // Does a wall at (x, z) with this outward normal look onto a lane?
  const facesLane = (
    x: number,
    z: number,
    nx: number,
    nz: number,
    reach: number,
  ) =>
    roadway.some(([w, a, b, c, d]) => {
      const dx = (c - a) / 2,
        dz = (d - b) / 2;
      const t = T.MathUtils.clamp(
        ((x - a / 2) * dx + (z - b / 2) * dz) / (dx * dx + dz * dz || 1),
        0,
        1,
      );
      const u = a / 2 + t * dx - x,
        v = b / 2 + t * dz - z,
        l = Math.hypot(u, v);
      return l < reach + w / 4 && u * nx + v * nz > l * 0.6;
    });
  for (let [j, arr] of [parks, houses].entries())
    for (let [index, poly] of arr.entries()) {
      finishHouse();
      if (j && covered[k]?.includes(index)) continue;
      const water = !j && poly[0] === 1;
      if (!j) poly = poly.slice(1);
      const correction = j ? corrections?.[index] : undefined;
      if (correction?.length === 0) continue;
      // Use the same footprint for the full mesh, distant mesh and collider.
      const adjusted = j
        ? (westCells[k] ?? extraStreets[k])?.setbacks?.[index]
        : undefined;
      let a = adjusted ?? poly.map((v) => v / 2),
        pts: T.Vector2[] = [];
      for (let i = 0; i < a.length; i += 2)
        pts.push(new T.Vector2(a[i], a[i + 1]));
      let bb = new T.Box2().setFromPoints(pts),
        x = (bb.min.x + bb.max.x) / 2,
        z = (bb.min.y + bb.max.y) / 2;
      // The newer map includes the old school footprint and an additional
      // circular outline for the tower base. Both belong to heritage.ts.
      if (
        j &&
        ((k === "-3_-4" && index === 80) ||
          (k === "-4_-1" && index === 188) ||
          // The south annex is part of the palace scan. The main wing
          // is excluded below by the museum's surveyed bounds.
          (k === "-1_-7" && index === 31))
      )
        continue;
      const lot = j && lots.get(k + ":" + index);
      if (lot) {
        // The supplied model replaces the old lot, including its collider.
        // Do not leave the old footprint across an entrance.
        const c = Math.cos(lot.yaw),
          s = Math.sin(lot.yaw);
        const w = lot.width! / 2,
          d = lot.depth! / 2;
        pts = [
          [-w, -d],
          [-w, d],
          [w, d],
          [w, -d],
        ].map(
          ([u, v]) =>
            new T.Vector2(lot.x + u * c + v * s, lot.z - u * s + v * c),
        );
        a = pts.flatMap((p) => [p.x, p.y]);
        bb.setFromPoints(pts);
        blocks.push({
          a,
          h: lot.height,
          x: bb.min.x,
          z: bb.min.y,
          X: bb.max.x,
          Z: bb.max.y,
        });
        lotFallback(mesh, lot, facades);
        continue;
      }
      if (
        j &&
        (boudhaDistance(x, z) < 48 ||
          specialBuilding(x, z) ||
          inPark(x, z) ||
          radius(x, z) < 115)
      )
        continue;
      if (j && Math.hypot(x - 2551.44, z + 1758.98) < 9) continue;
      const q = along(x, z);
      if (
        j &&
        ((Math.abs(q.x) < 22 && q.z < 25 && q.z > -180) ||
          additional.some(([, a, b, r]) => Math.hypot(a - x, b - z) < r) ||
          poi.some(
            ([a, b, w, , type, , m]) =>
              (["temple", "shrine", "stupa", "pagoda"].includes(type) ||
                m === "stupa") &&
              Math.hypot(a - x, b - z) < Math.min(8, w * 0.45),
          ))
      )
        continue;
      // Test the original centre against the old landmark exclusions first.
      // Otherwise a shifted centroid could bring back a hidden duplicate.
      const original = pts,
        styleX = x,
        styleZ = z;
      if (correction) {
        a = correction;
        pts = [];
        for (let i = 0; i < a.length; i += 2)
          pts.push(new T.Vector2(a[i], a[i + 1]));
        bb.setFromPoints(pts);
        x = (bb.min.x + bb.max.x) / 2;
        z = (bb.min.y + bb.max.y) / 2;
      }
      if (j) {
        houseBase = floorLevel(pts, x, z, roadway);
        firstPart = props.children.length;
      }
      if (!j && full && !water) {
        for (let i = 0; i < 6; i++) {
          const px = x + r() * 24 - 12,
            pz = z + r() * 24 - 12;
          if (!avoidTree(px, pz) && contains(a, px, pz)) tree(props, px, pz, r);
        }
      }
      if (!j && !water && (onHillside(poly) || holyGround(x, z) > 0)) continue;
      // Stable design per building, with OSM floor, use and roof tags when present.
      const tag = j ? (tags[k]?.[index] ?? 0) : 0;
      const [form, sector, facadeTone, cap, overhang] = j
        ? (properties[index] ?? [])
        : [];
      if (sector === 4) continue; // explicitly marked building=no in the source
      const school = j && full ? institution(k, x, z, contains) : undefined;
      // The sparse table contains no mapped height, level or custom lot.
      // For Open Buildings infill, override only its old area-based guess.
      const recorded = j ? (estimates[k]?.[index] || heights[index]) / 10 : 0;
      const style = Math.abs(
        Math.imul(Math.round(styleX * 11), 73856093) ^
          Math.imul(Math.round(styleZ * 7), 19349663),
      );
      const use = sector || (tag >> 5) & 3;
      const area = Math.abs(T.ShapeUtils.area(pts));
      const zone = j && !school ? kitAt(x, z) : undefined;
      // For anonymous outbuildings on the edge of a court, avoid guessing
      // a tall apartment or an air-conditioned shop. Keep tagged structures.
      const court =
        j &&
        !school &&
        !use &&
        !facadeTone &&
        !form &&
        !(tag >> 7) &&
        !shops?.[index] &&
        !streetDetails?.shops?.[index] &&
        precincts.some(
          ([, cx, cz, r]) =>
            (cx - x) ** 2 + (cz - z) ** 2 < (r + (zone ? 9 : 52)) ** 2,
        );
      const home = use ? use === 1 : style % 5 < 3;
      const unit = zone ? storey[zone] : 3.08;
      const planned = zone && !court ? kitFloors(zone, style, area) : 0;
      const look =
        zone && !court
          ? kitLook(
              zone,
              style,
              recorded ? Math.round(recorded / unit) : tag & 31 || planned,
            )
          : undefined;
      const pitched =
        !school &&
        (!look || (look === "brick" && pts.length === 4)) &&
        (form
          ? form !== 2
          : court ||
            tag >> 7 === 1 ||
            look === "brick" ||
            (!(tag >> 7) && home && style % 5 === 0));
      const stories = j
          ? recorded
            ? Math.max(1, Math.round(recorded / unit))
            : tag & 31 ||
              planned ||
              (court
                ? Math.abs(T.ShapeUtils.area(pts)) < 58
                  ? 1
                  : 2
                : 1 + (style % 4) + Number(style % 7 === 0))
          : 0,
        h = j ? recorded || (use === 3 ? 5.2 : stories * unit) : -0.055;
      const col =
        facadeTone ||
        (look
          ? coat(look, style)
          : court
            ? "#af6952"
            : streetFinish(x, z, style));
      const u0 = ((style % 32) + (home ? 32 : 0)) * 256 + 1;
      let idx = T.ShapeUtils.triangulateShape(pts, []).flat();
      if (!idx.length) continue;
      // On the low side a stone plinth carries the floor down to the ground.
      if (j)
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i],
            q = pts[(i + 1) % pts.length];
          const low =
            Math.min(
              terrain(p.x, p.y),
              terrain(q.x, q.y),
              terrain((p.x + q.x) / 2, (p.y + q.y) / 2),
            ) - houseBase;
          if (low < -0.03)
            top.add(
              [
                [p.x, low - 0.12, p.y],
                [q.x, low - 0.12, q.y],
                [q.x, 0.02, q.y],
                [p.x, 0.02, p.y],
              ],
              "#8f877b",
            );
        }
      const store = (edge: Path | undefined) =>
        correction ? fitFront(edge, pts) : edge;
      const localShop =
        j && !school && !look && store(streetDetails?.shops?.[index]);
      const shop =
        localShop || (j && !school && !look && store(shops?.[index]));
      if (shop && h >= 2.9) {
        if (localShop) westShop(props, shop, h, style);
        else patanShop(props, shop, h, style);
      }
      // Fit the showcase houses only to rectangular lots around old squares and the hill.
      // Shortlist a few per tile, face the nearest street, retain the original collider.
      if (
        j &&
        full &&
        !school &&
        !shop &&
        !look &&
        !correction &&
        traditional < 4 &&
        !form &&
        !facadeTone &&
        pts.length === 4 &&
        use !== 2 &&
        tag >> 7 !== 2
      ) {
        const hill = radius(x, z) < 345;
        const near =
          hill ||
          Math.hypot(x + 1401, z + 443) < 310 ||
          Math.hypot(x - 10784, z - 3168) < 380 ||
          Math.hypot(x - 490, z - 2923) < 300 ||
          boudhaDistance(x, z) < 220;
        if (
          near &&
          (!(tag & 31) || (tag & 31) === (hill ? 2 : 3)) &&
          T.ShapeUtils.area(pts) !== 0
        ) {
          let best = Infinity,
            face = 0,
            w = 0,
            d = 0;
          for (let i = 0; i < 4; i++) {
            const p = pts[i],
              q = pts[(i + 1) % 4],
              l = p.distanceTo(q),
              depth = p.distanceTo(pts[(i + 3) % 4]);
            if (
              l < 5 ||
              l > 11 ||
              depth < 4 ||
              depth > 10 ||
              Math.abs(Math.abs(T.ShapeUtils.area(pts)) / (l * depth) - 1) >
                0.06
            )
              continue;
            const ax = (p.x + q.x) / 2 - x,
              az = (p.y + q.y) / 2 - z;
            // Match a straight frontage, not a skewed or trapezoidal block.
            if (
              Math.abs(ax * (q.x - p.x) + az * (q.y - p.y)) >
              0.045 * l * depth
            )
              continue;
            for (const [, u, v, s, t] of roads) {
              const dx = s - u,
                dz = t - v;
              const f = T.MathUtils.clamp(
                ((2 * x - u) * dx + (2 * z - v) * dz) /
                  (dx * dx + dz * dz || 1),
                0,
                1,
              );
              const rx = (u + f * dx) / 2 - x,
                rz = (v + f * dz) / 2 - z;
              const distance = Math.hypot(rx - ax, rz - az);
              if (
                distance > 14 ||
                distance >= best ||
                rx * ax + rz * az < Math.hypot(rx, rz) * depth * 0.39
              )
                continue;
              best = distance;
              face = Math.atan2(ax, az);
              w = l;
              d = depth;
            }
          }
          if (w) {
            const house = group(props, x, 0, z, face);
            house.scale.set(
              w / (hill ? 6 : 6.4),
              hill ? 1.25 : 1.26,
              d / (hill ? 4.2 : 4.6),
            );
            if (hill) hillHouse(house);
            else newari(house);
            traditional++;
            blocks.push({
              a,
              x: bb.min.x,
              z: bb.min.y,
              X: bb.max.x,
              Z: bb.max.y,
            });
            continue;
          }
        }
      }
      const pool = water && Math.hypot(x - 91, z - 2665) < 22;
      if (pool) {
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i],
            q = pts[(i + 1) % pts.length];
          const side = group(
            props,
            (p.x + q.x) / 2,
            0,
            (p.y + q.y) / 2,
            Math.atan2(p.y - q.y, q.x - p.x),
          );
          box(side, stone, 0, 0.085, 0, p.distanceTo(q) + 0.1, 0.29, 0.5);
        }
        blocks.push({ a, x: bb.min.x, z: bb.min.y, X: bb.max.x, Z: bb.max.y });
      }
      (pool ? reflection : j || water ? top : lawns).add(
        pts.map((p) => [p.x, h, p.y]),
        j ? cap || "#bfa991" : water ? "#427e82" : "#c2e28e",
        [],
        idx,
      );
      if (!j) continue;
      const modeled =
        full &&
        readyBays() &&
        !shop &&
        !court &&
        !school &&
        form !== 5 &&
        use !== 3 &&
        h >= 2.5 &&
        h <= 39 &&
        stories <= 12 &&
        h / stories > (look ? 2.1 : 2.35) &&
        h / stories < 4.6;
      if (
        full &&
        !modeled &&
        tanks < 9 &&
        !pitched &&
        stories >= 2 &&
        style % 6 === 0 &&
        contains(a, x, z)
      ) {
        tanks++;
        // Roof service rooms, black water tanks, pipe and reinforcing ribs.
        const rw = Math.min(1.9, (bb.max.x - bb.min.x) * 0.36);
        box(props, "#b29781", x, h + 0.22, z, rw, 0.46, rw);
        cyl(props, "#24252a", x, h + 1.08, z, rw * 0.418, 1.31, 1, 10);
        for (const dh of [0.64, 1.18, 1.61])
          cyl(props, "#383b40", x, h + dh, z, rw * 0.433, 0.065, 1, 10);
        cyl(props, "#1b1a1e", x, h + 1.802, z, rw * 0.246, 0.13, 1, 10);
        cyl(props, "#767879", x + rw * 0.46, h + 1, z, 0.044, 2, 1, 6);
      }
      if (
        full &&
        pitched &&
        (!correction || pts.length === 4) &&
        pts.length <= 8 &&
        contains(a, x, z)
      ) {
        const edge = (i: number, y = h) => [
          pts[i % pts.length].x,
          y,
          pts[i % pts.length].y,
        ];
        const rise = Math.min(
          3.3,
          Math.min(bb.max.x - bb.min.x, bb.max.y - bb.min.y) * 0.31,
        );
        const tint = cap || ["#784739", "#86402b", "#5a5952"][style % 3];
        const triangle = (
          a: number[],
          b: number[],
          c: number[],
          color: string,
        ) => top.add([a, b, c], color, [], [0, 1, 2]);
        if (form === 5) {
          const w = (bb.max.x - bb.min.x) * 0.43,
            d = (bb.max.y - bb.min.y) * 0.43;
          ball(props, tint, x, h, z, 2 * w, 2 * rise, 2 * d);
        } else if (pts.length === 4 && (form === 3 || form === 4)) {
          const i = Number(
            pts[0].distanceTo(pts[1]) > pts[1].distanceTo(pts[2]),
          );
          const [a, b, c, d] = [0, 1, 2, 3].map((n) => edge(i + n));
          const crest = (a: number[], b: number[]) => [
            (a[0] + b[0]) / 2,
            h + rise,
            (a[2] + b[2]) / 2,
          ];
          const m = crest(a, b),
            n = crest(d, c);
          if (form === 3) {
            top.add([a, m, n, d], tint);
            top.add([m, b, c, n], tint);
            triangle(a, b, m, col);
            triangle(d, c, n, col);
          } else {
            const A = edge(i, h + rise),
              D = edge(i + 3, h + rise);
            top.add([A, b, c, D], tint);
            top.add([a, d, D, A], col);
            triangle(a, b, A, col);
            triangle(c, d, D, col);
          }
        } else if (court && !cap) {
          for (let i = 0; i < pts.length; i++) {
            const A = edge(i),
              B = edge(i + 1);
            const extend = ([u, , v]: number[]) => [
              u + (u - x) * 0.095,
              h - 0.12,
              v + (v - z) * 0.095,
            ];
            const width = pts[i].distanceTo(pts[(i + 1) % pts.length]) / 6;
            hips.add(
              [extend(A), extend(B), [x, h + rise, z]],
              "#ffffff",
              [0, 0, width, 0, width / 2, 1],
              [0, 1, 2],
            );
          }
        } else
          for (let i = 0; i < pts.length; i++)
            triangle(edge(i), edge(i + 1), [x, h + rise, z], tint);
      }
      blocks.push({ a, h, x: bb.min.x, z: bb.min.y, X: bb.max.x, Z: bb.max.y });
      const sign = T.ShapeUtils.isClockWise(pts) ? 1 : -1;
      const entry =
        full &&
        !correction &&
        !look &&
        index >= firstExtra &&
        approaches[k]?.[index - firstExtra];
      if (entry) {
        const [edge, a, b, half] = entry;
        const from = pts[edge],
          to = pts[(edge + 1) % pts.length];
        const span = from.distanceTo(to);
        const X = (from.x + to.x) / 2,
          Z = (from.y + to.y) / 2;
        const dx = (to.x - from.x) / span,
          dz = (to.y - from.y) / span;
        const depth = Math.hypot(X - a / 2, Z - b / 2);
        // A broad doorstep, tapering into an approach that stops under
        // the road surface. Split long walks to follow the terrain.
        const strip = (t: number, side: number, trim = 0) => {
          const radius = T.MathUtils.lerp(
            Math.min(span * 0.47, 4.8),
            half / 10,
            T.MathUtils.smoothstep(t * depth, 0.8, 3.2),
          );
          return [
            X + (a / 2 - X) * t + dx * (radius + trim) * side,
            -0.042,
            Z + (b / 2 - Z) * t + dz * (radius + trim) * side,
          ];
        };
        const walk =
          style % 3 === 0 ? concrete : style % 3 === 1 ? aprons : brickLane;
        const steps = Math.ceil(depth / 1.4),
          plant = random(style + 67);
        const border = style % 2 ? -1 : 1;
        driveways.push([a / 2, b / 2, half / 10]);
        // Split planter rows from the Drive models and flank the approach.
        // Keep the road end, front steps and centre of the path clear.
        if (modeled && depth > 5.2) {
          for (const side of [-1, 1]) {
            const [px, , pz] = strip(1 - 2.48 / depth, side, 0.73);
            if (!avoidTree(px, pz))
              plantings.push([px, pz, style, side === border ? 1 : 0]);
          }
          if (depth > 7.1 && style % 3 !== 2) {
            const [px, , pz] = strip(0.43, -border, 1.85);
            if (!avoidTree(px, pz)) plantings.push([px, pz, style, 2]);
          }
        }
        for (let s = 0; s < steps; s++) {
          const start = s / steps,
            end = (s + 1) / steps;
          walk.add(
            [strip(start, -1), strip(start, 1), strip(end, 1), strip(end, -1)],
            "#e8dfcf",
          );
          // Keep the edging in the same batch as the paving. Low planting
          // leaves the middle of the approach and the kerb clear.
          for (const side of [-1, 1]) {
            walk.add(
              [
                strip(start, side),
                strip(start, side, 0.16),
                strip(end, side, 0.16),
                strip(end, side),
              ],
              s % 2 ? "#9a8f7e" : "#84796a",
            );
            if (
              start * depth > 1 &&
              end * depth < depth - 1.1 &&
              (side === border || home) &&
              plant() > 0.22
            ) {
              const [px, , pz] = strip((start + end) / 2, side, 0.52);
              if (
                (!modeled ||
                  depth <= 5.2 ||
                  Math.abs((1 - (start + end) / 2) * depth - 2.48) > 0.88) &&
                !avoidTree(px, pz)
              )
                hedge(yard, px, pz, plant);
            }
          }
        }
        // Reuse the local gates, balcony rails, shutters and planters.
        // Bound detail per full-resolution cell in dense neighbourhoods.
        if (
          !modeled &&
          entrances < 8 &&
          span >= 4.5 &&
          span <= 16 &&
          !school &&
          !shop
        ) {
          entrances++;
          streetHouse(
            props,
            from,
            to,
            h,
            stories,
            0.88,
            style,
            home,
            !pitched,
            false,
            network,
          );
        }
      }
      let extra: [number, number] | undefined = lotStudy?.[0][index];
      if (extra && correction) {
        const edge = extra[0],
          p = original[edge],
          q = original[(edge + 1) % original.length];
        const found = pts.findIndex((a, i) => {
          const b = pts[(i + 1) % pts.length];
          return (a.equals(p) && b.equals(q)) || (a.equals(q) && b.equals(p));
        });
        extra = found < 0 ? undefined : [found, extra[1]];
      }
      const customFront =
        full && !court && !school && !adjusted && !shop && !look && extra;
      const bazaar =
        full &&
        x > -1500 &&
        x < -765 &&
        z > -930 &&
        z < -330 &&
        !court &&
        !school &&
        h > 3.6;
      const frontEdge =
        bazaar || modeled ? streetEdge(pts, sign, x, z, roadway) : -1;
      // Every wall that faces a lane trades on the ground floor.
      const fronts: boolean[] = [];
      if (modeled && look)
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i],
            q = pts[(i + 1) % pts.length],
            span = p.distanceTo(q);
          const nx = (sign * (p.y - q.y)) / span,
            nz = (sign * (q.x - p.x)) / span;
          const mx = (p.x + q.x) / 2,
            mz = (p.y + q.y) / 2;
          const clear = (reach: number[]) =>
            !neighbours.some((o) =>
              reach.some((m) =>
                contains(o, 2 * (mx + nx * m), 2 * (mz + nz * m)),
              ),
            );
          fronts.push(
            span > 1.9 &&
              span < 65 &&
              clear([1.1]) &&
              (i === frontEdge ||
                facesLane(mx, mz, nx, nz, zone === "avenue" ? 24 : 5.4) ||
                // A wall on an open square trades too.
                (facesLane(mx, mz, nx, nz, 24) && clear([2.5, 4, 5.5, 7]))),
          );
        }
      const open = (i: number) =>
        fronts[i] && pts[i].distanceTo(pts[(i + 1) % pts.length]) > 1.9;
      if (modeled) {
        const edge = entry
          ? entry[0]
          : customFront
            ? customFront[0]
            : frontEdge;
        const depth = entry
          ? 0.89
          : customFront
            ? Math.max(0.18, customFront[1] / 10)
            : 0.24;
        const large =
          !pitched &&
          stories >= 2 &&
          bb.max.x - bb.min.x > 5 &&
          bb.max.y - bb.min.y > 5 &&
          contains(a, x, z) &&
          [-1.85, 1.85].every((dx) =>
            [-1.85, 1.85].every((dz) => contains(a, x + dx, z + dz)),
          );
        const house = building(
          pts,
          sign,
          h,
          stories,
          style,
          col,
          !!home,
          !pitched,
          edge,
          depth,
          !!entry,
          large ? [x, z] : undefined,
          houseBase,
          look && { zone: zone!, look, fronts },
        );
        details.push(house);
        const f = house.edges.find((face) => face.front);
        if (f && depth > 0.46 && h > 5.9) {
          const u = (style % 2 ? 1 : -1) * (f.length / 2 - 0.25);
          network.mount(
            f.x + u * f.dx - 0.47 * f.dz,
            f.z + u * f.dz + 0.47 * f.dx,
            Math.min(6.18, h - 0.34),
            Math.atan2(-f.dz, f.dx),
            houseBase,
          );
        }
      }
      if (!modeled && customFront && extra) {
        const [i, clear] = extra,
          p = pts[i],
          q = pts[(i + 1) % pts.length];
        if (p && clear > 0)
          streetHouse(
            props,
            sign > 0 ? p : q,
            sign > 0 ? q : p,
            h,
            stories,
            clear / 10,
            style,
            !!home,
            !pitched,
            false,
            network,
          );
      }
      if (localShop && h > 4.8 && !pitched) {
        const [mx, mz, yaw, span, d] = localShop;
        const u = (Math.cos(yaw) * span) / 2,
          v = (-Math.sin(yaw) * span) / 2;
        streetHouse(
          props,
          new T.Vector2(mx - u, mz - v),
          new T.Vector2(mx + u, mz + v),
          h,
          stories,
          d,
          style,
          false,
          true,
          true,
          network,
        );
      }
      for (let i = 0; i < pts.length; i++) {
        let p = pts[i],
          u = pts[(i + 1) % pts.length],
          n = Math.max(1, Math.round(p.distanceTo(u) / 3.7));
        if (full && p.distanceToSquared(u) > 2.25) {
          // Feather occlusion away from the edge, even when dynamic
          // shadows are off. This follows the footprint winding on slopes.
          const dir = (sign * (shop ? 1.58 : 1.34)) / p.distanceTo(u);
          const dx = (p.y - u.y) * dir,
            dz = (u.x - p.x) * dir;
          if (bazaar && i === frontEdge) {
            const length = p.distanceTo(u);
            const at = (v: T.Vector2, height: number) => [
              v.x + dx * 0.014,
              height,
              v.y + dz * 0.014,
            ];
            const start = (style % 31) / 31;
            weathered.add(
              [
                at(p, open(i) ? h / stories : 0.015),
                at(u, open(i) ? h / stories : 0.015),
                at(u, h - 0.02),
                at(p, h - 0.02),
              ],
              "#ffffff",
              [
                start,
                0,
                start + length / 6,
                0,
                start + length / 6,
                1,
                start,
                1,
              ],
            );
            if (length >= 4.2 && style % 3 !== 1 && drainpipes < 36) {
              drainpipes++;
              bazaarFront(
                props,
                (p.x + u.x) / 2,
                (p.y + u.y) / 2,
                Math.atan2(dx, dz),
                length,
                h,
                style,
                !!shop && !look,
              );
            }
          }
          if (modeled)
            concrete.add(
              [
                [p.x, -0.051, p.y],
                [u.x, -0.051, u.y],
                [u.x + dx * 0.66, -0.051, u.y + dz * 0.66],
                [p.x + dx * 0.66, -0.051, p.y + dz * 0.66],
              ],
              "#c4baa9",
            );
          ambientShade.add(
            [
              [p.x, 0.061, p.y],
              [u.x, 0.061, u.y],
              [u.x + dx, 0.061, u.y + dz],
              [p.x + dx, 0.061, p.y + dz],
            ],
            "#ffffff",
            [0, 0, 1, 0, 1, 1, 0, 1],
          );
        }
        if (full && court) {
          const width = p.distanceTo(u);
          if (!width) continue;
          brickWalls.add(
            [
              [p.x, -0.2, p.y],
              [u.x, -0.2, u.y],
              [u.x, h, u.y],
              [p.x, h, p.y],
            ],
            "#fff",
            [0, 0, width / 3, 0, width / 3, h / 3, 0, h / 3],
          );
          if (width > 1.1) {
            const face = group(
              props,
              (p.x + u.x) / 2,
              0,
              (p.y + u.y) / 2,
              Math.atan2(sign * (p.y - u.y), sign * (u.x - p.x)),
            );
            courtWall(face, width, h, stories, (i + style) % 2 === 0);
          }
          continue;
        }
        // Footprint winding varies by OSM way. Read each printed facade from
        // outside the building so shop and campus lettering faces the street.
        const left = sign > 0 ? p : u,
          right = sign > 0 ? u : p;
        if (school || (full && !look && home && style % 4 === 1)) {
          const variant = (style % 4) + (Math.floor(style / 7) % 4);
          const u0 = 0.004 + (variant % 2) * 0.5,
            v0 = 0.004 + Math.floor((variant % 4) / 2) * 0.5;
          if (school && n >= 2) {
            const span = p.distanceTo(u);
            const edge = group(
              props,
              (p.x + u.x) / 2,
              0,
              (p.y + u.y) / 2,
              Math.atan2(p.y - u.y, u.x - p.x),
            );
            const historic = school[1] === "Durbar High School";
            const color = historic
              ? "#fcf6e9"
              : medical(school[0])
                ? "#157880"
                : "#8c4530";
            for (let level = 1; level <= stories; level++)
              box(
                edge,
                color,
                0,
                (h * level) / stories,
                0,
                span,
                0.19,
                historic ? 1.28 : 0.62,
              );
            if (historic)
              for (let j = 0; j <= n; j++) {
                const a = (j / n - 0.5) * span;
                box(edge, color, a, h / 2, 0, 0.55, h, 1.26);
                for (let y of [0.7, h - 0.45])
                  box(edge, color, a, y, 0, 0.82, 0.68, 1.58);
              }
            if (medical(school[0]) && n >= 3) {
              box(edge, "#f0efdb", 0, h - 1.4, 0, 2.48, 2.44, 0.32);
              for (let flip of [true, false])
                box(
                  edge,
                  "#12726b",
                  0,
                  h - 1.4,
                  0,
                  flip ? 0.56 : 1.68,
                  flip ? 1.68 : 0.56,
                  0.4,
                );
            }
          }
          const bays = full ? Math.max(1, Math.round(n / 3)) : 1;
          for (let colId = 0; colId < bays; colId++) {
            const a = left.clone().lerp(right, colId / bays),
              b = left.clone().lerp(right, (colId + 1) / bays);
            for (let f = 0; f < stories; f += full ? 2 : stories) {
              const y = f ? (f * h) / stories : -0.36,
                Y = (Math.min(stories, f + 2) * h) / stories,
                v1 = v0 + (stories - f === 1 ? 0.245 : 0.492),
                u1 = u0 + 0.492;
              (school ? publicFront : patterned).add(
                [
                  [a.x, y, a.y],
                  [b.x, y, b.y],
                  [b.x, full ? Y : h, b.y],
                  [a.x, full ? Y : h, a.y],
                ],
                school ? "#ffffff" : col,
                school
                  ? [
                      0,
                      0,
                      1,
                      0,
                      1,
                      stories - f === 1 ? 0.5 : 1,
                      0,
                      stories - f === 1 ? 0.5 : 1,
                    ]
                  : [u0, v0, u1, v0, u1, v1, u0, v1],
              );
            }
          }
          continue;
        }
        const len = p.distanceTo(u);
        if (full && !modeled && !shop && len > 4.5) {
          // Slabs, projecting fabric shades and railings follow the actual wall.
          const dx = (u.x - p.x) / len,
            dz = (u.y - p.y) / len;
          const pt = (t: number, y: number, offset: number) => [
            p.x + t * dx - sign * dz * offset,
            y,
            p.y + t * dz + sign * dx * offset,
          ];
          const band = (
            from: number,
            to: number,
            y: number,
            y2: number,
            offset: number,
            end: number,
            color: string,
          ) =>
            top.add(
              [
                pt(from, y, offset),
                pt(to, y, offset),
                pt(to, y2, end),
                pt(from, y2, end),
              ],
              color,
            );
          band(0, len, h - 0.18, h, 0.025, 0.025, "#6e584a");
          if (stories > 1 && len > 6 && style % 3 === 1) {
            band(0.07, 0.19, 0, h, 0.12, 0.12, "#736456");
            for (let y = 3.08; y < h; y += 3.08) {
              band(0, len, y - 0.13, y, 0.09, 0.19, "#978675");
              band(0, len, y, y + 0.06, 0.19, 0.14, "#d7c6b2");
            }
          }
          if (
            !home &&
            (style + i) % 4 < 3 &&
            !(customFront && customFront[0] === i && customFront[1] >= 4)
          ) {
            const color = ["#9d4338", "#386559", "#39546a"][(u0 + i) % 3];
            band(0.23, len - 0.23, 2.97, 2.5, 0, 0.87, color);
            band(0.23, len - 0.23, 2.5, 2.32, 0.87, 0.87, color);
          }
          if (
            (overhang === 1 || (!overhang && (style + i) % 5 === 0)) &&
            stories > 1 &&
            len < 17
          ) {
            band(0.5, len - 0.5, 3.18, 3.18, 0, 0.84, "#b3a092");
            band(0.5, len - 0.5, 3.18, 3.02, 0.84, 0.84, "#725849");
            band(0.5, len - 0.5, 4, 4.06, 0.83, 0.83, "#362b28");
            for (let k = 0.5; k < len - 0.45; k += 0.74)
              band(k, k + 0.047, 3.14, 4, 0.83, 0.83, "#3a3132");
          }
        }
        const sillAt = modeled && look && open(i) ? (h / stories) * 0.83 : -0.2;
        if (sillAt > 0) {
          // The shop floor is open to the street. Its shelves stand inside.
          const nx = (-sign * (p.y - u.y)) / len,
            nz = (-sign * (u.x - p.x)) / len;
          // Pull the back corners in, so that the room fits an odd plan.
          const pull = Math.min(0.5, len * 0.2);
          const back = (v: T.Vector2, y: number) => {
            const k = v === left ? 1 : -1;
            return [
              v.x + nx * 1.2 + (k * pull * (right.x - left.x)) / len,
              y,
              v.y + nz * 1.2 + (k * pull * (right.y - left.y)) / len,
            ];
          };
          const at = (v: T.Vector2, y: number) => [v.x, y, v.y];
          const bay = (style % 4) / 4;
          openShops.add(
            [
              back(left, 0.1),
              back(right, 0.1),
              back(right, sillAt),
              back(left, sillAt),
            ],
            "#b9a890",
            [bay, 0, bay + len / 12, 0, bay + len / 12, 1, bay, 1],
          );
          for (const v of [left, right])
            openShops.add(
              [at(v, 0), back(v, 0), back(v, sillAt), at(v, sillAt)],
              "#6b594a",
              [0.01, 0.9, 0.02, 0.9, 0.02, 0.99, 0.01, 0.99],
            );
          for (const y of [0.09, sillAt])
            openShops.add(
              [at(left, y), at(right, y), back(right, y), back(left, y)],
              y > 1 ? "#4a3a2e" : "#a8977f",
              [0.01, 0.01, 0.02, 0.01, 0.02, 0.02, 0.01, 0.02],
            );
        }
        front.add(
          [
            [left.x, sillAt, left.y],
            [right.x, sillAt, right.y],
            [right.x, h, right.y],
            [left.x, h, left.y],
          ],
          full
            ? new T.Color(col).lerp(new T.Color("#ffffff"), 0.43).getStyle()
            : col,
          [
            u0,
            sillAt > 0 ? 0.83 : 0,
            u0 + n,
            sillAt > 0 ? 0.83 : 0,
            u0 + n,
            stories,
            u0,
            stories,
          ],
        );
      }
    }
  finishHouse();
  // Open plots grow a few trees and scrub. Sample a fixed grid, and keep
  // clear of houses, roads, courts and paved towns.
  if (full) {
    const scatter = random(ii * 733 + jj * 151);
    const fields = (commons[k] ?? []).map((ring) => ring.map((v) => v / 2));
    // Nothing grows on the airfield. The runway follows this line.
    const openSpace = (x: number, z: number) =>
      (z > -1250 &&
        z < 1950 &&
        Math.abs(x - 3510 - (z + 1097) * 0.241) < 190) ||
      fields.some((ring) => contains(ring, x, z));
    let trees = 0;
    for (let n = 0; n < 64; n++) {
      const px = (ii + ((n % 8) + 0.15 + 0.7 * scatter()) / 8) * 240,
        pz = (jj + (Math.floor(n / 8) + 0.15 + 0.7 * scatter()) / 8) * 240;
      const kind = surfaceAt(px, pz) >> 5;
      if (
        scatter() > 0.62 ||
        kind === 5 ||
        pavedAt(px, pz) > 0 ||
        holyGround(px, pz) > 0 ||
        openSpace(px, pz) ||
        avoidTree(px, pz) ||
        blocks.some(
          (b) =>
            px > b.x - 4.5 &&
            px < b.X + 4.5 &&
            pz > b.z - 4.5 &&
            pz < b.Z + 4.5,
        )
      )
        continue;
      // Crowns stay back from the kerb so they never hide a signal.
      if (trees < 7 && n % 3 === 0 && fromKerb(px, pz) > 5) {
        trees++;
        tree(props, px, pz, scatter);
      } else hedge(yard, px, pz, scatter);
    }
  }
  if (yard.children.length) props.add(...yard.children);
  // Plant only along the real field perimeter. Exclude tile boundaries
  // introduced by clipping so trees never run across the parade ground.
  for (const ring of commons[k] ?? []) {
    if (onHillside(ring)) continue;
    const rng = random(ii * 4181 + jj + 923);
    for (let i = 0; i < ring.length; i += 2) {
      const a = ring[i] / 2,
        b = ring[i + 1] / 2;
      const dx = ring[(i + 2) % ring.length] / 2 - a,
        dz = ring[(i + 3) % ring.length] / 2 - b;
      const len = Math.hypot(dx, dz);
      if ((!dx && !(a % 240)) || (!dz && !(b % 240))) continue;
      for (let t = 3.7; t < len - 2; t += 6 + rng() * 4) {
        for (const off of [2.8, -2.8]) {
          const x = a + (dx * t + dz * off) / len,
            z = b + (dz * t - dx * off) / len;
          if (
            !contains(ring, x * 2, z * 2) ||
            avoidTree(x, z) ||
            blocks.some(
              (h) => x > h.x - 2 && x < h.X + 2 && z > h.z - 2 && z < h.Z + 2,
            )
          )
            continue;
          canopy(props, x, z, rng);
          break;
        }
      }
    }
  }
  // Sparse cells still need a landscape. Keep growth away from seams, travel
  // starts and the edges of river corridors, including in unbundled cells.
  const woodland =
    Math.max(Math.abs(ii * 240 + 120), Math.abs(jj * 240 + 120)) > 4600 &&
    surfaceAt(ii * 240 + 120, jj * 240 + 120) >= 0;
  if (woodland && houses.length < 95) {
    // At most one crown in each 20 m patch classified as woodland.
    // Use a lane margin and leave the river, roofs and travel starts clear.
    const seed = random(31451 + ii * 233 + jj * 7);
    for (let i = 1; i < 11; i++)
      for (let j = 1; j < 11; j++) {
        const x = ii * 240 + 20 * i + 4 + 12 * seed(),
          z = jj * 240 + 20 * j + 4 + 12 * seed();
        if (surfaceAt(x, z) >> 5 !== 1 || avoidTree(x, z)) continue;
        const d = districtAt(x, z);
        if (d && Math.hypot(x - d.x, z - d.z) < 20) continue;
        if (
          blocks.some(
            (b) => x > b.x - 4 && x < b.X + 4 && z > b.z - 4 && z < b.Z + 4,
          )
        )
          continue;
        if (parks.some((p) => p[0] === 1 && contains(p.slice(1), 2 * x, 2 * z)))
          continue;
        const tooClose = ([w, a, b, c, d]: Path) => {
          const dx = c - a,
            dz = d - b;
          const t = T.MathUtils.clamp(
            ((x * 2 - a) * dx + (z * 2 - b) * dz) / (dx * dx + dz * dz || 1),
            0,
            1,
          );
          return (
            (x * 2 - a - t * dx) ** 2 + (z * 2 - b - t * dz) ** 2 < (w + 6) ** 2
          );
        };
        if (roadway.some(tooClose) || rivers.some(tooClose)) continue;
        canopy(props, x, z, seed);
      }
  } else if (
    coverage.has(k) &&
    houses.length < 8 &&
    !rivers.length &&
    !parks.some((p) => p[0] === 1)
  ) {
    const rng = random(67289 + ii * 951 + jj);
    for (let i = 0; i < 54; i++) {
      const x = ii * 240 + 26 + rng() * 188,
        z = jj * 240 + 26 + rng() * 188;
      const d = districtAt(x, z);
      if (
        !d ||
        Math.hypot(d.x - x, d.z - z) < 20 ||
        avoidTree(x, z) ||
        blocks.some(
          (b) => x > b.x - 3 && x < b.X + 3 && z > b.z - 3 && z < b.Z + 3,
        )
      )
        continue;
      canopy(props, x, z, rng);
    }
  }
  // Keep the forest outside temple courts, roads and mapped buildings.
  if (Math.hypot(ii * 240 + 120 + 2919, jj * 240 + 120 + 1654) < 460) {
    const seed = random(ii * 357 + jj);
    for (let i = 0; i < 210; i++) {
      const x = (ii + seed()) * 240,
        z = (jj + seed()) * 240;
      const d = Math.hypot(x + 2919, z + 1654);
      if (
        d < 125 ||
        Math.hypot(x + 2792, z + 1654.4) < 15 ||
        d > 260 ||
        blocks.some(
          (b) => x > b.x - 1 && x < b.X + 1 && z > b.z - 1 && z < b.Z + 1,
        )
      )
        continue;
      if (
        roads.some(([w, a, b, c, d]) => {
          const dx = c - a,
            dz = d - b;
          const t = Math.max(
            0,
            Math.min(
              1,
              ((2 * x - a) * dx + (2 * z - b) * dz) / (dx * dx + dz * dz || 1),
            ),
          );
          return (
            (2 * x - a - t * dx) ** 2 + (2 * z - b - t * dz) ** 2 < (w + 4) ** 2
          );
        })
      )
        continue;
      canopy(props, x, z, seed);
    }
  }
  const garden = plantings.filter(([x, z, , kind]) => {
    const r = kind === 2 ? 1.62 : 0.48;
    return !blocks.some(
      (b) => x > b.x - r && x < b.X + r && z > b.z - r && z < b.Z + r,
    );
  });
  if (full && (verges.length || garden.length)) {
    const used: number[][] = [];
    const rand = random(12279 + ii * 1957 + jj);
    const clear = (x: number, z: number, r: number) =>
      Math.abs(x - ii * 240 - 120) < 118 &&
      Math.abs(z - jj * 240 - 120) < 118 &&
      !avoidTree(x, z) &&
      !blocks.some(
        (b) => x > b.x - r && x < b.X + r && z > b.z - r && z < b.Z + r,
      ) &&
      !used.some(([u, v]) => (u - x) ** 2 + (v - z) ** 2 < 10 ** 2);
    for (const [x, z, , kind] of garden)
      if (kind === 2 && used.length < 9 && clear(x, z, 1.6)) {
        canopy(props, x, z, rand);
        used.push([x, z]);
      }
    for (const [x, z, yaw, u, v] of verges) {
      if (used.length >= 16) break;
      if (
        clear(x, z, 0.65) &&
        !driveways.some(
          ([a, b, r]) => (x - a) ** 2 + (z - b) ** 2 < (r + 0.55) ** 2,
        )
      ) {
        const g = group(props, x, 0, z, yaw);
        cyl(g, "#8d8578", 0, 3.21, 0, 0.137, 6.74, 0.61, 7);
        for (const h of [0.58, 1.4, 4.95, 5.6])
          cyl(g, "#494343", 0, h, 0, 0.147, 0.071, 1, 7);
        box(g, "#535151", 0, 6.18, 0, 0.11, 0.11, 1.33);
        for (const s of [-0.53, 0, 0.53])
          cyl(g, "#342f2f", 0, 6.33, s, 0.077, 0.22, 1, 6);
        box(g, "#82776a", 0.125, 3.35, 0, 0.21, 0.54, 0.33);
        box(g, "#41382c", 0.24, 3.42, 0, 0.03, 0.17, 0.24);
        network.pole(x, z, yaw);
        used.push([x, z]);
      }
      if (clear(u, v, 1.55)) {
        canopy(props, u, v, rand);
        if (rand() > 0.4) hedge(props, u + 0.26, v - 0.13, rand);
        used.push([u, v]);
      }
    }
  }
  if (full) for (const p of poi) if (!inPark(p[0], p[1])) feature(props, p);
  if (full) boards(props, k);
  if (full) streetscape(props, k, mesh.userData.lamps);
  brickWalls.build(mesh, courtBrick, true);
  hips.build(mesh, roofClay, true);
  reflection.build(mesh, pond);
  publicFront.build(mesh, campusWall, true);
  patterned.build(mesh, walls, true);
  aprons.build(mesh, setts);
  ambientShade.build(mesh, footShade);
  weathered.build(mesh, runoff);
  ironwork.build(mesh, hatch);
  brickLane.build(mesh, pavers);
  dirt.build(mesh, gravel);
  concrete.build(mesh, pavement);
  asphalt.build(mesh, road);
  markings.build(mesh, paintLines);
  lanes.build(mesh, cobbles);
  lawns.build(mesh, grass);
  top.build(mesh, base, full);
  openShops.build(mesh, shelves);
  front.build(mesh, full ? facades : base, full);
  if (full)
    mesh.userData.utilitySpans = network.build(props, streetDetails, (x, z) =>
      blocks.some(
        (b) =>
          x >= b.x && x <= b.X && z >= b.z && z <= b.Z && contains(b.a, x, z),
      ),
    );
  const stands = streetDetails
    ? westStreet(streetDetails, props, mesh, blocks, nearFixture)
    : [];
  settle(props);
  if (props.children.length) mesh.add(bake(props));
  for (const [id, x, z, yaw] of extras)
    if (id === "Planter") blocks.push(footprint(x, z, yaw, 0.76, 0.26, 0.6));
  if (full) bazaar(ii, jj, roadway, blocks, extras);
  return { mesh, blocks, full, stands, houses: details, garden, extras };
}
export const places: [string, number, number][] = [
  ["Swayambhu", -3658, -1175],
  ["Balaju", -1530, -3000],
  ["Maharajgunj", 168, -4070],
  ["Chabahil", 2551, -1759],
  ["Gaushala", 2530, -850],
  ["Koteshwor", 2940, 2310],
  ["Satdobato", 490, 4600],
  ["Ekantakuna", -1560, 3670],
  ["Balkhu", -2380, 1790],
  ["Kalanki", -3804, 340],
  ["Thamel", -850, -1600],
  ["Patan Durbar Square", 490, 2923],
  ["Dharahara", -771.5, -60.1],
  ["Ratna Park", -500, -720],
  ["Baneshwor", 1950, 1240],
  ["Boudha", 4142, -2376],
  ["Basantapur", -1401, -443],
  ["Swayambhunath", -2919.4, -1654.4],
  ["Swayambhu East Gate", -2789.4, -1654.4],
  ["Harati Shrine", -2934.04, -1665.4],
  ["Northern Ashok Stupa", 747, 2533],
  ["Pashupatinath", 2771, -1186],
  ["Narayanhiti Palace Museum", -188.65, -1654.1],
  ["Hiranya Varna Mahavihar", 454, 2745],
  ...valleySites
    .filter(([n]) => n !== "Swayambhunath" && n !== "Dharahara")
    .map(([n, x, z]): [string, number, number] => [n, x, z]),
  ...patanStops.map(([name, x, z]): [string, number, number] => [name, x, z]),
  ["Kirtipur", -4117, 2586],
  ["Budhanilkantha", 4175, -8656],
  ["Bhaktapur", 10620, 2975],
  ["Madhyapur Thimi", 6760, 1940],
  ["Godawari", 6050, 11350],
  ["Tokha", -310, -6470],
  ["Thankot", -9450, 1720],
  ["Sankhu", 14029, -3114],
];
export function environment(scene: T.Scene) {
  scene.background = new T.Color("#a9d8f6");
  scene.fog = new T.FogExp2("#efdac2", 0.0064);
  let sky = new T.Mesh(
    new T.SphereGeometry(720, 96, 48, Math.PI / 2),
    new T.MeshBasicMaterial({
      map: new T.TextureLoader().load(
        "./sky.webp",
        (t) => (t.colorSpace = T.SRGBColorSpace),
      ),
      side: T.BackSide,
      fog: false,
      depthWrite: false,
    }),
  );
  // Project the original cylindrical panorama onto a complete sky. High camera
  // angles, particularly the dome photo, used to expose the cylinder's open rim.
  const sunDir = { value: new V() },
    dusk = { value: 0 },
    warmth = { value: 0 };
  const rangeEye = horizon(scene, sunDir, dusk, warmth);
  const skyUV = sky.geometry.getAttribute("uv");
  for (let i = 0; i < skyUV.count; i++) {
    const pitch = (skyUV.getY(i) - 0.5) * pi;
    // Use just the cloud portion of the panorama behind the surveyed
    // mountains. Keep the original skyline if terrain failed to load.
    const uv = T.MathUtils.clamp((660 * Math.tan(pitch) + 60) / 560, 0, 1);
    skyUV.setY(i, rangeEye ? 0.52 + uv * 0.48 : uv);
  }

  // Sky colors follow the actual key light, including when turning away from the sun.
  pond = pondMaterial(sky.material.map!, sunDir, dusk);
  sky.material.map!.wrapS = T.MirroredRepeatWrapping;
  sky.material.map!.repeat.x = 2;
  sky.material.map!.offset.x = 0.45;
  sky.material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      sunDir,
      dusk,
      warmth,
      horizon: { value: scene.fog!.color },
    });
    shader.vertexShader =
      "varying vec3 vSunDir;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvSunDir=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;",
      );
    shader.fragmentShader =
      "varying vec3 vSunDir; uniform vec3 sunDir,horizon; uniform float dusk,warmth;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
      vec3 eye=normalize(vSunDir);
      outgoingLight=mix(outgoingLight,vec3(.073,.215,.49),smoothstep(.43,.68,eye.y));
      float disc=max(0.,dot(eye,normalize(sunDir)));
      float haze=pow(disc,4.);
      vec3 gold=vec3(1.,.55,.23);
      outgoingLight=mix(outgoingLight,vec3(.99,.72,.51),warmth*haze*.44);
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.22,.18,.39)+vec3(.08,.04,.09),dusk);
      outgoingLight+=gold*haze*warmth*.2+vec3(1.,.76,.48)*pow(disc,54.)*.74+pow(disc,800.)*vec3(1.,.92,.78);
      outgoingLight=mix(horizon,outgoingLight,smoothstep(0.,.082,eye.y));
      #include <opaque_fragment>`,
      );
  };
  sky.renderOrder = -100;
  sky.rotation.y = 0.24;
  scene.add(sky);
  const sun = new T.DirectionalLight("#ffdcaa", 2.9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    left: -44,
    right: 44,
    top: 44,
    bottom: -44,
    near: 1,
    far: 205,
  });
  sun.shadow.radius = 2.2;
  // Lock the shadow camera to whole texels in light space. Translating
  // along the sun direction leaves the projected footprint unchanged.
  const rightAxis = new V(),
    upAxis = new V();
  const texel =
    (sun.shadow.camera.right - sun.shadow.camera.left) / sun.shadow.mapSize.x;
  sun.shadow.normalBias = 0.031;
  sun.shadow.bias = -0.00021;
  const ambient = new T.HemisphereLight("#ebefff", "#ddc1b2", 1.31);
  const headlight = new T.SpotLight(0xffe4b3, 0, 37, 0.5, 0.74, 1.55);
  scene.add(sun, sun.target, ambient, headlight, headlight.target);
  const periods = [
    {
      dir: [37, 34, -69],
      sun: "#ffe0b8",
      power: 3.05,
      hemi: "#deeaff",
      bounce: "#e8c1a2",
      fill: 1.49,
      fog: "#d4c5b8",
    },
    {
      dir: [-42, 75, -20],
      sun: "#fff2da",
      power: 2.61,
      hemi: "#e3f2ff",
      bounce: "#dacac4",
      fill: 1.69,
      fog: "#d1dfeb",
    },
    {
      dir: [31, 21, -78],
      sun: "#ffc695",
      power: 1.31,
      hemi: "#a8bffe",
      bounce: "#bd81a6",
      fill: 1.27,
      fog: "#998699",
    },
  ];
  let active = -1;

  const field = new T.Mesh(
    new T.PlaneGeometry(1200, 1200, 120, 120),
    new T.MeshPhongMaterial({
      map: texture("stone", 200),
      color: "#e8ddd0",
      specular: 0x847663,
      shininess: 14,
    }),
  );
  // Use world-anchored samples so terrain texture does not slide on recenter.
  const biome = new T.BufferAttribute(
    new Float32Array(field.geometry.attributes.position.count),
    1,
  );
  field.geometry.setAttribute("meadow", biome);
  const earth = new T.BufferAttribute(new Float32Array(biome.count), 1);
  field.geometry.setAttribute("earth", earth);
  const tone = new T.BufferAttribute(
    new Float32Array(biome.count * 3).fill(1),
    3,
  );
  field.geometry.setAttribute("color", tone);
  field.material.vertexColors = true;
  field.material.onBeforeCompile = (shader) => {
    shader.uniforms.turf = { value: grass.map };
    shader.uniforms.soil = { value: gravel.map };
    shader.vertexShader =
      "attribute float meadow,earth; varying float turfWeight,soilWeight;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n turfWeight=meadow;soilWeight=earth;",
      );
    shader.fragmentShader =
      "uniform sampler2D turf,soil; varying float turfWeight,soilWeight;\n" +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
      #include <map_fragment>
      vec3 blades=texture2D(turf,vMapUv*2.).rgb*vec3(.86,1.12,.75);
      float sediment=texture2D(turf,vMapUv*.3).g;
      diffuseColor.rgb*=vec3(.76,.81,.87)*(.69+sediment*1.38);
      float clumps=texture2D(turf,vMapUv*.1).g;
      // Packed earth with dry dust, darker damp hollows and patches of weed.
      float drift=texture2D(turf,vMapUv*.2+.37).g;
      vec3 grit=texture2D(soil,vMapUv*1.7).rgb;
      vec3 packed_=mix(vec3(.47,.39,.3),vec3(.72,.63,.5),smoothstep(.16,.5,sediment));
      packed_*=.22+1.75*dot(grit,vec3(.33));
      float weed=smoothstep(.27,.42,clumps*.55+drift*.55);
      packed_=mix(packed_,blades*(.8+sediment*.9),weed*.72);
      diffuseColor.rgb=mix(diffuseColor.rgb,packed_,soilWeight);
      diffuseColor.rgb=mix(diffuseColor.rgb,blades*(.83+clumps*.85),turfWeight);
    `,
      );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <specularmap_fragment>",
      "#include <specularmap_fragment>\n specularStrength*=1.-.96*max(turfWeight,soilWeight);",
    );
  };
  // Every tier draws the full 10 m field. Roads lie on these exact triangles,
  // so a coarser mesh would cut through them on a slope.
  for (const receiver of [
    road,
    field.material,
    paintLines,
    pavers,
    pavement,
    gravel,
    setts,
    cobbles,
    grass,
    hatch,
  ])
    receiveGroundLight(receiver);
  field.rotation.x = -pi / 2;
  field.receiveShadow = true;
  scene.add(field);
  field.castShadow = false;
  let shrine = courtyard(scene);
  shrine.position.y = terrain(shrine.position.x, shrine.position.z);
  const { root: start, glow } = district();
  start.position.y = terrain(start.position.x, start.position.z);
  scene.add(start);
  const stream = streamModels(scene, elevation);
  const precinct = precinctScene(scene);
  const sites = heritage(scene),
    show = monuments(scene);
  start.userData.lamps = [];
  for (let i = -1; i < 8; i++)
    for (let sign of [-1, 1])
      start.userData.lamps.push(local(sign * 6, -i * 27 - 7));
  const bulbs = Array.from({ length: 4 }, () => {
    const l = new T.PointLight("#ffb565", 0, 22, 1.7);
    l.visible = false;
    scene.add(l);
    return l;
  });

  return (
    p: V,
    heading: number,
    mode: number,
    mounted: boolean,
    lite = false,
  ) => {
    if (active !== mode) {
      glow.opacity = [0.32, 0.03, 1][mode];
      storefront.emissiveIntensity = mode === 2 ? 3.3 : 1;
      active = mode;
      const t = periods[mode];
      sunDir.value.fromArray(t.dir);
      setProjection(sunDir.value);
      rightAxis.crossVectors(sun.up, sunDir.value).normalize();
      upAxis.crossVectors(sunDir.value, rightAxis).normalize();
      dusk.value = +(mode === 2);
      warmth.value = mode === 1 ? 0.1 : 1;
      sun.intensity = t.power;
      sun.color.set(t.sun);
      ambient.color.set(t.hemi);
      ambient.groundColor.set(t.bounce);
      ambient.intensity = t.fill;
      scene.fog!.color.set(t.fog);
      roadSky.value.set(mode === 2 ? 0x584267 : 0xb79a7e);
    }
    headlight.position.set(
      p.x + Math.sin(heading),
      elevation(p.x, p.z) + 1.22,
      p.z - Math.cos(heading),
    );
    headlight.target.position.set(
      p.x + Math.sin(heading) * 10,
      elevation(p.x, p.z) + 0.08,
      p.z - Math.cos(heading) * 10,
    );
    headlight.intensity = mounted ? (mode === 2 ? 132 : 12) : 0;
    sky.position.set(p.x, elevation(p.x, p.z), p.z);
    rangeEye?.set(p.x, altitude(p.x, p.z) + 2, p.z);
    for (const l of bulbs) l.visible = mode === 2;
    if (mode === 2) {
      const lamps: V[] = [];
      for (const o of scene.children)
        if (o.userData.lamps) lamps.push(...o.userData.lamps);
      lamps.sort((a, b) => a.distanceToSquared(p) - b.distanceToSquared(p));
      bulbs.forEach((l, i) => {
        const q = lamps[i];
        l.intensity = q && q.distanceTo(p) < 72 ? 95 : 0;
        if (q) l.position.copy(q).setY(elevation(q.x, q.z) + 7);
      });
    }
    show(p);
    let x = Math.floor(p.x / 60) * 60,
      z = Math.floor(p.z / 60) * 60;
    if (
      field.position.x !== x ||
      field.position.z !== z ||
      !field.userData.ready
    ) {
      field.userData.ready = true;
      field.position.set(x, -0.17, z);
      const a = field.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) {
        const px = x + a.getX(i),
          pz = z - a.getY(i);
        const y = terrain(px, pz);
        a.setZ(i, y);
        const outer = T.MathUtils.smoothstep(
          Math.max(Math.abs(px), Math.abs(pz)),
          3700,
          5500,
        );
        const hill = 1 - T.MathUtils.smoothstep(radius(px, pz), 205, 315);
        const noise = 0.13 * Math.sin(px * 0.044) + 0.11 * Math.sin(pz * 0.023);
        const code = surfaceAt(px, pz);
        const k = code >> 5;
        const paved = pavedAt(px, pz);
        const open = Math.max(outer, 1 - paved);
        const strength = code < 0 ? 0 : open;
        const cover = code < 0 ? outer : groundGrass[k];
        biome.setX(
          i,
          Math.min(1, Math.max(open * cover, hill) * (1.23 + noise)),
        );
        earth.setX(i, open);
        const color = groundTones[k] ?? groundTones[0];
        const light = 1 + ((code & 31) - 15) * 0.013;
        tone.setXYZ(
          i,
          1 + strength * (color[0] * light - 1),
          1 + strength * (color[1] * light - 1),
          1 + strength * (color[2] * light - 1),
        );
      }
      // Paint the mapped parks into the moving field, anchored to world
      // coordinates. Both index buffers read the same vertex weights.
      const left = x / 10 - 60;
      for (let row = 0; row <= 120; row++) {
        const edges = meadowRows[z / 10 - 60 + row];
        if (!edges) continue;
        for (let j = 0; j < edges.length; j += 2) {
          const start = Math.max(0, edges[j] - left);
          const end = Math.min(121, edges[j + 1] - left);
          if (start < end) {
            biome.array.fill(1, row * 121 + start, row * 121 + end);
            tone.array.fill(1, (row * 121 + start) * 3, (row * 121 + end) * 3);
          }
        }
      }
      tone.needsUpdate = true;
      biome.needsUpdate = true;
      earth.needsUpdate = true;
      field.geometry.computeVertexNormals();
      a.needsUpdate = true;
      field.geometry.computeBoundingSphere();
    }
    sun.target.position.copy(p);
    sun.target.position.y = elevation(p.x, p.z);
    for (const axis of [rightAxis, upAxis]) {
      const d = sun.target.position.dot(axis);
      sun.target.position.addScaledVector(
        axis,
        Math.round(d / texel) * texel - d,
      );
    }
    sun.position.copy(sunDir.value).add(sun.target.position);
    stream(p, lite, mode === 2);
    precinct(p, lite);
    sites(p);
    shrine.visible = shrine.position.distanceTo(p) < 395;
    start.visible = start.position.distanceTo(p) < 430;
  };
}
export class World {
  private district = -1;
  private revision = 0;
  details?: Architecture;
  decorate(p: V, quality: string) {
    projectShadows(p, quality !== "High", this.revision, this.loaded.values());
    this.details ??= new Architecture(this.scene);
    this.details.refresh(p, quality, this.revision, this.loaded.values());
  }
  private blocks = new Map<number, Set<Block>>();
  // Insert into every touched bucket, including footprints across cell seams.
  private indexBlocks(blocks: Block[], add: boolean) {
    for (const b of blocks) {
      for (let x = Math.floor(b.x / 32); x <= Math.floor(b.X / 32); x++)
        for (let z = Math.floor(b.z / 32); z <= Math.floor(b.Z / 32); z++) {
          const key = x * 4096 + z;
          if (add) {
            if (!this.blocks.has(key)) this.blocks.set(key, new Set());
            this.blocks.get(key)!.add(b);
          } else {
            const bucket = this.blocks.get(key);
            bucket?.delete(b);
            if (!bucket?.size) this.blocks.delete(key);
          }
        }
    }
  }
  loaded = new Map<string, ReturnType<typeof tile>>();
  pending = new Set<string>();
  want = new Map<string, boolean>();
  cache = new Map<string, TileData>();
  constructor(
    public scene: T.Scene,
    public keys: Set<string>,
  ) {}
  // Is this point further than `margin` metres inside any drawn road?
  inTraffic(p: { x: number; z: number }, margin: number) {
    for (const { mesh } of this.loaded.values())
      for (const [w, a, b, c, d] of mesh.userData.roads ?? []) {
        const reach = w / 2 - margin;
        if (w < 3 || reach <= 0) continue;
        const dx = (c - a) / 2,
          dz = (d - b) / 2;
        const t = T.MathUtils.clamp(
          ((p.x - a / 2) * dx + (p.z - b / 2) * dz) / (dx * dx + dz * dz || 1),
          0,
          1,
        );
        if (Math.hypot(p.x - a / 2 - t * dx, p.z - b / 2 - t * dz) < reach)
          return true;
      }
    return false;
  }
  // The nearest drawn carriageway, with its real width in metres.
  roadNear(p: V) {
    // A lane or paved path beside the main road reads as a footpath, so it
    // is used only where no broad road is close.
    let best = 45;
    let found:
      | {
          p: V;
          link: {
            w: number;
            x: number;
            z: number;
            X: number;
            Z: number;
            len: number;
          };
        }
      | undefined;
    for (const { mesh } of this.loaded.values())
      for (const [w, a, b, c, d] of mesh.userData.roads ?? []) {
        if (w < 3) continue;
        const x = a / 2,
          z = b / 2,
          X = c / 2,
          Z = d / 2;
        const dx = X - x,
          dz = Z - z,
          len = Math.hypot(dx, dz);
        if (len < 2.4) continue;
        const t = T.MathUtils.clamp(
          ((p.x - x) * dx + (p.z - z) * dz) / (len * len),
          0,
          1,
        );
        const q =
          Math.hypot(p.x - x - t * dx, p.z - z - t * dz) + (w < 5 ? 14 : 0);
        if (q >= best) continue;
        best = q;
        found = {
          p: new V(x + t * dx, 0, z + t * dz),
          link: { w, x, z, X, Z, len },
        };
      }
    return found;
  }
  update(p: V, low: boolean, lite = false) {
    const d = districtAt(p.x, p.z);
    if (this.district !== (d?.index ?? -1)) {
      this.district = d?.index ?? -1;
      // Warm shared bundles once per district. Detailed geometry follows the player.
      if (d)
        for (const k of districtKeys(d))
          if (this.keys.has(k) && !this.cache.has(k))
            void chunk(k).catch(() => {});
    }
    let next = new Map<string, boolean>(),
      a = Math.floor(p.x / 240),
      b = Math.floor(p.z / 240);
    for (let radius = 0; radius <= (low ? 1 : 2); radius++)
      for (let i = -radius; i <= radius; i++)
        for (let j = -radius; j <= radius; j++) {
          let k = a + i + "_" + (b + j);
          if (next.has(k) || (!this.keys.has(k) && !coverage.has(k))) continue;
          const distance = Math.hypot(
            Math.max(0, Math.abs((a + i + 0.5) * 240 - p.x) - 120),
            Math.max(0, Math.abs((b + j + 0.5) * 240 - p.z) - 120),
          );
          // Retain full facades where they can be inspected. A hysteresis
          // band prevents constant rebuilding near the transition.
          const near =
            radius <= 1 &&
            (!lite || distance < (this.loaded.get(k)?.full ? 126 : 94));
          if (!near && distance > (lite ? 235 : 335)) continue;
          next.set(k, near);
          if (this.loaded.get(k)?.full === near || this.pending.has(k))
            continue;
          this.pending.add(k);
          const empty: TileData = [[], [], [], [], []];
          (this.cache.has(k)
            ? Promise.resolve(this.cache.get(k)!)
            : this.keys.has(k)
              ? chunk(k)
              : Promise.resolve(empty)
          )
            .then((d) => {
              if (!this.want.has(k) || !d) {
                this.pending.delete(k);
                return;
              }
              this.cache.delete(k);
              this.cache.set(k, d);
              if (this.cache.size > 54) {
                for (const old of this.cache.keys())
                  if (!this.pending.has(old)) {
                    this.cache.delete(old);
                    break;
                  }
              }
            })
            .catch(() => {
              this.pending.delete(k);
            });
        }
    this.want = next;
    for (let k of this.loaded.keys()) if (!next.has(k)) this.remove(k);
  }
  remove(k: string) {
    const old = this.loaded.get(k);
    if (old) {
      this.indexBlocks(old.blocks, false);
      this.scene.remove(old.mesh);
      old.mesh.traverse((m) => {
        if (m instanceof T.InstancedMesh) m.dispose();
        else if (m instanceof T.Mesh) {
          m.geometry.dispose();
          const materials = Array.isArray(m.material)
            ? m.material
            : [m.material];
          for (const material of materials)
            if (material.userData.disposable) {
              material.map?.dispose();
              material.dispose();
            }
        }
      });
      this.loaded.delete(k);
      this.revision++;
    }
  }
  tick() {
    for (let k of this.pending) {
      let d = this.cache.get(k);
      if (!d) continue;
      this.pending.delete(k);
      if (!this.want.has(k)) continue;
      this.remove(k);
      let item = tile(k, d, this.want.get(k)!);
      this.loaded.set(k, item);
      this.revision++;
      this.indexBlocks(item.blocks, true);
      this.scene.add(item.mesh);
      return true;
    }
  }
  // Reuse the footprint index for all traffic, including parking and spawning.
  vehicleBlocked = (b: Body) => {
    if (overlapsWall(b, this.blocks)) return true;
    const n = Math.ceil(b.halfLength / b.halfWidth);
    const c = Math.cos(b.yaw),
      s = Math.sin(b.yaw);
    for (let i = 0; i <= n; i++) {
      const along = ((2 * i) / n - 1) * b.halfLength;
      const x = b.x + along * s,
        z = b.z - along * c;
      // Keep wheels outside the memorial island. The openings in the
      // railings remain walkable on foot.
      if (
        (x + 495.6) ** 2 + (z - 45.9) ** 2 < (14.8 + b.halfWidth) ** 2 ||
        bridgeBase(x, z, b.halfWidth, true) ||
        gardenSteps(x, z) > 0 ||
        this.special(x, z, b.halfWidth)
      )
        return true;
    }
    return false;
  };
  private special(x: number, z: number, clearance: number) {
    if (localHit(x, z, clearance)) return true;
    let q = along(x, z);
    // The approach to the market has a cart, pole and tree line on the pavement.
    const side = Math.abs(q.x);
    if (side > 7 && side < 12 && q.z > -199 && q.z < 25) {
      const i = Math.round((-q.z - 7) / 27);
      const dz = q.z + i * 27 + 7;
      if (
        Math.hypot(side - 8.65, dz) < 0.14 + clearance ||
        (!(q.x > 0 && i === 1) &&
          Math.hypot(side - 9.9, dz - 2) < 0.26 + clearance) ||
        (Math.abs(q.x + 9.57) < 0.49 + clearance &&
          Math.min(Math.abs(q.z + 33), Math.abs(q.z + 86)) < 1.16 + clearance)
      )
        return true;
    }
    if (
      Math.abs(q.x + 11.5) < 0.48 + clearance &&
      Math.abs(q.z + 103.43) < 1.3 + clearance
    )
      return true;
    if (
      q.z < 27 &&
      q.z > -181 &&
      Math.abs(q.x) > 11.8 &&
      Math.abs(q.x) < 23.5
    ) {
      if (q.x > 0 && q.z < -8 && q.z > -54)
        return Math.hypot(q.x - 20, q.z + 34) < 7.5;
      if (q.x < 0 && q.z < -43 && q.z > -76)
        return Math.abs(q.x + 16) < 5 && Math.abs(q.z + 59) < 5;
      return true;
    }
    if (
      monumentHit(x, z, clearance) ||
      additional.some(([, a, b, r, type]) => {
        const dx = x - a,
          dz = z - b;
        if (type === "gate")
          return (
            (Math.abs(Math.hypot(dx, dz) - 14.2) < 0.65 + clearance &&
              Math.abs(dx) > 2.9 - clearance) ||
            (Math.abs(dz) < 2.65 + clearance &&
              Math.abs(dx) > 4.3 - clearance &&
              Math.abs(dx) < 10.6 + clearance) ||
            (Math.abs(dz) < 1.25 + clearance &&
              Math.abs(dx) < 12.95 + clearance &&
              Math.abs(dx) > 11.2 - clearance)
          );
        if (type === "five") {
          const u = Math.abs(dx * 0.94 + dz * 0.34),
            v = dz * 0.94 - dx * 0.34;
          return (
            (u < 10.87 + clearance && Math.abs(v) < 13.39 + clearance) ||
            (u < 2.3 + clearance && v > 12 && v < 17.4 + clearance)
          );
        }
        return Math.hypot(dx, dz) < r + clearance;
      })
    )
      return true;
    if (Math.hypot(x - 2551.44, z + 1758.98) < 8.1) return true;

    return false;
  }
  blocked(x: number, z: number, clearance = 0) {
    if (this.special(x, z, clearance)) return true;
    if (clearance > 0)
      return overlapsWall(
        body({ x, z }, 0, { halfLength: clearance, halfWidth: clearance }),
        this.blocks,
        0,
      );
    const bucket = this.blocks.get(
      Math.floor(x / 32) * 4096 + Math.floor(z / 32),
    );
    if (bucket)
      for (const b of bucket)
        if (x >= b.x && x <= b.X && z >= b.z && z <= b.Z && contains(b.a, x, z))
          return true;
    return false;
  }
}
