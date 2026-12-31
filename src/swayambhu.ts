import { frieze, valance } from "./ornament";
// Adapted from the two supplied Swayambhunath HTML scenes. Keep the
// courtyard in the second scene's coordinates, with the plinth at y=50.
import * as T from "three";
import {
  bake,
  group,
  put,
  V,
  painted,
  random,
  panel,
  rod,
  box as block,
  cyl as drum,
  ball as oval,
} from "./art";
import { lime, scanned } from "./material";
import { flags } from "./street";
const PI = Math.PI,
  TAU = PI * 2,
  scale = 0.61,
  vertical = 0.69;
const masonry = scanned("red_bricks_04", 2.4, 1.4);
let photo: T.Texture;
export async function loadHarmika() {
  photo = await new T.TextureLoader().loadAsync("./swayambhu-eye.jpg");
  photo.colorSpace = T.SRGBColorSpace;
  photo.anisotropy = 8;
}
const walls: number[][] = [];
const angles = Array.from(
  { length: 72 },
  (_, i) => ((i + 0.5) * TAU) / 72,
).filter((a) => Math.abs(Math.sin(2 * a)) >= 0.28);
let turning = -1,
  started = 0;
export function summitWheel(x: number, z: number, spin = false) {
  const r = Math.hypot(x, z);
  if (r < 12 || r > 15.5) return false;
  const i = angles.findIndex(
    (a) =>
      Math.hypot(
        x - scale * 21.5 * Math.cos(a),
        z - scale * 21.5 * Math.sin(a),
      ) < 2.28,
  );
  if (i < 0) return false;
  if (spin) {
    turning = i;
    started = performance.now();
  }
  return true;
}
export function summitHit(dx: number, dz: number, pad: number) {
  if (dx > 114 && dx < 130) {
    return (
      (Math.abs(dx - 119) < 1 + pad &&
        Math.abs(Math.abs(dz) - 5.7) < 1 + pad) ||
      (Math.abs(dx - 124) < 2.2 + pad &&
        Math.abs(Math.abs(dz) - 9.3) < 2.2 + pad)
    );
  }
  const x = dx / scale,
    z = dz / scale,
    p = pad / scale;
  if (Math.hypot(x, z) < 21.98 + p || Math.hypot(x - 29, z) < 3.5 + p)
    return true;
  return walls.some(
    ([a, b, c, d]) => x > a - p && x < b + p && z > c - p && z < d + p,
  );
}
// The park and summit use the same modelling primitives and material palette.
export function sculptureParts(scene: T.Group) {
  const rnd = random(56);
  const texGold = painted(512, 512, (g) => {
    const w = 512,
      h = 512;
    g.fillStyle = "#c9962b";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const x = rnd() * w,
        y = rnd() * h,
        r = 4 + rnd() * 13,
        gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(
        0,
        rnd() > 0.5 ? "rgba(255,224,140,.5)" : "rgba(140,96,20,.45)",
      );
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
    }
    g.strokeStyle = "rgba(120,80,16,.35)";
    for (let x = 0; x <= w; x += 64) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, h);
      g.stroke();
      g.beginPath();
      g.moveTo(0, x);
      g.lineTo(w, x);
      g.stroke();
    }
  });
  const G = {
    box: new T.BoxGeometry(1, 1, 1),
    cyl: new T.CylinderGeometry(1, 1, 1, 12),
    cone: new T.ConeGeometry(1, 1, 12),
    pyr: new T.ConeGeometry(1, 1, 4).rotateY(PI / 4),
    sph: new T.SphereGeometry(1, 10, 8),
    dome: new T.SphereGeometry(1, 40, 16, 0, TAU, 0, PI / 2),

    tor: new T.TorusGeometry(1, 0.12, 6, 20, PI),
  };
  const gold = 0xe0aa22,
    white = 0xf2eee2,
    brick = 0x9c432c,
    dark = 0x35251c,
    stone = 0x9a958b,
    maroon = 0x7b1f24;

  const gilded = new T.MeshPhongMaterial({
    map: texGold,
    specular: 0xe6b151,
    shininess: 21,
    emissive: 0x331900,
  });

  const colors = new Map<number, T.Material>([
    [gold, gilded],
    [white, lime],
    [brick, masonry],
  ]);
  function add(
    g: T.BufferGeometry,
    c: number,
    x: number,
    y: number,
    z: number,
    sx = 1,
    sy = 1,
    sz = 1,
    ry = 0,
    rz = 0,
    rx = 0,
  ) {
    let mat = colors.get(c);
    if (!mat) {
      mat = new T.MeshLambertMaterial({ color: c });
      colors.set(c, mat);
    }
    const m = put(scene, g, mat, x, y, z, sx, sy, sz);
    m.rotation.set(rx, ry, rz, "YXZ");
    return m;
  }

  const box = (
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      c: number,
      ry = 0,
    ) => add(G.box, c, x, y + h / 2, z, w, h, d, ry),
    cyl = (x: number, y: number, z: number, r: number, h: number, c: number) =>
      add(G.cyl, c, x, y + h / 2, z, r, h, r),
    cone = (
      x: number,
      y: number,
      z: number,
      r: number,
      h: number,
      c: number,
      g = G.cone,
    ) => add(g, c, x, y + h / 2, z, r, h, r),
    ball = (
      x: number,
      y: number,
      z: number,
      rx: number,
      ry: number,
      rz: number,
      c: number,
    ) => add(G.sph, c, x, y, z, rx, ry, rz);
  const lathe = (p: number[][], n = 16) =>
      new T.LatheGeometry(
        p.map((a) => new T.Vector2(a[0], a[1])),
        n,
      ),
    tube = (p: number[][], r = 0.15) =>
      new T.TubeGeometry(
        new T.CatmullRomCurve3(p.map((a) => new V(...a))),
        9,
        r,
        6,
      );
  const frame = (x: number, y: number, z: number, s: number, ry: number) => {
    const c = Math.cos(ry),
      n = Math.sin(ry);
    return (
      g: T.BufferGeometry,
      col: number,
      dx: number,
      dy: number,
      dz: number,
      a = 1,
      b = a,
      d = a,
      rz = 0,
    ) =>
      add(
        g,
        col,
        x + (dx * c + dz * n) * s,
        y + dy * s,
        z + (dz * c - dx * n) * s,
        a * s,
        b * s,
        d * s,
        ry,
        rz,
      );
  };
  const hi = new T.SphereGeometry(1, 9, 6),
    curl = new T.IcosahedronGeometry(1, 0),
    flame = new T.ConeGeometry(1, 1, 6);
  return {
    G,
    gold,
    dark,
    maroon,
    brick,
    white,
    stone,
    gilded,
    add,
    box,
    ball,
    cyl,
    cone,
    frame,
    lathe,
    tube,
    hi,
    curl,
    flame,
  };
}
export function swayambhu(parent: T.Object3D) {
  const court = group(parent, 0, 36 - 50 * vertical, 0);
  court.scale.set(scale, vertical, scale);
  const scene = group(court);
  const {
    G,
    gold,
    dark,
    maroon,
    brick,
    white,
    stone,
    gilded,
    add,
    box,
    ball,
    cyl,
    cone,
    frame,
    lathe,
    tube,
    hi,
    curl,
    flame,
  } = sculptureParts(scene);
  const rnd = random(108);
  const cnv = (
    w: number,
    h: number,
    draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  ) => painted(w, h, (ctx) => draw(ctx, w, h));
  function grain(
    g: CanvasRenderingContext2D,
    w: number,
    h: number,
    n: number,
    cols: string[],
    aMax: number,
    sMax = 3,
  ) {
    for (let i = 0; i < n; i++) {
      g.fillStyle = cols[Math.floor(rnd() * cols.length)];
      g.globalAlpha = rnd() * aMax;
      g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * sMax, 1 + rnd() * sMax);
    }
    g.globalAlpha = 1;
  }
  function stains(
    g: CanvasRenderingContext2D,
    w: number,
    h: number,
    n: number,
    col: string,
  ) {
    for (let i = 0; i < n; i++) {
      const x = rnd() * w,
        y = rnd() * h * 0.5,
        l = 40 + rnd() * 180,
        gr = g.createLinearGradient(x, y, x, y + l);
      gr.addColorStop(0, col);
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr;
      g.fillRect(x, y, 2 + rnd() * 7, l);
    }
  }
  const texDome = cnv(1024, 512, (g, w, h) => {
    g.fillStyle = "#f4f0e6";
    g.fillRect(0, 0, w, h);
    grain(g, w, h, 16000, ["#e2dac8", "#fffdf4", "#cfc2a8"], 0.2);
    for (let i = 0; i < 16; i++) {
      const cx = ((i + 0.5) * w) / 16,
        gr = g.createRadialGradient(
          cx,
          h * 0.3,
          8,
          cx,
          h * 0.3,
          (w / 16) * 0.62,
        );
      gr.addColorStop(0, "rgba(216,158,80,.5)");
      gr.addColorStop(1, "rgba(216,158,80,0)");
      g.fillStyle = gr;
      g.beginPath();
      g.ellipse(cx, h * 0.3, (w / 16) * 0.56, h * 0.36, 0, 0, 7);
      g.fill();
      g.strokeStyle = "rgba(190,124,46,.45)";
      g.lineWidth = 9;
      g.beginPath();
      g.moveTo((i * w) / 16, 10);
      g.quadraticCurveTo(cx, h * 0.66, ((i + 1) * w) / 16, 10);
      g.stroke();
    }
    stains(g, w, h, 50, "rgba(160,140,110,.16)");
  });
  const lotusG = lathe(
      [
        [0, 0],
        [1.5, 0],
        [1.7, 0.25],
        [1.3, 0.35],
        [1.35, 0.45],
        [1.65, 0.65],
        [0, 0.65],
      ],
      32,
    ),
    torsoG = lathe([
      [0, 0],
      [0.62, 0.05],
      [0.5, 0.5],
      [0.52, 0.9],
      [0.74, 1.35],
      [0.66, 1.62],
      [0.25, 1.78],
      [0.18, 2],
      [0, 2],
    ]),
    bellG = lathe(
      [
        [0, 1],
        [0.12, 0.98],
        [0.3, 0.9],
        [0.36, 0.65],
        [0.4, 0.3],
        [0.52, 0.08],
        [0.6, 0],
        [0.5, 0],
        [0.42, 0.1],
      ],
      12,
    ),
    crownG = new T.CircleGeometry(4.4, 28, 0, PI);
  const ptG = new T.ShapeGeometry(
    new T.Shape(
      [
        [-4.5, 0],
        [-4.3, 1.6],
        [-2.8, 1.5],
        [-2, 3],
        [-0.9, 2.7],
        [0, 4.6],
        [0.9, 2.7],
        [2, 3],
        [2.8, 1.5],
        [4.3, 1.6],
        [4.5, 0],
      ].map((a) => new T.Vector2(...a)),
    ),
  );
  function lion(x: number, z: number, ry: number) {
    const p = frame(x, 50, z, 1, ry),
      mane = 0xc8862c;
    p(G.box, stone, 0, 0.25, 0, 2.8, 0.5, 2);
    p(G.box, stone, 0, 0.75, 0, 2.4, 0.5, 1.6);
    p(hi, white, -0.5, 1.65, 0, 0.85, 0.7, 0.65);
    p(hi, white, 0.25, 2.15, 0, 0.6, 0.95, 0.6);
    for (const i of [-0.42, 0.42]) {
      p(
        tube(
          [
            [0.55, 2.4, i],
            [0.9, 1.8, i],
            [0.85, 1.1, i],
          ],
          0.17,
        ),
        white,
        0,
        0,
        0,
      );
      p(hi, white, 1, 1.12, i, 0.3, 0.17, 0.22);
      for (let k = -1; k < 2; k++)
        p(curl, white, 1.27, 1.08, i + k * 0.11, 0.06);
      p(hi, white, -0.5, 1.4, i * 1.4, 0.6, 0.5, 0.25);
      p(hi, white, 1.22, 3.42, i * 0.5, 0.13);
      p(hi, dark, 1.33, 3.43, i * 0.5, 0.055);
      p(flame, mane, 0.75, 3.95, i, 0.18, 0.45, 0.18);
    }
    p(hi, white, 0.85, 3.25, 0, 0.52, 0.52, 0.55);
    p(hi, white, 1.22, 3.05, 0, 0.3, 0.22, 0.38);
    p(curl, dark, 1.52, 3.15, 0, 0.09);
    p(hi, 0xa82a22, 1.25, 2.82, 0, 0.3, 0.13, 0.28);
    p(hi, white, 1.2, 2.66, 0, 0.28, 0.1, 0.28);
    for (let k = -2; k < 3; k++)
      p(flame, white, 1.49, 2.9, k * 0.09, 0.035, 0.13, 0.035, PI);
    for (let r = 0; r < 3; r++)
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * TAU;
        p(
          curl,
          mane,
          0.75 - r * 0.25,
          3.2 + Math.sin(a) * (0.62 + r * 0.08),
          Math.cos(a) * (0.62 + r * 0.08),
          0.17,
        );
      }
    p(
      tube(
        [
          [-1.25, 1.5, 0],
          [-1.7, 2.4, 0],
          [-1.2, 3.2, 0],
          [-0.8, 2.9, 0],
        ],
        0.13,
      ),
      white,
      0,
      0,
      0,
    );
    p(curl, mane, -0.8, 2.9, 0, 0.28);
  }
  function buddha(
    x: number,
    y: number,
    z: number,
    s: number,
    ry = 0,
    skin = gold,
    robe = maroon,
  ) {
    const p = frame(x, y, z, s, ry),
      line = (q: number[][], r: number, c: number) => p(tube(q, r), c, 0, 0, 0),
      hair = 0x1c2140,
      fine = s > 0.7;
    {
      p(lotusG, 0xc9546a, 0, 0, 0);
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * TAU;
        p(
          curl,
          i % 2 ? 0xd98a96 : gold,
          Math.cos(a) * 1.58,
          0.32,
          Math.sin(a) * 1.58,
          0.15,
          0.34,
          0.15,
        );
      }
    }
    p(hi, robe, 0, 0.95, 0.05, 1.15, 0.3, 0.75);
    for (const i of [-1, 1]) {
      p(hi, robe, i * 1.1, 0.98, 0.25, 0.42, 0.3, 0.45);
      line(
        [
          [i * 1.35, 0.95, 0.25],
          [i * 0.65, 1.08, 0.88],
          [-i * 0.45, 0.98, 0.98],
        ],
        0.23,
        robe,
      );
      p(hi, skin, -i * 0.45, 1.03, 1.05, 0.24, 0.11, 0.17);
    }
    p(torsoG, robe, 0, 0.9, 0, 1, 1, 0.7);
    p(hi, skin, -0.24, 2.25, 0.1, 0.43, 0.45, 0.34);
    p(hi, skin, -0.62, 2.38, 0, 0.22);
    p(hi, robe, 0.62, 2.38, 0, 0.25);
    {
      line(
        [
          [-0.65, 2.4, 0],
          [-0.92, 1.75, 0.15],
          [-0.95, 1.3, 0.65],
          [-0.9, 0.8, 1],
        ],
        0.14,
        skin,
      );
      line(
        [
          [0.65, 2.4, 0],
          [0.86, 1.7, 0.15],
          [0.5, 1.35, 0.62],
          [0.05, 1.3, 0.72],
        ],
        0.16,
        robe,
      );
      p(hi, skin, -0.9, 0.76, 1.02, 0.16, 0.14, 0.09);
      p(hi, skin, 0, 1.28, 0.76, 0.3, 0.08, 0.19);
    }
    p(G.cyl, skin, 0, 2.83, 0.02, 0.2, 0.3, 0.2);
    p(hi, skin, 0, 3.22, 0.05, 0.4, 0.48, 0.4);
    p(hi, skin, 0, 3.02, 0.14, 0.28, 0.22, 0.3);
    p(hi, hair, 0, 3.43, -0.08, 0.43, 0.37, 0.43);
    {
      p(hi, hair, 0, 3.8, -0.06, 0.18);
      p(flame, gold, 0, 4.08, -0.06, 0.08, 0.32, 0.08);
    }
    for (const i of [-1, 1]) {
      p(hi, skin, i * 0.41, 3.12, 0, 0.06, 0.25, 0.1);
      p(hi, dark, i * 0.15, 3.21, 0.44, 0.08, 0.022, 0.025);
    }
    p(hi, 0xa83a30, 0, 2.98, 0.43, 0.11, 0.035, 0.045);
    if (fine) {
      for (let f = 0; f < 4; f++)
        line(
          [
            [-1 + f * 0.07, 0.76, 1.03],
            [-1.01 + f * 0.075, 0.45, 1.12],
          ],
          0.03,
          skin,
        );
      for (let k = 0; k < 4; k++)
        line(
          [
            [0.62, 2.55 - k * 0.2, 0.3],
            [0.15, 2.15 - k * 0.25, 0.52],
            [-0.5, 1.6 - k * 0.1, 0.4],
          ],
          0.022,
          gold,
        );
      line(
        [
          [-1.3, 1.12, 0.55],
          [0, 1.28, 0.82],
          [1.3, 1.12, 0.55],
        ],
        0.03,
        gold,
      );
      p(flame, skin, 0, 3.13, 0.47, 0.055, 0.22, 0.07);
      p(hi, 0xc62828, 0, 3.42, 0.42, 0.032);
      for (const i of [-1, 1]) {
        line(
          [
            [i * 0.04, 3.29, 0.45],
            [i * 0.17, 3.36, 0.44],
            [i * 0.3, 3.29, 0.37],
          ],
          0.016,
          hair,
        );
        line(
          [
            [i * 0.06, 3.225, 0.455],
            [i * 0.15, 3.25, 0.47],
            [i * 0.25, 3.215, 0.42],
          ],
          0.014,
          hair,
        );
      }
      for (let r = 0; r < 5; r++)
        for (let i = 0; i < 20; i++) {
          const a = (i / 20) * TAU,
            e = 0.12 + r * 0.29,
            cy = 3.43 + Math.sin(e) * 0.37,
            cz = -0.08 + Math.cos(a) * Math.cos(e) * 0.43;
          if (cz < 0.2 || cy > 3.52)
            p(curl, hair, Math.sin(a) * Math.cos(e) * 0.43, cy, cz, 0.058);
        }
    }
    {
      p(crownG, 0x8e2418, 0, 2, -0.58, 0.38, 0.55, 1);
      p(G.tor, gold, 0, 3.25, -0.4, 0.8);
      p(G.tor, gold, 0, 2, -0.52, 1.65, 2.2, 1.2);
      for (let i = 0; i <= 22; i++) {
        const a = (i / 22) * PI;
        p(
          flame,
          i % 2 ? gold : 0xf0c040,
          Math.cos(a) * 1.86,
          2 + Math.sin(a) * 2.45,
          -0.52,
          0.12,
          0.42,
          0.06,
          a - PI / 2,
        );
      }
    }
  }
  function shrine(a: number, s: number) {
    const p = frame(Math.cos(a) * 16, 50, Math.sin(a) * 16, s, PI / 2 - a);
    p(G.box, stone, 0, 0.4, 0.3, 4, 0.8, 3.4);
    p(G.box, gold, 0, 3, -1, 3.6, 4.4, 0.5);
    for (const i of [-1.65, 1.65]) {
      p(G.cyl, gold, i, 2.9, 1.2, 0.18, 4.2, 0.18);
      p(G.box, gold, i, 3, 0.1, 0.3, 4.4, 2.2);
    }
    p(ptG, gold, 0, 4.5, 1.6, 0.45, 0.8, 1);
    p(G.pyr, gold, 0, 5.7, 0, 3.4, 1.2, 2.6);
    p(G.box, gold, 0, 6.5, 0, 1.8, 0.6, 1.4);
    p(G.pyr, gold, 0, 7.2, 0, 1.8, 0.9, 1.4);
    p(bellG, gold, 0, 7.6, 0, 0.5, 0.9, 0.5);
    buddha(
      Math.cos(a) * (16 + 0.2 * s),
      50 + 0.8 * s,
      Math.sin(a) * (16 + 0.2 * s),
      0.75 * s,
      PI / 2 - a,
    );
  }
  function bell(x: number, z: number, s: number) {
    const p = frame(x, 50, z, s, 0);
    for (const i of [-1.6, 1.6]) {
      p(G.box, stone, i, 1.8, 0, 0.5, 3.6, 0.5);
      p(G.box, stone, i, 0.2, 0, 1, 0.4, 1);
    }
    p(G.box, dark, 0, 3.7, 0, 4, 0.35, 0.5);
    p(G.pyr, 0x7a3020, 0, 4.35, 0, 3.6, 1, 2);
    p(G.cyl, dark, 0, 3.35, 0, 0.1, 0.5, 0.1);
    p(bellG, 0x8a6a2e, 0, 1.3, 0, 1.9);
    for (const h of [1.5, 2.6])
      p(G.tor, gold, 0, h, 0, h < 2 ? 1 : 0.7, 0.1, 1);
    p(G.sph, dark, 0, 1.3, 0, 0.2);
    walls.push([x - 2 * s, x + 2 * s, z - 0.5, z + 0.5]);
  }
  function tier(x: number, y: number, z: number, b: number) {
    const g = new T.CylinderGeometry(b * 0.6, b * 1.414, 2.2, 4)
      .rotateY(PI / 4)
      .toNonIndexed();
    g.computeVertexNormals();
    add(g, 0x8a6a2e, x, y + 1.1, z);
    box(x, y - 0.2, z, b * 2, 0.25, b * 2, dark);
    for (const i of [-1, 1])
      for (const j of [-1, 1])
        add(
          tube(
            [
              [i * b * 1.12, 0.55, j * b * 1.12],
              [i * b * 0.95, 0.1, j * b * 0.95],
              [i * b * 0.7, 1, j * b * 0.7],
              [i * b * 0.42, 2.25, j * b * 0.42],
            ],
            0.14,
          ),
          gold,
          x,
          y,
          z,
        );
    for (const e of [-b, b]) {
      box(x, y - 0.55, z + e, b * 2, 0.4, 0.08, gold);
      box(x + e, y - 0.55, z, 0.08, 0.4, b * 2, gold);
    }
    for (let i = -b; i <= b; i += 0.8)
      for (const e of [-b, b]) {
        add(bellG, 0x8a6a2e, x + i, y - 0.6, z + e, 0.35, 0.4, 0.35);
        add(bellG, 0x8a6a2e, x + e, y - 0.6, z + i, 0.35, 0.4, 0.35);
      }
    for (const i of [-0.7, 0, 0.7])
      for (const e of [-1, 1]) {
        add(
          G.box,
          0x4a2a1a,
          x + i * b,
          y - 1,
          z + e * (b - 0.9),
          0.25,
          2.2,
          0.25,
          0,
          0,
          e * 0.7,
        );
        add(
          G.box,
          0x4a2a1a,
          x + e * (b - 0.9),
          y - 1,
          z + i * b,
          0.25,
          2.2,
          0.25,
          0,
          -e * 0.7,
        );
      }
  }
  const chG = lathe(
      [
        [1.25, 0],
        [1.3, 0.2],
        [1.05, 0.35],
        [1.15, 0.5],
        [1.2, 1],
        [1, 1.45],
        [0.6, 1.75],
        [0, 1.8],
      ],
      16,
    ),
    spG = lathe(
      [
        [0.42, 0],
        [0.42, 0.3],
        [0.3, 0.35],
        [0.36, 0.45],
        [0.26, 0.52],
        [0.31, 0.62],
        [0.22, 0.7],
        [0.26, 0.8],
        [0.17, 0.88],
        [0.2, 0.98],
        [0.1, 1.05],
        [0.18, 1.2],
        [0.05, 1.5],
        [0, 1.7],
      ],
      10,
    );
  function chaitya(x: number, y: number, z: number, s: number) {
    s *= 0.75;
    const c = 0x55504a;
    box(x, y - 3, z, 4 * s, 3 + 0.4 * s, 4 * s, c);
    box(x, y + 0.4 * s, z, 3.4 * s, 0.4 * s, 3.4 * s, c);
    box(x, y + 0.8 * s, z, 2.4 * s, 1.2 * s, 2.4 * s, c);
    box(x, y + 2 * s, z, 2.9 * s, 0.25 * s, 2.9 * s, c);
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2,
        p = frame(
          x + Math.sin(a) * 1.22 * s,
          y + 0.8 * s,
          z + Math.cos(a) * 1.22 * s,
          s,
          a,
        );
      p(G.box, 0x1d1a18, 0, 0.6, 0, 0.9, 0.9, 0.08);
      p(curl, c, 0, 0.45, 0.08, 0.3, 0.3, 0.12);
      p(curl, c, 0, 0.85, 0.08, 0.15);
      p(G.tor, c, 0, 1.02, 0.1, 0.6);
    }
    add(chG, c, x, y + 2.25 * s, z, s, s, s);
    box(x, y + 3.95 * s, z, 0.9 * s, 0.55 * s, 0.9 * s, c);
    add(spG, c, x, y + 4.5 * s, z, 1.6 * s, 1.5 * s, 1.6 * s);
  }
  function house(
    x: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
    roof = 0x8c3b2a,
    y = 50,
  ) {
    const wood = 0x4a2a1a,
      hole = 0x120c0a;
    box(x, y - 2, z, w, h + 2, d, c);
    for (const f of [h * 0.48, h - 0.3])
      box(x, y + f, z, w + 0.5, 0.3, d + 0.5, wood);
    const rd = d / 2 + 1.2,
      rise = d * 0.28,
      ang = Math.atan2(rise, rd);
    for (const e of [-1, 1])
      add(
        G.box,
        roof,
        x,
        y + h + rise / 2,
        z + (e * rd) / 2,
        w + 1.8,
        0.25,
        Math.hypot(rise, rd),
        0,
        0,
        e * ang,
      );
    box(x, y + h + rise, z, w + 1.8, 0.3, 0.4, roof);
    box(x, y + h, z, w, rise * 0.5, d * 0.6, c);
    box(x, y + h + rise * 0.5, z, w, rise * 0.35, d * 0.25, c);
    for (let i = -w / 2 + 1.5; i < w / 2 - 1; i += 2.5)
      for (const e of [-1, 1]) {
        const Z = z + (e * d) / 2,
          X = x + i,
          u = y + h * 0.55;
        add(
          G.box,
          wood,
          X,
          y + h - 0.5,
          z + e * (d / 2 + 0.45),
          0.18,
          1.3,
          0.18,
          0,
          0,
          e * 0.7,
        );
        box(X, u, Z, 1.7, 1.7, 0.2, wood);
        box(X, u + 0.25, Z + e * 0.08, 1.1, 1.2, 0.1, hole);
        for (const k of [-0.25, 0.25])
          box(X + k, u + 0.25, Z + e * 0.15, 0.07, 1.2, 0.05, 0x7a4a2a);
        box(X, u + 0.82, Z + e * 0.15, 1.1, 0.07, 0.05, 0x7a4a2a);
        box(X, u + 1.7, Z + e * 0.1, 2.1, 0.22, 0.3, wood);
        box(X, y, Z, 1.6, 2.5, 0.2, wood);
        box(X, y, Z + e * 0.08, 1.1, 2.1, 0.1, hole);
      }
    walls.push([x - w / 2, x + w / 2, z - d / 2, z + d / 2]);
  }

  // Scalloped limewash and four faces from the first scene.
  add(new T.CylinderGeometry(17, 17, 2.5, 56), white, 0, 50.25, 0);
  put(
    scene,
    G.dome,
    new T.MeshPhongMaterial({
      map: texDome,
      bumpMap: texDome,
      bumpScale: 0.14,
      shininess: 3,
    }),
    0,
    51.5,
    0,
    15,
    11.5,
    15,
  );
  // Sample the actual goldwork on the harmika. UVs follow the sloping edges
  // of Kabinder Magar's photograph. See public/licenses/swayambhu-eye.txt.
  const eyes = new T.MeshPhongMaterial({
    map: photo,
    specular: 0x513519,
    shininess: 18,
    emissive: 0x110c06,
  });
  const face = new T.PlaneGeometry(1, 1, 4, 3),
    uv = face.getAttribute("uv");
  for (let j = 0; j < uv.count; j++) {
    const u = uv.getX(j),
      v = uv.getY(j);
    uv.setXY(
      j,
      (435 + 192 * u - 3 * v) / 1080,
      1 - (614 - 9 * u - v * (132 + 5 * u)) / 1080,
    );
  }
  const relief = new T.BufferGeometry();
  relief.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      [-3.2, 0, 0, 3.2, 0, 0, 3.2, 1.7, 0, 0, 4.15, 0, -3.2, 1.7, 0],
      3,
    ),
  );
  relief.setIndex([0, 1, 2, 0, 2, 4, 2, 3, 4]);
  relief.setAttribute(
    "uv",
    new T.Float32BufferAttribute(
      [457, 446, 604, 437, 604, 380, 529, 320, 457, 394].map((t, i) =>
        i % 2 ? 1 - t / 1080 : t / 1080,
      ),
      2,
    ),
  );
  relief.computeVertexNormals();
  box(0, 61.8, 0, 8, 6.7, 8, gold);
  box(0, 66.5, 0, 8, 2.4, 8, gold);
  for (let i = 0; i < 4; i++) {
    const side = group(scene, 0, 0, 0, (i * PI) / 2);
    put(side, face, eyes, 0, 65.07, 4.025, 7.74, 5.02, 1);
    frieze(side, 67.99, 4.56, 9.05, 0.413);
    put(side, relief, eyes, 0, 68.66, 4.72);
    for (const s of [-1, 1]) {
      block(side, gilded, s * 3.935, 65.03, 4.035, 0.18, 5.06, 0.17);
      rod(side, gilded, [s * 3.26, 70.35, 4.76], [0, 72.9, 4.76], 0.11);
    }
  }
  for (const [y, w, h] of [
    [67.61, 8.6, 0.26],
    [67.98, 9.08, 0.48],
    [68.38, 9.5, 0.33],
    [68.64, 9.8, 0.18],
  ])
    box(0, y, 0, w, h, w, gold);
  {
    const pr = [[0, 0]];
    for (let i = 0; i < 13; i++) {
      const r = 3.9 - i * 0.2,
        y = i * 0.95;
      pr.push(
        [r * 0.55, y],
        [r, y + 0.08],
        [r * 1.03, y + 0.5],
        [r * 0.55, y + 0.62],
        [r * 0.55, y + 0.95],
      );
    }
    pr.push([0, 12.4]);
    add(lathe(pr, 40), gold, 0, 69.2, 0);
  }
  // The shadowed core shows between the thirteen gilded rings.
  add(new T.CylinderGeometry(0.99, 3.3, 12.35, 40), 0x33251c, 0, 75.32, 0);
  cyl(0, 69, 0, 0.8, 13, gold);
  add(
    lathe(
      [
        [0.6, 0],
        [2.3, 0],
        [2.2, 1.1],
        [1.9, 1.9],
        [1.1, 2.5],
        [0.7, 2.7],
        [1.3, 3.1],
        [1.35, 3.5],
        [0.7, 3.9],
        [0.45, 4.2],
        [0.7, 4.4],
        [0.3, 4.7],
        [0, 5.8],
      ],
      32,
    ),
    gold,
    0,
    81.6,
    0,
  );
  for (const a of [0, PI / 2, PI, PI * 1.5, 0.4]) shrine(a, 1);
  for (const a of [PI / 4 + 0.15, PI * 0.75, PI * 1.25, PI * 1.75])
    shrine(a, 0.75);
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2,
      p = frame(Math.sin(a) * 4.3, 68.6, Math.cos(a) * 4.3, 1, a);
    p(ptG, gold, 0, 0, 0);
    for (let j = -2; j < 3; j++) {
      const h = 1.9 - j * j * 0.3;
      p(G.sph, 0xf0c040, j * 1.3, h * 0.55, 0.15, 0.38, 0.55, 0.15);
      p(G.sph, 0xf0c040, j * 1.3, h * 0.55 + 0.75, 0.18, 0.22);
    }
  }
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * TAU;
    add(bellG, gold, Math.cos(a) * 2.6, 81, Math.sin(a) * 2.6, 0.3, 0.8, 0.3);
  }
  bell(-12, -24, 1);
  bell(20, -20, 0.9);
  bell(20, 20, 0.9);

  for (let i = 0; i < 14; i++) {
    const a = ((i + 0.5) * TAU) / 14,
      x = Math.cos(a) * 42,
      z = Math.sin(a) * 42;
    cyl(x, 50, z, 0.15, 7, dark);
    flags(scene, [0, 83, 0], [x, 57, z], 1.14);
  }
  // Vajra (east), Pratapur + Anantapur
  {
    add(
      lathe(
        [
          [3.4, 0],
          [3.4, 0.4],
          [2.7, 0.7],
          [2.5, 1.7],
          [3, 2],
          [3.1, 2.4],
          [0, 2.4],
        ],
        32,
      ),
      stone,
      29,
      50,
      0,
    );
    cyl(29, 52.4, 0, 3, 0.2, gold);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      ball(
        29 + Math.cos(a) * 2.65,
        51.2,
        Math.sin(a) * 2.65,
        0.25,
        0.4,
        0.25,
        0x8a6a2e,
      );
    }
    const p = frame(29, 53.9, 0, 1, 0);
    p(G.sph, gold, 0, 0, 0, 0.8);
    p(
      tube([
        [0, 0, -4],
        [0, 0, 4],
      ]),
      gold,
      0,
      0,
      0,
    );
    for (const e of [-1, 1]) {
      p(G.sph, gold, 0, 0, e * 1.1, 0.65, 0.65, 0.3);
      p(G.sph, gold, 0, 0, e * 4, 0.25);
      for (let i = 0; i < 4; i++) {
        const a = (i * PI) / 2 + PI / 4,
          c = Math.cos(a),
          d = Math.sin(a);
        p(
          tube(
            [
              [c * 0.3, d * 0.3, e * 1.4],
              [c * 1.2, d * 1.2, e * 2.3],
              [c * 1.05, d * 1.05, e * 3.3],
              [0, 0, e * 3.95],
            ],
            0.17,
          ),
          gold,
          0,
          0,
          0,
        );
      }
    }
  }

  const shikG = lathe(
    [
      [2.6, 0],
      [2.65, 1.5],
      [2.4, 3.5],
      [1.9, 5.5],
      [1.2, 7],
      [0.8, 7.4],
      [1.3, 7.8],
      [1.3, 8.1],
      [0.5, 8.5],
      [0, 8.5],
    ],
    12,
  );
  for (const z of [-14, 14]) {
    box(32, 50, z, 8, 0.7, 8, stone);
    box(32, 50.7, z, 6.8, 0.7, 6.8, stone);
    box(32, 51.4, z, 4.4, 4, 4.4, white);
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2,
        p = frame(32 + Math.sin(a) * 2.5, 51.4, z + Math.cos(a) * 2.5, 1, a);
      p(G.box, dark, 0, 1.3, -0.2, 1.4, 2.6, 0.2);
      for (const j of [-1, 1]) p(G.cyl, white, j, 1.4, 0.4, 0.18, 2.8, 0.18);
      p(G.box, white, 0, 2.9, 0.2, 2.6, 0.3, 1);
      p(crownG, gold, 0, 3, 0.75, 0.28, 0.25, 1);
      p(G.pyr, white, 0, 4.4, -0.2, 1.6, 2.6, 1);
    }
    add(shikG, white, 32, 55.4, z, 0.9, 1.4, 0.9);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU,
        c = Math.cos(a),
        d = Math.sin(a);
      add(
        tube(
          [
            [c * 2.6, 0, d * 2.6],
            [c * 2.65, 1.5, d * 2.65],
            [c * 2.4, 3.5, d * 2.4],
            [c * 1.9, 5.5, d * 1.9],
            [c * 1.2, 7, d * 1.2],
          ],
          0.16,
        ),
        white,
        32,
        55.4,
        z,
        0.9,
        1.4,
        0.9,
      );
    }
    add(bellG, gold, 32, 67.2, z, 1.8, 1.6, 1.8);
    cone(32, 68.6, z, 0.2, 1.8, gold);
    walls.push([28, 36, z - 4, z + 4]);
  }

  // Harati shrine (walk in from south)
  {
    const x = -24,
      z = -28,
      y = 50.02;
    box(x, y - 1, z, 12, 1.01, 12, 0x6b3a2a);
    for (const [dx, dz, w, d] of [
      [-5, 0, 0.6, 10],
      [5, 0, 0.6, 10],
      [0, -5, 10.6, 0.6],
      [-3.5, 5, 3, 0.6],
      [3.5, 5, 3, 0.6],
    ]) {
      box(x + dx, y, z + dz, w, 6, d, brick);
      walls.push([
        x + dx - w / 2,
        x + dx + w / 2,
        z + dz - d / 2,
        z + dz + d / 2,
      ]);
    }
    tier(x, y + 6, z, 7.2);
    box(x, y + 7.8, z, 5.4, 2.6, 5.4, brick);
    for (const i of [-1.4, 0, 1.4])
      box(x + i, y + 8.3, z + 2.75, 1, 1.5, 0.15, 0x4a2a1a);
    tier(x, y + 10.4, z, 4.6);
    add(bellG, gold, x, y + 12.6, z, 1.8, 1.6, 1.8);
    cone(x, y + 14.2, z, 0.25, 1.8, gold);
    box(x, y + 8.2, z + 4.75, 0.5, 2.4, 0.06, gold);
    for (const i of [-2.2, 2.2])
      box(x + i, y, z + 5.4, 0.5, 4.6, 0.3, 0x4a2a1a);
    box(x, y + 4.4, z + 5.4, 4.9, 0.4, 0.3, 0x4a2a1a);
    add(crownG, gold, x, y + 4.8, z + 5.5, 0.5, 0.3, 1);
    lion(x - 3.6, z + 7.5, -PI / 2);
    lion(x + 3.6, z + 7.5, -PI / 2);
    box(x, y, z - 3.5, 4, 1.2, 2, maroon);
    buddha(x, y + 1.2, z - 3.5, 0.75, 0, gold, 0xb0201c);
    for (let i = -2; i < 3; i++)
      cone(
        x + i * 0.13,
        y + 4.05 - Math.abs(i) * 0.05,
        z - 3.5,
        0.08,
        0.45,
        gold,
      );
    for (const i of [-0.65, 0.65])
      buddha(x + i, y + 1.75, z - 2.9, 0.18, 0, gold, 0x2e6b45);
    for (let i = 0; i < 9; i++)
      for (const dz of [-1.8, -0.9]) {
        cyl(x - 2.4 + i * 0.6, y, z + dz, 0.18, 0.8, gold);
        const f = new T.Mesh(
          G.sph,
          new T.MeshBasicMaterial({ color: 0xffb52e }),
        );
        f.scale.set(0.08, 0.18, 0.08);
        f.position.set(x - 2.4 + i * 0.6, y + 1, z + dz);
        scene.add(f);
      }
    walls.push([x - 2.7, x + 2.7, z - 5, z - 0.65]);
  }
  // monasteries, west-side places from the map
  house(-4, -40, 16, 8, 9, 0xa03a2c, gold, 50);
  house(2, 37, 18, 7, 9, white, 0x8c3b2a, 50);
  house(-38, 14, 9, 8, 16, 0xd9a441, gold);
  // paved courtyard, wheel housing, pillars, votive chaityas

  for (const a of angles) {
    const p = frame(Math.cos(a) * 20.9, 50, Math.sin(a) * 20.9, 1, PI / 2 - a);
    p(G.box, white, 0, 0.35, 0, 1.9, 0.7, 0.5);
    p(G.box, brick, 0, 1.45, -0.15, 1.9, 1.6, 0.2);
    p(G.box, dark, 0.93, 1.3, 0.6, 0.1, 2.4, 0.1);
    p(G.box, maroon, 0, 2.55, 0.4, 1.95, 0.25, 1.5);
    p(G.box, gold, 0, 2.4, 1.15, 1.95, 0.12, 0.06);
  }
  const colG = lathe(
    [
      [0.35, 0],
      [0.28, 4],
      [0.5, 4.3],
      [0.65, 4.5],
      [0, 4.5],
    ],
    10,
  );
  for (const [x, z] of [
    [22, -8],
    [22, 8],
    [-22, 8],
    [-22, -8],
    [-8, 22],
    [8, 22],
  ]) {
    cyl(x, 50, z, 0.8, 0.6, stone);
    add(colG, stone, x, 50.6, z);
    const p = frame(x, 55.1, z, 1, Math.atan2(x, z));
    p(G.sph, gold, 0, 0.45, 0, 0.3, 0.35, 0.5);
    p(G.sph, gold, 0, 1, 0.35, 0.25);
    p(G.tor, gold, 0, 0.8, -0.4, 0.6);
  }

  for (const [x, z, s] of [
    [-32, 0, 1.2],
    [-37, -6, 1.15],
    [-32, -10, 0.85],
    [-11, -32, 0.94],
    [7, -36, 1.1],
    [12, -30, 0.95],
    [17, -33, 1.25],
    [22, 28, 1.05],
    [15, 32, 0.78],
    [-17, 33, 1.1],
    [-22, 26, 0.9],
    [-28, 29, 1.18],
    [-32, 24, 0.7],
  ]) {
    chaitya(x, 50, z, s);
    walls.push([x - 1.5 * s, x + 1.5 * s, z - 1.5 * s, z + 1.5 * s]);
  }
  for (const side of [-1, 1]) {
    lion(41, side * 6, 0);
    walls.push([39, 43, side * 6 - 1.2, side * 6 + 1.2]);
    for (let x = 60; x < 181; x += 16) {
      const X = 28 + ((x - 48) * 90) / 137;
      chaitya(X / scale, 50 - ((X - 28) * 0.4) / vertical, side * 8, 1.24);
    }
  }
  bake(scene);
  addWheels(court);
  entrance(parent, masonry, gilded);
  monkeys(parent);
}

