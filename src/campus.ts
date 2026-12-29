import * as T from "three";
import { G, V, box, group, painted, panel } from "./art";
import type { MapView } from "./map";

export type Campus = [
  kind: string,
  name: string,
  x: number,
  z: number,
  outline: number[],
];
export const facilities: Campus[] = [];
const byTile = new Map<string, Campus[]>();
const signs = new Map<
  string,
  { campus: Campus; yaw: number; x: number; z: number }[]
>();
function add<A>(lookup: Map<string, A[]>, key: string, value: A) {
  if (!lookup.has(key)) lookup.set(key, []);
  lookup.get(key)!.push(value);
}
export function registerFacilities(rows: Campus[], map: MapView) {
  for (const row of rows) {
    const [, name, x, z, a] = row;
    const xs = [x],
      zs = [z];
    for (let i = 0; i < a.length; i += 2) {
      xs.push(a[i] / 2);
      zs.push(a[i + 1] / 2);
    }
    for (
      let i = Math.floor(Math.min(...xs) / 240);
      i <= Math.floor(Math.max(...xs) / 240);
      i++
    )
      for (
        let j = Math.floor(Math.min(...zs) / 240);
        j <= Math.floor(Math.max(...zs) / 240);
        j++
      )
        add(byTile, i + "_" + j, row);
    if (!name) continue;
    facilities.push(row);
    // Estimate a roadside sign position. This does not assert the location of a surveyed entrance.
    const { p, link } = map.near(new V(x, 0, z));
    const dir = link.angle;
    const side =
      (x - p.x) * Math.cos(dir) + (z - p.z) * Math.sin(dir) < 0 ? -1 : 1;
    const off = side * (link.w / 2 + 1.1);
    const X = p.x + Math.cos(dir) * off,
      Z = p.z + Math.sin(dir) * off;
    add(signs, Math.floor(X / 240) + "_" + Math.floor(Z / 240), {
      campus: row,
      x: X,
      z: Z,
      yaw: -dir - (side * Math.PI) / 2,
    });
  }
}
export function institution(
  k: string,
  x: number,
  z: number,
  contains: (a: number[], x: number, z: number) => boolean,
) {
  return byTile
    .get(k)
    ?.find(([, , a, b, poly]) =>
      poly.length ? contains(poly, x * 2, z * 2) : Math.hypot(a - x, b - z) < 9,
    );
}
export const medical = (k: string) => k === "hospital" || k === "clinic";
export const campusWall = new T.MeshLambertMaterial({
  side: T.DoubleSide,
  vertexColors: true,
  map: painted(768, 512, (c) => {
    const gradient = c.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, "#645e57");
    gradient.addColorStop(0.17, "#b9b3a8");
    gradient.addColorStop(0.68, "#ebe8e1");
    gradient.addColorStop(1, "#cec8bf");
    for (let f = 0; f < 2; f++) {
      c.save();
      c.translate(0, f * 256);
      c.fillStyle = gradient;
      c.fillRect(0, 0, 768, 256);
      for (let i = 0; i < 4; i++) {
        let x = 12 + i * 192;
        c.fillStyle = "#746e61";
        c.fillRect(x, 39, 165, 150);
        c.fillStyle = "#1d2930";
        c.fillRect(x + 2, 42, 161, 144);
        for (let j = 0; j < 3; j++) {
          c.fillStyle = (j + i + f) % 4 ? "#506771" : "#23303b";
          c.fillRect(x + 6 + j * 52, 48, 47, 132);
          c.fillStyle = "#9eabb1";
          c.fillRect(x + 6 + j * 52, 48, 47, 31);
          c.fillStyle = "#242d33";
          c.fillRect(x + 4, 79, 156, 5);
        }
        c.fillStyle = "#f3ebda";
        c.fillRect(x - 5, 187, 176, 7);
      }
      c.fillStyle = "#36414a";
      c.fillRect(0, 239, 768, 17);
      c.restore();
    }
  }),
});
export function boards(g: G, k: string) {
  for (const {
    campus: [kind, name],
    x,
    z,
    yaw,
  } of signs.get(k) ?? []) {
    const q = group(g, x, 0, z, yaw);
    q.scale.set(0.76, 0.86, 0.76);
    const mat = new T.MeshBasicMaterial({
      map: painted(512, 128, (c) => {
        c.fillStyle = medical(kind) ? "#006665" : "#183757";
        c.fillRect(0, 0, 512, 128);
        c.strokeStyle = "#e8debb";
        c.lineWidth = 3;
        c.strokeRect(5, 5, 502, 118);
        c.textAlign = "center";
        c.fillStyle = "#ffd787";
        c.font = "800 28px Barlow";
        c.fillText(kind.toUpperCase(), 256, 41);
        c.font = "700 43px Barlow, Noto Sans Devanagari";
        c.fillStyle = "#ffffff";
        c.fillText(name, 256, 95, 480);
      }),
    });
    mat.userData.disposable = true;
    for (let side of [-1, 1])
      box(q, "#424548", side * 1.74, 1.62, 0, 0.08, 3.25, 0.08);
    box(q, "#273033", 0, 3.06, 0, 4.34, 1.14, 0.13);
    panel(q, mat, 0, 3.06, 0.08, 4.27, 1.08);
  }
}
