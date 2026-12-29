export type G = T.Group;
export type V = T.Vector3;
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export const pi = Math.PI,
  V = T.Vector3,
  G = T.Group;
type Obj = T.Object3D;
const mats = new Map<string, T.Material>(),
  geos = new Map<string, T.BufferGeometry>();
export function random(seed: number) {
  return () =>
    ((seed = (Math.imul(1664525, seed) + 1013904223) | 0) >>> 0) / 4294967296;
}
export function painted(
  w: number,
  h: number,
  draw: (c: CanvasRenderingContext2D) => void,
) {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  draw(cv.getContext("2d")!);
  const tex = new T.CanvasTexture(cv);
  tex.colorSpace = T.SRGBColorSpace;
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}
export function material(c: string | T.Material) {
  if (typeof c !== "string") return c;
  if (!mats.has(c))
    mats.set(
      c,
      c.startsWith("!")
        ? new T.MeshBasicMaterial({ color: c.slice(1) })
        : new T.MeshLambertMaterial({ color: c }),
    );
  return mats.get(c)!;
}
function geo(k: string, f: () => T.BufferGeometry) {
  if (!geos.has(k)) geos.set(k, f());
  return geos.get(k)!;
}
type Paint = string | T.Material;
export function put(
  g: Obj,
  obj: T.BufferGeometry,
  c: Paint,
  x: number,
  y: number,
  z: number,
  w = 1,
  h = 1,
  d = 1,
) {
  let m = new T.Mesh(obj, material(c));
  g.add(m);
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  m.castShadow = m.receiveShadow = true;
  return m;
}
export function group(g: Obj, x = 0, y = 0, z = 0, rot = 0) {
  let o = new G();
  g.add(o);
  o.position.set(x, y, z);
  o.rotation.y = rot;
  return o;
}
export function box(
  g: Obj,
  c: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  round = false,
) {
  return put(
    g,
    geo(round ? "r" : "b", () =>
      round ? new RoundedBoxGeometry(1, 1, 1, 1, 0.15) : new T.BoxGeometry(),
    ),
    c,
    x,
    y,
    z,
    w,
    h,
    d,
  );
}
export function ball(
  g: Obj,
  c: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  rough = false,
) {
  return put(
    g,
    geo(rough ? "i" : "s", () =>
      rough
        ? new T.IcosahedronGeometry(0.5, 0)
        : new T.SphereGeometry(0.5, 12, 8),
    ),
    c,
    x,
    y,
    z,
    w,
    h,
    d,
  );
}
export function cyl(
  g: Obj,
  c: Paint,
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
  t = 1,
  n = 12,
) {
  return put(
    g,
    geo(t + ":" + n, () => new T.CylinderGeometry(t, 1, 1, n)),
    c,
    x,
    y,
    z,
    r,
    h,
    r,
  );
}
export function rod(
  g: Obj,
  c: Paint,
  a: number[],
  b: number[],
  r: number,
  t = 1,
  n = 8,
) {
  let v = new V(...a),
    u = new V(...b),
    mid = v.clone().lerp(u, 0.5);
  let m = cyl(g, c, mid.x, mid.y, mid.z, r, v.distanceTo(u), t, n);
  m.quaternion.setFromUnitVectors(new V(0, 1, 0), u.sub(v).normalize());
  return m;
}
export function panel(
  g: Obj,
  c: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  rot = 0,
) {
  let m = put(
    g,
    geo("p", () => new T.PlaneGeometry()),
    c,
    x,
    y,
    z,
    w,
    h,
  );
  m.rotation.y = rot;
  return m;
}
// Bake static parts by material, tinting solid surfaces with vertex colors.
const flat = new T.MeshLambertMaterial({ vertexColors: true }),
  bright = new T.MeshBasicMaterial({ vertexColors: true });
export function bake(o: Obj) {
  const groups = new Map<
    T.Material,
    { p: number[]; n: number[]; c: number[]; u: number[]; i: number[] }
  >();
  o.updateWorldMatrix(true, true);
  const inv = o.matrixWorld.clone().invert(),
    v = new V(),
    mat = new T.Matrix4(),
    nm = new T.Matrix3();
  o.traverse((m) => {
    if (!(m instanceof T.Mesh)) return;
    const b = m.geometry,
      attr = b.attributes,
      mt = m.material,
      paint =
        mt.map || mt.userData.mirror
          ? mt
          : mt.isMeshBasicMaterial
            ? bright
            : flat;
    if (!groups.has(paint))
      groups.set(paint, { p: [], n: [], c: [], u: [], i: [] });
    const { p, n, c, u, i } = groups.get(paint)!,
      off = p.length / 3;
    mat.multiplyMatrices(inv, m.matrixWorld);
    nm.getNormalMatrix(mat);
    for (let j = 0; j < attr.position.count; j++) {
      v.fromBufferAttribute(attr.position, j).applyMatrix4(mat);
      p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(attr.normal, j).applyMatrix3(nm).normalize();
      n.push(v.x, v.y, v.z);
      if (mt.map) u.push(attr.uv.getX(j), attr.uv.getY(j));
      else c.push(mt.color.r, mt.color.g, mt.color.b);
    }
    if (b.index) for (let j of b.index.array) i.push(j + off);
    else for (let j = 0; j < attr.position.count; j++) i.push(j + off);
  });
  o.clear();
  for (let [mt, { p, n, c, u, i }] of groups) {
    let b = new T.BufferGeometry();
    for (let [k, a] of Object.entries({
      position: p,
      normal: n,
      color: c,
      uv: u,
    }))
      if (a.length)
        b.setAttribute(k, new T.Float32BufferAttribute(a, k == "uv" ? 2 : 3));
    b.setIndex(i);
    put(o, b, mt, 0, 0, 0);
  }
  return o;
}
const dark = "#171923",
  black = "#0b0d13",
  steel = "#9eacb6",
  red = "#db1429",
  white = "#ffefe1",
  gold = "#f8b337";