// Share geometry and turn only the bank of wheels the visitor touches.
function addWheels(court: T.Group) {
  const map = painted(512, 192, (c) => {
    c.fillStyle = "#56341b";
    c.fillRect(0, 0, 512, 192);
    c.fillStyle = "#ebbc62";
    for (const y of [5, 22, 155, 177]) c.fillRect(0, y, 512, 9);
    c.fillStyle = "#b17a30";
    c.fillRect(0, 40, 512, 104);
    c.fillStyle = "#ffdf89";
    c.font = "bold 55px sans-serif";
    c.textAlign = "center";
    c.fillText("ॐ मणि पद्मे हूँ", 256, 111, 480);
  });
  const wheels = new T.InstancedMesh(
    new T.CylinderGeometry(0.56, 0.56, 1.38, 16),
    new T.MeshPhongMaterial({ map, shininess: 28 }),
    angles.length,
  );
  const q = new T.Object3D();
  function pose(i: number, phase = 0) {
    const a = angles[i];
    q.position.set(21.5 * Math.cos(a), 51.48, 21.5 * Math.sin(a));
    q.rotation.y = PI / 2 - a + phase;
    q.updateMatrix();
    wheels.setMatrixAt(i, q.matrix);
  }
  angles.forEach((_, i) => pose(i));
  wheels.onBeforeRender = () => {
    if (turning < 0) return;
    const t = Math.min(1, (performance.now() - started) / 1800);
    for (let i = 0; i < angles.length; i++) {
      const d = Math.abs(angles[i] - angles[turning]);
      if (Math.min(d, TAU - d) < 0.19) pose(i, TAU * 3 * (1 - (1 - t) ** 3));
    }
    wheels.instanceMatrix.needsUpdate = true;
    if (t === 1) turning = -1;
  };
  court.add(wheels);
}

