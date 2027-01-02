import { elevation as ground } from "./relief";
import { onPath, precinctHit } from "./precinct";
import { finishBridge } from "./bridgeFinish";
import { arcade, gardenPaths } from "./palace";
import { addLenses, registerHead } from "./signals";
import { distantGeometry } from "./meshIslands";
import { castTemplate } from "./castModels";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { sizes, places, pondSite, type Place } from "./neighborhoods";

// Match the map cell size. The largest supplemental model streams at
// 118 m, so even with retention the nine neighbouring cells are enough.
const roadside = new Map<number, Place[]>();
const cell = (x: number, z: number) => x * 65536 + z;
export function registerFixtures(rows: [string, number, number, number][]) {
  roadside.clear();
  for (const [id, x, z, yaw] of rows) {
    if (onPath(x, z) || precinctHit(x, z, 0.55)) continue;
    const [height, width, depth, lift = 0] = sizes[id];
    const k = cell(Math.floor(x / 240), Math.floor(z / 240));
    let list = roadside.get(k);
    if (!list) roadside.set(k, (list = []));
    list.push({
      id,
      x,
      z,
      yaw,
      height,
      width,
      depth,
      lift,
      range: id === "signal" ? 118 : 98,
    });
    if (id === "signal") registerHead(x, z, yaw);
  }
  for (const p of places) if (p.id === "signal") registerHead(p.x, p.z, p.yaw);
}
function* localPlaces(x: number, z: number) {
  yield* places;
  const a = Math.floor(x / 240),
    b = Math.floor(z / 240);
  for (let i = a - 1; i <= a + 1; i++)
    for (let j = b - 1; j <= b + 1; j++) {
      const list = roadside.get(cell(i, j));
      if (list) yield* list;
    }
}
// Keep procedural trees and lamps clear even before GLBs have streamed in.
// Fetch once per world cell, not once per candidate tree or road vertex.
export function fixtureClearance(x: number, z: number) {
  const nearby = [...localPlaces(x, z)].filter(
    (p) =>
      Math.abs(p.x - x) < 155 &&
      Math.abs(p.z - z) < 155 &&
      [
        "lamp",
        "pole",
        "heritage-lamp",
        "signal",
        "divider",
        "booth-a",
        "booth-b",
        "tree",
        "shelter",
        "stop-blue",
        "stop-green",
      ].includes(p.id),
  );
  return (px: number, pz: number) =>
    nearby.some(
      (p) =>
        (p.x - px) ** 2 + (p.z - pz) ** 2 <
        (p.id === "lamp" || p.id === "pole" ? 3.5 : 5.3) ** 2,
    );
}
const active = new Map<Place, T.Group>();
const replacements = new Set<string>();
const fallback = new Map<Place, T.Mesh>();
export const hasReplacement = (name: string) => replacements.has(name);

