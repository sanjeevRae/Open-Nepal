import { institution, boards, campusWall, medical } from "./campus";
import { elevation, contour } from "./relief";
import {
  features,
  feature,
  satellites,
  sites,
  lamp,
  monuments,
} from "./heritage";
import * as T from "three";
import { random, box, cyl, group, G, V, pi, bake } from "./art";
import { road, texture } from "./material";
import { local, courtyard, along, district, canopy, tree } from "./street";
export type Path = number[];
export async function data(k: string) {
  const r = await fetch("./map/" + k + ".bin");
  if (!r.ok || !r.body) throw Error("Map tile " + k);
  return new Response(
    r.body.pipeThrough(new DecompressionStream("gzip")),
  ).json();
}
type TileData = [Path[], Path[], Path[], Path[], number[]];
const bundles = new Map<string, Promise<Record<string, TileData>>>();
async function chunk(k: string) {
  const id = k
    .split("_")
    .map((n) => Math.floor(+n / 4))
    .join("_");
  if (!bundles.has(id)) {
    if (bundles.size >= 12) bundles.delete(bundles.keys().next().value!);
    bundles.set(
      id,
      data(id).catch((e) => {
        bundles.delete(id);
        throw e;
      }),
    );
  }
  return (await bundles.get(id)!)[k];
}
const walls = new T.MeshLambertMaterial({
  side: T.DoubleSide,
  vertexColors: true,
  map: texture("faces"),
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
  [roads, houses, rivers, parks, heights]: TileData,
  full: boolean,
) {
  const [ii, jj] = k.split("_").map(Number),
    r = random(ii * 1234 + jj + 1111);
  const poi = features.get(k) ?? [];
  let mesh = new G(),
    top = new Faces(),
    front = new Faces(),
    publicFront = new Faces(),
    asphalt = new Faces(),
    props = new G(),
    blocks: Block[] = [];
  mesh.userData.lamps = [];
  for (const [x, z, , , , , , l] of poi)
    if (l === "street_lamp") mesh.userData.lamps.push(new V(x, 0, z));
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
    ) => {
      const sections = Math.max(1, Math.ceil((end - start) / 9)),
        delta = (end - start) / sections;
      for (let i = 0; i < sections; i++) {
        const lo = start + i * delta,
          hi = lo + delta;
        f.add(
          [
            pt(s - width / 2, lo, y),
            pt(s + width / 2, lo, y),
            pt(s + width / 2, hi, y),
            pt(s - width / 2, hi, y),
          ],
          col,
        );
      }
    };
    if (w === 22) {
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
      if (along(p[0], p[2]).length() > 205) {
        if (r() < 0.48) tree(props, p[0], p[2], r);
        if (w >= 8 && len >= 20) {
          lamp(
            props,
            p[0],
            p[2],
            Math.atan2(p[2] - z - dz * 0.5, x + dx * 0.5 - p[0]),
          );
          mesh.userData.lamps.push(new V(p[0], 0, p[2]));
        }
      }
    }
  }
  for (let [j, arr] of [parks, houses].entries())
    for (let [id, poly] of arr.entries()) {
      const water = !j && poly[0] === 1;
      if (!j) poly = poly.slice(1);
      let a = poly.map((v) => v / 2),
        pts: T.Vector2[] = [];
      for (let i = 0; i < a.length; i += 2)
        pts.push(new T.Vector2(a[i], a[i + 1]));
      let bb = new T.Box2().setFromPoints(pts),
        x = (bb.min.x + bb.max.x) / 2,
        z = (bb.min.y + bb.max.y) / 2;
      if (j && Math.hypot(x - 2551.44, z + 1758.98) < 9) continue;
      const local = along(x, z);
      if (
        j &&
        (satellites.some(([a, b, r]) => Math.hypot(a - x, b - z) < r) ||
          (Math.abs(local.x) < 22 && local.z < 25 && local.z > -180) ||
          sites.some(([, a, d, r]) => Math.hypot(a - x, d - z) < r) ||
          poi.some(
            ([a, d, w, , b, , m]) =>
              (b === "temple" ||
                b === "shrine" ||
                b === "stupa" ||
                m === "stupa") &&
              Math.hypot(a - x, d - z) < Math.min(8, w * 0.45),
          ))
      )
        continue;
      if (!j && full && !water) {
        const dx = bb.max.x - bb.min.x,
          dz = bb.max.y - bb.min.y;
        const seed = random(Math.round(x * 771 + z));
        for (let i = 0; i < Math.min(60, (dx * dz) / 160); i++) {
          const X = bb.min.x + dx * seed(),
            Z = bb.min.y + dz * seed();
          if (contains(a, X, Z)) canopy(props, X, Z, seed);
        }
      }
      const school = j && full ? institution(k, x, z, contains) : undefined;
      const recorded = heights[id] / 10;
      const sacred = sites.some(
        ([, a, b, r]) => Math.hypot(a - x, b - z) < r + 20,
      );
      const stories = j
        ? recorded
          ? Math.max(1, Math.round(recorded / 3))
          : school?.[1] === "Durbar High School"
            ? 3
            : sacred
              ? 1
              : 2 + Math.floor(r() * 3)
        : 0;
      const h = j ? recorded || stories * 3.08 : -0.055;
      const col = ["#fcf7eb", "#ccc7c4", "#efe5d7", "#e5c5af"][
        Math.floor(r() * 4)
      ];
      const style = sacred ? 2 : Math.floor(r() * 4),
        u0 = 0.004 + (style % 2) * 0.5,
        v0 = 0.004 + Math.floor(style / 2) * 0.5;
      let idx = T.ShapeUtils.triangulateShape(pts, []).flat();
      if (!idx.length) continue;
      top.add(
        pts.map((p) => [p.x, h, p.y]),
        j ? "#9e9080" : water ? "#427e82" : "#748550",
        [],
        idx,
      );
      if (!j) continue;
      if (
        full &&
        bb.max.x - bb.min.x > 6 &&
        bb.max.y - bb.min.y > 6 &&
        contains(a, x, z) &&
        !sacred
      ) {
        const seed = Math.abs(Math.floor(x * 39 + z * 19));
        if (seed % 3 === 0) {
          box(props, "#9e8774", x, h + 0.94, z, 3.2, 1.88, 2.41);
          box(props, "#c8b59c", x, h + 1.94, z, 3.48, 0.16, 2.64);
          cyl(props, "#31302c", x, h + 2.73, z, 0.64, 1.48, 0.94, 8);
        } else if (seed % 3 === 1) {
          box(props, "#393c43", x, h + 0.53, z, 2.23, 0.12, 1.48).rotation.x =
            0.41;
          cyl(props, "#444344", x, h + 0.26, z, 0.1, 0.5);
        }
      }
      blocks.push({ a, x: bb.min.x, z: bb.min.y, X: bb.max.x, Z: bb.max.y });
      for (let i = 0; i < pts.length; i++) {
        let p = pts[i],
          u = pts[(i + 1) % pts.length],
          n = Math.max(1, Math.round(p.distanceTo(u) / 3.7));
        if (school && n >= 2) {
          const span = p.distanceTo(u);
          const edge = group(
            props,
            (p.x + u.x) / 2,
            0,
            (p.y + u.y) / 2,
            Math.atan2(p.y - u.y, u.x - p.x),
          );
          const historic = school[1] === "Durbar High School";
          const color = historic
            ? "#fcf6e9"
            : medical(school[0])
              ? "#157880"
              : "#8c4530";
          for (let level = 1; level <= stories; level++)
            box(
              edge,
              color,
              0,
              (h * level) / stories,
              0,
              span,
              0.19,
              historic ? 1.28 : 0.62,
            );
          if (historic)
            for (let j = 0; j <= n; j++) {
              const a = (j / n - 0.5) * span;
              box(edge, color, a, h / 2, 0, 0.55, h, 1.26);
              for (let y of [0.7, h - 0.45])
                box(edge, color, a, y, 0, 0.82, 0.68, 1.58);
            }
          if (medical(school[0]) && n >= 3) {
            box(edge, "#f0efdb", 0, h - 1.4, 0, 2.48, 2.44, 0.32);
            for (let flip of [true, false])
              box(
                edge,
                "#12726b",
                0,
                h - 1.4,
                0,
                flip ? 0.56 : 1.68,
                flip ? 1.68 : 0.56,
                0.4,
              );
          }
        }
        const bays = full ? Math.max(1, Math.round(n / 3)) : 1;
        for (let colId = 0; colId < bays; colId++) {
          const a = p.clone().lerp(u, colId / bays),
            b = p.clone().lerp(u, (colId + 1) / bays);
          for (let f = 0; f < stories; f += full ? 2 : stories) {
            const y = f ? (f * h) / stories : -0.36,
              Y = (Math.min(stories, f + 2) * h) / stories,
              v1 = v0 + (stories - f === 1 ? 0.245 : 0.492),
              u1 = u0 + 0.492;
            (school ? publicFront : front).add(
              [
                [a.x, y, a.y],
                [b.x, y, b.y],
                [b.x, full ? Y : h, b.y],
                [a.x, full ? Y : h, a.y],
              ],
              school ? "#ffffff" : col,
              school
                ? [
                    0,
                    0,
                    1,
                    0,
                    1,
                    stories - f === 1 ? 0.5 : 1,
                    0,
                    stories - f === 1 ? 0.5 : 1,
                  ]
                : [u0, v0, u1, v0, u1, v1, u0, v1],
            );
          }
        }
      }
    }
  // Keep the forest outside temple courts, roads and mapped buildings.
  if (Math.hypot(ii * 240 + 120 + 2919, jj * 240 + 120 + 1654) < 460) {
    const seed = random(ii * 357 + jj);
    for (let i = 0; i < 640; i++) {
      const x = (ii + seed()) * 240,
        z = (jj + seed()) * 240;
      const d = Math.hypot(x + 2919, z + 1654);
      if (
        d < 42 ||
        d > 260 ||
        blocks.some(
          (b) => x > b.x - 1 && x < b.X + 1 && z > b.z - 1 && z < b.Z + 1,
        )
      )
        continue;
      if (
        roads.some(([w, a, b, c, d]) => {
          const dx = c - a,
            dz = d - b;
          const t = Math.max(
            0,
            Math.min(
              1,
              ((2 * x - a) * dx + (2 * z - b) * dz) / (dx * dx + dz * dz || 1),
            ),
          );
          return (
            (2 * x - a - t * dx) ** 2 + (2 * z - b - t * dz) ** 2 < (w + 4) ** 2
          );
        })
      )
        continue;
      canopy(props, x, z, seed);
    }
  }
  if (full) for (const p of poi) feature(props, p);
  if (full) boards(props, k);
  publicFront.build(mesh, campusWall, true);
  asphalt.build(mesh, road);
  top.build(mesh, base, full);
  front.build(mesh, full ? walls : base, full);
  if (props.children.length) mesh.add(bake(props));
  mesh.traverse((o) => {
    if (o instanceof T.Mesh) contour(o);
  });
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
  ...sites.map(([name, x, z]): [string, number, number] => [name, x, z]),
  ["Kirtipur", -4117, 2586],
  ["Budhanilkantha", 4175, -8656],
  ["Bhaktapur", 10620, 2975],
  ["Madhyapur Thimi", 6760, 1940],
  ["Godawari", 6050, 11350],
  ["Tokha", -310, -6470],
  ["Thankot", -9450, 1720],
  ["Sankhu", 14029, -3114],
];
export function environment(scene: T.Scene) {
  scene.background = new T.Color("#a9d8f6");
  scene.fog = new T.FogExp2("#decdbd", 0.005);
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
  const mist = { value: scene.fog.color };
  sky.material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
 float disc=dot(normalize(vSunDir),normalize(vec3(.32,.29,-.81)));
 float haze = pow(max(0.,disc),6.);
 outgoingLight=mix(outgoingLight,vec3(1.,.65,.33),haze*.46)+vec3(1.,.74,.41)*pow(max(0.,disc),96.)*.92+vec3(4.,3.,2.)*pow(max(0.,disc),2000.);
 #include <opaque_fragment>`,
    );
    shader.vertexShader =
      "varying vec3 vSunDir;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n vSunDir=mat3(modelMatrix)*position;",
      );
    shader.uniforms.mist = mist;
    shader.fragmentShader =
      "uniform vec3 mist;varying vec3 vSunDir;\n" +
      shader.fragmentShader.replace(
        "#include <colorspace_fragment>",
        `
     #include <colorspace_fragment>
     gl_FragColor.rgb=mix(linearToOutputTexel(vec4(mist,1.)).rgb,gl_FragColor.rgb,smoothstep(-.04,.16,normalize(vSunDir).y+.5));`,
      );
  };
  sky.renderOrder = -100;
  sky.rotation.y = 0.24;
  scene.add(sky);
  const sun = new T.DirectionalLight("#ffdcaa", 3.6);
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
  const fill = new T.HemisphereLight("#ebefff", "#ddc1b2", 1.48);
  scene.add(sun, sun.target, fill);
  const bulbs = Array.from({ length: 5 }, () => {
    const light = new T.PointLight("#ffb565", 0, 22, 1.7);
    light.visible = false;
    scene.add(light);
    return light;
  });

  let night = false;
  const field = new T.Mesh(
    new T.PlaneGeometry(1200, 1200, 120, 120),
    new T.MeshLambertMaterial({ map: texture("stone", 200), color: "#b1a98a" }),
  );
  field.rotation.x = -pi / 2;
  field.receiveShadow = true;
  scene.add(field);
  field.castShadow = false;
  let shrine = courtyard(scene);
  let start = district();
  start.userData.lamps = [];
  for (let i = -1; i < 8; i++)
    for (let sign of [-1, 1])
      start.userData.lamps.push(local(sign * 6, -i * 27 - 7));
  scene.add(start);
  const show = monuments(scene);
  shrine.position.y = elevation(shrine.position.x, shrine.position.z);
  let tower = group(scene, -798, elevation(-798, -67), -67);
  cyl(tower, "#fff6de", 0, 32, 0, 7, 64, 0.62, 32);
  for (let i = 1; i <= 12; i++)
    cyl(tower, "#c6b59a", 0, i * 5.3, 0, 7.25 - i * 0.201, 0.4, 1, 32);
  cyl(tower, "white", 0, 65, 0, 6, 3);
  cyl(tower, "#ffb325", 0, 70, 0, 5, 8, 0.04);
  bake(tower);
  return (p: V, evening: boolean) => {
    if (night !== evening) {
      night = evening;
      bulbs.forEach((l) => (l.visible = night));
      sun.intensity = night ? 0.42 : 3.6;
      fill.intensity = night ? 0.61 : 1.48;
      fill.color.set(night ? "#a3baff" : "#ebefff");
      sky.material.color.set(night ? "#6876a0" : "#ffffff");
      (scene.fog as T.FogExp2).color.set(night ? "#625572" : "#decdbd");
      if (!night) bulbs.forEach((l) => (l.intensity = 0));
    }
    if (night) {
      const positions: V[] = [];
      for (let o of scene.children)
        if (o.userData.lamps) positions.push(...o.userData.lamps);
      positions.sort((a, b) => a.distanceToSquared(p) - b.distanceToSquared(p));
      bulbs.forEach((l, i) => {
        const q = positions[i];
        l.intensity = q && q.distanceTo(p) < 72 ? 124 : 0;
        if (q) l.position.copy(q).setY(elevation(q.x, q.z) + 7);
      });
    }
    show(p);
    sky.position.set(p.x, 343 + elevation(p.x, p.z), p.z);
    let x = Math.floor(p.x / 60) * 60,
      z = Math.floor(p.z / 60) * 60;
    if (
      field.position.x !== x ||
      field.position.z !== z ||
      !field.userData.ready
    ) {
      field.userData.ready = true;
      field.position.set(x, -0.26, z);
      const a = field.geometry.attributes.position;
      for (let i = 0; i < a.count; i++)
        a.setZ(i, elevation(x + a.getX(i), z - a.getY(i)));
      a.needsUpdate = true;
      field.geometry.computeBoundingSphere();
    }
    sun.target.position.copy(p).setY(elevation(p.x, p.z));
    sun.position.set(p.x + 32, elevation(p.x, p.z) + 29, p.z - 81);
    shrine.visible = shrine.position.distanceTo(p) < 395;
    start.visible = start.position.distanceTo(p) < 430;
  };
}
export class World {
  loaded = new Map<string, ReturnType<typeof tile>>();
  pending = new Set<string>();
  want = new Map<string, boolean>();
  cache = new Map<string, TileData>();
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
          (this.cache.has(k) ? Promise.resolve(this.cache.get(k)!) : chunk(k))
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
        if (m instanceof T.Mesh) {
          m.geometry.dispose();
          if (m.material.userData.disposable) {
            m.material.map.dispose();
            m.material.dispose();
          }
        }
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
    if (
      q.z < 27 &&
      q.z > -181 &&
      Math.abs(q.x) > 11.8 &&
      Math.abs(q.x) < 23.5
    ) {
      if (q.x > 0 && q.z < -8 && q.z > -54)
        return Math.hypot(q.x - 20, q.z + 34) < 7.4;
      if (q.x < 0 && q.z < -43 && q.z > -77)
        return Math.max(Math.abs(q.x + 16), Math.abs(q.z + 59)) < 6;
      return true;
    }
    if (
      satellites.some(([a, b, r]) => Math.hypot(a - x, b - z) < r) ||
      Math.hypot(x + 798, z + 67) < 7 ||
      Math.hypot(x - 2551.44, z + 1758.98) < 8.1 ||
      sites.some(([, a, b, r]) => Math.hypot(x - a, z - b) < r)
    )
      return true;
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
