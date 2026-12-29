// Adapted from the supplied 3d_nepali_buildings_showcase_generator.html.
// Use the game's primitive cache and static batching instead of the showcase renderer.
import * as T from "three";
import { G, group, box, cyl, ball, painted, pi, random } from "./art";
import { lime, stone } from "./material";

const wood = "#3b2314",
  warm = "#6c4025",
  pane = "#1b1412",
  brass = "#d9a134";
function relief(roof: boolean) {
  const rnd = random(roof ? 442 : 772);
  const tex = painted(512, 512, (c) => {
    c.fillStyle = roof ? "#3b241c" : "#783e30";
    c.fillRect(0, 0, 512, 512);
    const rows = roof ? 12 : 16,
      cols = roof ? 10 : 6,
      w = 512 / cols,
      h = 512 / rows;
    for (let j = 0; j < rows; j++)
      for (let i = -1; i < cols; i++) {
        const x = i * w + (!roof && j % 2 ? w / 2 : 0),
          y = j * h,
          v = 78 + rnd() * 34;
        c.fillStyle = roof
          ? "rgb(" + [v + 18, v - 18, v - 28] + ")"
          : "rgb(" + [145 + rnd() * 45, 55 + rnd() * 25, 36 + rnd() * 18] + ")";
        c.fillRect(x + 1, y + 1, w - 2, h - 2);
        c.fillStyle = roof ? "#1b0e0b77" : "#351b172e";
        c.fillRect(x + 1, y + h - 4, w - 2, 3);
        c.fillStyle = "#fff4d92e";
        c.fillRect(x + 1, y + 1, roof ? 4 : w - 2, roof ? h - 4 : 1);
      }
    for (let i = 0; i < 18000; i++) {
      c.fillStyle = i % 2 ? "#fff5e41a" : "#21181525";
      c.fillRect(rnd() * 512, rnd() * 512, 2, 2);
    }
  });
  tex.repeat.set(roof ? 4 : 3, roof ? 1 : 3);
  return new T.MeshLambertMaterial({ map: tex });
}
export const masonry = relief(false),
  tile = relief(true);
