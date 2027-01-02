import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { homes, texture, pavement, roadSky } from "./material";
import { elevation } from "./relief";

import { meshIslands } from "./meshIslands";
import { kitParts, sliceShops, type Kit, type Look } from "./kits";

type Part = { geometry: T.BufferGeometry; material?: T.Material };
const parts = new Map<string, Part>();
export const readyBays = () => parts.has("Gate");
// Street furniture placed per cell: module, position, heading and width.
export type Extra = [
  id: string,
  x: number,
  z: number,
  yaw: number,
  sx: number,
  y: number,
];
export async function loadArchitecture() {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  await Promise.all(
    ["street-bays", "local/tree", "local/grass"].map(async (name) => {
      try {
        const { scene } = await loader.loadAsync("./" + name + ".glb");
        scene.updateMatrixWorld(true);
        scene.traverse((obj) => {
          if (!(obj instanceof T.Mesh)) return;
          if (name === "street-bays") {
            parts.set(obj.name, { geometry: obj.geometry });
            obj.material.dispose();
          } else splitPlanters(name.slice(6), obj);
        });
      } catch (error) {
        console.warn("Street detail unavailable", name, error);
      }
    }),
  );
}
// The signs are painted after the fonts are ready.
export function loadKits() {
  for (const { id, geometry, material } of kitParts())
    parts.set(id, { geometry, material });
}

// These two supplied meshes are rows of separate pots. Split by connected surface
// once so a single tree or planter fits a narrow frontage.
function splitPlanters(name: string, mesh: T.Mesh) {
  const source = mesh.geometry,
    index = source.index!,
    p = source.attributes.position;
  const count = name === "tree" ? 5 : 4;
  const bins = Array.from({ length: count }, () => [] as number[]);
  const width = source.boundingBox!.max.x - source.boundingBox!.min.x;
  // Adjacent crowns overlap along X. Never cut through a branch at a bin edge.
  const component = meshIslands(source);
  const sums = new Float64Array(p.count),
    sizes = new Uint32Array(p.count);
  for (let j = 0; j < p.count; j++) {
    sums[component[j]] += p.getX(j);
    sizes[component[j]]++;
  }
  for (let j = 0; j < index.count; j += 3) {
    const a = index.getX(j),
      b = index.getX(j + 1),
      c = index.getX(j + 2);
    const center = sums[component[a]] / sizes[component[a]];
    const bin = T.MathUtils.clamp(
      Math.floor((count * (center - source.boundingBox!.min.x)) / width),
      0,
      count - 1,
    );
    bins[bin].push(a, b, c);
  }
  for (const [i, indices] of bins.entries()) {
    if (!indices.length) continue;
    const geo = new T.BufferGeometry();
    const remap = [...new Set(indices)],
      lookup = new Map(remap.map((v, i) => [v, i]));
    geo.setIndex(indices.map((v) => lookup.get(v)!));
    const xyz = new T.Vector3(),
      bounds = new T.Box3();
    for (const v of remap)
      bounds.expandByPoint(
        xyz.fromBufferAttribute(p, v).applyMatrix4(mesh.matrixWorld),
      );
    const center = bounds.getCenter(new T.Vector3());
    center.y = bounds.min.y;
    const scale = 1 / (bounds.max.y - bounds.min.y);
    for (const [key, attr] of Object.entries(source.attributes)) {
      const buf = new T.Float32BufferAttribute(
        new Float32Array(remap.length * attr.itemSize),
        attr.itemSize,
      );
      for (const [j, v] of remap.entries()) {
        if (key === "position") {
          xyz
            .fromBufferAttribute(p, v)
            .applyMatrix4(mesh.matrixWorld)
            .sub(center)
            .multiplyScalar(scale);
          buf.setXYZ(j, xyz.x, xyz.y, xyz.z);
        } else
          for (let k = 0; k < attr.itemSize; k++)
            buf.setComponent(j, k, attr.getComponent(v, k));
      }
      geo.setAttribute(key, buf);
    }
    parts.set(name + i, {
      geometry: geo,
      material: mesh.material as T.Material,
    });
  }
}