const badge = new T.MeshBasicMaterial({
  transparent: true,
  map: painted(256, 220, (c) => {
    c.fillStyle = "#fff7df";
    c.beginPath();
    c.moveTo(10, 123);
    c.lineTo(78, 43);
    c.lineTo(102, 72);
    c.lineTo(152, 9);
    c.lineTo(246, 123);
    c.lineTo(162, 61);
    c.lineTo(179, 106);
    c.lineTo(134, 79);
    c.lineTo(119, 118);
    c.lineTo(77, 80);
    c.fill();
    c.font = "900 62px sans-serif";
    c.textAlign = "center";
    c.fillText("NEPAL", 128, 188);
  }),
});
// A light-weight, world-aligned reflection for the lacquer, visor and brushed metal.
// The gradient and building silhouettes are shared across both motorbikes.
const reflection = painted(512, 128, (c) => {
  const band = c.createLinearGradient(0, 0, 0, 128);
  for (const [k, color] of [
    "#6588bd",
    "#98b5da",
    "#fff6d5",
    "#c6c5ba",
    "#29282b",
    "#826b5d",
    "#3d3942",
    "#16161d",
  ].entries())
    band.addColorStop(k / 7, color);
  c.fillStyle = band;
  c.fillRect(0, 0, 512, 128);
  const r = random(330);
  for (let x = 0; x < 512; x += 14) {
    const top = 34 + r() * 27;
    c.fillStyle = r() > 0.5 ? "#51392d" : "#283440";
    c.fillRect(x, top, 13, 72 - top);
    c.fillStyle = "#ffddaa";
    c.fillRect(x + 2, top + 2, 5, 2);
  }
});
function polished(color: string, power: number, strength: number) {
  const m = new T.MeshPhongMaterial({
    color,
    shininess: power,
    specular: 0xd8d3cc,
  });
  m.userData.mirror = true;
  m.customProgramCacheKey = () => "lacquer";
  m.onBeforeCompile = (shader) => {
    shader.uniforms.reflectStrip = { value: reflection };
    shader.uniforms.glossAmount = { value: strength };
    shader.fragmentShader =
      "uniform sampler2D reflectStrip; uniform float glossAmount;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
    vec3 eyeDir=normalize(vViewPosition);
    vec3 ray=inverseTransformDirection(reflect(-eyeDir,normal),viewMatrix);
    vec2 env=vec2(.5+atan(ray.z,ray.x)*.159155, .54+.48*ray.y);
    vec3 gloss=texture2D(reflectStrip,env).rgb;
    float fresnel=pow(1.-clamp(dot(eyeDir,normal),0.,1.),3.);
    outgoingLight+=gloss*glossAmount*(.1+fresnel*.65+diffuseColor.rgb*.85);
    #include <opaque_fragment>`,
      );
  };
  return m;
}
export const finishes = [
  ["Pomegranate", "#a91020"],
  ["Phewa blue", "#1556b1"],
  ["Pine green", "#085648"],
  ["Marigold", "#f08c18"],
  ["Obsidian", "#151923"],
];
export const finish = polished(finishes[0][1], 65, 0.74);
const alloy = polished("#989492", 75, 1.04),
  visor = polished("#111728", 88, 0.62);
