import * as T from "three";
type Rows = number[][];
let body: [Rows, number[]], heads: Rows[];
export async function loadFigures() {
  const r = await fetch("./people.bin");
  if (!r.ok || !r.body) throw Error("Could not load character geometry");
  [body, ...heads] = await new Response(
    r.body.pipeThrough(new DecompressionStream("gzip")),
  ).json();
}
const clamp = (u: number) => T.MathUtils.clamp(u, 0.012, 0.988);
export function faceShape(index: number) {
  const rows =
    heads[[2, 4, 6, 10].includes(index) ? 1 : [3, 8].includes(index) ? 2 : 0];
  const xyz: number[] = [],
    uv: number[] = [],
    ids: number[] = [];
  const n = rows[0].length;
  for (let i = 0; i < rows.length; i++) {
    const y = 5.84 + (2.22 * i) / (rows.length - 1);
    const center =
      y < 6.15
        ? 0.89 - (y - 5.84) * 0.42
        : y < 6.54
          ? 0.76 - (y - 6.15) * 0.54
          : y < 7
            ? 0.55 - (y - 6.54) * 0.196
            : 0.46;
    for (let j = 0; j <= n; j++) {
      const a = (j / n - 0.5) * 2 * Math.PI,
        r = rows[i][j % n],
        x = Math.sin(a) * r,
        z = Math.cos(a) * r + center - 0.39;
      xyz.push(
        x * 0.139 * (index === 5 ? 1.07 : index === 4 ? 0.94 : 1),
        0.757 + (y - 5.84) * 0.133,
        -z * 0.139,
      );
      const u = clamp(0.5 - x * 0.89),
        v = clamp(0.235 + (7.02 - y) * 0.67);
      uv.push(((index % 4) + u) / 4, (3 - Math.floor(index / 4) - v) / 3);
      const k = i * (n + 1) + j;
      if (i && j) ids.push(k - n - 2, k - 1, k, k - n - 2, k, k - n - 1);
    }
  }
  for (let j = 1; j < n; j++) ids.push(0, j, j + 1);
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(ids);
  geo.computeVertexNormals();
  return geo;
}
export function scalp(face: T.BufferGeometry, index: number) {
  // Trim the head surface along a swept hairline, with a small lift at the crown.
  const p = face.attributes.position,
    v: number[] = [],
    ids: number[] = [];
  const n = 48;
  for (let j = 0; j <= n; j++) {
    const a = (j / n - 0.5) * Math.PI * 2;
    const front = T.MathUtils.smoothstep(Math.cos(a), 0.08, 0.78);
    const start =
      10 + 7 * (1 + Math.cos(a)) + front * (6 + 1.45 * Math.sin(4 * a + index));
    for (let i = 0; i <= 20; i++) {
      const t = i / 20,
        row = start + (39 - start) * t;
      const k = Math.min(38, Math.floor(row)),
        f = row - k,
        h = k * (n + 1) + j;
      const q = new T.Vector3()
        .fromBufferAttribute(p, h)
        .lerp(new T.Vector3().fromBufferAttribute(p, h + n + 1), f);
      const lift =
        0.016 +
        0.063 * Math.sin(Math.PI * t * 0.84) +
        0.009 * Math.sin(17 * a + 9 * t);
      v.push(q.x * (1 + lift), q.y + 0.003 + lift * t * 0.21, q.z * (1 + lift));
      const l = j * 21 + i;
      if (i && j) ids.push(l - 22, l - 21, l, l - 22, l, l - 1);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
  g.setIndex(ids);
  g.computeVertexNormals();
  return g;
}
const shared = new Map<string, T.BufferGeometry>();
function garment(hero: boolean, color: string, style: number) {
  const key = hero ? "hero" : color;
  if (shared.has(key)) return shared.get(key)!;
  const [rows, ids] = body,
    geo = new T.BufferGeometry();
  const pos: number[] = [],
    indices: number[] = [],
    weights: number[] = [],
    uv: number[] = [],
    colors: number[] = [];
  const tint = new T.Color(color).multiplyScalar(2.65);
  const skin = new T.Color(hero ? "#231717" : "#9d6143");
  const white = new T.Color(0xffffff);
  const shoe = new T.Color(style % 3 ? "#281f1a" : "#171519");
  for (const row of rows) {
    const [x, y, z] = row;
    pos.push(x, y, z);
    const bones = [0, 1, 2, 3, 4].filter((i) => row[i + 3] > 0);
    while (bones.length < 4) bones.push(-1);
    for (const b of bones) {
      let bone = b < 0 ? 0 : row[b + 8];
      if ((bone === 4 || bone === 8) && y < 0.115) bone = x < 0 ? 9 : 10;
      indices.push(bone);
      weights.push(b < 0 ? 0 : row[b + 3]);
    }
    const [kind, front, u, v] = row.slice(13);
    const legs = kind === 2;
    const swatch = legs ? 0 : hero ? 2 + front : 1;
    uv.push(
      kind >= 3 ? -1 : ((swatch % 2) + clamp(u)) / 2,
      (Math.floor(swatch / 2) + clamp(v)) / 2,
    );
    const c =
      kind === 4
        ? shoe
        : kind === 5
          ? new T.Color("#79432f")
          : kind === 3
            ? skin
            : hero || legs
              ? white
              : tint;
    colors.push(c.r, c.g, c.b);
  }
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.setAttribute("skinWeight", new T.Float32BufferAttribute(weights, 4));
  geo.setAttribute("skinIndex", new T.Uint16BufferAttribute(indices, 4));
  geo.setIndex(ids);
  geo.computeVertexNormals();
  shared.set(key, geo);
  return geo;
}
const fabric = new T.TextureLoader().load("./cloth.webp");
fabric.colorSpace = T.SRGBColorSpace;
const cloth = new T.MeshPhongMaterial({
  map: fabric,
  vertexColors: true,
  side: T.DoubleSide,
  shininess: 13,
  specular: 0x231f1c,
});
cloth.onBeforeCompile = (s) => {
  s.fragmentShader = s.fragmentShader.replace(
    "#include <map_fragment>",
    `
   if(vMapUv.x>=0.){
    diffuseColor*=texture2D(map,vMapUv);
   }
 `,
  );
};
function joint(parent: T.Object3D, x: number, y: number, z = 0) {
  const j = new T.Bone();
  j.position.set(x, y, z);
  parent.add(j);
  return j;
}
export function figure(hero: boolean, color: string, style: number) {
  const g = new T.Group(),
    torso = joint(g, 0, 0.92),
    bones = [torso],
    limbs: T.Bone[] = [],
    joints: T.Bone[] = [];
  for (const s of [-1, 1]) {
    const arm = joint(torso, 0.231 * s, 0.56),
      leg = joint(g, 0.111 * s, 0.91);
    const elbow = joint(arm, 0.021 * s, -0.289),
      knee = joint(leg, 0, -0.392, -0.016);
    limbs.push(arm, leg);
    joints.push(elbow, knee);
    bones.push(arm, elbow, leg, knee);
  }
  const ankles = [
    joint(joints[1], 0, -0.43, 0.016),
    joint(joints[3], 0, -0.43, 0.016),
  ];
  bones.push(...ankles);
  const mesh = new T.SkinnedMesh(garment(hero, color, style), cloth);
  g.add(mesh);
  g.updateMatrixWorld(true);
  mesh.bind(new T.Skeleton(bones));
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.boundingSphere = new T.Sphere(new T.Vector3(0, 0.95, 0), 1.42);
  return { g, torso, limbs, joints, ankles };
}

// Collapse subpixel detail in distant hands, hair and faces. Keep the same
// bind pose and attribute buffers so a distance change never restarts a gait.
export function residentDetail(g: T.Group) {
  const levels: {
    mesh: T.Mesh;
    near: T.BufferGeometry;
    far: T.BufferGeometry;
  }[] = [];
  g.traverse((o) => {
    if (!(o instanceof T.Mesh)) return;
    const near: T.BufferGeometry = o.geometry;
    const ids = near.index?.array;
    if (!ids || ids.length < 3000) return;
    const p = near.attributes.position;
    const cells = new Map<number, number>();
    const to = new Uint16Array(p.count);
    const hand = o instanceof T.SkinnedMesh;
    const scale = hand ? 54 : 64;
    for (let i = 0; i < p.count; i++) {
      if (hand && body[0][i][13] !== 3) {
        to[i] = i;
        continue;
      }
      const key =
        Math.round(p.getX(i) * scale) +
        256 * Math.round(p.getY(i) * scale) +
        65536 * Math.round(p.getZ(i) * scale);
      const first = cells.get(key);
      if (first === undefined) cells.set(key, i);
      to[i] = first ?? i;
    }
    const triangles: number[] = [];
    for (let i = 0; i < ids.length; i += 3) {
      const a = to[ids[i]],
        b = to[ids[i + 1]],
        c = to[ids[i + 2]];
      if (a !== b && b !== c && a !== c) triangles.push(a, b, c);
    }
    if (triangles.length > ids.length * 0.91) return;
    const far = new T.BufferGeometry();
    for (const [k, attr] of Object.entries(near.attributes))
      far.setAttribute(k, attr);
    far.setIndex(triangles);
    levels.push({ mesh: o, near, far });
  });
  return (distant: boolean) => {
    for (const item of levels)
      item.mesh.geometry = distant ? item.far : item.near;
  };
}
