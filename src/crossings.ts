// The vehicle deck and the four pedestrian crossings use separate levels.
export const flyover = { x: 1197, z: 3697, yaw: -0.633 };
const road = [
  5, 7, 9, 10, 12, 15, 18, 21, 25, 28, 31, 35, 38, 41, 44, 48, 51, 53, 56, 59,
  62, 64, 61, 58, 55, 52, 49, 46, 42, 38, 34, 30, 26, 22, 18, 15, 12, 8, 6, 3,
];
const c = Math.cos(flyover.yaw),
  s = Math.sin(flyover.yaw);
export function flyoverHeight(
  x: number,
  z: number,
  previous: number,
  radius = 0,
) {
  const a = x - flyover.x,
    b = z - flyover.z;
  if (Math.abs(a) > 65 || Math.abs(b) > 74) return 0;
  const u = a * c - b * s,
    v = a * s + b * c;
  if (Math.abs(u) > 4.15 - radius || Math.abs(v) > 78) return 0;
  const t = (v / 158 + 0.5) * 40 - 0.5;
  const k = Math.floor(t);
  if (k < 0 || k >= road.length - 1) return 0;
  const y = Math.max(
    0,
    (road[k] + (road[k + 1] - road[k]) * (t - k)) * 0.106 - 1,
  );
  return previous === 0 && y > 0.19 ? 0 : y;
}

// Paths run from each foot of the stairs to a common point on the deck.
// Coordinates are thousandths of the bottom-centred GLB bounds, measured
// after simplification. Preserve level intermediate landings between runs.
type Sample = [x: number, z: number, y: number];
type Path = Sample[];
function crossing(
  id: string,
  name: string,
  cell: string,
  ways: number[],
  x: number,
  z: number,
  yaw: number,
  width: number,
  depth: number,
  height: number,
  lift: number,
  paths: Path[],
  posts: Sample[] = [],
) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  const point = ([u, v, h]: Sample) => {
    const a = width * (u / 1000 - 0.5),
      b = depth * (v / 1000 - 0.5);
    return {
      x: x + c * a + s * b,
      z: z - s * a + c * b,
      y: h ? (height * h) / 1000 + lift : 0,
    };
  };
  const pathsWorld = paths.map((path) => path.map(point));
  const ratna = id === "skybridge-3";
  const edges = pathsWorld.flatMap((path) =>
    path.slice(1).map((end, i) => {
      const start = path[i],
        dx = end.x - start.x,
        dz = end.z - start.z;
      const stair = i < (ratna ? 6 : 4);
      return {
        start,
        dx,
        dz,
        len2: dx * dx + dz * dz,
        dy: end.y - start.y,
        stair,
        radius: ratna
          ? stair
            ? 1.02
            : 1.49
          : id === "skybridge"
            ? 0.82
            : stair
              ? 0.84
              : 1.29,
      };
    }),
  );
  const pillars = posts.map((p) => ({ ...point(p), radius: p[2] / 100 }));
  const [entry, next] = pathsWorld[0];
  const walk = 3.4 / Math.hypot(next.x - entry.x, next.z - entry.z);
  const arrival: [string, number, number, number, number, number] = [
    name + " · Skybridge",
    entry.x + (entry.x - next.x) * walk,
    entry.z + (entry.z - next.z) * walk,
    next.x,
    next.z,
    0.035,
  ];
  return {
    id,
    name,
    x,
    z,
    yaw,
    width,
    depth,
    height,
    lift,
    cell,
    ways,
    edges,
    pillars,
    paths: pathsWorld,
    arrival,
    range: ratna ? 265 : 205,
  };
}
export const footbridge = crossing(
  "skybridge",
  "Tundikhel",
  "-2_-2",
  [52],
  -360.62,
  -470.5,
  1.611,
  22,
  23,
  8.12,
  -0.095,
  [
    [
      [0, 51, 0],
      [201, 51, 410],
      [290, 51, 410],
      [479, 51, 783],
      [530, 51, 783],
      [530, 500, 783],
    ],
    [
      [1000, 949, 0],
      [823, 949, 410],
      [714, 949, 410],
      [580, 949, 783],
      [530, 949, 783],
      [530, 500, 783],
    ],
  ],
);
function twin(deck: number): Path[] {
  const paths: Path[] = [];
  for (const v of [50, 950])
    for (const rev of [false, true]) {
      paths.push(
        rev
          ? [
              [1000, v, 0],
              [784, v, 416],
              [741, v, 416],
              [586, v, deck],
              [523, v, deck],
              [523, 500, deck],
            ]
          : [
              [0, v, 0],
              [218, v, 416],
              [283, v, 416],
              [461, v, deck],
              [523, v, deck],
              [523, 500, deck],
            ],
      );
    }
  return paths;
}
const west: Sample = [353, 520, 576],
  east: Sample = [683, 477, 576],
  mid: Sample = [518, 499, 578];
const nw: Sample = [218, 198, 559],
  sw: Sample = [244, 733, 559],
  ne: Sample = [754, 276, 559],
  se: Sample = [777, 748, 559];