// East torana and ticket booths, aligned with the foot of the existing climb.
function entrance(parent: T.Object3D, brick: T.Material, gold: T.Material) {
  const g = group(parent, 119, 0, 0, PI / 2),
    wood = "#50281b";
  const roof = (
    x: number,
    y: number,
    z: number,
    w: number,
    d: number,
    h: number,
  ) => {
    const geo = new T.CylinderGeometry(0.25, 0.707, h, 4).rotateY(PI / 4);
    put(g, geo, "#834128", x, y, z, w, 1, d);
    block(g, wood, x, y - h / 2, z, w + 0.16, 0.19, d + 0.16);
    block(g, gold, x, y - h / 2 + 0.1, z, w + 0.2, 0.07, d + 0.2);
  };
  for (const s of [-1, 1]) {
    const x = s * 5.7;
    block(g, brick, x, 3, 0, 1.95, 6, 1.95);
    block(g, wood, x, 6.1, 0, 2.55, 0.48, 2.55);
    roof(x, 6.85, 0, 3.24, 3.24, 1.25);
    const b = s * 9.3;
    block(g, brick, b, 1.38, 5, 4.2, 2.76, 4.2);
    block(g, wood, b, 2.94, 5, 4.56, 0.48, 4.56);
    roof(b, 3.94, 5, 5.4, 5.4, 1.67);
    drum(g, gold, b, 5.06, 5, 0.23, 0.9, 0.06);
    block(g, wood, b, 1.71, 7.16, 2.36, 1.35, 0.18);
    block(g, "#221b1a", b, 1.71, 7.26, 2.08, 1.1, 0.05);
    for (const dx of [-0.64, 0, 0.64])
      block(g, gold, b + dx, 1.71, 7.3, 0.052, 1.15, 0.04);
    frieze(group(g, b, 0, 0), 2.93, 7.3, 4.54, 0.35);
    block(g, wood, b, 1.1, 7.36, 2.79, 0.12, 0.7);
  }
  block(g, wood, 0, 5.8, 0, 13.8, 1.65, 1.37);
  roof(0, 7.47, 0, 15.6, 3.6, 1.8);
  for (const yaw of [0, PI]) {
    const lintel = group(g, 0, 0, 0, yaw);
    frieze(lintel, 5.02, 0.716, 13.8, 0.18);
    valance(lintel, 6.5, 1.835, 15.66, 0.32);
    for (const side of [-1, 1])
      frieze(group(lintel, side * 5.7, 0, 0), 6.1, 1.285, 2.55, 0.375);
  }
  for (let i = -4; i <= 4; i++) {
    const x = i * 1.5,
      y = 8.7 - Math.abs(i) * 0.23;
    drum(g, gold, x, y, 0, 0.19, 1, 0.05);
    oval(g, gold, x, y - 0.37, 0, 0.42, 0.42, 0.42);
  }
  const map = painted(1024, 160, (c) => {
    c.fillStyle = "#792619";
    c.fillRect(0, 0, 1024, 160);
    c.strokeStyle = c.fillStyle = "#ffdf89";
    c.lineWidth = 6;
    c.strokeRect(7, 7, 1010, 146);
    c.font = "bold 104px 'Noto Sans Devanagari', sans-serif";
    c.textAlign = "center";
    c.fillText("स्वयम्भू महाचैत्य", 512, 125, 968);
  });
  panel(g, new T.MeshLambertMaterial({ map }), 0, 5.8, 0.7, 9, 1.48);
  bake(g);
}

