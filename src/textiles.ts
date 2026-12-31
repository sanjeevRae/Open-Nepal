import * as T from "three";
import { box, painted, put, random, type G } from "./art";

// A shared weave atlas for the cloth stalls along Hakha Marg and other
// shopping streets. Model the pleats so they catch side light at dusk.
const dyes = ["#226c67", "#a13734", "#d6902d", "#354765", "#914760", "#c5a984"];
let weave: T.MeshLambertMaterial;
const bolts: T.PlaneGeometry[] = [];
function cloth(i: number) {
  if (bolts[i]) return bolts[i];
  const mesh = new T.PlaneGeometry(1, 1, 12, 4);
  const p = mesh.getAttribute("position"),
    uv = mesh.getAttribute("uv");
  for (let v = 0; v < p.count; v++) {
    const u = uv.getX(v),
      down = 1 - uv.getY(v);
    const wave = Math.sin(15 * u + i + down * 0.65);
    p.setXYZ(
      v,
      (u - 0.5) * (0.86 + down * 0.14),
      -down * (1 + wave * 0.014),
      0.026 * wave + 0.038 * Math.sin(Math.PI * down),
    );
    uv.setX(v, (i + 0.02 + 0.96 * u) / dyes.length);
  }
  mesh.computeVertexNormals();
  return (bolts[i] = mesh);
}

export function fabricRail(
  g: G,
  x: number,
  span: number,
  z: number,
  seed: number,
) {
  weave ??= new T.MeshLambertMaterial({
    side: T.DoubleSide,
    map: painted(128 * dyes.length, 384, (c) => {
      const r = random(223);
      dyes.forEach((tint, i) => {
        c.save();
        c.translate(i * 128, 0);
        c.fillStyle = tint;
        c.fillRect(0, 0, 128, 384);
        for (const y of [32, 298]) {
          c.fillStyle = "#381b2fa9";
          c.fillRect(0, y, 128, 48);
          c.fillStyle = "#edc982";
          for (const dy of [0, 6, 41, 47]) c.fillRect(0, y + dy, 128, 2);
          for (let j = 0; j < 4; j++) {
            c.save();
            c.translate(16 + 32 * j, y + 24);
            c.rotate(Math.PI / 4);
            c.fillRect(-9, -9, 18, 18);
            c.fillStyle = tint;
            c.fillRect(-5, -5, 10, 10);
            c.restore();
          }
        }
        for (let y = 0; y < 384; y += 2) {
          c.fillStyle = r() > 0.5 ? "#19060716" : "#fffaeb14";
          c.fillRect(0, y, 128, 1);
        }
        c.restore();
      });
    }),
  });
  const n = Math.min(8, Math.max(3, Math.floor(span / 0.39)));
  box(g, "#45332c", x, 2.23, z, span, 0.045, 0.046);
  for (const sign of [-1, 1])
    box(g, "#523d33", x + sign * span * 0.48, 2.23, z / 2, 0.04, 0.047, z);
  const r = random(seed);
  for (let j = 0; j < n; j++) {
    const index = (seed + j * 5) % dyes.length;
    const pos = x + span * ((j + 0.5) / n - 0.5);
    put(
      g,
      cloth(index),
      weave,
      pos,
      2.23,
      z + 0.018,
      (span / n) * 0.92,
      0.84 + r() * 0.49,
      1,
    );
  }
}