const helmetShell = polished("#202632", 40, 0.5);
export function bike(paint = finish) {
  let g = new G();
  const wheels: G[] = [];
  for (let z of [-0.81, 0.81]) {
    let wheel = group(g, 0, 0.344, z);
    wheels.push(wheel);
    wheel.rotation.order = "YXZ";
    wheel.rotation.y = pi / 2;
    put(
      wheel,
      geo("tire", () => new T.TorusGeometry(0.263, 0.083, 12, 36)),
      black,
      0,
      0,
      0,
      1,
      1,
      z > 0 ? 1.52 : 1,
    );
    for (let r of [0.199, 0.17])
      put(
        wheel,
        geo("rim", () => new T.TorusGeometry(1, 0.052, 6, 32)),
        r > 0.19 ? paint : alloy,
        0,
        0,
        0,
        r,
        r,
        r,
      );
    for (let j = 0; j < 7; j++) {
      let l = group(wheel);
      l.rotation.z = (pi * j * 2) / 7;
      box(l, "#464850", 0, 0.11, 0, 0.037, 0.2, 0.082);
    }
    for (let i = 0; i < 48; i++) {
      const tread = group(wheel);
      tread.rotation.z = (i * pi) / 24;
      box(
        tread,
        "#1c1c20",
        0,
        0.344,
        0,
        0.018,
        0.009,
        z > 0 ? 0.152 : 0.093,
      ).rotation.y = i % 2 ? 0.32 : -0.32;
    }
    for (const s of [-1, 1]) {
      const brake = group(wheel, 0, 0, s * 0.074);
      put(
        brake,
        geo("brakeDisk", () => new T.RingGeometry(0.094, 0.147, 28)),
        alloy,
        0,
        0,
        0,
      ).rotation.y = s < 0 ? pi : 0;
      for (let i = 0; i < 10; i++) {
        const a = (i * pi) / 5;
        box(
          brake,
          black,
          0.124 * Math.sin(a),
          0.124 * Math.cos(a),
          s * 0.001,
          0.011,
          0.011,
          0.002,
        );
      }
    }
    cyl(wheel, alloy, 0, 0, 0, 0.102, 0.14, 1, 20).rotation.x = pi / 2;
  }
  for (let i of [-1, 1]) {
    rod(g, alloy, [i * 0.11, 0.34, -0.81], [i * 0.11, 1.05, -0.52], 0.038);
    rod(g, dark, [i * 0.16, 0.34, 0.81], [i * 0.12, 0.42, 0.01], 0.05);
    rod(g, paint, [i * 0.14, 0.36, 0.65], [i * 0.155, 0.71, 0.32], 0.042);
    rod(g, dark, [i * 0.16, 0.42, 0], [i * 0.18, 0.78, 0.69], 0.045);
    box(g, paint, i * 0.15, 0.744, 0.53, 0.13, 0.185, 0.68, true).rotation.x =
      -0.23;
    rod(g, dark, [0, 1.06, -0.525], [i * 0.395, 1.055, -0.43], 0.028);
    rod(g, dark, [i * 0.3, 1.05, -0.47], [i * 0.445, 1.31, -0.57], 0.014);
    ball(g, black, i * 0.46, 1.31, -0.566, 0.195, 0.113, 0.065);
    ball(g, alloy, i * 0.46, 1.318, -0.54, 0.162, 0.08, 0.024);
    box(g, "!#ff9413", i * 0.219, 0.754, 0.897, 0.092, 0.048, 0.075, true);
    rod(g, alloy, [i * 0.115, 0.33, 0.05], [i * 0.325, 0.33, 0.05], 0.027);
  }
  for (const s of [-1, 1]) {
    const a = new V(s * 0.151, 0.345, 0.734),
      b = new V(s * 0.163, 0.739, 0.52);
    let prev = a;
    for (let j = 0; j <= 52; j++) {
      const curr = a.clone().lerp(b, j / 52);
      curr.x += Math.sin((pi * j) / 3.25) * 0.038;
      curr.z += Math.cos((pi * j) / 3.25) * 0.037;
      rod(g, "#e6a82e", prev.toArray(), curr.toArray(), 0.008, 1, 5);
      prev = curr;
    }
    for (let j = 0; j < 7; j++)
      box(g, alloy, s * 0.174, 0.505 + j * 0.031, -0.17, 0.123, 0.011, 0.29);
    cyl(g, alloy, s * 0.41, 1.054, -0.43, 0.031, 0.15).rotation.z = pi / 2;
  }
  for (const z of [-0.81, 0.81]) {
    const cover = group(g, 0, 0.344, z);
    for (let i = -5; i <= 5; i++) {
      const t = group(cover);
      t.rotation.x = i * 0.142;
      box(
        t,
        z > 0 ? dark : paint,
        0,
        0.385,
        0,
        z > 0 ? 0.248 : 0.182,
        0.027,
        0.063,
      );
    }
  }
  box(g, dark, 0, 0.477, -0.089, 0.4, 0.49, 0.69, true);
  // Teardrop petrol tank, knee recesses, filler cap, chain line and braced rear grab rails.
  const tank = geo("tank", () => {
    const body = new T.SphereGeometry(1, 28, 16),
      attr = body.attributes.position;
    for (let i = 0; i < attr.count; i++) {
      const z = attr.getZ(i),
        y = attr.getY(i);
      attr.setXYZ(
        i,
        attr.getX(i) * (0.26 - 0.075 * z),
        y * 0.2 - z * 0.048,
        z * 0.344,
      );
    }
    body.computeVertexNormals();
    return body;
  });
  put(g, tank, paint, 0, 0.873, -0.307);
  cyl(g, alloy, 0, 1.086, -0.385, 0.073, 0.012, 1, 20);
  cyl(g, dark, 0, 1.094, -0.385, 0.047, 0.012, 1, 16);
  for (const s of [-1, 1]) {
    ball(g, "#26252a", s * 0.21, 0.806, -0.202, 0.063, 0.156, 0.254);
    rod(g, alloy, [s * 0.244, 0.803, 0.392], [s * 0.246, 0.889, 0.81], 0.017);
    rod(g, alloy, [s * 0.246, 0.889, 0.81], [s * 0.185, 0.777, 0.869], 0.017);
    rod(g, alloy, [s * 0.21, 0.455, -0.22], [s * 0.21, 0.554, -0.457], 0.025);
    rod(g, alloy, [s * 0.22, 0.45, -0.24], [s * 0.226, 0.306, 0.16], 0.024);
    cyl(g, alloy, s * 0.215, 0.417, -0.087, 0.109, 0.04, 0.83, 16).rotation.z =
      pi / 2;
    for (let k = 0; k < 6; k++)
      cyl(
        g,
        dark,
        s * 0.237,
        0.417 + Math.cos((k * pi) / 3) * 0.073,
        -0.087 + Math.sin((k * pi) / 3) * 0.073,
        0.011,
        0.012,
        1,
        6,
      ).rotation.z = pi / 2;
    rod(
      g,
      "#313032",
      [s * 0.352, 1.05, -0.43],
      [s * 0.476, 1.05, -0.43],
      0.034,
    );
    rod(g, alloy, [s * 0.322, 1.04, -0.45], [s * 0.484, 1.017, -0.518], 0.009);
    ball(g, "!#ff9834", s * 0.21, 0.908, -0.705, 0.077, 0.057, 0.095);
  }
  rod(g, dark, [-0.14, 0.419, 0.049], [-0.14, 0.47, 0.812], 0.019);
  rod(g, dark, [-0.14, 0.292, 0.049], [-0.14, 0.25, 0.812], 0.019);
  rod(g, alloy, [0.253, 0.339, 0.36], [0.312, 0.487, 0.946], 0.061);
  rod(g, black, [0.278, 0.476, 0.95], [0.28, 0.493, 1.02], 0.055);
  cyl(g, alloy, 0, 1.039, -0.563, 0.1, 0.075, 0.81, 20).rotation.x = 0.5;

  ball(g, dark, 0, 0.95, -0.68, 0.385, 0.42, 0.31);
  ball(g, "!#fff2c6", 0, 0.94, -0.791, 0.288, 0.215, 0.157);
  box(g, dark, 0, 0.805, 0.277, 0.416, 0.15, 0.908, true).rotation.x = -0.115;
  box(g, black, 0, 0.801, 0.825, 0.408, 0.158, 0.194, true);
  box(g, "!#ff1122", 0, 0.823, 0.922, 0.343, 0.084, 0.024, true);
  box(g, "!#ff9c7e", 0, 0.834, 0.937, 0.253, 0.024, 0.01);
  rod(g, alloy, [0.21, 0.24, 0.1], [0.27, 0.49, 0.98], 0.076, 1.25);
  rod(g, black, [0.27, 0.49, 0.98], [0.273, 0.504, 1.01], 0.071);
  box(g, dark, 0, 0.676, 0.975, 0.077, 0.32, 0.04);
  let plate = new T.MeshBasicMaterial({
    map: painted(240, 124, (c) => {
      c.fillStyle = "#b61927";
      c.fillRect(0, 0, 240, 124);
      c.fillStyle = "white";
      c.textAlign = "center";
      c.font = "bold 42px sans-serif";
      c.fillText("BA  97 PA", 120, 43);
      c.font = "bold 79px sans-serif";
      c.fillText("2750", 120, 114);
    }),
  });
  panel(g, plate, 0, 0.663, 1.044, 0.296, 0.15).rotation.x = -0.16;
  for (const w of wheels) {
    g.remove(w);
    bake(w);
  }
  bake(g);
  const stop = put(
    g,
    geo("b", () => new T.BoxGeometry()),
    new T.MeshBasicMaterial({ color: 0xa30908 }),
    0,
    0.823,
    0.946,
    0.34,
    0.073,
    0.018,
  );
  g.userData.stop = stop.material;
  g.add(...wheels);
  g.userData.wheels = wheels;
  return g;
}
// Ring profiles give the head a chin, jaw, cheekbones, eye sockets and nose.
// Shared diffuse atlas. Animate the lips and lids on the face mesh, with the lower
// jaw displacement driven by measured speech energy in the conversation camera.
const skinAtlas = new T.TextureLoader().load("./neighbors.webp");
skinAtlas.colorSpace = T.SRGBColorSpace;
export const topi = new T.MeshLambertMaterial({
  color: localStorage.getItem("topi") || "#8b2536",
});
topi.userData.mirror = true;
function faceMaterial(index: number) {
  const mat = new T.MeshPhongMaterial({
    map: skinAtlas,
    shininess: 12,
    specular: 0x201713,
    side: T.DoubleSide,
  });
  const mood = new T.Vector3();
  mat.userData.mood = mood;
  mat.onBeforeCompile = (s) => {
    s.uniforms.mood = { value: mood };
    s.uniforms.cell = {
      value: new T.Vector2(index % 4, 2 - Math.floor(index / 4)),
    };
    s.uniforms.lipLine = {
      value: [
        0.733, 0.724, 0.73, 0.772, 0.762, 0.677, 0.727, 0.76, 0.75, 0.757, 0.75,
        0.746,
      ][index],
    };
    s.vertexShader =
      "uniform vec3 mood;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
     #include <begin_vertex>
     transformed.y-=.012*mood.x*(1.-smoothstep(.038,.098,position.y));
   `,
      );
    s.fragmentShader =
      "uniform vec3 mood;uniform vec2 cell;uniform float lipLine;\n" +
      s.fragmentShader.replace(
        "#include <map_fragment>",
        `
     vec2 grid=vec2(4.,3.);
     vec2 uv=vMapUv*grid-cell;
     float x=uv.x-.5,y=1.-uv.y;
     float eye=smoothstep(.065,.15,abs(x))*(1.-smoothstep(.34,.44,abs(x)));
     float lid=1.-smoothstep(.028,.115,abs(y-.234));
     uv.y+=eye*lid*mood.y*.105;
     float shape=max(0.,1.-x*x*23.);
     float line=y-lipLine+.035*mood.z*smoothstep(.05,.24,abs(x))*(1.-smoothstep(.22,.37,abs(x)));
     float openWidth=.023*mood.x*shape;
     uv.y+=(sign(line)*openWidth+line-(y-lipLine))*(1.-smoothstep(.04,.17,abs(line)));
     vec4 texel=texture2D(map,(clamp(uv,.012,.988)+cell)/grid);
     float mouth=1.-smoothstep(.0,.007,abs(line)-openWidth);
     texel.rgb=mix(texel.rgb,vec3(.047,.009,.008),mouth*shape*min(1.,mood.x*4.));
     texel.rgb*=1.-.44*eye*mood.y*(1.-smoothstep(.001,.007,abs(y-.244)));
     diffuseColor*=texel;
   `,
      );
  };
  return mat;
}
function head(torso: G, index: number) {
  const geoHead = geo("face" + index, () => {
    const rows = [
      // height, lateral radius, depth, centre, nose projection, texture height
      [0.752, 0.049, 0.062, -0.046, 0, 0.987],
      [0.777, 0.089, 0.096, -0.028, 0, 0.95],
      [0.814, 0.113, 0.121, -0.014, 0.005, 0.765],
      [0.836, 0.123, 0.126, -0.009, 0, 0.687],
      [0.86, 0.132, 0.134, -0.004, 0.032, 0.55],
      [0.884, 0.141, 0.14, 0, 0.022, 0.44],
      [0.92, 0.143, 0.131, 0.002, 0.011, 0.237],
      [0.949, 0.145, 0.145, 0.002, 0.009, 0.116],
      [0.993, 0.143, 0.145, 0.008, 0, 0.012],
      [1.055, 0.126, 0.129, 0.012, 0, 0.01],
      [1.095, 0.028, 0.059, 0.023, 0, 0.01],
    ];
    const xyz: number[] = [],
      uv: number[] = [],
      ids: number[] = [];
    for (const [i, [y, w, d, z, b, v]] of rows.entries())
      for (let j = 0; j <= 28; j++) {
        const a = (j / 14 - 1) * pi,
          x = Math.sin(a);
        const front = Math.cos(a);
        xyz.push(w * x, y, z - d * front - b * Math.exp(-a * a * 17));
        const u =
          front < 0
            ? x > 0
              ? 0.015
              : 0.985
            : T.MathUtils.clamp(0.5 - 0.592 * x, 0.015, 0.985);
        uv.push(((index % 4) + u) / 4, (3 - Math.floor(index / 4) - v) / 3);
        const k = i * 29 + j;
        if (i && j) ids.push(k - 30, k - 1, k, k - 30, k, k - 29);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(ids);
    g.computeVertexNormals();
    return g;
  });
  const skinMat = faceMaterial(index);
  put(
    torso,
    geoHead,
    skinMat,
    0,
    0,
    0,
    index === 5 || index === 8 ? 1.05 : index === 4 ? 0.94 : 1,
  );
  torso.userData.mood = skinMat.userData.mood;
  const hair = [3, 8].includes(index)
    ? "#56504d"
    : index === 4
      ? "#3e251f"
      : "#1d1516";
  ball(torso, hair, 0, 1.035, 0.015, 0.322, 0.176, 0.343);
  if (![0, 3, 7, 8, 11].includes(index)) {
    const sign = index % 2 === 1 ? 1 : -1;
    ball(
      torso,
      hair,
      0.027 * sign,
      1.017,
      -0.081,
      0.266,
      0.127,
      0.178,
    ).rotation.z = 0.26 * sign;
    for (let i = 0; i < 8; i++) {
      const x = 0.028 * i - 0.094;
      ball(
        torso,
        hair,
        x,
        1.039 + x * 0.29 * sign + Math.sin(i * 3.5) * 0.004,
        -0.087 + x * x * 2,
        0.051,
        0.104,
        0.17,
      ).rotation.z = -0.69 * sign;
    }
  }
  ball(torso, hair, 0, 0.939, 0.087, 0.298, 0.282, 0.211);
  if (index === 3 || index === 7) {
    for (const s of [-1, 1]) {
      const lens = put(
        torso,
        geo("glasses", () => new T.TorusGeometry(1, 0.052, 5, 22)),
        "#34271d",
        s * 0.059,
        0.915,
        -0.15,
        0.05,
        0.038,
        0.044,
      );
      lens.rotation.y = -s * 0.29;
      rod(
        torso,
        "#34271d",
        [s * 0.107, 0.921, -0.136],
        [s * 0.147, 0.923, 0.012],
        0.003,
      );
    }
    rod(
      torso,
      "#34271d",
      [-0.015, 0.919, -0.166],
      [0.015, 0.919, -0.166],
      0.003,
    );
  }
  for (const side of [-1, 1]) {
    ball(torso, hair, 0.133 * side, 0.952, 0.017, 0.052, 0.16, 0.143);
    ball(torso, "#b86e48", side * 0.142, 0.89, 0.005, 0.046, 0.077, 0.048);
  }
}
const fabric = new T.TextureLoader().load("./cloth.webp");
fabric.colorSpace = T.SRGBColorSpace;
const leather = new T.MeshPhongMaterial({
  map: fabric,
  shininess: 17,
  specular: 0x3e3636,
});
const denim = new T.MeshLambertMaterial({ map: fabric });
function outfit(g: G, shirt: string, legs: string, hero: boolean) {
  const cloth = hero
    ? leather
    : new T.MeshLambertMaterial({
        map: fabric,
        color: new T.Color(shirt).multiplyScalar(2.4),
      });
  g.traverse((m) => {
    if (!(m instanceof T.Mesh)) return;
    const isPants = m.material === material(legs);
    if (m.material !== material(shirt) && !(hero && isPants)) return;
    m.material = isPants ? denim : cloth;
    const geom = (m.geometry = m.geometry.clone());
    const { uv, position: v } = geom.attributes;
    for (let i = 0; i < uv.count; i++) {
      let u = uv.getX(i),
        y = uv.getY(i);
      if (geom.type === "LatheGeometry") {
        // Project the two jacket panels independently onto the curved shoulders.
        u = T.MathUtils.clamp(0.5 + v.getX(i) * 1.86, 0, 1);
        y = v.getY(i) / 0.73;
        if (hero && v.getZ(i) < 0) u += 1;
      }
      if (!hero) u = 1.0001 + u * 0.9998;
      uv.setXY(
        i,
        Math.floor(u * 0.999) * 0.5 + 0.012 + 0.475 * (u > 1 ? u - 1 : u),
        0.014 + 0.47 * y + (isPants || !hero ? 0 : 0.5),
      );
    }
  });
}
function jacket(g: G, color: string) {
  // Gathered hem, ribbing and folded fabric
  const points = [
    [0.201, 0.03],
    [0.215, 0.092],
    [0.233, 0.105],
    [0.214, 0.121],
    [0.226, 0.147],
    [0.222, 0.181],
    [0.201, 0.237],
    [0.211, 0.253],
    [0.208, 0.29],
    [0.225, 0.372],
    [0.242, 0.45],
    [0.255, 0.532],
    [0.267, 0.598],
    [0.242, 0.647],
    [0.172, 0.692],
    [0.124, 0.71],
  ];
  const shape = geo("jacket", () => {
    const m = new T.LatheGeometry(
      points.map(([x, y]) => new T.Vector2(x, y)),
      22,
    );
    const att = m.getAttribute("position");
    for (let i = 0; i < att.count; i++)
      att.setY(i, att.getY(i) + Math.sin(i * 0.414) * 0.009);
    m.computeVertexNormals();
    return m;
  });
  put(g, shape, color, 0, 0, 0, 1, 1, 0.741);
  rod(g, "#4b3630", [0, 0.055, -0.163], [0, 0.362, -0.171], 0.007);
  rod(g, "#4b3630", [0, 0.362, -0.171], [0, 0.637, -0.208], 0.007);
  for (const s of [-1, 1]) {
    rod(
      g,
      "#402829",
      [s * 0.115, 0.18, -0.141],
      [s * 0.188, 0.285, -0.09],
      0.013,
    );
    rod(
      g,
      "#e3cda0",
      [s * 0.09, 0.634, -0.185],
      [s * 0.065, 0.44, -0.194],
      0.006,
    );
  }
}
export function human(
  riding = false,
  hero = false,
  color = "#f5b436",
  style = 0,
  articulate = true,
  faceIndex = hero ? 0 : 1 + (style % 11),
) {
  let g = new G(),
    torso = group(g, 0, riding ? 0.88 : 0.92, riding ? 0.125 : 0),
    pants = hero
      ? "#223148"
      : ["#303241", "#483936", "#2a4051", "#433743"][style % 4],
    j = hero ? "#a01e24" : color,
    skin = ["#b97047", "#a45a3b", "#d79162", "#975939", "#ca8754"][style % 5];
  torso.rotation.x = riding ? -0.23 : 0;
  jacket(torso, j);
  ball(torso, j, 0, 0.614, 0, 0.558, 0.234, 0.355);
  const collar = put(
    torso,
    geo("collar", () => new T.TorusGeometry(1, 0.21, 8, 26)),
    j,
    0,
    0.701,
    0,
    0.145,
    0.146,
    0.155,
  );
  collar.rotation.x = pi / 2;
  for (const side of [-1, 1]) {
    rod(
      torso,
      j,
      [side * 0.124, 0.697, -0.092],
      [side * 0.067, 0.61, -0.192],
      0.024,
    );
    ball(torso, "#b5a383", side * 0.092, 0.628, -0.181, 0.021, 0.021, 0.012);
  }
  cyl(torso, dark, 0, 0.042, 0, 0.23, 0.085).scale.z = 0.174;
  ball(torso, pants, 0, 0, 0, 0.453, 0.305, 0.34);
  cyl(torso, "#714436", 0, 0.743, 0.015, 0.084, 0.205, 0.9);
  ball(torso, "#6c4030", 0, 0.738, 0.004, 0.176, 0.129, 0.163);
  if (hero) {
    for (let sign of [-1, 1]) {
      rod(
        torso,
        "#6c171a",
        [sign * 0.14, 0.059, 0.143],
        [sign * 0.183, 0.59, 0.156],
        0.009,
      );
      rod(
        torso,
        "#efcf96",
        [sign * 0.157, 0.076, 0.138],
        [sign * 0.201, 0.57, 0.147],
        0.003,
      );
    }
    for (let y = 0; y < 3; y++) {
      ball(
        torso,
        y % 2 ? "#981720" : "#821421",
        0,
        0.105 + y * 0.031,
        0.097,
        0.406,
        0.046,
        0.17,
      ).rotation.z = 0.065 - y * 0.06;
    }
    cyl(torso, black, 0, 0.725, 0, 0.158, 0.092, 1.1);
    ball(torso, "#981323", 0, 0.638, 0.114, 0.46, 0.19, 0.246);
    panel(torso, badge, 0, 0.42, 0.198, 0.298, 0.246).rotation.x = 0.04;
    if (riding) {
      ball(torso, "#181c25", 0, 0.946, -0.022, 0.409, 0.464, 0.452);
      ball(torso, helmetShell, 0, 1, -0.025, 0.416, 0.351, 0.448);
      ball(torso, visor, 0, 0.956, -0.073, 0.429, 0.261, 0.439);
      ball(torso, finish, 0, 0.939, -0.021, 0.09, 0.493, 0.483);
      ball(torso, dark, 0, 0.824, -0.023, 0.413, 0.162, 0.441);
      box(torso, white, 0, 0.947, 0.211, 0.115, 0.048, 0.012, true);
    }
  }
  const skull = new G();
  const woman = [2, 4, 6, 8, 10].includes(faceIndex);
  if (!hero || !riding) {
    head(skull, faceIndex);
    if (hero) {
      cyl(skull, topi, 0, 1.13, 0, 0.171, 0.17, 0.92).rotation.z = -0.09;
      cyl(skull, white, 0, 1.094, 0, 0.172, 0.02);
    }
  }
  if (!hero && !riding) {
    const trim = style % 2 ? "#edcb7e" : "#742532";
    if (woman) {
      // Long tunic, scarf, bun and earrings
      cyl(torso, j, 0, -0.105, 0, 0.303, 0.52, 0.71).scale.z = 0.233;
      cyl(torso, trim, 0, -0.348, 0, 0.306, 0.03).scale.z = 0.233;
      ball(skull, black, 0, 0.942, 0.15, 0.29, 0.284, 0.19);
      ball(skull, black, 0, 0.839, 0.196, 0.16, 0.156, 0.167);
      for (let i = 0; i < 3; i++) {
        const fold = put(
          torso,
          geo("scarfFold", () => new T.TorusGeometry(1, 0.21, 6, 18)),
          trim,
          0,
          0.675 + 0.027 * i,
          0,
          0.151 - i * 0.012,
          0.148 - i * 0.01,
          0.136,
        );
        fold.rotation.set(pi / 2 + 0.24 - i * 0.046, 0.078 * (i - 1), 0.04);
      }
      for (const s of [-1, 1]) {
        ball(skull, "#ffc868", s * 0.168, 0.863, -0.016, 0.034, 0.055, 0.034);
        rod(
          torso,
          trim,
          [s * 0.134, 0.703, 0.027],
          [s * 0.177, 0.145, 0.139],
          0.045,
        );
      }
    } else if ([3, 7].includes(faceIndex)) {
      // Topi and waistcoat
      cyl(skull, "#73383a", 0, 1.113, 0, 0.18, 0.172, 0.87).rotation.z = 0.09;
      for (const y of [1.069, 1.142])
        cyl(skull, "#e1b884", 0, y, 0, 0.179, 0.014).rotation.z = 0.09;
      cyl(torso, pants, 0, 0.341, 0, 0.227, 0.574, 1.27).scale.z = 0.183;
      for (let y = 0.17; y < 0.6; y += 0.093)
        ball(torso, trim, 0, y, -0.202, 0.022, 0.022, 0.045);
    } else {
      // Day pack and shoulder straps
      box(torso, pants, 0, 0.373, 0.221, 0.389, 0.47, 0.213, true);
      box(torso, "#594e45", 0, 0.311, 0.322, 0.314, 0.207, 0.081, true);
      for (const s of [-1, 1])
        rod(
          torso,
          pants,
          [s * 0.173, 0.694, 0],
          [s * 0.165, 0.19, -0.153],
          0.036,
        );
    }
  }
  const neck = group(torso, 0, 0.762, 0);
  neck.add(skull);
  skull.position.y = -0.762;
  if (faceIndex === 6) {
    // Nima's camera and neck strap.
    for (const i of [-1, 1])
      rod(
        torso,
        dark,
        [i * 0.125, 0.69, -0.08],
        [i * 0.075, 0.394, -0.2],
        0.014,
      );
    box(torso, dark, 0, 0.365, -0.228, 0.231, 0.15, 0.097, true);
    cyl(torso, "#1a212b", 0, 0.365, -0.303, 0.063, 0.09, 0.77).rotation.x =
      pi / 2;
    cyl(torso, "#415675", 0, 0.365, -0.352, 0.041, 0.009).rotation.x = pi / 2;
  }
  if ([2, 10].includes(faceIndex)) {
    box(torso, "#dbcca9", 0, 0.285, -0.179, 0.335, 0.48, 0.039);
    box(torso, "#8a4531", 0, 0.241, -0.209, 0.265, 0.104, 0.027);
  }
  if (faceIndex === 5 || faceIndex === 9) {
    for (const y of [0.23, 0.31])
      box(torso, "#d2d2a9", 0, y, -0.165, 0.33, 0.034, 0.025);
  }
  const joints: G[] = [];
  let limbs: G[] = [];
  for (let i of [-1, 1]) {
    let arm = group(torso, i * 0.254, 0.595, 0),
      leg = group(g, i * 0.106, 0.901, riding ? 0.138 : 0);
    if (riding) {
      arm.rotation.x = hero ? 0.915 : 0.42;
      arm.rotation.z = i * (hero ? 0.29 : 0.03);
      leg.rotation.x = 1.04;
      leg.rotation.z = i * 0.25;
    }
    limbs.push(arm, leg);
    ball(arm, j, 0, 0, 0, 0.219, 0.22, 0.21);
    rod(arm, j, [0, 0.02, 0], [0, -0.355, 0], 0.104, 0.84);
    if (hero)
      for (let y of [-0.12, -0.16]) cyl(arm, white, 0, y, 0, 0.099, 0.022);
    let elbow = group(arm, 0, -0.32, 0);
    elbow.rotation.x = riding ? (hero ? 0.87 : 0.5) : 0.15;
    rod(elbow, j, [0, 0, 0], [0, -0.295, 0], 0.091, 0.72);
    cyl(elbow, j, 0, -0.275, 0, 0.079, 0.066, 0.92);
    ball(elbow, hero ? dark : skin, 0, -0.327, 0, 0.119, 0.151, 0.147);
    ball(
      elbow,
      hero ? dark : skin,
      -i * 0.055,
      -0.336,
      -0.035,
      0.047,
      0.095,
      0.057,
    );
    for (let k = 0; k < 4; k++)
      ball(
        elbow,
        hero ? "#302526" : skin,
        0.007 * i,
        -0.393,
        0.039 - k * 0.027,
        0.088,
        0.058,
        0.028,
        true,
      );
    for (let k = 0; k < 3; k++)
      cyl(
        arm,
        j,
        0,
        -0.228 - k * 0.036,
        0,
        0.101 - k * 0.003,
        0.036,
        0.87,
        10,
      ).rotation.z = i * 0.12;
    rod(leg, pants, [0, 0, 0], [0, -0.444, 0], 0.13, 0.78);
    let knee = group(leg, 0, -0.423, 0);
    if (!riding && articulate) joints.push(elbow, knee);
    knee.rotation.x = riding ? -1.74 : 0;
    ball(knee, pants, 0, 0, 0, 0.21, 0.211, 0.218);
    rod(knee, pants, [0, 0, 0], [0, -0.395, 0], 0.102, 0.72);
    cyl(knee, pants, 0, -0.301, 0, 0.09, 0.064, 1.06);
    box(knee, dark, 0, -0.39, -0.045, 0.17, 0.142, 0.298, true);
    box(knee, white, 0, -0.446, -0.045, 0.177, 0.038, 0.312, true);
  }
  outfit(g, j, pants, hero);
  if (faceIndex === 11) {
    for (const arm of [joints[0], joints[2]])
      if (arm) ball(arm, "#841d20", 0, -0.326, -0.018, 0.198, 0.242, 0.23);
  }
  if (riding) bake(g);
  else {
    limbs.forEach((a, i) => {
      const joint = joints[i];
      if (joint) {
        a.remove(joint);
        bake(joint);
      }
      bake(a);
      if (joint) a.add(joint);
      g.attach(a);
    });
    torso.remove(neck);
    bake(neck);
    // Keep a pivot at the base of the neck for independent gaze and nods.
    bake(torso);
    torso.add(neck);
    g.userData.neck = neck;
    g.userData.mood = skull.userData.mood;
    g.userData.face = faceIndex;
  }
  g.scale.set(woman ? 0.8 : 0.9, 0.946, 0.94);
  return { g, limbs, joints, torso };
}
export function vehicle(bus: boolean, color: string) {
  let g = new G(),
    len = bus ? 5.2 : 3.7,
    top = bus ? 1.71 : 1.115;
  box(g, color, 0, 0.681, 0, 1.79, 0.87, len, true);
  box(
    g,
    "#24394b",
    0,
    top,
    0,
    1.676,
    bus ? 1.37 : 0.77,
    bus ? len - 0.13 : 2.34,
    true,
  );
  box(g, color, 0, bus ? 2.37 : 1.5, 0, 1.73, 0.14, bus ? len : 2.25, true);
  if (bus) box(g, "#1b85ae", 0, 0.721, 0, 1.81, 0.222, len + 0.03);
  else box(g, gold, 0, 1.63, 0, 0.491, 0.139, 0.237);
  for (let i of [-1, 1]) {
    for (let z of [-1, 1]) {
      cyl(
        g,
        dark,
        i * 0.813,
        0.332,
        z * len * 0.323,
        0.33,
        0.251,
        1,
        12,
      ).rotation.z = pi / 2;
      cyl(g, steel, i * 0.948, 0.332, z * len * 0.323, 0.17, 0.028).rotation.z =
        pi / 2;
      box(
        g,
        z > 0 ? "!#ff251b" : "!#fff9db",
        i * 0.619,
        0.733,
        z * len * 0.5,
        0.342,
        0.168,
        0.04,
      );
    }
    for (let z = bus ? -2 : -0.9; z < len * 0.38; z += 1)
      box(g, color, i * 0.832, top, z, 0.042, bus ? 1.34 : 0.691, 0.084);
  }
  return bake(g);
}

// Compact hatchback. Cross sections describe bumper, beltline and roof.
export function hatch() {
  const car = new G(),
    paint = "#235879",
    trim = "#151b24",
    glass = "#182e40";
  const profile = [
    [-2.05, 0.78, 0.78],
    [-1.86, 0.903, 0.94],
    [-1.25, 0.938, 1.01],
    [-0.62, 0.945, 1.025],
    [0.88, 0.946, 1.08],
    [1.79, 0.921, 1.12],
    [1.97, 0.84, 0.99],
  ];
  function shell(rows: number[][], col: string) {
    let tr: number[] = [];
    for (let i = 1; i < rows.length; i++) {
      let [a, w, h, y = 0.32, b = w * 0.92] = rows[i - 1],
        [d, f, k, u = 0.32, m = f * 0.92] = rows[i];
      let p = [
          [-w, y, a],
          [-b, h, a],
          [b, h, a],
          [w, y, a],
        ],
        q = [
          [-f, u, d],
          [-m, k, d],
          [m, k, d],
          [f, u, d],
        ];
      function quad(A: number[], B: number[], C: number[], D: number[]) {
        tr.push(...A, ...B, ...C, ...A, ...C, ...D);
      }
      for (let j = 0; j < 3; j++) quad(p[j], q[j], q[j + 1], p[j + 1]);
      if (i === 1) quad(...(p as [number[], number[], number[], number[]]));
      if (i === rows.length - 1) quad(q[3], q[2], q[1], q[0]);
    }
    let obj = new T.BufferGeometry();
    obj.setAttribute("position", new T.Float32BufferAttribute(tr, 3));
    obj.computeVertexNormals();
    let geo2 = obj.clone();
    let pos = geo2.attributes.position;
    for (let i = 0; i < pos.count; i += 3) {
      let v = new V().fromBufferAttribute(pos, i);
      pos.setXYZ(i, pos.getX(i + 2), pos.getY(i + 2), pos.getZ(i + 2));
      pos.setXYZ(i + 2, v.x, v.y, v.z);
    }
    geo2.computeVertexNormals();
    put(car, geo2, col, 0, 0, 0);
    put(car, obj, col, 0, 0, 0);
  }
  shell(profile, paint);
  shell(
    [
      [-1.24, 0.857, 1.012, 1, 0.85],
      [-0.54, 0.86, 1.571, 1, 0.678],
      [1.17, 0.86, 1.588, 1, 0.695],
      [1.8, 0.83, 1.115, 1, 0.82],
    ],
    glass,
  );
  box(car, paint, 0, 1.578, 0.318, 1.413, 0.086, 1.875, true);
  box(car, trim, 0, 0.384, 0, 1.791, 0.21, 4.06, true);
  for (let i of [-1, 1]) {
    for (let [z, Z, c] of [
      [-1.238, -0.54, paint],
      [0.193, 0.19, trim],
      [1.27, 1.09, paint],
      [1.81, 1.16, paint],
    ] as const)
      rod(car, c, [i * 0.866, 1.018, z], [i * 0.684, 1.581, Z], 0.046);
    box(car, paint, i * 0.955, 1.068, -0.71, 0.264, 0.141, 0.191, true);
    box(car, trim, i * 0.877, 0.99, 0.17, 0.058, 0.067, 3.05);
    for (let z of [-0.03, 0.994])
      box(car, steel, i * 0.901, 0.902, z, 0.035, 0.043, 0.211, true);
    for (let z of [-1.314, 1.271]) {
      let w = group(car, i * 0.883, 0.348, z);
      cyl(w, black, 0, 0, 0, 0.345, 0.224, 1, 28).rotation.z = pi / 2;
      cyl(w, steel, i * 0.115, 0, 0, 0.23, 0.021, 1, 28).rotation.z = pi / 2;
      cyl(w, trim, i * 0.133, 0, 0, 0.198, 0.016, 1, 24).rotation.z = pi / 2;
      for (let j = 0; j < 6; j++)
        box(w, steel, i * 0.154, 0, 0, 0.021, 0.385, 0.029).rotation.x =
          (pi * j) / 6;
    }
    box(car, "!#ffe7bd", i * 0.575, 0.776, -1.999, 0.466, 0.109, 0.091, true);
    box(car, trim, i * 0.579, 0.823, 1.957, 0.507, 0.215, 0.06, true);
    for (let dy of [0.78, 0.86])
      box(car, "!#ff192a", i * 0.579, dy, 1.998, 0.446, 0.043, 0.031);
    cyl(car, steel, i * 0.62, 0.302, 1.99, 0.079, 0.17).rotation.x = pi / 2;
    cyl(car, black, i * 0.62, 0.304, 2.081, 0.057, 0.01).rotation.x = pi / 2;
  }
  box(car, trim, 0, 0.649, -2.048, 0.665, 0.19, 0.06);
  box(car, paint, 0, 1.586, 1.333, 1.527, 0.07, 0.388);
  box(car, "!#ff2632", 0, 1.565, 1.53, 0.464, 0.035, 0.036);
  box(car, trim, 0, 0.776, 1.975, 0.563, 0.216, 0.03);
  panel(
    car,
    new T.MeshBasicMaterial({
      map: painted(320, 120, (c) => {
        c.fillStyle = "#b41425";
        c.fillRect(0, 0, 320, 120);
        c.fillStyle = "white";
        c.font = "bold 48px sans-serif";
        c.fillText("BA  15  CHA", 11, 51);
        c.fillText("7 2 7 1", 71, 104);
      }),
    }),
    0,
    0.776,
    1.998,
    0.516,
    0.184,
  );
  bake(car);
  return car;
}
