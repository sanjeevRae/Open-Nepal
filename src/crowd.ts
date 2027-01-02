import * as T from "three";
import { elevation } from "./heritage";
import { townsfolk } from "./castModels";
import { distantGeometry } from "./meshIslands";
import { kitAt } from "./kits";
import type { Extra } from "./architecture";
import { trades } from "./kits";

// A town crowd drawn with one call per character model. The walk runs in the
// vertex shader with the same joints as the named residents.
type Cell = { mesh: T.Object3D; extras: Extra[] };
type Walk = {
  ax: number;
  az: number;
  bx: number;
  bz: number;
  w: number;
  len: number;
  old: boolean;
  sides: number[];
  next: [number[], number[]];
};
type Person = {
  model: number;
  walk: number;
  t: number;
  dir: 1 | -1;
  off: number;
  pace: number;
  x: number;
  z: number;
  px: number;
  pz: number;
  yaw: number;
  phase: number;
  gait: number;
  seat: number;
  tint: number;
  size: number;
};
const dyes = [
  [1, 1, 1],
  [1.25, 0.72, 0.66],
  [0.7, 0.92, 1.3],
  [0.78, 1.15, 0.8],
  [1.25, 1.06, 0.62],
  [1.12, 0.76, 1.15],
  [0.62, 0.64, 0.72],
  [1.3, 1.24, 1.12],
].map((c) => new T.Vector3(...c));

