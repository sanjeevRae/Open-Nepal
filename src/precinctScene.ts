import { elevation as terrain } from "./relief";
import * as T from "three";
import {
  bake,
  box,
  cyl,
  group,
  painted,
  panel,
  random,
  rod,
  type G,
  type V,
} from "./art";
import { scanned, stone, lime, goldLeaf, pavers } from "./material";
import { canopy, tree } from "./street";
import {
  bridges,
  airportWall,
  ghats,
  ghatHeight,
  courtHeight,
  hillHeight,
  holyGround,
  shrines,
  nearLine,
  onPath,
  precinctHit,
  bagmati,
  trails,
} from "./precinct";

// Keep UVs in metres across strips and patches, including over the ridge.
function sheet(
  g: G,
  material: T.Material,
  n: number,
  m: number,
  point: (i: number, j: number) => number[],
) {
  const pos = [],
    uv = [],
    index = [];
  for (let j = 0; j <= m; j++)
    for (let i = 0; i <= n; i++) {
      const [x, y, z] = point(i, j);
      pos.push(x, y, z);
      uv.push(x / 8, z / 8);
      const k = j * (n + 1) + i;
      if (j && i) index.push(k - n - 2, k - 1, k, k - n - 2, k, k - n - 1);
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(index);
  geo.computeVertexNormals();
  const mesh = new T.Mesh(geo, material);
  mesh.receiveShadow = true;
  g.add(mesh);
}

const ochre = "#ac7836",
  iron = "#352a24",
  ash = "#a29985",
  brick = "#8b4534";
function riverBridge(g: G, b: (typeof bridges)[number]) {
  const bridge = group(g, b.x, 0, b.z, b.yaw);
  const span = b.half - 9;
  box(bridge, stone, 0, b.h - 0.23, 0, span * 2, 0.48, b.r * 2);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 18; j++) {
      const y = b.h * (1 - j / 18);
      box(
        bridge,
        stone,
        side * (span + 0.25 + j * 0.5),
        y / 2 - 0.02,
        0,
        0.505,
        y + 0.05,
        b.r * 2,
      );
      box(
        bridge,
        ash,
        side * (span + 0.46 + j * 0.5),
        y + 0.01,
        0,
        0.07,
        0.036,
        b.r * 2,
      );
    }
    {
      const u = side * (span - 0.6);
      box(bridge, stone, u, 0.55, 0, 1.15, 1.5, b.r * 2 + 0.32);
      box(bridge, brick, u, 1.25, 0, 1.42, 0.35, b.r * 2 + 0.56);
    }
    const v = side * (b.r - 0.06);
    const top = (u: number) => b.h * Math.min(1, (b.half - Math.abs(u)) / 9);
    for (let i = -b.half; i <= b.half; i++) {
      const y = top(i);
      box(bridge, iron, i, y + 0.49, v, 0.083, 1.08, 0.083);
      if (i % 4 === 0) cyl(bridge, ochre, i, y + 1.09, v, 0.094, 0.16, 0.56, 8);
      if (i === b.half) continue;
      const end = top(i + 1);
      for (const h of [0.17, 0.89, 1.05])
        rod(
          bridge,
          h === 1.05 ? ochre : iron,
          [i, y + h, v],
          [i + 1, end + h, v],
          h === 1.05 ? 0.047 : 0.027,
          1,
          6,
        );
      for (const k of [0, 1])
        rod(
          bridge,
          iron,
          [i, y + 0.18 + k * 0.7, v],
          [i + 1, end + 0.88 - k * 0.7, v],
          0.023,
          1,
          5,
        );
    }
  }
}
// Newari votive pavilions face the river. The central stone in each
// doorway is the user's original lingam scan, streamed separately.
function row(g: G) {
  for (const [x, z, yaw] of shrines) {
    const a = group(g, x, 0, z, yaw);
    box(a, stone, 0, 0.08, 0, 4.68, 0.28, 4.72);
    box(a, brick, 0, 0.32, 0, 4.37, 0.21, 4.38);
    box(a, lime, 0, 1.85, -1.42, 3.74, 2.92, 0.68);
    for (const sign of [-1, 1]) {
      box(a, lime, sign * 1.52, 1.85, 0.23, 0.78, 2.92, 3.04);
      for (const h of [0.55, 2.97])
        box(a, ash, sign * 1.52, h, 0.23, 0.96, 0.19, 3.23);
      box(a, iron, sign * 1.06, 1.62, 1.66, 0.13, 2.55, 0.22);
      box(a, ochre, sign * 1.06, 2.8, 1.66, 0.27, 0.26, 0.26);
    }
    box(a, iron, 0, 2.91, 1.66, 2.61, 0.23, 0.27);
    box(a, lime, 0, 3.38, 0, 4.44, 0.3, 4.37);
    for (let j = 0; j < 7; j++) {
      const w = 4.17 - j * 0.23;
      box(a, j % 2 ? lime : ash, 0, 3.61 + j * 0.125, 0, w, 0.14, w);
    }
    cyl(a, lime, 0, 4.79, 0, 1.32, 1.06, 0.57, 8);
    for (let j = 0; j < 6; j++)
      cyl(
        a,
        j === 5 ? ochre : ash,
        0,
        5.35 + j * 0.138,
        0,
        0.84 - j * 0.118,
        0.16,
        0.79,
        10,
      );
    cyl(a, goldLeaf, 0, 6.45, 0, 0.13, 0.86, 0.035, 8);
  }
}
function sign(
  g: G,
  x: number,
  y: number,
  z: number,
  angle: number,
  w: number,
  title: string,
  en: string,
) {
  const map = painted(768, 192, (c) => {
    c.fillStyle = "#432016";
    c.fillRect(0, 0, 768, 192);
    c.strokeStyle = "#d8ae64";
    c.lineWidth = 6;
    c.strokeRect(9, 9, 750, 174);
    c.textAlign = "center";
    c.fillStyle = "#ffdc8f";
    c.font = '700 73px "Noto Sans Devanagari"';
    c.fillText(title, 384, 98, 700);
    c.fillStyle = "#fff4d9";
    c.font = "800 40px Barlow";
    c.fillText(en, 384, 156, 700);
  });
  panel(
    g,
    new T.MeshStandardMaterial({ map, roughness: 0.69 }),
    x,
    y,
    z,
    w,
    w / 4,
    angle,
  );
}
function archway(g: G, x: number, z: number, yaw: number) {
  const a = group(g, x, 0, z, yaw);
  for (const s of [-1, 1]) {
    box(a, stone, 3.75 * s, 0.34, 0, 1.57, 0.75, 1.7);
    box(a, brick, 3.75 * s, 2.47, 0, 1.13, 4.32, 1.23);
    box(a, iron, 3.75 * s, 4.3, 0, 1.7, 0.41, 1.65);
  }
  box(a, iron, 0, 4.95, 0, 9, 1.26, 1.48);
  for (let i = 0; i < 6; i++)
    box(
      a,
      i === 0 ? iron : brick,
      0,
      5.67 + i * 0.155,
      0,
      10.85 - i * 0.56,
      0.18,
      3.34 - i * 0.44,
    );
  for (const s of [-1, 0, 1])
    cyl(a, goldLeaf, 3.7 * s, 6.68, 0, 0.19, 0.72, 0.12);
  sign(a, 0, 4.96, 0.75, 0, 4.83, "पशुपतिनाथ", "PASHUPATINATH  •  GAUSHALA");
}
function grove(root: G) {
  const rnd = random(7568);
  const pts: number[][] = [];
  for (let i = 0; i < 1890; i++) {
    const x = 2920 + rnd() * 584,
      z = -1377 + rnd() * 580,
      y = hillHeight(x, z);
    if (
      (y < 0.03 && Math.hypot(x - 3080, z + 1322) > 64) ||
      nearLine(bagmati, x, z, 27) ||
      onPath(x, z, 4.1) ||
      precinctHit(x, z, 4)
    )
      continue;
    if (pts.some((p) => (p[0] - x) ** 2 + (p[1] - z) ** 2 < 36)) continue;
    pts.push([x, z, y, 1 + rnd() * 0.65, rnd() * 6.28]);
  }
  const templates = [false, true].map((near) => {
    const g = new T.Group();
    if (near) tree(g, 0, 0, rnd);
    else canopy(g, 0, 0, rnd);
    bake(g);
    return g.children.map((child) => {
      const o = child as T.Mesh,
        m = new T.InstancedMesh(o.geometry, o.material, pts.length);
      m.frustumCulled = false;
      m.castShadow = near;
      m.receiveShadow = true;
      root.add(m);
      return m;
    });
  });
  const mat = new T.Matrix4();
  let lastX = Infinity,
    lastZ = Infinity,
    low = false;
  return (p: V, lite: boolean) => {
    if (low === lite && Math.hypot(lastX - p.x, lastZ - p.z) < 12) return;
    lastX = p.x;
    lastZ = p.z;
    low = lite;
    const counts = [0, 0];
    for (const [x, z, y, s, a] of pts) {
      const d = Math.hypot(p.x - x, p.z - z);
      if (d > (lite ? 178 : 345)) continue;
      const k = +(d < (lite ? 34 : 71));
      mat
        .makeRotationY(a)
        .scale(new T.Vector3(s, s, s))
        .setPosition(x, y - 0.14, z);
      for (const o of templates[k]) o.setMatrixAt(counts[k], mat);
      counts[k]++;
    }
    templates.forEach((set, k) =>
      set.forEach((o) => {
        o.count = counts[k];
        o.instanceMatrix.needsUpdate = true;
      }),
    );
  };
}
export function precinctScene(scene: T.Scene) {
  let built = false;
  const root = group(scene),
    squares = group(root),
    woods = group(root),
    river = group(root),
    north = group(root),
    south = group(root),
    east = group(root);
  let refresh: (p: V, lite: boolean) => void;
  function build() {
    built = true;
    // Court, ghats and hill are modelled from one level. Paths and trees
    // beyond it follow the surveyed slope.
    const level = terrain(3100, -910);
    root.position.y = level;
    const lift = (g: G) => {
      for (const o of g.children)
        o.position.y += terrain(o.position.x, o.position.z) - level;
    };
    const paving = scanned("concrete_pavement", 3.1, 3.1, 0xe8d9c5);
    const bricks = pavers;
    const ground = scanned("grass_ground", 1.38, 1.38, 0xa5b878);
    const gravel = scanned("gravel", 2, 2, 0xdec194);
    sheet(squares, paving, 81, 72, (i, j) => {
      const x = 2678 + 2 * i,
        z = -1259 + j * 2,
        h = courtHeight(x, z);
      return [x, h + (h ? 0.018 : -0.035), z];
    });
    sheet(woods, ground, 154, 142, (i, j) => {
      const x = 2916 + 4 * i,
        z = -1330 + j * 4,
        h = hillHeight(x, z);
      return [x, h > 0.01 ? h - 0.014 : -0.18, z];
    });
    // Extend the meadow around the deer without paving over the river road.
    sheet(woods, ground, 43, 16, (i, j) => {
      const x = 3059 + i * 2,
        z = -1358 + j * 2 + Math.sin(i * 0.45) * 1.2;
      const edge = Math.min(i, 43 - i, j, 16 - j);
      return [x, edge > 0 ? 0.014 : -0.12, z];
    });
    // The rendered strips use the same grades as the walking controller.
    for (const [k, line] of trails.entries()) {
      for (let i = 1; i < line.length; i++) {
        const [x, z] = line[i - 1],
          [a, b] = line[i],
          dx = a - x,
          dz = b - z,
          len = Math.hypot(dx, dz);
        if (
          !len ||
          bridges.some(
            (p) =>
              Math.hypot(x - p.x, z - p.z) < 0.05 ||
              Math.hypot(a - p.x, b - p.z) < 0.05,
          )
        )
          continue;
        const n = Math.ceil(len / 1.7),
          width = k === 0 ? (x > 3273 ? 1.24 : 2.37) : 1.29;
        const rural = x > 2920 && x < 3267;
        sheet(root, rural ? gravel : bricks, n, 2, (i, j) => {
          const u = ((len + 0.36) * i) / n - 0.18,
            v = (j - 1) * width;
          const px = x + (u * dx - v * dz) / len,
            pz = z + (u * dz + v * dx) / len;
          return [
            px,
            terrain(px, pz) - level + holyGround(px, pz) + 0.056 + 0.003 * k,
            pz,
          ];
        });
      }
    }
    // Combine the short path segments into one draw per surface.
    const paths = group(root);
    for (const mesh of root.children.slice())
      if (mesh instanceof T.Mesh) paths.add(mesh);
    bake(paths);
    for (const b of bridges) riverBridge(b === bridges[2] ? north : river, b);
    row(river);
    for (const { a, b, len, ux, uz, side } of ghats) {
      const count = Math.ceil(len - 6);
      const bank = b > -700 ? south : river;
      sheet(bank, paving, count, 24, (i, j) => {
        const t = 3 + ((len - 6) * i) / count,
          v = side * (10.45 + j * 0.4);
        const x = a + ux * t - uz * v,
          z = b + uz * t + ux * v;
        return [x, ghatHeight(x, z) + 0.023, z];
      });
      for (let j = 0; j < 9; j++) {
        const v = side * (10.65 + j * 0.4),
          x = a + (ux * len) / 2 - uz * v,
          z = b + (uz * len) / 2 + ux * v;
        box(
          bank,
          stone,
          x,
          (0.94 * (j + 1)) / 9 - 0.087,
          z,
          len - 10,
          0.2,
          0.43,
        ).rotation.y = Math.atan2(-uz, ux);
      }
    }
    // Low brick enclosure, with openings on both sides of the court.
    for (const z of [-1227, -1140])
      for (let i = 0; i < 11; i++) {
        const x = 2716 + i * 8;
        if (z === -1140 && (i < 3 || i > 8)) continue;
        const y = courtHeight(x, z);
        box(squares, brick, x, y + 0.46, z, 8.01, 0.93, 0.49);
        box(squares, ash, x, y + 0.965, z, 8.05, 0.12, 0.68);
        box(squares, iron, x, y + 0.12, z, 8.02, 0.18, 0.55);
      }
    for (let i = 0; i < 28; i++) {
      const z = -1144 + i;
      box(
        squares,
        stone,
        2810.55 + i * 0.1,
        4.8 * (1 - i / 28) - 0.098,
        z + 0.5,
        5.81,
        0.21,
        1.019,
      );
    }
    const gate = group(root);
    archway(gate, 2441, -976.0, -1.069);
    sign(
      gate,
      2665.03,
      6.13,
      -1185.56,
      -Math.PI / 2,
      3.94,
      "पशुपतिनाथ",
      "WEST GATE",
    );
    sign(gate, 3050, 3.52, -1351.2, 0, 4.8, "किरातेश्वर", "KIRATESHWAR");
    sign(gate, 2513, 3.48, -433.49, 0, 4.32, "धर्मशाला", "DHARAMSHALA");
    for (const [x, z] of [
      [2956, -497],
      [2965, -461],
      [2508, -422],
      [3847, -884],
      [3855, -890],
      [2948, -526],
      [2448, -988],
      [2433, -965],
      [2457, -1000],
      [2472, -983],
      [2707, -1170],
      [2711, -1218],
      [2514, -1595],
      [2491, -1591],
      [3507, -1496],
    ]) {
      const t = group(gate, x, holyGround(x, z), z);
      tree(t, 0, 0, random(x * 1000 + z));
    }
    // Follow the mapped bend of the three-metre airport access lane.
    // The wider Ring Road itself is by the Tilganga river crossing.
    const boundary = group(root);
    for (let i = 1; i < airportWall.length; i++) {
      const [x, z] = airportWall[i - 1],
        [a, b] = airportWall[i];
      const length = Math.hypot(a - x, b - z),
        count = Math.ceil(length / 4.4);
      const segment = group(boundary, x, 0, z, Math.atan2(z - b, a - x));
      box(segment, stone, length / 2, 0.29, 0, length, 0.66, 0.39);
      box(segment, brick, length / 2, 1.13, 0, length, 1.12, 0.24);
      box(segment, ash, length / 2, 1.73, 0, length, 0.14, 0.32);
      for (let j = 0; j <= count; j++) {
        const u = (j * length) / count;
        box(segment, stone, u, 1, 0, 0.44, 2.02, 0.46);
        box(segment, ash, u, 2.04, 0, 0.54, 0.14, 0.54);
        rod(segment, iron, [u, 2.04, 0], [u, 2.65, 0.24], 0.046, 1, 6);
      }
      for (let k = 1; k < 4; k++)
        box(
          segment,
          iron,
          length / 2,
          2.04 + 0.19 * k,
          0.08 * k,
          length,
          0.025,
          0.025,
        );
    }
    for (const [x, z] of [
      [3837, -857],
      [3827, -847],
      [3825, -840],
      [3818, -830],
      [3814, -814],
      [3822, -807],
      [3842, -798],
      [3834, -884],
      [3818, -865],
      [3809, -856],
      [3800, -841],
      [3793, -823],
    ]) {
      tree(boundary, x, z, random(x * 131 + z));
    }
    lift(boundary);
    lift(gate);
    bake(boundary);
    bake(gate);
    // Keep the two sides separate so distant roof and railing detail can be culled.
    bake(squares);
    bake(north);
    bake(river);
    bake(south);
    for (const [x, z, a] of [
      [2702, -1200, 0],
      [2698, -1168, 0],
      [2752, -1216, 0],
      [2811, -1166, 1.6],
      [2942, -1146, 1.6],
    ]) {
      const q = group(east, x, holyGround(x, z), z, a);
      cyl(q, stone, 0, 0.2, 0, 0.62, 0.42, 0.76, 12);
      cyl(q, iron, 0, 1.88, 0, 0.115, 3.46, 0.72, 12);
      for (let i = 0; i < 4; i++)
        cyl(q, ochre, 0, 3.3 + i * 0.15, 0, 0.39 - 0.078 * i, 0.14, 0.72, 12);
    }
    bake(east);
    refresh = grove(woods);
  }
  return (p: V, lite: boolean) => {
    root.visible = Math.abs(p.x - 3070) < 1170 && Math.abs(p.z + 993) < 1110;
    if (!root.visible) return;
    if (!built) build();
    squares.visible = Math.hypot(p.x - 2760, p.z + 1186) < (lite ? 355 : 595);
    north.visible = Math.hypot(p.x - 3267, p.z + 1327) < (lite ? 260 : 470);
    river.visible = Math.hypot(p.x - 2860, p.z + 1110) < (lite ? 320 : 490);
    south.visible = Math.hypot(p.x - 2948, p.z + 493) < (lite ? 260 : 470);
    woods.visible = Math.hypot(p.x - 3200, p.z + 1120) < (lite ? 555 : 749);
    if (woods.visible) refresh(p, lite);
  };
}