// Each Ratna entrance has a low plinth and two sets of ten steps.
// Sampled at the centre of each flight, half a tread either side of
// the end risers, so feet cross the flat landings at their real height.
const ratna = crossing(
  "skybridge-3",
  "Ratna Park",
  "-2_-3",
  [2, 3, 4, 46, 49],
  -370.76,
  -688.4,
  -0.289,
  80,
  63,
  14.6,
  -0.864,
  [
    [
      [962, 368, 0],
      [956.4, 365.4, 77.7],
      [942.5, 358.9, 77.7],
      [872.9, 326.3, 334.5],
      [849.9, 317.4, 334.5],
      [789.8, 292.1, 560.0],
      ne,
      east,
      mid,
    ],
    [
      [661, 9, 0],
      [663.3, 16.0, 70.1],
      [673.4, 46.5, 70.1],
      [703.4, 137.2, 328.4],
      [716.4, 163.8, 328.4],
      [742.3, 237.8, 560.0],
      ne,
      east,
      mid,
    ],
    [
      [54, 177, 0],
      [60.0, 177.6, 70.1],
      [78.3, 179.4, 70.1],
      [131.4, 184.7, 333.2],
      [143.7, 186.7, 333.2],
      [198.3, 194.2, 559.0],
      nw,
      west,
      mid,
    ],
    [
      [403, 62, 0],
      [397.8, 65.7, 68.8],
      [381.4, 77.2, 68.8],
      [314.9, 124.2, 325.6],
      [294.6, 140.2, 325.6],
      [238.7, 180.4, 559.0],
      nw,
      west,
      mid,
    ],
    [
      [11, 566, 0],
      [16.3, 569.5, 73.6],
      [63.8, 600.9, 73.6],
      [133.8, 647.1, 329.7],
      [157.6, 663.7, 329.7],
      [213.2, 707.4, 559.0],
      sw,
      west,
      mid,
    ],
    [
      [392, 946, 0],
      [388.6, 939.7, 77.0],
      [382.8, 929.0, 77.0],
      [339.3, 848.4, 334.5],
      [320.8, 826.8, 334.5],
      [274.8, 778.1, 559.0],
      sw,
      west,
      mid,
    ],
    [
      [994, 690, 0],
      [988.2, 692.0, 74.2],
      [969.9, 698.4, 74.2],
      [897.0, 723.7, 330.4],
      [874.0, 730.9, 330.4],
      [811.2, 741.5, 559.0],
      se,
      east,
      mid,
    ],
    [
      [665, 991, 0],
      [667.2, 983.9, 76.3],
      [671.7, 970.0, 76.3],
      [699.1, 883.8, 332.5],
      [708.4, 856.1, 332.5],
      [748.9, 796.6, 557.0],
      se,
      east,
      mid,
    ],
  ],
  [
    [279, 654, 158],
    [696, 445, 158],
  ],
);
export const skybridges = [
  footbridge,
  crossing(
    "skybridge-1",
    "Bir Hospital",
    "-3_-3",
    [7],
    -602.45,
    -533.25,
    1.36,
    27,
    23,
    9.74,
    -0.2,
    twin(766),
  ),
  crossing(
    "skybridge-2",
    "New Road",
    "-3_-2",
    [79],
    -623.75,
    -324.36,
    1.69,
    26,
    24,
    9.18,
    -0.155,
    twin(756),
  ),
  ratna,
];
export function overpass(cell: string, i: number) {
  return skybridges.some((b) => cell === b.cell && b.ways.includes(i));
}
const near = (b: typeof footbridge, x: number, z: number) =>
  Math.abs(b.x - x) < 53 && Math.abs(b.z - z) < 53;
type Edge = (typeof footbridge.edges)[number];
function fraction(p: Edge, x: number, z: number) {
  return Math.max(
    0,
    Math.min(1, ((x - p.start.x) * p.dx + (z - p.start.z) * p.dz) / p.len2),
  );
}
function gap2(p: Edge, x: number, z: number, t: number) {
  return (x - p.start.x - t * p.dx) ** 2 + (z - p.start.z - t * p.dz) ** 2;
}
export function stairHeight(x: number, z: number, previous: number) {
  for (const b of skybridges) {
    if (!near(b, x, z)) continue;
    let best = Infinity,
      y = 0;
    for (const p of b.edges) {
      const t = fraction(p, x, z),
        d = gap2(p, x, z, t);
      if (d > p.radius ** 2 || d >= best) continue;
      y = p.start.y + p.dy * t;
      best = d;
    }
    if (best < Infinity) return previous === 0 && y > 0.29 ? 0 : y;
  }
  return 0;
}
// Only the stair bases and the piers occupy road level. Pedestrians can
// approach the first tread, while even a parked vehicle must stay clear.
export function bridgeBase(
  x: number,
  z: number,
  radius: number,
  vehicle: boolean,
) {
  for (const b of skybridges) {
    if (!near(b, x, z)) continue;
    for (const p of b.pillars)
      if ((p.x - x) ** 2 + (p.z - z) ** 2 < (p.radius + radius) ** 2)
        return true;
    for (const p of b.edges) {
      if (!p.stair) continue;
      const t = fraction(p, x, z);
      if (!vehicle && p.start.y + p.dy * t < 0.29) continue;
      if (gap2(p, x, z, t) < (p.radius + 0.23 + radius) ** 2) return true;
    }
  }
  return false;
}
