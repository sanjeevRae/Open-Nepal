import { offering } from "./ornament";
import { elevation } from "./relief";
// Three statues and the painted lotus plinths from the second HTML scene.
import * as T from "three";
import { bake, group, painted, V } from "./art";
import { sculptureParts } from "./swayambhu";
import { stone as tiles } from "./material";
const PI = Math.PI,
  TAU = PI * 2;
// Centred on the middle mapped statue. The outer two are 9.3 m either side.
export const parkX = -3530.6,
  parkZ = -1779.3;
const yaw = -0.123;
export function inPark(x: number, z: number, reach = 0) {
  const dx = x - parkX,
    dz = z - parkZ;
  return (
    Math.abs(dx * Math.cos(yaw) - dz * Math.sin(yaw)) < 4.1 + reach &&
    Math.abs(dx * Math.sin(yaw) + dz * Math.cos(yaw)) < 14.5 + reach
  );
}
export function buddhaPark(parent: T.Scene) {
  const root = group(parent, parkX, elevation(parkX, parkZ), parkZ, yaw);
  const scene = group(root, 0, 0, -20 * 0.46);
  scene.scale.set(0.46, 0.53, 0.46);
  const { G, gold, brick, box, frame, lathe, tube, hi, curl, flame } =
    sculptureParts(scene);
  const cnv = painted;
  const dot = (
      q: CanvasRenderingContext2D,
      c: string,
      x: number,
      y: number,
      r: number,
    ) => {
      q.fillStyle = c;
      q.beginPath();
      q.arc(x, y, r, 0, TAU);
      q.fill();
    },
    fill = (
      q: CanvasRenderingContext2D,
      c: string,
      x: number,
      y: number,
      w: number,
      h: number,
    ) => {
      q.fillStyle = c;
      q.fillRect(x, y, w, h);
    };
  // painted bands: gold scroll, teal medallions, peacock panel, blue clouds, jewel row
  const band = (t: number) =>
    cnv(512, 128, (q) => {
      fill(
        q,
        ["#c9921a", "#17777c", "#8e2b22", "#1d468c", "#a3301f"][t],
        0,
        0,
        512,
        128,
      );
      q.lineWidth = 5;
      if (t == 2) {
        fill(q, "#e2b032", 8, 8, 496, 112);
        fill(q, "#c4527a", 18, 18, 476, 92);
        for (const x of [110, 402]) {
          for (let i = 0; i < 7; i++) {
            q.strokeStyle = i % 2 ? "#1d5fa8" : "#2fb0a0";
            q.beginPath();
            q.arc(x, 92, 14 + i * 8, PI * 1.1, PI * 1.9);
            q.stroke();
          }
          dot(q, "#1d3f8c", x, 78, 15);
          dot(q, "#1d3f8c", x, 56, 8);
        }
        for (let j = 0; j < 12; j++)
          dot(
            q,
            j % 2 ? "#f6d060" : "#2fb0a0",
            256 + Math.cos((j * PI) / 6) * 40,
            64 + Math.sin((j * PI) / 6) * 34,
            12,
          );
        dot(q, "#f6d060", 256, 64, 28);
        dot(q, "#a3301f", 256, 64, 16);
        dot(q, "#fff0c0", 256, 64, 6);
      } else
        for (let x = 32; x < 512; x += 64) {
          q.strokeStyle = "#f6d060";
          q.beginPath();
          for (let a = 0; a < 14; a += 0.3)
            q.lineTo(x + Math.cos(a) * a * 2.6, 64 + Math.sin(a) * a * 2.6);
          q.stroke();
          if (t) {
            dot(q, t == 4 ? "#2fb0a0" : "#d8607a", x, 64, 14);
            dot(q, "#fff0c0", x, 64, 5);
            dot(q, "#f6d060", x + 32, 64, 9);
          }
        }
      for (const y of [0, 118]) {
        fill(q, "#f0c448", 0, y, 512, 10);
        for (let x = 6; x < 512; x += 18) dot(q, "#8a5a0a", x, y + 5, 3);
      }
    });
  const bands = [0, 1, 2, 3, 4].map(band);
  function plinth(z: number, y: number, w: number, h: number) {
    for (const [t, f, fw] of [
      [3, 0.14, 1.14],
      [0, 0.08, 1.05],
      [2, 0.34, 0.92],
      [0, 0.07, 1.02],
      [4, 0.08, 0.97],
      [1, 0.16, 1],
      [0, 0.13, 1.13],
    ]) {
      const th = f * h,
        W = w * fw,
        map = bands[t].clone();
      map.needsUpdate = true;
      map.wrapS = T.RepeatWrapping;
      map.repeat.x = Math.max(1, Math.round(W / th / 4));
      const m = new T.Mesh(
        new T.BoxGeometry(W * 0.62, th, W),
        new T.MeshStandardMaterial({ map, roughness: 0.5, metalness: 0.25 }),
      );
      m.position.set(0, y + th / 2, z);
      scene.add(m);
      y += th;
      box(0, y - 0.08, z, W * 0.62 + 0.3, 0.16, W + 0.3, gold);
    }
    return y;
  }
  // carved lotus seat
  function seat(z: number, y: number, s: number, two: number) {
    const map = cnv(1024, 256, (q) => {
      fill(q, "#d9a020", 0, 0, 1024, 256);
      const rows = two ? 2 : 4,
        n = two ? 22 : 40,
        ph = 256 / rows,
        pw = 1024 / n;
      q.lineWidth = two ? 7 : 4;
      for (let r = 0; r < rows; r++)
        for (let i = 0; i <= n; i++) {
          const x = i * pw + ((r % 2) * pw) / 2,
            t = r * ph;
          for (const [k, c] of [
            [1, "#f4c646"],
            [0.55, "#e0a828"],
          ] as const) {
            q.fillStyle = c;
            q.strokeStyle = "#8a5c08";
            q.beginPath();
            q.moveTo(x - pw * 0.5 * k, t + ph);
            q.quadraticCurveTo(
              x - pw * 0.55 * k,
              t + ph * (1 - 0.7 * k),
              x,
              t + ph * (1 - 0.95 * k),
            );
            q.quadraticCurveTo(
              x + pw * 0.55 * k,
              t + ph * (1 - 0.7 * k),
              x + pw * 0.5 * k,
              t + ph,
            );
            q.fill();
            q.stroke();
          }
        }
    });
    const prof = two
      ? [
          [0, 0],
          [1.75, 0],
          [2.05, 0.12],
          [2.08, 0.38],
          [1.86, 0.46],
          [2.15, 0.6],
          [2.32, 0.85],
          [2.2, 0.92],
          [0, 0.92],
        ]
      : [
          [0, 0],
          [1.15, 0],
          [1.45, 0.2],
          [1.85, 0.65],
          [2.18, 1.15],
          [2.22, 1.34],
          [2.05, 1.4],
          [0, 1.4],
        ];
    const m = new T.Mesh(
      lathe(prof, 64),
      new T.MeshStandardMaterial({
        map,
        bumpMap: map,
        bumpScale: 0.25,
        metalness: 0.28,
        roughness: 0.38,
      }),
    );
    m.position.set(0, y, z);
    m.scale.setScalar(s);
    scene.add(m);
    return y + prof[prof.length - 1][1] * s;
  }
  // smooth tapered limb
  function limb(pts: number[][], r1: number, r2: number) {
    const c = new T.CatmullRomCurve3(pts.map((a) => new V(...a))),
      g = new T.TubeGeometry(c, 20, r1, 14),
      a = g.attributes.position;
    for (let i = 0; i <= 20; i++) {
      const o = c.getPointAt(i / 20),
        f = 1 + ((r2 / r1 - 1) * i) / 20;
      for (let j = 0; j <= 14; j++) {
        const n = i * 15 + j,
          v = new V(a.getX(n), a.getY(n), a.getZ(n))
            .sub(o)
            .multiplyScalar(f)
            .add(o);
        a.setXYZ(n, v.x, v.y, v.z);
      }
    }
    g.computeVertexNormals();
    return g;
  }
  const body = lathe(
    [
      [0, 0],
      [0.8, 0],
      [0.64, 0.35],
      [0.64, 0.6],
      [0.86, 1],
      [0.98, 1.3],
      [0.86, 1.52],
      [0.45, 1.68],
      [0.27, 1.8],
      [0, 1.85],
    ],
    40,
  );
  const face = (hair: string) =>
    cnv(512, 256, (q) => {
      fill(q, hair, 0, 0, 512, 256);
      q.fillStyle = "#e9b332";
      q.beginPath();
      q.ellipse(128, 148, 74, 80, 0, 0, TAU);
      q.fill();
      q.lineCap = "round";
      for (const e of [-1, 1]) {
        const x = 128 + e * 27;
        q.strokeStyle = "#3a2a50";
        q.lineWidth = 2.5;
        q.beginPath();
        q.moveTo(x - e * 19, 116);
        q.quadraticCurveTo(x, 101, x + e * 24, 116);
        q.stroke();
        q.fillStyle = "#f6ecd8";
        q.beginPath();
        q.moveTo(x - 18, 132);
        q.quadraticCurveTo(x, 122, x + 18, 130);
        q.quadraticCurveTo(x, 139, x - 18, 132);
        q.fill();
        dot(q, "#2a1a18", x, 131, 4.5);
        q.strokeStyle = "#2a1a18";
        q.lineWidth = 3;
        q.beginPath();
        q.moveTo(x - 19, 132);
        q.quadraticCurveTo(x, 120, x + 19, 130);
        q.stroke();
      }
      q.strokeStyle = "#a8741a";
      q.lineWidth = 3;
      q.beginPath();
      q.moveTo(123, 122);
      q.lineTo(121, 152);
      q.quadraticCurveTo(128, 159, 135, 152);
      q.stroke();
      q.fillStyle = "#b8462c";
      q.beginPath();
      q.moveTo(111, 173);
      q.quadraticCurveTo(121, 165, 128, 170);
      q.quadraticCurveTo(135, 165, 145, 173);
      q.quadraticCurveTo(128, 184, 111, 173);
      q.fill();
      dot(q, "#b8262c", 128, 100, 4);
    });
  function idol(z: number, y: number, s: number, k: number) {
    const x = 0,
      p = frame(x, y, z, s, PI / 2),
      P2 = (g: T.BufferGeometry, c: number) => p(g, c, 0, 0, 0),
      arm = (pts: [number, number, number][], r1 = 0.28, r2 = 0.13) => {
        P2(limb(pts, r1, r2), gold);
        p(hi, gold, ...pts[0], r1 * 1.1);
      },
      fold = (pts: number[][], r = 0.028) => P2(tube(pts, r), 0xf0c040),
      blue = 0x1c2f70;
    p(hi, gold, 0, 0.28, 0.1, 1.35, 0.3, 0.85);
    for (const i of [-1, 1]) {
      p(hi, gold, i * 1.25, 0.3, 0.2, 0.48, 0.3, 0.55);
      P2(
        limb(
          [
            [i * 1.55, 0.3, 0.3],
            [i * 0.8, 0.44, 0.9],
            [-i * 0.3, 0.4, 0.92],
          ],
          0.3,
          0.17,
        ),
        gold,
      );
      p(hi, gold, -i * 0.42, 0.5, 0.95, 0.22, 0.09, 0.16);
    }
    p(body, gold, 0, 0.3, 0, 1, 1, 0.6);
    p(G.cyl, gold, 0, 2, 0.02, 0.23, 0.35, 0.23);
    for (let i = 0; i < 5; i++)
      fold([
        [0.85, 1.75 - i * 0.1, 0.3],
        [0.3, 1.55 - i * 0.2, 0.62],
        [-0.55, 1.1 - i * 0.12, 0.5],
      ]);
    for (let i = 0; i < 3; i++)
      fold([
        [-1.5, 0.45 - i * 0.08, 0.55],
        [0, 0.68 - i * 0.13, 1 + i * 0.02],
        [1.5, 0.45 - i * 0.08, 0.55],
      ]);
    for (const i of [-1, 1]) p(hi, gold, i * 0.43, 2.24, 0, 0.07, 0.27, 0.11);
    if (k == 1) {
      for (const i of [-1, 1])
        arm([
          [i * 0.85, 1.68, 0],
          [i * 1.15, 0.98, 0.2],
          [i * 0.75, 0.68, 0.68],
          [i * 0.22, 0.68, 0.92],
        ]);
      p(hi, gold, 0, 0.66, 0.95, 0.38, 0.1, 0.22);
      p(
        lathe(
          [
            [0, 0],
            [0.2, 0],
            [0.38, 0.14],
            [0.42, 0.32],
            [0.34, 0.44],
            [0, 0.44],
          ],
          24,
        ),
        0x17245e,
        0,
        0.72,
        0.98,
      );
      p(hi, 0x2a3f8a, 0, 1.16, 0.98, 0.34, 0.07, 0.34);
      p(hi, blue, 0, 2.8, -0.05, 0.2);
      p(flame, gold, 0, 3.08, -0.05, 0.07, 0.28, 0.07);
      for (let r = 0; r < 6; r++)
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * TAU,
            e = 0.3 + r * 0.22,
            cz = Math.cos(a) * Math.cos(e) * 0.43;
          if (cz < 0.2 || r > 2)
            p(
              curl,
              blue,
              Math.sin(a) * Math.cos(e) * 0.43,
              2.36 + Math.sin(e) * 0.5,
              0.05 + cz,
              0.058,
            );
        }
    } else {
      for (const [w, d, h] of [
        [0.34, 2.02, 1.62],
        [0.55, 1.98, 1.2],
      ])
        fold(
          [
            [-w, d, 0.28],
            [0, h, 0.66],
            [w, d, 0.28],
          ],
          0.05,
        );
      for (const i of [-1, 1]) {
        P2(
          limb(
            [
              [i * 0.7, 1.85, -0.2],
              [i * 1.6, 1.45, -0.1],
              [i * 1.25, 0.85, 0.25],
              [i * 1.85, 0.4, 0.55],
            ],
            0.11,
            0.03,
          ),
          0xc88c14,
        );
        p(curl, gold, i * 0.52, 1.98, 0.05, 0.14);
        p(hi, 0x1f8a8a, i * 0.28, 1.6, 0.58, 0.07);
      }
    }
    if (k == 2) {
      for (const i of [-1, 1]) {
        arm(
          [
            [i * 0.82, 1.68, 0],
            [i * 1.05, 1.08, 0.35],
            [i * 0.5, 1.15, 0.8],
            [i * 0.09, 1.38, 0.82],
          ],
          0.24,
          0.11,
        );
        p(hi, gold, i * 0.07, 1.54, 0.82, 0.08, 0.24, 0.13);
        arm(
          [
            [i * 0.85, 1.7, -0.25],
            [i * 1.45, 1.25, -0.1],
            [i * 1.55, 1.7, 0.15],
            [i * 1.35, 2.2, 0.25],
          ],
          0.2,
          0.09,
        );
        p(hi, gold, i * 1.33, 2.32, 0.27, 0.1, 0.16, 0.08);
      }
      p(
        new T.TorusGeometry(1, 0.09, 8, 24),
        0xf2eee2,
        -1.33,
        1.98,
        0.33,
        0.2,
        0.32,
        0.2,
      );
      fold(
        [
          [1.35, 2.3, 0.25],
          [1.45, 2.75, 0.2],
        ],
        0.03,
      );
      for (let i = 0; i < 10; i++)
        p(
          curl,
          0xe98aa0,
          1.45 + Math.cos((i * PI) / 5) * 0.17,
          2.86,
          0.2 + Math.sin((i * PI) / 5) * 0.17,
          0.1,
          0.18,
          0.1,
        );
      p(G.cyl, gold, 0, 2.76, 0, 0.42, 0.14, 0.42);
      for (let i = -2; i < 3; i++) {
        p(
          flame,
          gold,
          i * 0.19,
          3.1 - Math.abs(i) * 0.08,
          0.26 - Math.abs(i) * 0.05,
          0.13,
          0.6 - Math.abs(i) * 0.08,
          0.06,
        );
        p(curl, i % 2 ? 0x1f8a8a : 0xc62828, i * 0.18, 2.84, 0.4, 0.06);
      }
    }
    if (k == 3) {
      arm([
        [-0.85, 1.68, 0],
        [-1.4, 1.05, 0.15],
        [-1.55, 0.75, 0.6],
        [-1.75, 0.85, 0.95],
      ]);
      p(hi, gold, -1.78, 0.92, 1, 0.17, 0.14, 0.12);
      fold(
        [
          [-1.78, 0.75, 1.05],
          [-1.78, 1.4, 1.05],
        ],
        0.05,
      );
      for (const h of [0.75, 1.42])
        p(curl, 0xf0c040, -1.78, h, 1.05, 0.1, 0.18, 0.1);
      arm([
        [0.85, 1.68, 0],
        [1.15, 1, 0.2],
        [0.8, 0.7, 0.68],
        [0.22, 0.68, 0.9],
      ]);
      p(hi, gold, 0, 0.68, 0.93, 0.3, 0.1, 0.2);
      p(hi, 0xf0c040, 0, 0.92, 0.95, 0.26, 0.2, 0.26);
      p(flame, gold, 0, 1.2, 0.95, 0.1, 0.26, 0.1);
      fold(
        [
          [0.55, 0.5, 0.75],
          [1, 1.9, 0.45],
          [1.3, 3.15, 0.05],
        ],
        0.045,
      );
      [0x2455c3, 0xc62828, 0xf2eee2].forEach((c, i) =>
        p(hi, c, 1.13 + i * 0.06, 2.55 + i * 0.24, 0.2 - i * 0.05, 0.13),
      );
      for (const i of [-1, 0, 1])
        fold(
          [
            [1.3, 3.15, 0.05],
            [1.3 + i * 0.22, 3.38, 0.05],
            [1.34 + i * 0.1, 3.68, 0.05],
          ],
          0.035,
        );
      p(flame, 0xc62828, 1.34, 3.66, 0.05, 0.08, 0.3, 0.08);
      p(G.cyl, gold, 0, 2.8, 0, 0.47, 0.22, 0.47);
      p(flame, gold, 0, 3.22, 0, 0.38, 0.7, 0.3);
      for (const i of [-1, 1])
        p(flame, gold, i * 0.5, 3.1, 0, 0.15, 0.65, 0.07, -i * 0.4);
      p(curl, 0xc62828, 0, 2.82, 0.46, 0.09);
      p(flame, 0xc62828, 0, 3.68, 0, 0.05, 0.3, 0.05);
    }
    const h = new T.Mesh(
      new T.SphereGeometry(1, 40, 28),
      new T.MeshStandardMaterial({
        map: face(k == 1 ? "#1c2f70" : "#1c2140"),
        metalness: 0.27,
        roughness: 0.36,
      }),
    );
    h.position.set(x + 0.05 * s, y + 2.36 * s, z);
    h.scale.set(0.43 * s, 0.51 * s, 0.43 * s);
    h.rotation.y = PI / 2;
    h.castShadow = true;
    scene.add(h);
  }
  for (const [z, w, h, s, k, two] of [
    [40, 15.5, 6, 3.4, 2, 0],
    [20, 19, 8, 4.3, 1, 1],
    [0, 15.5, 6, 3.4, 3, 0],
  ]) {
    box(0, 0, z, w * 0.75, 2, w * 1.1, brick);
    const top = plinth(z, 2, w, h);
    idol(z, seat(z, top, s, two), s, k);
  }
  for (const z of [-9.2, 0, 9.2])
    for (const side of [-1, 1])
      offering(
        root,
        3.65,
        0.045,
        z + side * (z ? 2.54 : 3.26),
        z ? 0.91 : 1.14,
      );
  const ground = group(root, 4, 0, 0);
  const apron = new T.Mesh(new T.BoxGeometry(16, 0.17, 30), tiles);
  apron.position.y = -0.04;
  ground.add(apron);
  bake(root);
  return root;
}