// World tiles own these low-detail stand-ins, including geometry disposal.
const plaster = new T.MeshLambertMaterial({ color: 0xb69982 });
export function lotFallback(root: T.Group, place: Place, walls: T.Material) {
  const { width, height, depth, x, z, yaw } = place;
  const geo = new T.BoxGeometry(width, height, depth);
  // Keep windows and doors at street scale while the GLB decodes, and
  // beyond its streaming radius. Use the same atlas as adjacent buildings.
  const { uv, normal } = geo.attributes;
  const style = Math.abs(Math.round(x * 3 + z * 7)) % 32;
  const u0 = (style + (place.id.startsWith("house-") ? 32 : 0)) * 256 + 1;
  const floors = Math.max(1, Math.round(height / 3.2));
  for (let i = 0; i < uv.count; i++) {
    const span = normal.getX(i) ? geo.parameters.depth : geo.parameters.width;
    const bays = Math.max(1, Math.round(span / 3.8));
    uv.setXY(i, u0 + uv.getX(i) * bays, uv.getY(i) * floors);
  }
  geo.setAttribute(
    "color",
    new T.BufferAttribute(new Float32Array(uv.count * 3).fill(1), 3),
  );
  // BoxGeometry groups are ordered ±X, ±Y, ±Z. Leave the roof unprinted.
  geo.clearGroups();
  geo.addGroup(0, 12, 0);
  geo.addGroup(12, 12, 1);
  geo.addGroup(24, 12, 0);
  geo.rotateY(yaw);
  geo.translate(x, height / 2 + ground(x, z), z);
  const mesh = new T.Mesh(geo, [walls, plaster]);
  root.add(mesh);
  mesh.visible = !active.has(place);
  fallback.set(place, mesh);
  geo.addEventListener("dispose", () => {
    if (fallback.get(place) === mesh) fallback.delete(place);
  });
}
export function nearStop({ x, z }: T.Vector3) {
  for (const p of active.keys())
    if (
      (p.id === "stop-blue" || p.id === "stop-green" || p.id === "shelter") &&
      Math.hypot(x - p.x, z - p.z) < 4.2
    )
      return true;
  return false;
}
export function localFood({ x, z }: T.Vector3) {
  for (const p of active.keys()) {
    if (p.id === "panipuri" && Math.hypot(x - p.x, z - p.z) < 3.4) return 2;
    if (p.id !== "momo" && p.id !== "tea") continue;
    const d = p.depth! / 2;
    if (
      Math.hypot(x - p.x - d * Math.sin(p.yaw), z - p.z - d * Math.cos(p.yaw)) <
      3.5
    )
      return p.id === "momo" ? 1 : 0;
  }
  return -1;
}
export function localHit(x: number, z: number, r: number) {
  // The large pond has to stay solid while its GLB is loading or culled.
  const dx = x - pondSite.x,
    dz = z - pondSite.z;
  if (Math.abs(dx) < 81 && Math.abs(dz) < 64) {
    const c = Math.cos(pondSite.yaw),
      s = Math.sin(pondSite.yaw);
    if (
      Math.abs(dx * c - dz * s) < pondSite.width! / 2 - 1 + r &&
      Math.abs(dz * c + dx * s) < pondSite.depth! / 2 - 1 + r
    )
      return true;
  }
  for (const p of active.keys()) {
    if (
      p.id.startsWith("pas-") ||
      p.id === "palace-garden" ||
      p.actor ||
      p.site ||
      p.lot ||
      Math.abs(x - p.x) > 9 ||
      Math.abs(z - p.z) > 9
    )
      continue;
    const c = Math.cos(p.yaw),
      s = Math.sin(p.yaw);
    let u = (x - p.x) * c - (z - p.z) * s,
      v = (z - p.z) * c + (x - p.x) * s;
    const w = p.width ?? 0.56,
      d = p.depth ?? 0.52;
    switch (p.id) {
      case "skybridge":
      case "skybridge-1":
      case "skybridge-2":
      case "skybridge-3":
      case "gwarko":
      case "grass":
      case "monkey":
      case "dog-a":
      case "dog-b":
        continue;
      case "students":
      case "couple":
        if (Math.abs(u) < 0.69 + r && Math.abs(v) < 0.32 + r) return true;
        continue;
      case "kamalpokhari-pavilion":
        if (Math.abs(u) < w / 2 + r && Math.abs(v) < d / 2 + r) return true;
        continue;
      case "boudha-gate":
        if (
          Math.abs(u) > 1.99 - r &&
          Math.abs(u) < 4.72 + r &&
          Math.abs(v) < 1.25 + r
        )
          return true;
        continue;
      case "shelter":
      case "stop-green":
      case "stop-blue":
      case "falcha":
        if (
          Math.abs(u) < w / 2 + r &&
          Math.abs(v) < d / 2 + r &&
          (v < -0.1 + r || Math.abs(u) > w / 2 - 0.25 - r)
        )
          return true;
        continue;
      case "lamp":
      case "signal":
      case "heritage-lamp":
        if (p.id === "signal") {
          u += 1.47;
          v += 0.14;
        }
        if (p.id === "lamp") u += 0.79;
        if (Math.hypot(u, v) < 0.19 + r) return true;
        continue;
      case "booth-a":
      case "booth-b":
      case "chaitya":
        if (Math.hypot(u, v) < w * 0.36 + r) return true;
        continue;
    }
    if (Math.abs(u) < w * 0.46 + r && Math.abs(v) < d * 0.46 + r) return true;
  }
  return false;
}

// The supplied gate has two lions joined by a staircase. Isolate one
// carving above its pedestal so we can place it on each summit plinth.
// The original pair remains intact at Patan.
function guardian(root: T.Group) {
  root.updateMatrixWorld(true);
  const mesh = root.getObjectByProperty("isMesh", true) as T.Mesh;
  const geo = mesh.geometry,
    p = geo.attributes.position,
    idx = geo.index!;
  const keep: number[] = [],
    bounds = new T.Box3();
  const vertices = Array.from({ length: p.count }, (_, i) =>
    new T.Vector3().fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld),
  );
  for (let i = 0; i < idx.count; i += 3) {
    const face = [idx.getX(i), idx.getX(i + 1), idx.getX(i + 2)];
    if (
      !face.every(
        (j) =>
          vertices[j].x > 0.18 &&
          vertices[j].z > -0.114 &&
          vertices[j].y > 0.095,
      )
    )
      continue;
    for (const j of face) bounds.expandByPoint(vertices[j]);
    keep.push(...face);
  }
  geo.setIndex(keep);
  return bounds;
}

