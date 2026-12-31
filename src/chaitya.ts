import * as T from "three";
import { box, cyl, group, put, rod, ball, pi, G } from "./art";
import { texture, goldLeaf, lime, stone } from "./material";
import { frieze } from "./ornament";
let photo: T.Texture;
export async function loadHarmika() {
  photo = await new T.TextureLoader().loadAsync("./swayambhu-eye.jpg");
  photo.colorSpace = T.SRGBColorSpace;
  photo.anisotropy = 8;
}
let panel: { face: T.PlaneGeometry; eyes: T.MeshPhongMaterial } | undefined;
export function harmika() {
  if (panel) return panel;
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
  panel = { face, eyes };
  return panel;
}
// The small roadside versions reuse the saffron and gilt materials, with
// fewer radial segments and no hanging cloth or wheel bank.
const saffron = texture("dome", 1, 0.55);
saffron.offset.y = 0.45;
const wash = new T.MeshPhongMaterial({
  map: saffron,
  bumpMap: lime.map,
  bumpScale: 0.018,
  shininess: 6,
  specular: 0x100d09,
});
const gilded = new T.MeshPhongMaterial({
  map: texture("hammered"),
  shininess: 28,
  specular: 0x92612f,
});
const dome = [12, 40].map(
  (n) => new T.SphereGeometry(1, n, n / 2, 0, 2 * pi, 0, pi / 2),
);
export function crown(g: G, small = false) {
  put(g, dome[+!small], wash, 0, 2.68, 0, 6.54, 6, 6.54);
  const n = small ? 10 : 32;
  for (const [y, r, h] of [
    [2.79, 6.78, 0.23],
    [8.38, 2.64, 0.21],
    [8.57, 2.34, 0.19],
  ])
    cyl(g, gilded, 0, y, 0, r, h, 0.94, n);
  box(g, gilded, 0, 9.64, 0, 3.48, 2.16, 3.48);
  const { face, eyes } = harmika();
  for (let i = 0; i < 4; i++) {
    const f = group(g, 0, 0, 0, (i * pi) / 2);
    put(f, face, eyes, 0, 9.61, 1.752, 3.39, 2.04, 1);
    if (!small) {
      for (const side of [-1, 1])
        box(f, goldLeaf, side * 1.707, 9.63, 1.76, 0.08, 2.17, 0.13);
      frieze(f, 10.77, 1.93, 3.87, 0.26);
    }
  }
  box(g, "#852419", 0, 10.76, 0, 3.86, 0.26, 3.86);
  box(g, gilded, 0, 10.939, 0, 3.99, 0.133, 3.99);
  for (let j = 0; j < 13; j++) {
    const r = 2.23 - j * 0.144,
      y = 11.25 + j * 0.485;
    cyl(g, gilded, 0, y, 0, r, 0.512, 0.85, n);
    if (!small) cyl(g, "#925017", 0, y - 0.194, 0, r + 0.071, 0.081, 0.96, n);
  }
  cyl(g, gilded, 0, 17.52, 0, 0.66, 0.63, 2.14, n);
  cyl(g, "#89291a", 0, 17.9, 0, 1.454, 0.202, 1, n);
  cyl(g, gilded, 0, 18.24, 0, 1.56, 0.55, 0.245, n);
  cyl(g, gilded, 0, 19.22, 0, 0.315, 1.65, 0.033, n);
  if (!small) {
    for (let i = 0; i < 24; i++) {
      const f = group(g, 0, 0, 0, (i * pi) / 12);
      rod(f, "#ddaa48", [0, 18.55, 0.38], [0, 18.04, 1.545], 0.029, 1, 4);
      cyl(f, "#ab732d", 0, 17.63, 1.439, 0.021, 0.46, 1, 4);
      cyl(f, goldLeaf, 0, 17.365, 1.439, 0.092, 0.16, 0.32, 6);
    }
    ball(g, goldLeaf, 0, 18.806, 0, 0.73, 0.61, 0.73);
  }
}
export function roadsideChaitya(g: G) {
  for (let j = 0; j < 3; j++)
    cyl(
      g,
      j === 0 ? stone : lime,
      0,
      0.462 + j * 0.906,
      0,
      9 - 0.77 * j,
      0.929,
      0.975,
      16,
    );
  crown(g, true);
}

export function memorial(g: G) {
  for (let i = 0; i < 3; i++)
    box(g, stone, 0, 0.146 + i * 0.277, 0, 2 - i * 0.25, 0.287, 2 - i * 0.25);
  box(g, "#614334", 0, 1.763, 0, 1.21, 1.932, 1.21);
  for (let j = 0; j < 4; j++) {
    const f = group(g, 0, 0, 0, (j * pi) / 2);
    box(f, "#282222", 0, 1.82, 0.609, 0.876, 1.317, 0.094);
    box(f, "#82683c", 0, 1.82, 0.664, 0.738, 1.17, 0.053);
    box(f, "#4a3a29", 0, 1.82, 0.7, 0.673, 1.118, 0.025);
    for (const x of [-0.537, 0.537])
      box(f, stone, x, 1.78, 0.59, 0.157, 1.91, 0.152);
  }
  box(g, stone, 0, 2.827, 0, 1.542, 0.263, 1.542);
  cyl(g, gilded, 0, 3.663, 0, 0.794, 1.448, 0.26, 4).rotation.y = pi / 4;
  cyl(g, gilded, 0, 4.58, 0, 0.254, 0.421, 0.2, 8);
}
