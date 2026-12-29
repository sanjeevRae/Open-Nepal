import * as T from "three";
import {
  G,
  V,
  box,
  rod,
  cyl,
  ball,
  group,
  bake,
  painted,
  panel,
  pi,
  random,
} from "./art";
import { local, angle } from "./street";
const wood = "#753624",
  steel = "#a3a8a0",
  ink = "#29252b",
  gold = "#ffb62d";
const stain = painted(128, 128, (c) => {
  const g = c.createRadialGradient(64, 64, 1, 64, 64, 64);
  g.addColorStop(0, "#110d10c9");
  g.addColorStop(0.48, "#1e16187e");
  g.addColorStop(1, "#2a1c1800");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
});
export const shadowPaint = new T.MeshBasicMaterial({
  map: stain,
  transparent: true,
  depthWrite: false,
});
export function foodCart(scene: T.Scene, tea: boolean, z: number) {
  const root = group(scene);
  root.position.copy(local(-9.57, z));
  root.position.y = 0.145;
  root.rotation.y = pi / 2 - angle;
  const g = group(root);
  for (const s of [-1, 1]) {
    const wheel = group(g, s * 0.78, 0.344, 0);
    cyl(wheel, ink, 0, 0, 0, 0.343, 0.103, 1, 24).rotation.x = pi / 2;
    cyl(wheel, steel, 0, 0, 0.068, 0.277, 0.04, 1, 24).rotation.x = pi / 2;
    cyl(wheel, ink, 0, 0, 0.094, 0.229, 0.019, 1, 24).rotation.x = pi / 2;
    for (let j = 0; j < 6; j++)
      box(wheel, steel, 0, 0, 0.12, 0.018, 0.485, 0.022).rotation.z =
        (pi * j) / 6;
    for (let k of [-1, 1])
      cyl(g, steel, s * 1.11, 1.39, k * 0.435, 0.031, 2.225);
  }
  box(g, tea ? "#155343" : "#95221a", 0, 0.747, 0, 2.33, 0.69, 1);
  box(g, steel, 0, 1.117, 0, 2.454, 0.076, 1.104);
  for (let i = -6; i <= 6; i++) {
    box(
      g,
      i % 2 ? "#f3dec2" : tea ? "#156451" : "#ad2817",
      i * 0.21,
      2.49,
      0,
      0.211,
      0.095,
      1.67,
    ).rotation.x = 0.154;
    box(
      g,
      i % 2 ? "#f3dec2" : tea ? "#156451" : "#ad2817",
      i * 0.21,
      2.29,
      0.808,
      0.211,
      0.144,
      0.084,
    );
  }
  const label = new T.MeshBasicMaterial({
    map: painted(512, 128, (c) => {
      c.fillStyle = tea ? "#124034" : "#8e1b11";
      c.fillRect(0, 0, 512, 128);
      c.strokeStyle = "#ffcc73";
      c.lineWidth = 5;
      c.strokeRect(5, 5, 502, 118);
      c.textAlign = "center";
      c.fillStyle = "#fff1ce";
      c.font = "700 59px Noto Sans Devanagari";
      c.fillText(tea ? "मसला चिया" : "तातो मःमः", 256, 67);
      c.font = "800 36px Barlow";
      c.fillText(tea ? "HILLTOP  CHIYA" : "DAI’S  MOMO", 256, 107);
    }),
  });
  panel(g, label, 0, 1.96, 0.467, 2.23, 0.539);
  panel(g, label, 0, 0.733, 0.505, 2, 0.499);
  for (let i = 0; i < 4; i++) {
    cyl(g, steel, -0.53, 1.233 + i * 0.138, 0.17, 0.297, 0.137);
    cyl(g, "#505355", -0.53, 1.3 + i * 0.138, 0.17, 0.304, 0.024);
  }
  cyl(g, steel, -0.53, 1.707, 0.17, 0.315, 0.072, 0.37);
  cyl(g, ink, -0.53, 1.78, 0.17, 0.07, 0.08);
  for (let j = 0; j < 6; j++)
    cyl(
      g,
      tea ? "#be703f" : j % 2 ? "#bf3722" : "#8f983b",
      j * 0.142 + 0.176,
      1.265,
      0.307,
      0.063,
      0.214,
      1.16,
    );
  for (let i = 0; i < 8; i++)
    ball(g, "!#ffe2a4", -1.035 + i * 0.295, 2.19, 0.69, 0.094, 0.119, 0.094);
  bake(g);
  panel(root, shadowPaint, 0, 0.006, 0, 4.4, 2.6).rotation.x = -pi / 2;
  const vapor = new G();
  root.add(vapor);
  const puff = new T.SpriteMaterial({
    transparent: true,
    depthWrite: false,
    opacity: 0.18,
    map: painted(64, 64, (c) => {
      let g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "#fff");
      g.addColorStop(1, "#fff0");
      c.fillStyle = g;
      c.fillRect(0, 0, 64, 64);
    }),
  });
  for (let i = 0; i < 6; i++) vapor.add(new T.Sprite(puff));
  return (clock: number, p: V) => {
    root.visible = p.distanceTo(root.position) < 105;
    if (root.visible)
      vapor.children.forEach((v, i) => {
        let t = (i / 6 + clock * 0.54) % 1;
        v.position.set(
          -0.53 + 0.08 * Math.sin(3 * clock + i),
          1.74 + t * 0.62,
          0.17 + 0.24 * t,
        );
        v.scale.setScalar(0.095 + Math.sin(pi * t) * 0.36);
      });
  };
}
export function cargo(parent: G) {
  let bag = group(parent, 0, 1.11, 0.58);
  box(bag, "#9a1512", 0, 0, 0, 0.568, 0.488, 0.49, true);
  box(bag, "#db3020", 0, 0.21, 0, 0.608, 0.112, 0.542, true);
  for (let s of [-1, 1]) box(bag, ink, s * 0.191, 0, 0.247, 0.035, 0.43, 0.02);
  box(bag, gold, 0, -0.138, 0.251, 0.513, 0.032, 0.01);
  panel(
    bag,
    new T.MeshBasicMaterial({
      map: painted(256, 120, (c) => {
        c.fillStyle = "#9a1512";
        c.fillRect(0, 0, 256, 120);
        c.fillStyle = "#ffe6ac";
        c.textAlign = "center";
        c.font = "800 68px Barlow";
        c.fillText("KHĀJA", 128, 67);
        c.font = "800 33px Barlow";
        c.fillText("EXPRESS", 128, 107);
      }),
    }),
    0,
    0.03,
    0.26,
    0.32,
    0.159,
  );
  bake(bag);
  return bag;
}
// Circular paths for pigeons above the market, with independently articulated wings.
export function flock(scene: T.Scene) {
  const r = random(95),
    root = group(scene);
  root.position.copy(local(0, -68));
  const birds = Array.from({ length: 14 }, () => {
    const bird = group(root);
    const wings = [-1, 1].map((s) => {
      const wing = group(bird);
      box(wing, "#3f3b3b", s * 0.219, 0, 0, 0.446, 0.021, 0.125).rotation.y =
        -s * 0.27;
      return wing;
    });
    return { bird, wings, seed: r() * 6 };
  });
  return (t: number, p: V) => {
    root.visible = root.position.distanceTo(p) < 190;
    if (!root.visible) return;
    birds.forEach(({ bird, wings, seed }, i) => {
      const a = seed * 0.6 + t * 0.225;
      bird.position.set(
        24 * Math.sin(a) + seed,
        15 + seed + Math.sin(2 * a),
        i - 16 + 24 * Math.cos(a),
      );
      bird.rotation.y = a - pi / 2;
      wings[0].rotation.z = 0.79 * Math.sin(t * 10 + seed);
      wings[1].rotation.z = -wings[0].rotation.z;
    });
  };
}

export function satchel(parent: T.Object3D) {
  const g = group(parent);
  box(g, "#633522", 0, 0.194, 0, 0.492, 0.372, 0.214, true);
  box(g, "#aa6234", 0, 0.258, 0.103, 0.503, 0.214, 0.052, true);
  for (const side of [-1, 1]) {
    box(g, "#512617", side * 0.144, 0.193, 0.14, 0.043, 0.336, 0.019);
    box(g, "#dfad58", side * 0.144, 0.167, 0.153, 0.069, 0.051, 0.026);
    rod(g, "#593621", [side * 0.1, 0.37, 0], [side * 0.1, 0.45, 0], 0.016);
  }
  rod(g, "#593621", [-0.1, 0.45, 0], [0.1, 0.45, 0], 0.016);
  bake(g);
  return g;
}