const head = `
attribute vec4 skinIndex,skinWeight,act;
varying float bind; varying vec3 dye;
uniform vec3 dyes[8];
vec3 bend(vec3 v,vec2 pivot,float a,float w){
  float c=cos(a),s=sin(a); vec2 q=v.yz-pivot*w;
  return vec3(v.x,vec2(c*q.x-s*q.y,s*q.x+c*q.y)+pivot*w);
}
// w is 1 for a point and 0 for a direction.
vec3 joint(vec3 v,float bone,float w){
  if(bone<.5||bone>10.5) return v;
  bool right=(bone>4.5&&bone<8.5)||bone>9.5;
  float ph=act.x+(right?3.14159:0.);
  float k=bone>8.5?3.:mod(bone-1.,4.);
  if(k<1.5&&bone<8.5){
    float a=-.38*sin(ph)*act.y+.5*act.z;
    if(k>.5) v=bend(v,vec2(1.191,0.),.25*act.y+.7*act.z,w);
    return bend(v,vec2(1.48,0.),a,w);
  }
  float hip=.44*sin(ph)*act.y, knee=.86*max(0.,cos(ph))*act.y;
  hip=mix(hip,1.72,act.z); knee=mix(knee,2.5,act.z);
  if(bone>8.5) v=bend(v,vec2(.088,0.),mix(-hip*.6+knee*.5,.78,act.z),w);
  if(k>2.5) v=bend(v,vec2(.518,-.016),-knee,w);
  return bend(v,vec2(.91,0.),hip,w);
}
vec3 posed(vec3 v,float w){
  vec3 o=vec3(0.); float sum=0.;
  for(int i=0;i<4;i++){ o+=skinWeight[i]*joint(v,skinIndex[i],w); sum+=skinWeight[i]; }
  return o/max(sum,.001);
}
`;
function animate(shader: {
  vertexShader: string;
  uniforms: Record<string, T.IUniform>;
}) {
  shader.uniforms.dyes = { value: dyes };
  shader.vertexShader =
    head +
    shader.vertexShader
      .replace(
        "#include <beginnormal_vertex>",
        "#include <beginnormal_vertex>\n objectNormal=posed(objectNormal,0.);",
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        bind=position.y; dye=dyes[int(act.w+.5)];
        transformed=posed(transformed,1.);
        transformed.y+=.024*abs(cos(act.x))*act.y-.52*act.z;
        transformed.x+=.018*sin(act.x)*act.y;`,
      );
}
export class Crowd {
  private meshes: T.InstancedMesh[] = [];
  private acts: T.InstancedBufferAttribute[] = [];
  private walks: Walk[] = [];
  private people: Person[] = [];
  private standing: Person[] = [];
  private key = "";
  private seed = 7;
  private folk = 0;
  private eye = new T.Vector3(1e6, 0, 0);
  private arriving = 0;
  private m = new T.Matrix4();
  stats = { people: 0, walking: 0 };
  constructor(private scene: T.Scene) {
    const folk = townsfolk();
    this.folk = folk.length;
    // Full figures close by, lighter ones without shadows behind them.
    for (const [lod, count] of [3200, 1000].entries())
      for (const { id, geo, material } of folk) {
        const shape = new T.BufferGeometry();
        const near = distantGeometry(geo, count);
        for (const [k, v] of Object.entries(near.attributes))
          shape.setAttribute(k, v as T.BufferAttribute);
        shape.setIndex(near.index);
        const act = new T.InstancedBufferAttribute(new Float32Array(40 * 4), 4);
        act.setUsage(T.DynamicDrawUsage);
        shape.setAttribute("act", act);
        const skin = material.clone();
        skin.onBeforeCompile = (s) => {
          animate(s);
          s.fragmentShader =
            "varying float bind; varying vec3 dye;\n" +
            s.fragmentShader.replace(
              "#include <map_fragment>",
              `#include <map_fragment>
            float cloth=1.-smoothstep(1.48,1.55,bind);
            vec3 was=diffuseColor.rgb;
            // Leave skin tones alone and dye the clothes.
            float red=(was.r-was.g)/max(.02,was.r), blue=(was.g-was.b)/max(.02,was.r);
            float flesh=smoothstep(.24,.34,red)*(1.-smoothstep(.62,.74,red))*smoothstep(.06,.14,blue);
            diffuseColor.rgb=mix(was,was*dye,cloth*(1.-.85*flesh));`,
            );
        };
        skin.customProgramCacheKey = () => "crowd";
        const mesh = new T.InstancedMesh(shape, skin, 40);
        const depth = new T.MeshDepthMaterial({
          depthPacking: T.RGBADepthPacking,
        });
        depth.onBeforeCompile = animate;
        mesh.customDepthMaterial = depth;
        mesh.name = (lod ? "Crowd far · " : "Crowd · ") + id;
        mesh.count = 0;
        mesh.visible = false;
        mesh.frustumCulled = false;
        mesh.castShadow = !lod;
        mesh.receiveShadow = true;
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
        scene.add(mesh);
        this.meshes.push(mesh);
        this.acts.push(act);
      }
  }
  private rand() {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed / 2147483647;
  }
  private person(model = Math.floor(this.rand() * this.folk)): Person {
    return {
      model,
      walk: 0,
      t: 0,
      dir: 1,
      off: 0,
      pace: 0.85 + this.rand() * 0.5,
      x: 0,
      z: 0,
      px: 0,
      pz: 0,
      yaw: 0,
      phase: this.rand() * 6,
      gait: 1,
      seat: 0,
      tint: Math.floor(this.rand() * 8),
      size: 0.84 + this.rand() * 0.1,
    };
  }
  // Rebuild the footways and the traders when the loaded cells change.
  private survey(cells: Iterable<[string, Cell]>) {
    const list = [...cells];
    const key = list.map(([k, c]) => k + c.extras.length).join();
    if (key === this.key) return;
    this.key = key;
    const name = (w: Walk) => [w.ax, w.az, w.bx, w.bz].join();
    const before = this.people.map((p) =>
      p.walk < 0 ? "" : name(this.walks[p.walk]),
    );
    this.walks = [];
    this.standing = [];
    const ends = new Map<string, [number, 0 | 1][]>();
    for (const [, { mesh, extras }] of list) {
      for (const [w, a, b, c, d] of (mesh.userData.roads ?? []) as number[][]) {
        const ax = a / 2,
          az = b / 2,
          bx = c / 2,
          bz = d / 2;
        const len = Math.hypot(bx - ax, bz - az);
        const zone = kitAt((ax + bx) / 2, (az + bz) / 2);
        if (!zone || len < 0.8 || (zone === "avenue" && w < 5)) continue;
        const i = this.walks.length;
        this.walks.push({
          ax,
          az,
          bx,
          bz,
          w,
          len,
          old: zone === "bazaar" && w < 8,
          next: [[], []],
          sides: [1, -1],
        });
        for (const [e, x, z] of [
          [0, a, b],
          [1, c, d],
        ] as const) {
          const id = x + "," + z;
          if (!ends.has(id)) ends.set(id, []);
          ends.get(id)!.push([i, e]);
        }
      }
      for (const [id, x, z, yaw] of extras) {
        if (!trades.includes(id)) continue;
        const put = (
          u: number,
          v: number,
          turn: number,
          seat: number,
          models: number[],
        ) => {
          const p = this.person(
            models[Math.floor(this.rand() * models.length)] % this.folk,
          );
          p.x = p.px = x + u * Math.cos(yaw) + v * Math.sin(yaw);
          p.z = p.pz = z + v * Math.cos(yaw) - u * Math.sin(yaw);
          p.yaw = yaw + turn;
          p.gait = 0;
          p.seat = seat;
          this.standing.push(p);
        };
        // The seller sits behind the goods, a customer stands in front.
        put(
          -0.2,
          -0.86,
          Math.PI,
          ["Produce", "Grains", "Souvenirs"].includes(id) ? 1 : 0,
          [1, 2, 3, 0],
        );
        if (this.rand() < 0.62)
          put(
            0.5 - this.rand(),
            1.05,
            0.3 - this.rand() * 0.6,
            0,
            [0, 1, 2, 4],
          );
      }
    }
    for (const set of ends.values())
      for (const [i, e] of set)
        this.walks[i].next[e] = set.filter(([j]) => j !== i).map(([j]) => j);
    // Beside a wide road, use only the sides with a pavement and no other lane.
    const open = this.walks.filter((w) => !w.old);
    for (const w of open) {
      const dx = (w.bx - w.ax) / w.len,
        dz = (w.bz - w.az) / w.len;
      w.sides = [1, -1].filter((side) => {
        const o = side * (w.w / 2 + 1.1);
        const x = (w.ax + w.bx) / 2 + dz * o,
          z = (w.az + w.bz) / 2 - dx * o;
        return open.every((v) => {
          if (v === w) return true;
          const ex = (v.bx - v.ax) / v.len,
            ez = (v.bz - v.az) / v.len;
          const t = T.MathUtils.clamp(
            (x - v.ax) * ex + (z - v.az) * ez,
            0,
            v.len,
          );
          const d = Math.hypot(x - v.ax - ex * t, z - v.az - ez * t);
          // The strip between two carriageways is a divider, not a footway.
          const across = (v.ax - w.ax) * dz - (v.az - w.az) * dx;
          const beside =
            Math.abs(ex * dx + ez * dz) > 0.9 &&
            across * side > w.w * 0.6 &&
            Math.abs(across) < 17;
          return d > v.w / 2 + 0.5 && !(beside && t > 0 && t < v.len);
        });
      });
    }
    // Walkers carry on along the same lane when the next cell arrives.
    const index = new Map(this.walks.map((w, i) => [name(w), i]));
    this.people.forEach((p, i) => (p.walk = index.get(before[i]) ?? -1));
  }
  private start(p: Person, eye: T.Vector3, near: number, far: number) {
    for (let k = 0; k < 60; k++) {
      const i = Math.floor(this.rand() * this.walks.length);
      const w = this.walks[i];
      if (!w.sides.length) continue;
      // The wide trading lanes carry most of the town, back alleys a few.
      const pull = (w.len / 14) * (w.old ? (w.w >= 4 ? 1 : 0.16) : 1);
      if (this.rand() > pull) continue;
      const t = this.rand() * w.len;
      const x = w.ax + ((w.bx - w.ax) * t) / w.len,
        z = w.az + ((w.bz - w.az) * t) / w.len;
      const d = Math.hypot(x - eye.x, z - eye.z);
      if (d < near || d > far || this.rand() > 1.25 - d / far) continue;
      p.walk = i;
      p.t = t;
      p.dir = this.rand() < 0.5 ? 1 : -1;
      this.lane(p, w);
      p.px = p.pz = 0;
      this.place(p);
      return true;
    }
    p.walk = -1;
    return false;
  }
  private lane(p: Person, w: Walk) {
    // Keep left in the lanes, and on the pavement beside a wide road.
    p.off = w.old
      ? p.dir * (0.15 + this.rand() * Math.min(1.15, w.w / 2 - 0.5))
      : w.sides[Math.floor(this.rand() * w.sides.length)] *
        (w.w / 2 + 1.15 + this.rand() * 0.5);
  }
  private place(p: Person) {
    const w = this.walks[p.walk];
    const dx = (w.bx - w.ax) / w.len,
      dz = (w.bz - w.az) / w.len;
    const x = w.ax + dx * p.t + dz * p.off,
      z = w.az + dz * p.t - dx * p.off;
    return {
      x: x + p.px,
      z: z + p.pz,
      yaw: Math.atan2(-dx * p.dir, -dz * p.dir),
    };
  }
  update(
    dt: number,
    eye: T.Vector3,
    quality: string,
    cells: Iterable<[string, Cell]>,
    hazards: { x: number; z: number; r: number }[],
    blocked: (x: number, z: number) => boolean,
    hidden: boolean,
  ) {
    const zone = this.meshes.length ? kitAt(eye.x, eye.z) : undefined;
    const close =
      zone ||
      kitAt(eye.x + 50, eye.z) ||
      kitAt(eye.x - 50, eye.z) ||
      kitAt(eye.x, eye.z + 50) ||
      kitAt(eye.x, eye.z - 50);
    if (!close || hidden) {
      for (const m of this.meshes) m.visible = false;
      this.stats.people = 0;
      return;
    }
    this.survey(cells);
    const high = quality === "High",
      lite = quality === "Lite";
    const range = high ? 62 : lite ? 34 : 46;
    const want = !this.walks.length
      ? 0
      : Math.round(
          (high ? 76 : lite ? 16 : 34) * (close === "avenue" ? 0.5 : 1),
        );
    // After a jump across town, fill the street at once. Later arrivals walk in.
    if (Math.hypot(eye.x - this.eye.x, eye.z - this.eye.z) > 40)
      this.arriving = 1.2;
    const fresh = this.arriving > 0;
    this.arriving -= dt;
    while (this.people.length < want)
      this.people.push({ ...this.person(), walk: -1 });
    this.people.length = want;
    dt = Math.min(dt, 0.12);
    for (const m of this.meshes) m.count = 0;
    this.eye.copy(eye);
    let walking = 0;
    const drawn: Person[] = [];
    for (const p of this.people) {
      if (p.walk < 0 && !this.start(p, eye, fresh ? 3 : range * 0.6, range))
        continue;
      let w = this.walks[p.walk];
      p.t += p.dir * p.pace * p.gait * dt;
      if (p.t < 0 || p.t > w.len) {
        const e = p.t < 0 ? 0 : 1;
        const from = this.place(p);
        let choice = w.next[e].filter((j) => this.walks[j].sides.length);
        const main = choice.filter((j) => this.walks[j].w >= 4);
        if (w.old && main.length && this.rand() < 0.85) choice = main;
        const end = e ? [w.bx, w.bz] : [w.ax, w.az];
        const was = p.dir;
        let begin = was > 0;
        const spare = Math.abs(p.t < 0 ? p.t : p.t - w.len);
        if (!choice.length) {
          p.dir = -p.dir as 1 | -1;
          p.t = T.MathUtils.clamp(p.t, 0, w.len);
        } else {
          p.walk = choice[Math.floor(this.rand() * choice.length)];
          w = this.walks[p.walk];
          begin = Math.hypot(w.ax - end[0], w.az - end[1]) < 0.1;
          p.dir = begin ? 1 : -1;
          p.t = begin ? Math.min(spare, w.len) : Math.max(0, w.len - spare);
        }
        if (w.old)
          p.off = Math.abs(p.off) > 1.4 ? p.dir * 0.8 : p.dir * Math.abs(p.off);
        else
          p.off =
            (w.sides.includes(Math.sign(p.off) * (begin ? 1 : -1) * was)
              ? Math.sign(p.off) * (begin ? 1 : -1) * was
              : w.sides[0]) *
            (w.w / 2 + 1.15 + (Math.abs(p.off * 7) % 0.5));
        // Carry the small gap between the two lines over, then ease it out.
        p.px = p.pz = 0;
        const to = this.place(p);
        p.px = from.x - to.x;
        p.pz = from.z - to.z;
        if (Math.hypot(p.px, p.pz) > 9) p.px = p.pz = 0;
      }
      const at = this.place(p);
      if (Math.hypot(at.x - eye.x, at.z - eye.z) > range + 8) {
        p.walk = -1;
        continue;
      }
      // Step around vehicles, the player and each other.
      let sx = 0,
        sz = 0,
        slow = 1;
      const shy = (x: number, z: number, r: number) => {
        const dx = at.x - x,
          dz = at.z - z,
          d = Math.hypot(dx, dz);
        if (d >= r || d < 0.001) return;
        const k = (r - d) / r;
        sx += (dx / d) * k;
        sz += (dz / d) * k;
        slow = Math.min(slow, 1 - 0.6 * k);
      };
      for (const h of hazards) shy(h.x, h.z, h.r);
      for (const q of drawn) shy(q.x, q.z, 0.62);
      const ease = Math.exp(-0.9 * dt);
      const px = p.px * ease + sx * dt * 2.6,
        pz = p.pz * ease + sz * dt * 2.6;
      const nx = at.x - p.px + px,
        nz = at.z - p.pz + pz;
      if (!blocked(nx, nz)) {
        p.px = px;
        p.pz = pz;
      } else {
        p.px *= Math.exp(-3 * dt);
        p.pz *= Math.exp(-3 * dt);
      }
      p.gait += (slow - p.gait) * Math.min(1, dt * 5);
      const now = this.place(p);
      let turn = now.yaw - p.yaw;
      turn = Math.atan2(Math.sin(turn), Math.cos(turn));
      p.yaw += fresh ? turn : turn * Math.min(1, dt * 7);
      p.x = now.x;
      p.z = now.z;
      // Nobody is drawn inside a wall or a stall.
      if (blocked(p.x, p.z)) continue;
      p.phase += (p.pace * p.gait * dt * Math.PI * 2) / 1.42;
      drawn.push(p);
      walking++;
      this.draw(p);
    }
    this.meshes[0].castShadow = high;
    const limit = high ? 34 : lite ? 6 : 14;
    const still = this.standing
      .map((p) => ({ p, d: (p.x - eye.x) ** 2 + (p.z - eye.z) ** 2 }))
      .filter(
        ({ p, d }) =>
          d < range * range &&
          !hazards.some((h) => Math.hypot(h.x - p.x, h.z - p.z) < 0.5),
      )
      .sort((a, b) => a.d - b.d)
      .slice(0, limit);
    for (const { p } of still) this.draw(p);
    this.stats = { people: drawn.length + still.length, walking };
    for (const [i, m] of this.meshes.entries()) {
      m.visible = m.count > 0;
      m.castShadow = high && i < this.folk;
      m.instanceMatrix.needsUpdate = this.acts[i].needsUpdate = true;
    }
  }
  private draw(p: Person) {
    const far =
      Math.hypot(p.x - this.eye.x, p.z - this.eye.z) >
      (this.meshes[0].castShadow ? 15 : 0);
    const slot = p.model + (far ? this.folk : 0);
    const mesh = this.meshes[slot];
    if (mesh.count >= 40) return;
    this.m
      .makeRotationY(p.yaw)
      .scale(new T.Vector3(p.size, p.size, p.size))
      .setPosition(p.x, elevation(p.x, p.z) + 0.02, p.z);
    mesh.setMatrixAt(mesh.count, this.m);
    this.acts[slot].setXYZW(
      mesh.count,
      p.phase,
      p.gait && p.walk >= 0 && !p.seat ? Math.max(0, p.gait) : 0,
      p.seat,
      p.tint,
    );
    mesh.count++;
  }
}
