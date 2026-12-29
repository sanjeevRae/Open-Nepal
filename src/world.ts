import * as T from "three";
import { painted, random, box, cyl, ball, group, G, V, pi, bake } from "./art";
import { road, texture } from "./material";
import { courtyard, along, district, tree, stupa, pagoda } from "./street";
export type Path = number[];
export async function data(k: string) {
  const r = await fetch("./map/" + k + ".bin");
  if (!r.ok || !r.body) throw Error("Map tile " + k);
  return new Response(
    r.body.pipeThrough(new DecompressionStream("gzip")),
  ).json();
}
const rng = random(399);
const walls = new T.MeshLambertMaterial({
  side: T.DoubleSide,
  vertexColors: true,
  map: painted(256, 256, (c) => {
    c.fillStyle = "#fffcf8";
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 26; i++)
      for (let j = 0; j < 6; j++) {
        c.fillStyle = "rgba(60,13,0," + rng() * 0.14 + ")";
        c.fillRect(j * 52 - (i % 2) * 26, i * 10, 50, 9);
      }
    c.fillStyle = "#977d75";
    c.fillRect(0, 0, 256, 15);
    c.fillStyle = "white";
    c.fillRect(0, 0, 256, 9);
    c.fillStyle = "#594b46";
    c.fillRect(48, 46, 160, 147);
    c.fillStyle = "#263c52";
    c.fillRect(55, 54, 146, 130);
    c.fillStyle = "#547289";
    c.fillRect(62, 60, 59, 118);
    c.fillRect(132, 60, 60, 118);
    c.fillStyle = "white";
    c.fillRect(40, 190, 175, 8);
    c.fillRect(34, 38, 188, 6);
  }),
});
const base = new T.MeshLambertMaterial({
  vertexColors: true,
  side: T.DoubleSide,
});
class Faces {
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
      this.c.push(t.r, t.g, t.b);
      if (!uv.length) this.u.push(x / 8, z / 8);
    }
    if (uv.length) this.u.push(...uv);
    for (let i of idx) this.i.push(off + i);
  }
  build(root: G, mt: T.Material, shadow = false) {
    if (!this.i.length) return;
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
type Block = { a: number[]; x: number; z: number; X: number; Z: number };
function tile(
  k: string,
  [roads, houses, rivers, parks]: Path[][],
  full: boolean,
) {
  const [ii, jj] = k.split("_").map(Number),
    r = random(ii * 1234 + jj + 1111);
  let mesh = new G(),
    top = new Faces(),
    front = new Faces(),
    asphalt = new Faces(),
    props = new G(),
    blocks: Block[] = [];
  for (let [w, a, b, c, d] of [...rivers, ...roads]) {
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
    const strip = (
      s: number,
      width: number,
      y: number,
      col: string,
      f = top,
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
    if (w == 22) {
      strip(0, w, -0.025, "#528995", top, -3, len + 3);
      continue;
    }
    strip(0, w, 0.002, "white", asphalt, -w * 0.12, len + w * 0.12);
    if (!full) continue;
    if (w >= 7) {
      for (let s of [-1, 1]) {
        strip(s * (w / 2 - 0.48), 0.134, 0.024, "#f3ecce");
        if (w >= 12)
          for (let i = 0; i < len; i += 7)
            strip(
              (s * w) / 4,
              0.145,
              0.026,
              "#fff4d9",
              top,
              i,
              Math.min(i + 3.18, len),
            );
      }
      strip(0, 0.183, 0.026, "#ffc347");
    }
    if (w >= 7 && len > 14) {
      let p = pt((r() < 0.5 ? -1 : 1) * (w / 2 + 2.1), len / 2, 0);
      if (along(p[0], p[2]).length() > 200) tree(props, p[0], p[2], r);
    }
  }
  for (let [j, arr] of [parks, houses].entries())
    for (let poly of arr) {
      let a = poly.map((v) => v / 2),
        pts: T.Vector2[] = [];
      for (let i = 0; i < a.length; i += 2)
        pts.push(new T.Vector2(a[i], a[i + 1]));
      let bb = new T.Box2().setFromPoints(pts),
        x = (bb.min.x + bb.max.x) / 2,
        z = (bb.min.y + bb.max.y) / 2;
      if (j && Math.hypot(x - 2551.44, z + 1758.98) < 9) continue;
      if (!j && full) {
        for (let i = 0; i < 6; i++)
          tree(props, x + r() * 24 - 12, z + r() * 24 - 12, r);
      }
      const stories = j ? 2 + Math.floor(r() * 3.35) : 0,
        h = j ? stories * 3.08 : -0.055;
      const col = [
        "#ee9b72",
        "#ffdda7",
        "#a9d8d1",
        "#efd8bd",
        "#c66850",
        "#eeba87",
        "#c5b3a6",
        "#f5eded",
      ][Math.floor(r() * 8)];
      let idx = T.ShapeUtils.triangulateShape(pts, []).flat();
      if (!idx.length) continue;
      top.add(
        pts.map((p) => [p.x, h, p.y]),
        j ? "#bfa991" : "#83ac54",
        [],
        idx,
      );
      if (!j) continue;
      blocks.push({ a, x: bb.min.x, z: bb.min.y, X: bb.max.x, Z: bb.max.y });
      for (let i = 0; i < pts.length; i++) {
        let p = pts[i],
          u = pts[(i + 1) % pts.length],
          n = Math.max(1, Math.round(p.distanceTo(u) / 3.7));
        front.add(
          [
            [p.x, -0.2, p.y],
            [u.x, -0.2, u.y],
            [u.x, h, u.y],
            [p.x, h, p.y],
          ],
          col,
          [0, 0, n, 0, n, stories, 0, stories],
        );
      }
    }
  asphalt.build(mesh, road);
  top.build(mesh, base, full);
  front.build(mesh, full ? walls : base, full);
  if (props.children.length) mesh.add(bake(props));
  return { mesh, blocks, full };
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
  ["Patan Durbar Square", 480, 3020],
  ["Dharahara", -780, 0],
  ["Ratna Park", -500, -720],
  ["Baneshwor", 1950, 1240],
];
export function environment(scene: T.Scene) {
  scene.background = new T.Color("#a9d8f6");
  scene.fog = new T.FogExp2("#efdac2", 0.0064);
  let sky = new T.Mesh(
    new T.CylinderGeometry(660, 660, 830, 96, 1, true),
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
  sky.material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
 float disc=dot(normalize(vSunDir),normalize(vec3(.34,.43,-.74)));
 float haze = pow(max(0.,disc),6.);
 outgoingLight=mix(outgoingLight,vec3(1.,.65,.33),haze*.54)+vec3(1.,.74,.41)*pow(max(0.,disc),96.)*.72;
 #include <opaque_fragment>`,
    );
    shader.vertexShader =
      "varying vec3 vSunDir;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n vSunDir=mat3(modelMatrix)*position;",
      );
    shader.fragmentShader = "varying vec3 vSunDir;\n" + shader.fragmentShader;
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
  sun.shadow.normalBias = 0.041;
  sun.shadow.bias = -0.00021;
  scene.add(sun, sun.target, new T.HemisphereLight("#ebefff", "#ddc1b2", 1.31));
  const field = new T.Mesh(
    new T.PlaneGeometry(1200, 1200, 48, 48),
    new T.MeshLambertMaterial({ map: texture("stone", 200), color: "#e2d2be" }),
  );
  field.rotation.x = -pi / 2;
  field.receiveShadow = true;
  scene.add(field);
  field.castShadow = false;
  let shrine = courtyard(scene);
  let start = district();
  scene.add(start);
  let hill = group(scene, -2918, 0, -1650);
  ball(hill, "#55793b", 0, -16, 0, 295, 187, 295);
  stupa(group(hill, 0, 76, 0)).scale.setScalar(2.26);
  bake(hill);
  let square = group(scene, 477, 0, 3024);
  for (let x of [-28, 0, 28]) pagoda(group(square, x, 0, 0));
  bake(square);
  let tower = group(scene, -798, 0, -67);
  cyl(tower, "#fff6de", 0, 32, 0, 7, 64, 0.62, 32);
  for (let i = 1; i <= 12; i++)
    cyl(tower, "#c6b59a", 0, i * 5.3, 0, 7.25 - i * 0.201, 0.4, 1, 32);
  cyl(tower, "white", 0, 65, 0, 6, 3);
  cyl(tower, "#ffb325", 0, 70, 0, 5, 8, 0.04);
  bake(tower);
  return (p: V) => {
    sky.position.set(p.x, 343, p.z);
    field.position.set(
      Math.floor(p.x / 60) * 60,
      -0.09,
      Math.floor(p.z / 60) * 60,
    );
    sun.target.position.copy(p);
    sun.position.set(p.x + 34, 43, p.z - 74);
    shrine.visible = shrine.position.distanceTo(p) < 395;
    start.visible = start.position.distanceTo(p) < 430;
  };
}
export class World {
  loaded = new Map<string, ReturnType<typeof tile>>();
  pending = new Set<string>();
  want = new Map<string, boolean>();
  cache = new Map<string, Path[][]>();
  constructor(
    public scene: T.Scene,
    public keys: Set<string>,
  ) {}
  update(p: V, low: boolean) {
    let next = new Map<string, boolean>(),
      a = Math.floor(p.x / 240),
      b = Math.floor(p.z / 240);
    for (let radius = 0; radius <= (low ? 1 : 2); radius++)
      for (let i = -radius; i <= radius; i++)
        for (let j = -radius; j <= radius; j++) {
          let k = a + i + "_" + (b + j);
          if (!this.keys.has(k) || next.has(k)) continue;
          let near = radius <= 1;
          next.set(k, near);
          if (this.loaded.get(k)?.full === near || this.pending.has(k))
            continue;
          this.pending.add(k);
          (this.cache.has(k) ? Promise.resolve(this.cache.get(k)) : data(k))
            .then((d) => {
              this.cache.set(k, d);
              if (this.cache.size > 54)
                this.cache.delete(this.cache.keys().next().value!);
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
      this.scene.remove(old.mesh);
      old.mesh.traverse((m) => {
        if (m instanceof T.Mesh) m.geometry.dispose();
      });
      this.loaded.delete(k);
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
      this.scene.add(item.mesh);
      break;
    }
  }
  blocked(x: number, z: number) {
    let q = along(x, z);
    if (q.z < 27 && q.z > -181 && Math.abs(q.x) > 11.8 && Math.abs(q.x) < 23.5)
      return true;
    if (
      Math.hypot(x + 798, z + 67) < 7 ||
      (Math.abs(z - 3024) < 5 &&
        Math.abs(x - 477) < 33 &&
        Math.abs(x - 477 - Math.round((x - 477) / 28) * 28) < 5)
    )
      return true;
    if (Math.hypot(x - 2551.44, z + 1758.98) < 8.1) return true;
    if (Math.hypot(x + 2918, z + 1650) < 142) return true;
    for (let { blocks, full } of this.loaded.values())
      if (full)
        for (let b of blocks)
          if (
            x >= b.x &&
            x <= b.X &&
            z >= b.z &&
            z <= b.Z &&
            contains(b.a, x, z)
          )
            return true;
    return false;
  }
}