function dispose(root: T.Group) {
  root.traverse((obj) => {
    if (!(obj instanceof T.Mesh)) return;
    obj.geometry.dispose();
    for (const texture of new Set(Object.values(obj.material))) {
      if (!(texture instanceof T.Texture)) continue;
      texture.dispose();
      texture.image?.close?.();
    }
    obj.material.dispose();
  });
}

const solarLight = new T.Mesh(
  new T.BoxGeometry(0.4, 0.045, 0.17),
  new T.MeshBasicMaterial({ color: 0xffde9c, toneMapped: false }),
);
const pending = new Set<string>();
export const localState = () => ({
  active: [...active.keys()].map((p) => p.id),
  pending: [...pending],
});
export function streamModels(
  scene: T.Scene,
  elevation: (x: number, z: number) => number,
) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const library = new Map<string, T.Group>();
  const reduced = new Map<string, T.BufferGeometry>();
  const retry = new Map<string, number>();
  const wanted = new Set<Place>();
  let lastX = Infinity,
    lastZ = Infinity,
    dirty = true,
    nextCheck = 0;
  function show(p: Place, template: T.Group) {
    if (p.actor) {
      active.set(p, p.actor);
      return;
    }
    const model = template.clone();
    const root = new T.Group();
    const bounds = new T.Box3();
    bounds.min.fromArray(template.userData.bounds.min);
    bounds.max.fromArray(template.userData.bounds.max);
    const dim = bounds.getSize(new T.Vector3());
    const anchor = bounds.getCenter(new T.Vector3());
    anchor.y = bounds.min.y;
    model.position.sub(anchor);
    root.add(model);
    root.name = p.id;
    root.scale.set(
      p.width ? p.width / dim.x : p.height / dim.y,
      p.height / dim.y,
      p.depth ? p.depth / dim.z : p.height / dim.y,
    );
    root.rotation.y = p.yaw;
    root.position.set(p.x, elevation(p.x, p.z) + p.lift, p.z);
    if (p.id === "narayanhiti") arcade(root);
    if (p.id === "palace-garden") gardenPaths(root);
    if (p.id === "signal") addLenses(root, p.yaw);
    if (p.id === "lamp" || p.id === "heritage-lamp") {
      const offset = p.id === "lamp" ? 1.12 : 0;
      if (offset) {
        const bulb = solarLight.clone();
        bulb.position.set(offset, 6.05, 0).divide(root.scale);
        bulb.scale.divide(root.scale);
        bulb.visible = false;
        root.add(bulb);
        root.userData.bulb = bulb;
      }
      root.userData.lamps = [
        root.position
          .clone()
          .add(
            new T.Vector3(
              offset * Math.cos(p.yaw),
              0,
              -offset * Math.sin(p.yaw),
            ),
          ),
      ];
    }
    scene.add(root);
    active.set(p, root);
    if (p.site) replacements.add(p.site);
    const proxy = fallback.get(p);
    if (proxy) proxy.visible = false;
  }
  async function load(id: string) {
    pending.add(id);
    try {
      const source = id === "guardian" ? "lion" : id;
      const { scene: root } = await loader.loadAsync(
        "./local/" +
          source +
          ".glb" +
          (source.startsWith("skybridge") ? "?v=detail2" : ""),
      );
      root.traverse((o) => {
        if (!(o instanceof T.Mesh)) return;
        o.castShadow = o.receiveShadow = true;
        if (o.material.map) o.material.map.anisotropy = 4;
        if (id.startsWith("pas-")) {
          o.material.side = T.DoubleSide;
          if (o.material.normalMap) o.material.normalMap.anisotropy = 4;
        }
        if (id.startsWith("skybridge")) finishBridge(id, o.material);
        if (
          id.startsWith("skybridge") ||
          ["hiti", "school", "gwarko", "tree"].includes(id)
        )
          o.material.side = T.DoubleSide;
      });
      const bounds =
        id === "guardian"
          ? guardian(root)
          : new T.Box3().setFromObject(root, true);
      if (id === "stop-blue" || id === "stop-green" || id === "shelter") {
        // Lengthen the posts between bench and eaves. Preserve the height
        // of the bench, the thickness of the roof and the original footprint.
        const height = sizes[id][0],
          old = height - 0.6;
        const units = (bounds.max.y - bounds.min.y) / old;
        root.traverse((obj) => {
          if (!(obj instanceof T.Mesh)) return;
          const geom = obj.geometry,
            attr = geom.attributes.position;
          const xyz = new T.Float32BufferAttribute(
            new Float32Array(attr.count * 3),
            3,
          );
          const inverse = obj.matrixWorld.clone().invert(),
            point = new T.Vector3();
          for (let i = 0; i < attr.count; i++) {
            point.fromBufferAttribute(attr, i).applyMatrix4(obj.matrixWorld);
            const y = (point.y - bounds.min.y) / units;
            point.y += units * 0.6 * T.MathUtils.clamp((y - 0.9) / 1.05, 0, 1);
            point.applyMatrix4(inverse);
            xyz.setXYZ(i, point.x, point.y, point.z);
          }
          geom.setAttribute("position", xyz);
          geom.computeBoundingBox();
          geom.computeBoundingSphere();
        });
        bounds.setFromObject(root, true);
      }
      root.userData.bounds = {
        min: bounds.min.toArray(),
        max: bounds.max.toArray(),
      };
      const building =
        id === "narayanhiti" ||
        id === "palace-garden" ||
        id.startsWith("house-") ||
        id === "sahid-gate" ||
        id === "nepal-army" ||
        id === "kamalpokhari-pavilion";
      if (
        building ||
        id.startsWith("pas-") ||
        ["chaitya", "bell", "guardian"].includes(id)
      ) {
        const src = root.getObjectByProperty("isMesh", true) as T.Mesh;
        reduced.set(
          id,
          distantGeometry(
            src.geometry,
            building
              ? 8500
              : id === "pas-02-01"
                ? 15500
                : id.startsWith("pas-")
                  ? 4100
                  : 2300,
          ),
        );
      }
      library.set(id, root);
      retry.delete(id);
    } catch (error) {
      retry.set(id, performance.now() + 30000);
      console.warn("Unable to load local model", id, error);
    } finally {
      pending.delete(id);
      dirty = true;
    }
  }
  return (p: T.Vector3, lite: boolean, twilight: boolean) => {
    for (const group of active.values()) {
      const bulb = group.userData.bulb;
      if (bulb) bulb.visible = twilight;
    }
    const now = performance.now();
    if (
      !dirty &&
      Math.abs(p.x - lastX) + Math.abs(p.z - lastZ) < 1.8 &&
      now < nextCheck
    )
      return;
    nextCheck = now + 1500;
    lastX = p.x;
    lastZ = p.z;
    dirty = false;
    wanted.clear();
    const demand = new Map<string, number>();
    for (const site of localPlaces(p.x, p.z)) {
      const dx = p.x - site.x,
        dz = p.z - site.z;
      const r =
        site.range * (lite && site.range < 200 ? 0.74 : 1) +
        (active.has(site) ? 12 : 0);
      if (dx * dx + dz * dz > r * r) continue;
      wanted.add(site);
      const score = (dx * dx + dz * dz) / (r * r);
      demand.set(site.id, Math.min(demand.get(site.id) ?? Infinity, score));
    }
    for (const [site, model] of active) {
      if (wanted.has(site)) continue;
      if (!site.actor) scene.remove(model);
      active.delete(site);
      if (site.site) replacements.delete(site.site);
      const proxy = fallback.get(site);
      if (proxy) proxy.visible = true;
    }
    for (const site of wanted) {
      const template = castTemplate(site.id) ?? library.get(site.id);
      if (!template) continue;
      if (!active.has(site)) show(site, template);
      const far = reduced.get(site.id);
      if (far) {
        const mesh = active
          .get(site)!
          .getObjectByProperty("isMesh", true) as T.Mesh;
        const near = template.getObjectByProperty("isMesh", true) as T.Mesh;
        const distance = Math.hypot(p.x - site.x, p.z - site.z);
        const range = site.id.startsWith("pas-")
          ? site.id === "pas-02-01"
            ? lite
              ? 72
              : 126
            : lite
              ? 28
              : 55
          : site.id === "narayanhiti" || site.id === "palace-garden"
            ? lite
              ? 57
              : 105
            : site.lot || site.site || site.id === "kamalpokhari-pavilion"
              ? lite
                ? 32
                : 60
              : lite
                ? 9
                : 14;
        mesh.geometry = distance > range ? far : near.geometry;
      }
    }
    // Avoid a burst of decodes when fast travelling to a different district.
    // Evict only templates without instances, since clones share GPU resources.
    for (const [id] of [...demand].sort((a, b) => a[1] - b[1])) {
      if (
        castTemplate(id) ||
        library.has(id) ||
        pending.has(id) ||
        (retry.get(id) ?? 0) > now
      )
        continue;
      if (pending.size >= (lite ? 2 : 4)) break;
      void load(id);
    }
    let spare = library.size - demand.size;
    for (const [id, template] of library) {
      // Large bridge atlases should not accumulate after fast travel.
      if (
        spare <= (lite ? 5 : 10) &&
        !id.startsWith("skybridge") &&
        !id.startsWith("pas-")
      )
        continue;
      if (demand.has(id)) continue;
      library.delete(id);
      reduced.delete(id);
      dispose(template);
      spare--;
    }
  };
}