function surface() {
  const grit = texture("wear");
  grit.colorSpace = T.NoColorSpace;
  const brick = texture("surfaces/red_bricks_04_Diffuse");
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 1,
    normalMap: pavement.normalMap,
    normalScale: new T.Vector2(0.3, 0.3),
    side: T.DoubleSide,
  });
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      grit: { value: grit },
      brick: { value: brick },
      display: { value: homes },
      skyTint: roadSky,
    });
    const vary =
      "varying vec3 partPos,paint;varying vec2 finish;varying float choice;\n";
    shader.vertexShader =
      vary +
      shader.vertexShader.replace(
        "#include <color_vertex>",
        `
     #include <color_vertex>
     vColor.rgb=color.rgb;
     paint=instanceColor;
     float product=floor(paint.g*.5);paint.g-=product*2.;
     finish=uv;
     partPos=position;
     vec3 pivot=instanceMatrix[3].xyz;
     choice=fract(sin(dot(floor(pivot.xz*2.),vec2(.193,.527)))*1187.);
     if(product>0.)choice=(product-.5)*.25;
     vNormalMapUv=(position.xy+position.z*vec2(.65,.18))*vec2(.39,.41)+choice;
   `,
      );
    shader.fragmentShader =
      vary +
      "uniform sampler2D grit,brick,display;uniform vec3 skyTint;\n" +
      shader.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
       #include <color_fragment>
       float kind=floor(finish.x+.5);
       vec2 q=partPos.xy;
       vec2 tex=q*vec2(.26,.28)+choice;
       float grain=texture2D(grit,tex*2.4).r;
       float drip=texture2D(grit,tex*vec2(3.9,.24)).r;
       float rough=.83+.15*grain;
       float occlusion=finish.y;
       if(kind==1.||kind==8.) {
         vec3 plaster=paint;
         bool masonry=paint.r>1.5;
         if(masonry) plaster.r-=2.;
         if(kind==1. && masonry) {
           plaster=texture2D(brick,q/vec2(2.98,3.08)).rgb*vec3(1.23,1.02,.92);
         }
         float leak=smoothstep(.6,.81,drip)*(.24+.6*smoothstep(1.8,3.,q.y));
         diffuseColor.rgb*=plaster*(.68+grain*.47+drip*.16)*mix(vec3(1.),vec3(.48,.38,.26),leak);
         occlusion*=.65+.35*smoothstep(0.,.42,q.y);
       } else if(kind==3.){
         vec3 lining=texture2D(display,vec2(.068+.134*fract(q.x*.57+.5),.32+.128*fract(q.y*.5))).rgb;
         float drape=smoothstep(.025,.065,abs(q.x)-.53+.4*choice);
         float pleat=.5+.5*cos(q.x*39.);
         vec3 curtain=mix(vec3(.26,.20,.163),lining,.44)*(.54+.46*pleat);
         diffuseColor.rgb=mix(diffuseColor.rgb*.39,curtain,drape*(.29+.57*choice));
         rough=.15+.085*grain;
       } else if(kind==4.){
         float slat=fract(q.y*14.);
         diffuseColor.rgb*=mix(vec3(.66,.74,.78),vec3(1.28,1.,.77),choice)*(.5+.68*smoothstep(0.,.18,slat)+.17*cos(slat*6.28))*(.72+.5*grain);
         rough=.53+.29*grain;
       } else if(kind==5.){
         vec2 st=(vec2(floor(choice*4.),3.)+vec2(.13,.068)+vec2(.74,.687)*vec2(q.x/3.16+.5,(q.y-.115)/2.425))*.25;
         diffuseColor.rgb*=texture2D(display,st).rgb;
       } else if(kind==6.){
         vec2 st=(vec2(floor(choice*4.),3.)+vec2(.105,.744)+vec2(.83,.213)*vec2(.5+q.x/3.36,(q.y-2.53)/.46))*.25;
         diffuseColor.rgb*=texture2D(display,st).rgb;
       } else {
         diffuseColor.rgb*=.74+.4*grain+.09*drip;
         if(kind==7.) diffuseColor.rgb*=.64+drip*.63;
         if(kind==2.){
           rough=.37+.29*grain;
           if(vColor.g>vColor.r*1.36)diffuseColor.rgb*=choice<.33?vec3(2.2,.92,.78):choice<.67?vec3(.91,1.12,1.18):vec3(1.56,1.04,.76);
         }
       }
       diffuseColor.rgb*=occlusion;
     `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          "float roughnessFactor=rough;",
        )
        .replace(
          "#include <metalnessmap_fragment>",
          "float metalnessFactor=kind==2.?.47:kind==4.?.28:0.;",
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
       if(kind<3.||kind==7.||kind==8.){
         #include <normal_fragment_maps>
       }
     `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
       if(kind==3.) {
         float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
         float sky=smoothstep(1.05,2.61,q.y-.22*vViewPosition.y/max(.1,length(vViewPosition)));
         outgoingLight+=skyTint*vec3(.38,.56,.95)*(.038+.21*sky+.32*rim);
       }
       #include <opaque_fragment>
     `,
        );
  };
  return mat;
}

type Face = {
  x: number;
  z: number;
  dx: number;
  dz: number;
  length: number;
  floor: number;
  slope: number;
  front: boolean;
  recess: number;
  garden: boolean;
};
export type House = {
  edges: Face[];
  h: number;
  levels: number;
  seed: number;
  color: T.Color;
  home: boolean;
  flat: boolean;
  roof?: [number, number];
  kit?: { zone: Kit; look: Look };
};
export function building(
  pts: T.Vector2[],
  sign: number,
  h: number,
  levels: number,
  seed: number,
  col: string,
  home: boolean,
  flat: boolean,
  front: number,
  clear: number,
  garden: boolean,
  roof?: [number, number],
  base = 0,
  kit?: { zone: Kit; look: Look; fronts: boolean[] },
): House {
  const edges: Face[] = [];
  const color = new T.Color(col).lerp(
    new T.Color(0xe1dacf),
    kit ? 0.08 : seed % 6 === 0 ? 0.19 : 0.51,
  );
  if (kit) {
    if (kit.look === "brick") color.setRGB(((seed >> 5) % 11) / 10, 1, 1);
  } else if ((seed >> 5) % 5 === 0) color.r += 2; // brick in the finish shader
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i],
      b = pts[(i + 1) % pts.length],
      length = a.distanceTo(b);
    if (length < (kit ? 1.1 : 2.1) || length > 65) continue;
    const dx = (sign * (b.x - a.x)) / length,
      dz = (sign * (b.y - a.y)) / length;
    edges.push({
      x: (a.x + b.x) / 2,
      z: (a.y + b.y) / 2,
      dx,
      dz,
      length,
      floor: base,
      slope: 0,
      front: kit ? kit.fronts[i] : i === front,
      recess: i === front ? clear : 0.23,
      garden: i === front && garden,
    });
  }
  return { edges, h, levels, seed, color, home, flat, roof, kit };
}

// One persistent draw per module, shared across streaming cells. The only
// per-move uploads are the matrices and plaster colours of nearby instances.
export class Architecture {
  private batches = new Map<string, T.InstancedMesh>();
  private material?: T.Material;
  private x = Infinity;
  private z = Infinity;
  private quality = "";
  private rev = -1;
  private matrix = new T.Matrix4();
  private white = new T.Color();
  private store = new T.Color();
  stats = { walls: 0, plants: 0, instances: 0 };
  constructor(private scene: T.Scene) {}
  private near = 40;
  private add(id: string, mat: T.Matrix4, color = this.white) {
    const entry = parts.get(id);
    if (!entry) return;
    let batch = this.batches.get(id);
    if (!batch || batch.count === batch.instanceMatrix.count) {
      const next = new T.InstancedMesh(
        entry.geometry,
        entry.material ?? (this.material ??= surface()),
        batch ? batch.count * 2 : 32,
      );
      next.name = "Street · " + id;
      next.receiveShadow = true;
      // Low goods sit in shade already, so they skip the shadow pass.
      next.castShadow =
        !/^(Produce|Grains|Souvenirs|Flowers|Planter|Shop(Brass|Spice|Pote))$/.test(
          id,
        );
      next.instanceMatrix.setUsage(T.DynamicDrawUsage);
      next.count = batch?.count ?? 0;
      if (batch) {
        next.instanceMatrix.array.set(batch.instanceMatrix.array);
        next.setColorAt(0, this.white);
        next.instanceColor!.array.set(batch.instanceColor!.array);
        this.scene.remove(batch);
        batch.dispose();
      }
      this.scene.add(next);
      this.batches.set(id, next);
      batch = next;
    }
    batch.setMatrixAt(batch.count, mat);
    batch.setColorAt(batch.count++, color);
    this.stats.instances++;
  }
  // One bay of street front per trade, then the storeys of the house type.
  private kit(
    { h, levels, seed, kit, flat, roof }: House,
    { x, z, dx, dz, length, front }: Face,
    place: (
      id: string,
      u: number,
      y: number,
      out: number,
      sx?: number,
      sy?: number,
      sz?: number,
    ) => void,
    distance: number,
  ) {
    const { zone, look } = kit!;
    const old = zone === "bazaar";
    const n = Math.max(1, Math.round(length / (old ? 2.9 : 3.5))),
      w = length / n,
      step = h / levels,
      sx = w / 3.6,
      sy = step / 3.08;
    const blank = look === "brick" ? "BrickWall" : "CoatWall";
    for (let j = 0; j < n; j++) {
      const u = w * (j + 0.5) - length * 0.5;
      // Narrow slivers left by corner cuts stay plain.
      const small = w < 1.9;
      for (let f = 0; f < levels; f++) {
        let id = blank;
        if (!small && front && !f)
          id = old
            ? (seed + j * 5) % 7 === 3
              ? "Shutters"
              : distance > this.near ** 2 && this.near < 40
                ? "ShopFar"
                : sliceShops[((seed >>> 4) + Math.floor(j / 2)) % 5] +
                  (distance > this.near ** 2 ? "Far" : "")
            : "Showroom";
        else if (!small && front)
          id =
            look === "brick"
              ? f === Math.min(2, levels - 1) &&
                w > 2.5 &&
                (n < 3 || j % 2 === seed % 2)
                ? "Sanjhya"
                : "Lattice"
              : look === "stucco"
                ? "StuccoWindow"
                : look === "glass"
                  ? "Curtain"
                  : look === "fins"
                    ? "Fins"
                    : look === "slab"
                      ? "Slab"
                      : this.near < 40
                        ? "Casement"
                        : j % 2 === seed % 2 && f % 2
                          ? "French"
                          : seed % 2
                            ? "Slider"
                            : "Casement";
        else if (!small && f && (j + f + seed) % (old ? 3 : 2) === 0)
          id = look === "brick" ? "Lattice" : "Casement";
        place(
          id,
          u,
          step * f,
          0,
          sx,
          sy,
          id === "Casement" || id === "Slider" || id === "French" ? 0.9 : 1,
        );
        if (id === "French")
          place(
            (seed + j) % 2 ? "Terrace" : "Gallery",
            u,
            step * f,
            0,
            sx,
            1,
            0.8,
          );
      }
      place(
        look === "brick"
          ? "TiledEaves"
          : look === "stucco"
            ? "Cornice"
            : old
              ? "Parapet"
              : "Crown",
        u,
        h,
        0,
        sx,
        1,
        look === "brick" && !front ? 0.45 : 1,
      );
    }
    if (!front) return;
    if (length > 3.4 && seed % 9 < (old ? 6 : 4) && distance < 4900)
      place(
        old ? "BladeOld" : "BladeNew",
        (seed % 2 ? 1 : -1) * (length / 2 - 0.3),
        step + 0.55,
        0.05,
        1,
        old ? 0.9 : 1.3,
        old ? 0.8 : 1,
      );
    if (flat && roof && look !== "brick" && seed % 3 !== 0) {
      const [X, Z] = roof;
      place(
        seed % 2 ? "Tank" : "RoofRoom",
        (X - x) * dx + (Z - z) * dz,
        h,
        (Z - z) * dx - (X - x) * dz,
      );
    }
  }
  refresh(
    p: T.Vector3,
    quality: string,
    rev: number,
    tiles: Iterable<{ houses: House[]; garden: number[][]; extras: Extra[] }>,
  ) {
    if (
      !readyBays() ||
      (rev === this.rev &&
        quality === this.quality &&
        (this.x - p.x) ** 2 + (this.z - p.z) ** 2 < 16)
    )
      return;
    this.x = p.x;
    this.z = p.z;
    this.rev = rev;
    this.quality = quality;
    for (const batch of this.batches.values()) batch.count = 0;
    this.stats = { walls: 0, plants: 0, instances: 0 };
    this.near = quality === "High" ? 40 : 24;
    const lite = quality === "Lite",
      high = quality === "High";
    const radius = lite ? 49 : high ? 104 : 82;
    const candidates: { wall: Face; house: House; distance: number }[] = [];
    for (const cell of tiles) {
      for (const [x, z, style, kind] of cell.garden) {
        if (
          kind === 2 ||
          (p.x - x) ** 2 + (p.z - z) ** 2 > (lite ? 24 : 43) ** 2 ||
          this.stats.plants >= (lite ? 6 : 14)
        )
          continue;
        const id = kind
          ? "tree" + ((style >> 2) % 5)
          : "grass" + ((style >> 3) % 4);
        const scale = kind
          ? 2.1 + (style % 4) * 0.19
          : 0.46 + (style % 3) * 0.07;
        this.matrix
          .makeRotationY(style % 19)
          .scale(new T.Vector3(scale, scale, scale))
          .setPosition(x, elevation(x, z) - 0.168, z);
        this.add(id, this.matrix);
        this.stats.plants++;
      }
      for (const [id, x, z, yaw, sx, y] of cell.extras) {
        const d = (p.x - x) ** 2 + (p.z - z) ** 2;
        if (
          d >
          (id === "Bunting"
            ? radius
            : radius * (quality === "High" ? 0.56 : 0.44)) **
            2
        )
          continue;
        this.matrix
          .makeRotationY(yaw)
          .scale(new T.Vector3(sx, 1, 1))
          .setPosition(x, elevation(x, z) + y, z);
        this.add(id, this.matrix);
      }
      for (const house of cell.houses)
        for (const wall of house.edges) {
          const X = p.x - wall.x,
            Z = p.z - wall.z;
          if (Math.abs(X) > radius + 33 || Math.abs(Z) > radius + 33) continue;
          const facing = Z * wall.dx - X * wall.dz;
          if (facing < -6) continue;
          const along = Math.max(
            0,
            Math.abs(X * wall.dx + Z * wall.dz) - wall.length * 0.5,
          );
          const distance = along * along + facing * facing;
          if (distance < radius * radius)
            candidates.push({ wall, house, distance });
        }
    }
    candidates.sort((a, b) => a.distance - b.distance);
    let limit = lite ? 310 : high ? 1040 : 636;
    for (const { wall, house, distance } of candidates) {
      const { x, z, dx, dz, length, floor, slope, front, recess, garden } =
        wall;
      const { h, levels, seed, home, flat, roof, color } = house;
      const n = Math.max(1, Math.round(length / 3.58)),
        w = length / n,
        step = h / levels;
      if (limit <= 0) break;
      limit -= n * levels;
      this.stats.walls++;
      const place = (
        id: string,
        u: number,
        y: number,
        out: number,
        sx = 1,
        sy = 1,
        sz = 1,
        plant = false,
      ) => {
        this.matrix.set(
          dx * sx,
          0,
          -dz * sz,
          x + dx * u - dz * out,
          slope * sx,
          sy,
          0,
          floor + y + u * slope,
          dz * sx,
          0,
          dx * sz,
          z + dz * u + dx * out,
          0,
          0,
          0,
          1,
        );
        if (id === "Store") {
          this.store.copy(color);
          this.store.g += 2 * (1 + ((seed + Math.floor(u / w + n / 2)) % 4));
          this.add(id, this.matrix, this.store);
        } else this.add(id, this.matrix, plant ? this.white : color);
      };
      if (house.kit) {
        this.kit(house, wall, place, distance);
        continue;
      }
      const depth = Math.min(1, recess / 0.85),
        side = seed % 2 ? 1 : -1;
      for (let j = 0; j < n; j++) {
        const u = w * (j + 0.5) - length * 0.5;
        const entry =
          front && j === (garden ? Math.floor(n / 2) : side === 1 ? n - 1 : 0);
        const shop = front && !home;
        for (let f = 0; f < levels; f++) {
          const balcony =
            f > 0 &&
            front &&
            step > 2.72 &&
            recess > 0.46 &&
            (seed % 3 !== 0 || f === 1) &&
            (n < 3 || j % 3 !== seed % 3);
          const ground = shop
            ? (seed + j) % 4 === 1
              ? "Shutter"
              : "Store"
            : entry
              ? "Gate"
              : undefined;
          const window = front
            ? seed % 2
              ? "Slider"
              : "Casement"
            : seed % 4 === 1
              ? "StairLight"
              : "Casement";
          const module =
            !f && ground ? ground : balcony && j % 2 === 0 ? "French" : window;
          place(
            module,
            u,
            step * f,
            0,
            w / 3.6,
            step / 3.08,
            module === "Store"
              ? Math.max(0.28, depth)
              : Math.min(1, recess / 0.25),
          );
          if (balcony)
            place(
              (seed + j) % 2 || distance > 1600 ? "Terrace" : "Gallery",
              u,
              step * f,
              0,
              w / 3.6,
              1,
              depth,
            );
        }
        place("Base", u, 0, 0, w / 3.6);
        place(flat ? "Parapet" : "Eaves", u, h, 0, w / 3.6);
        if (entry && garden) place("Steps", u, 0, 0, w / 3.6);
        if (front && garden && home && !entry && Math.abs(u) > 1.62)
          place("Boundary", u, 0, 0.19, w / 3.6, 0.87, 0.52);
      }
      if (front && flat && roof && seed % 3 !== 0) {
        const [X, Z] = roof;
        const a = (X - x) * dx + (Z - z) * dz,
          b = (Z - z) * dx - (X - x) * dz;
        place(seed % 2 ? "Tank" : "RoofRoom", a, h, b);
      }
      if (
        front &&
        recess > 0.67 &&
        length > 4 &&
        distance < (lite ? 20 : 38) ** 2 &&
        this.stats.plants < (lite ? 6 : 16)
      ) {
        const tree = length > 5.5 && (seed >> 4) % 3 !== 1;
        const scale = tree
          ? 1.52 + 0.14 * (seed % 5)
          : 0.38 + 0.06 * (seed % 3);
        const u = (length * 0.5 - 0.66) * (garden ? -1 : -side);
        const out = tree ? 0.69 : 0.49;
        const ground = elevation(x + dx * u - dz * out, z + dz * u + dx * out);
        place(
          tree ? "tree" + (seed % 5) : "grass" + (seed % 4),
          u,
          ground - floor - u * slope + (garden ? -0.11 : 0.03),
          out,
          scale,
          scale,
          scale,
          true,
        );
        this.stats.plants++;
      }
    }
    for (const batch of this.batches.values()) {
      batch.visible = batch.count > 0;
      if (!batch.visible) continue;
      batch.instanceMatrix.needsUpdate = true;
      batch.instanceColor!.needsUpdate = true;
      batch.computeBoundingSphere();
    }
  }
}

// Unclassified buildings get one entrance facing the nearest mapped street.
// Only pre-studied setbacks receive deep projections and pavement furniture.
export function streetEdge(
  pts: T.Vector2[],
  sign: number,
  x: number,
  z: number,
  roads: number[][],
) {
  let X = x,
    Z = z,
    best = 62 * 62;
  for (const [, A, B, C, D] of roads) {
    const a = A / 2,
      b = B / 2,
      u = (C - A) / 2,
      v = (D - B) / 2;
    const t = T.MathUtils.clamp(
      ((x - a) * u + (z - b) * v) / (u * u + v * v || 1),
      0,
      1,
    );
    const dx = a + u * t - x,
      dz = b + v * t - z;
    const d = dx * dx + dz * dz;
    if (d < best) {
      best = d;
      X = x + dx;
      Z = z + dz;
    }
  }
  let edge = -1,
    score = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i],
      b = pts[(i + 1) % pts.length],
      span = a.distanceTo(b);
    if (span < 2.8 || span > 65) continue;
    const facing =
      (sign * ((Z - a.y) * (b.x - a.x) - (X - a.x) * (b.y - a.y))) / span;
    const rank =
      facing /
      Math.max(1, (X - (a.x + b.x) / 2) ** 2 + (Z - (a.y + b.y) / 2) ** 2);
    if (rank > score) {
      score = rank;
      edge = i;
    }
  }
  return edge;
}