// The first file's seated monkeys with independently swaying tails.
function monkeys(parent: T.Object3D) {
  const body = new T.Group(),
    fur = "#876044",
    skin = "#c68765";
  oval(body, fur, 0, 0.52, 0, 0.71, 0.88, 0.96);
  oval(body, skin, 0, 0.48, 0.3, 0.48, 0.6, 0.33);
  oval(body, fur, 0, 1.12, 0.08, 0.6, 0.6, 0.6);
  oval(body, skin, 0, 1.04, 0.34, 0.36, 0.3, 0.32);
  for (const s of [-1, 1]) {
    oval(body, skin, s * 0.3, 1.18, 0.02, 0.24, 0.24, 0.17);
    oval(body, "#251a16", s * 0.12, 1.2, 0.352, 0.065, 0.07, 0.064);
    rod(body, fur, [s * 0.32, 0.83, 0.12], [s * 0.44, 0.19, 0.49], 0.115, 0.72);
    rod(body, fur, [s * 0.31, 0.29, 0.01], [s * 0.32, 0.13, 0.58], 0.13, 0.78);
    oval(body, skin, s * 0.44, 0.12, 0.51, 0.17, 0.14, 0.24);
  }
  bake(body);
  const tail = new T.TubeGeometry(
    new T.CatmullRomCurve3([
      new V(),
      new V(0.15, 0.5, -0.55),
      new V(0.05, 1.25, -0.75),
      new V(-0.2, 1.75, -0.45),
    ]),
    14,
    0.055,
    6,
  );
  for (const [x, y, z, yaw, s] of [
    [22, 36, 4, 1, 0.63],
    [-10, 36, 16, 2.6, 0.54],
    [8, 36, -14, -1, 0.6],
    [118, 0, 2.28, 1.5, 0.65],
    [76, 18.05, -3.17, 0.04, 0.58],
    [52, 27.65, 3.17, 3, 0.61],
  ]) {
    const g = group(parent, x, y, z, yaw);
    g.scale.setScalar(s);
    g.add(body.clone());
    const m = put(g, tail, fur, 0, 0.62, -0.42);
    m.onBeforeRender = () => {
      m.rotation.z = 0.36 * Math.sin(performance.now() * 0.002 + x);
    };
  }
}