const ochre = new T.MeshLambertMaterial({ map: lime.map, color: 0xc66939 });
const slate = new T.MeshLambertMaterial({ map: tile.map, color: 0x82b9da });
function roof(
  g: G,
  y: number,
  w: number,
  d: number,
  height: number,
  overhang: number,
  hill = false,
) {
  const hw = w / 2 + overhang,
    hd = d / 2 + overhang;
  const cap = cyl(
    g,
    hill ? slate : tile,
    0,
    y + height / 2,
    0,
    hw * Math.SQRT2,
    height,
    (w * 0.21) / hw,
    4,
  );
  // Rotate the square before applying nonuniform depth.
  cap.rotation.y = pi / 4;
  const pivot = group(g);
  pivot.scale.z = hd / hw;
  pivot.add(cap);
  box(g, wood, 0, y + 0.04, 0, 2.02 * hw, 0.14, 2.02 * hd);
  box(
    g,
    hill ? "#263844" : "#a65132",
    0,
    y + height,
    0,
    w * 0.43,
    0.115,
    (w * 0.43 * hd) / hw,
  );
  if (hill) return;
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      const x = i * hw,
        z = j * hd;
      const tip = cyl(g, wood, x, y + 0.18, z, 0.14, 0.55, 0.01, 4);
      tip.rotation.set(0.55 * j, 0, -0.55 * i);
      cyl(g, brass, x * 0.96, y - 0.14, z * 0.96, 0.015, 0.25, 1, 5);
      cyl(g, brass, x * 0.96, y - 0.28, z * 0.96, 0.09, 0.18, 0.16, 8);
    }
}
function windowFrame(
  g: G,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  sajhya = false,
) {
  box(g, wood, x, y, z, w + 0.28, h + 0.28, 0.18);
  box(g, pane, x, y, z + 0.01, w, h, 0.2);
  const cols = sajhya ? 5 : 3;
  for (let i = 1; i < cols; i++)
    box(g, warm, x + w * (i / cols - 0.5), y, z + 0.13, 0.05, h, 0.045);
  for (const s of [-1, 1]) {
    box(g, warm, x, y + (s * h) / 6, z + 0.13, w, 0.05, 0.045);
    if (sajhya)
      box(g, wood, x, y + s * (h / 2 + 0.17), z + 0.12, w + 0.55, 0.15, 0.41);
  }
}
export function newari(g: G) {
  box(g, stone, 0, 0.175, 0, 6.7, 0.35, 4.9);
  box(g, masonry, 0, 3.65, 0, 6.4, 6.6, 4.6);
  box(g, pane, 0, 1.4, 2.22, 5.6, 2.1, 0.25);
  for (let i = -2; i <= 2; i++) {
    box(g, wood, i * 1.25, 1.45, 2.42, 0.18, 2.25, 0.24);
    box(g, warm, i * 1.25, 2.35, 2.43, 0.35, 0.18, 0.27);
  }
  box(g, wood, 0, 2.55, 2.38, 6.5, 0.22, 0.38);
  box(g, wood, 0, 4.75, 2.62, 6.6, 0.16, 0.72);
  box(g, warm, 0, 5.1, 2.92, 6.6, 0.55, 0.1);
  windowFrame(g, 0, 3.65, 2.32, 2.5, 1.25, true);
  for (const s of [-1, 1]) {
    windowFrame(g, s * 2.15, 3.65, 2.32, 0.85, 1);
    const side = group(g, s * 3.2, 0, 0, (s * pi) / 2);
    windowFrame(side, 0, 3.65, 0.02, 1.7, 1);
  }
  for (const x of [-1.7, 0, 1.7]) windowFrame(g, x, 5.93, 2.32, 0.95, 0.91);
  for (let i = -5; i <= 5; i++)
    ball(
      g,
      i % 2 ? "#eab308" : "#f59e0b",
      i * 0.52,
      6.72 - Math.abs(i % 2) * 0.08,
      2.62,
      0.22,
      0.22,
      0.22,
      true,
    );
  roof(g, 6.95, 6.8, 4.8, 1.65, 0.74);
}
export function hillHouse(g: G) {
  box(g, stone, 0, 0.25, 0.25, 6.6, 0.5, 5.1);
  box(g, stone, 0, 0.125, 2.92, 1.5, 0.25, 0.65);
  box(g, lime, 0, 1.5, 0, 6, 2, 4.2);
  box(g, ochre, 0, 3.5, 0, 6, 2, 4.2);
  for (const x of [-2.5, -0.9, 0.9, 2.5])
    cyl(g, wood, x, 1.55, 2.58, 0.12, 2.1, 0.92, 8);
  box(g, wood, 0, 2.6, 2.58, 6.2, 0.16, 0.18);
  box(g, wood, 0, 1.38, 2.14, 1.05, 1.75, 0.14);
  for (const x of [-1.75, 1.75]) {
    windowFrame(g, x, 1.72, 2.12, 0.75, 0.78);
    windowFrame(g, x, 3.55, 2.12, 0.8, 0.85);
  }
  roof(g, 4.45, 6.3, 4.6, 1.55, 1.15, true);
}
export function triplePagoda(g: G) {
  for (const [w, h, y] of [
    [9.2, 0.48, 0.24],
    [7.8, 0.46, 0.71],
    [6.4, 0.44, 1.16],
  ])
    box(g, masonry, 0, y, 0, w, h, w);
  for (let i = 0; i < 8; i++)
    box(g, stone, 0, (i + 0.5) * 0.173, 5 - i * 0.27, 2.2, 0.18, 0.29);
  for (const [i, [w, y, height, rise, overhang]] of [
    [4.8, 4.25, 3, 1.45, 1.35],
    [3.5, 7.12, 2.15, 1.25, 1.15],
    [2.35, 9.45, 1.65, 1.1, 0.95],
  ].entries()) {
    box(g, masonry, 0, y - height / 2, 0, w, height, w);
    roof(g, y, w, w, rise, overhang);
    for (let j = 0; j < 4; j++) {
      const wall = group(g, 0, 0, 0, (j * pi) / 2);
      for (let k = 0; k < 5 - i; k++)
        box(
          wall,
          wood,
          (k / (4 - i) - 0.5) * (w - 0.7),
          y - 0.48,
          w / 2 + 0.42,
          0.12,
          1.35,
          0.16,
        ).rotation.x = 0.68;
      if (i || j)
        windowFrame(
          wall,
          0,
          y - height * 0.56,
          w / 2 + 0.02,
          0.91,
          i ? 0.68 : 1,
        );
    }
  }
  box(g, wood, 0, 2.55, 2.42, 1.7, 2.35, 0.24);
  box(g, pane, 0, 2.45, 2.44, 1.25, 2, 0.26);
  cyl(g, brass, 0, 3.78, 2.58, 1, 0.17, 0.94, 3).rotation.x = pi / 2;
  cyl(g, brass, 0, 10.62, 0, 0.6, 0.28, 0.75);
  ball(g, brass, 0, 10.97, 0, 0.72, 0.51, 0.72);
  ball(g, brass, 0, 11.39, 0, 0.52, 0.52, 0.52);
  cyl(g, brass, 0, 12.1, 0, 0.16, 1.35, 0.02, 10);
}
