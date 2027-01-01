import { crown } from "./chaitya";
import { frieze, jaali } from "./ornament";
import { newari, hillHouse, triplePagoda, tile } from "./nepali";
import { homes, facadeMap, lime, goldLeaf, paving, stone } from "./material";
import * as T from "three";
import {
  painted,
  group,
  random,
  bake,
  box,
  ball,
  rod,
  cyl,
  panel,
  G,
  pi,
  V,
} from "./art";
const ivory = "#fff1cf",
  brick = "#a53b27",
  dark = "#332426",
  gold = "#ffb328",
  metal = "#39404a";
const colors = [
  "#e6a04f",
  "#d77d55",
  "#9cd0cb",
  "#f4d89d",
  "#bb553a",
  "#ffd987",
  "#ebbaa1",
  "#edce94",
];
const signs = [
  "नेपाली खाजा घर",
  "EVEREST  TREKS",
  "काठमाडौं स्टोर",
  "हिमाल फार्मेसी",
  "MOMO HOUSE",
  "मोबाइल पसल",
  "KTM  MOTORS",
  "चिया चौतारी",
  "नेपाली हस्तकला",
  "जूनतारा भट्टी  ·  JUN TARA",
];
export const startX = -3658,
  startZ = -1175,
  angle = 0.105;
export function local(x: number, z: number) {
  return new V(
    startX + x * Math.cos(angle) - z * Math.sin(angle),
    0,
    startZ + x * Math.sin(angle) + z * Math.cos(angle),
  );
}
export function along(x: number, z: number) {
  return new V(x - startX, 0, z - startZ).applyAxisAngle(new V(0, 1, 0), angle);
}
// The straight Ring Road market has fixed kerbs at ±8 m. Four source
// nodes drift up to 3.4 m towards the stalls. Project only these junctions
// onto the market centreline, including side roads sharing the same node.
// Data coordinates here are in half-metres.
export function alignMarket(points: number[], start = 0) {
  for (let i = start; i < points.length; i += 2) {
    const x = points[i],
      z = points[i + 1];
    if (
      (x === -7318 && z === -2333) ||
      (x === -7310 && z === -2439) ||
      (x === -7289 && z === -2671) ||
      (x === -7275 && z === -2781)
    ) {
      const p = local(0, along(x / 2, z / 2).z);
      points[i] = p.x * 2;
      points[i + 1] = p.z * 2;
    }
  }
}
// Keep the delivery side of the market clear of automatic kerb parking.
export function loadingZone(x: number, z: number) {
  const p = along(x, z);
  return p.x < -4 && p.x > -12 && p.z > -195 && p.z < 15;
}
// Each cutout is painted with clusters of individually lit leaves.
const foliage = new T.MeshLambertMaterial({
  side: T.DoubleSide,
  alphaTest: 0.48,
  map: painted(512, 512, (c) => {
    let rnd = random(114);
    for (let k = 0; k < 132; k++) {
      let theta = rnd() * pi * 2,
        r =
          Math.sqrt(rnd()) *
          (184 + 32 * Math.sin(theta * 5) + 24 * Math.sin(theta * 9)),
        x = 256 + Math.sin(theta) * r,
        y = 256 + Math.cos(theta) * r;
      let shade = 0.64 + ((512 - y) / 512) * 0.44 + rnd() * 0.32;
      for (let i = 0; i < 39; i++) {
        let a = rnd() * pi * 2,
          t = Math.sqrt(rnd()) * 42,
          l = shade * (0.6 + rnd() * 0.76);
        c.fillStyle = "rgb(" + l * 64 + "," + l * 94 + "," + l * 37 + ")";
        c.beginPath();
        c.ellipse(
          x + Math.cos(a) * t,
          y + Math.sin(a) * t,
          6.8,
          3.8,
          a,
          0,
          pi * 2,
        );
        c.fill();
      }
    }
  }),
});
// Thin backlit leaves pick up some of the directional light even when
// their shaded faces point towards the player.
foliage.onBeforeCompile = (shader) => {
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <opaque_fragment>",
    `
    #if NUM_DIR_LIGHTS > 0
      float lightThrough=max(0.,dot(-normal,directionalLights[0].direction));
      float forwardLight=pow(max(0.,dot(-normalize(vViewPosition),directionalLights[0].direction)),3.);
      outgoingLight+=diffuseColor.rgb*vec3(1.18,1.05,.51)*directionalLights[0].color*lightThrough*(.06+.205*forwardLight);
    #endif
    #include <opaque_fragment>`,
  );
};
// Stagger crossed leaf cards so the low planting keeps its volume from
// either side of a path. This shares the tree material and its lighting.
export function hedge(g: G, x: number, z: number, r: () => number) {
  const width = 0.67 + r() * 0.61,
    height = width * (0.64 + 0.3 * r());
  for (let i = 0; i < 3; i++) {
    const leaves = panel(
      g,
      foliage,
      x,
      height * 0.39 - 0.09,
      z,
      width,
      height,
      (i * pi) / 3 + r() * 0.35,
    );
    leaves.rotation.order = "YXZ";
    leaves.rotation.x = 0.16 + r() * 0.32;
  }
}
export function tree(g: T.Object3D, x: number, z: number, r: () => number) {
  let t = group(g, x, 0, z);
  t.scale.setScalar(0.65 + r() * 0.51);
  cyl(t, "#594233", 0, 2.41, 0, 0.207, 4.87, 0.62, 7);
  for (let i = 0; i < 8; i++) {
    let a = i * 2.4 + x * 0.93 + z * 0.67,
      h = 4.3 + r() * 3.62,
      d = (8.6 - h) * (0.52 + 0.17 * Math.cos(x + a)),
      X = Math.sin(a) * d,
      Z = Math.cos(a) * d;
    rod(t, "#47372a", [0, 2.2 + r(), 0], [X, h, Z], 0.097, 0.23, 5);
    let w = r() * 1.6 + 2.74;
    // Secondary forks use the parent's bearing and keep the placement
    // random stream untouched for neighbouring trees and street furniture.
    if (i % 2 === 0) {
      const X2 = X * 0.76 + 1.01 * Math.cos(a),
        Z2 = Z * 0.76 - 1.01 * Math.sin(a);
      rod(
        t,
        "#584332",
        [X * 0.53, 2.53 + (h - 2.53) * 0.53, Z * 0.53],
        [X2, h - 0.26, Z2],
        0.064,
        0.26,
        4,
      );
      const tip = panel(
        t,
        foliage,
        X2,
        h - 0.23,
        Z2,
        w * 0.67,
        w * 0.58,
        a + 0.4,
      );
      tip.rotation.x = 0.34;
    }
    for (let j = 0; j < 2; j++) {
      let crown = panel(
        t,
        foliage,
        X,
        h,
        Z,
        w,
        w * (0.82 + 0.16 * Math.sin(a)),
        a + (pi * j) / 2,
      );
      crown.rotation.x = r() * 0.67 - 0.3;
    }
  }
}
// Lower-cost crowns for wooded slopes, including a card visible from above.
export function canopy(g: G, x: number, z: number, r: () => number) {
  const h = 5 + r() * 6,
    w = h * (0.72 + r() * 0.35),
    a = r() * pi;
  cyl(g, "#4c3928", x, h * 0.34, z, 0.21, h * 0.73, 0.49, 6);
  for (let i = 0; i < 3; i++) {
    const m = panel(g, foliage, x, h * 0.71, z, w, w * 0.94, a + (pi * i) / 3);
    m.rotation.order = "YXZ";
    m.rotation.x = 0.18 + 0.32 * i;
  }
  panel(g, foliage, x, h * 0.84, z, w * 0.94, w * 0.92, a).rotation.x = pi / 2;
}
const brickwork = new T.MeshLambertMaterial({
  map: painted(768, 768, (c) => {
    const rnd = random(432);
    c.fillStyle = "#a4775a";
    c.fillRect(0, 0, 768, 768);
    for (let i = 0; i < 96; i++)
      for (let j = -1; j < 40; j++) {
        let f = 0.74 + 0.36 * rnd();
        c.fillStyle = "rgb(" + f * 160 + "," + f * 81 + "," + f * 51 + ")";
        c.fillRect(19.2 * j + (i % 2) * 9.6, i * 8, 18.4, 7.4);
      }
    for (let i = 0; i < 80000; i++) {
      c.fillStyle = rnd() > 0.5 ? "#2a120f29" : "#ffeba52b";
      c.fillRect(rnd() * 768, rnd() * 768, 1, 2);
    }
  }),
});
// A single atlas and a low-resolution cloth grid for all five colours.
const fabric = new T.MeshLambertMaterial({
  side: T.DoubleSide,
  map: painted(1280, 320, (c) => {
    const r = random(714);
    ["#294c8e", "#f1e5ca", "#aa322b", "#26745c", "#e6a831"].forEach(
      (color, i) => {
        c.save();
        c.translate(256 * i, 0);
        c.fillStyle = color;
        c.fillRect(0, 0, 256, 320);
        c.fillStyle = "#241a1438";
        c.fillRect(0, 0, 256, 14);
        for (let j = 0; j < 320; j += 3) c.fillRect(0, j, 256, 0.65);
        c.fillStyle = "#fff6d325";
        for (let x = 0; x < 256; x += 4) c.fillRect(x, 0, 1, 320);
        for (let k = 0; k < 4000; k++)
          c.fillRect(r() * 256, r() * 320, 1 + r() * 3, 1 + r() * 2);
        c.strokeStyle = "#211718a3";
        c.lineWidth = 2;
        c.strokeRect(15, 26, 226, 274);
        c.strokeRect(21, 32, 214, 262);
        // Printed wheel and borders. No imitation writing.
        c.translate(128, 163);
        for (const radius of [10, 17, 50, 58, 66]) {
          c.beginPath();
          c.arc(0, 0, radius, 0, 2 * pi);
          c.stroke();
        }
        for (let j = 0; j < 8; j++) {
          c.beginPath();
          c.moveTo(0, 17);
          c.lineTo(0, 50);
          c.moveTo(-8, 62);
          c.lineTo(0, 79);
          c.lineTo(8, 62);
          c.stroke();
          c.rotate(pi / 4);
        }
        c.lineWidth = 3;
        for (const sign of [-1, 1]) {
          for (let k = 0; k < 4; k++)
            for (let j = 0; j < 12; j++) {
              const x = (j - 6) * 16 + 8,
                y = (88 + 10 * k) * sign;
              c.strokeRect(x - 4, y - 2, 8, 4);
            }
        }
        c.restore();
      },
    );
  }),
});
export function flags(g: T.Object3D, a: number[], b: number[], size = 0.48) {
  const from = new V(...a),
    to = new V(...b);
  const n = Math.max(1, Math.floor(from.distanceTo(to) / size));
  const lateral = new V(a[2] - b[2], 0, b[0] - a[0]).normalize();
  function point(i: number) {
    const p = from.clone().lerp(to, i / n);
    p.y -= Math.sin((i / n) * pi) * Math.min(1.33, n * size * 0.13);
    return p;
  }
  for (let i = 0; i < n; i++) {
    const l = point(i),
      r = point(i + 1);
    rod(g, dark, l.toArray(), r.toArray(), 0.012, 1, 4);
    const cloth = new T.PlaneGeometry(1, 1, 4, 3),
      { uv, position } = cloth.attributes;
    const wind = 0.22 + 0.26 * Math.sin(i * 1.7);
    for (let j = 0; j < uv.count; j++) {
      const u = uv.getX(j),
        v = 1 - uv.getY(j);
      const p = l.clone().lerp(r, 0.054 + 0.89 * u);
      p.addScaledVector(
        lateral,
        size * v * (wind + 0.117 * Math.sin(u * 7 + v * 2 + i)),
      );
      p.y -=
        size * v * (1.13 - 0.29 * Math.abs(wind) + 0.054 * Math.cos(u * 5 + i));
      position.setXYZ(j, p.x, p.y, p.z);
      uv.setX(j, ((i % 5) + 0.018 + 0.964 * u) / 5);
    }
    cloth.computeVertexNormals();
    g.add(new T.Mesh(cloth, fabric));
  }
}
export function stupa(g: T.Object3D, streams = 8) {
  let t = group(g);
  for (let i = 0; i < 4; i++)
    cyl(t, lime, 0, 0.38 + 0.72 * i, 0, 9 - i * 0.8, 0.76, 1, 32);
  crown(t);
  for (let i = 0; i < 32; i++) {
    const q = group(t, 0, 0, 0, (i * pi) / 16);
    box(q, lime, 0, 1.11, 8.63, 1.76, 2.221, 0.53);
    box(q, "#453328", 0, 1.09, 8.932, 1.284, 1.046, 0.078);
    box(q, "#a2341d", 0, 1.714, 9.04, 1.46, 0.139, 0.589).rotation.x = 0.29;
    if (i % 4 === 0) frieze(q, 1.658, 9.35, 1.51, 0.183);
    box(q, ivory, 0, 2.19, 8.71, 1.794, 0.112, 0.761);
    for (let j = -1; j <= 1; j++) {
      cyl(q, "#ab7129", j * 0.388, 1.1, 9, 0.161, 0.738);
      for (let h of [0.822, 1.34]) cyl(q, gold, j * 0.388, h, 9, 0.166, 0.036);
    }
  }
  for (let i = 0; i < streams; i++)
    flags(
      t,
      [0, 17, 0],
      [
        Math.cos((i * pi * 2) / streams) * (streams > 8 ? 17 : 12),
        2,
        Math.sin((i * pi * 2) / streams) * (streams > 8 ? 17 : 12),
      ],
      0.37,
    );
  return t;
}
export function pagoda(g: T.Object3D) {
  for (let i = 0; i < 4; i++)
    box(g, "#b67452", 0, i * 0.4 + 0.2, 0, 12 - i, 0.42, 12 - i);
  for (let i = 0; i < 3; i++) {
    let y = 1.6 + i * 4.25,
      w = 7 - i * 1.67;
    box(g, brick, 0, y + 1.63, 0, w, 3.3, w);
    for (let k = 0; k < 4; k++) {
      let face = group(g, 0, y, 0, (k * pi) / 2);
      for (let j = -2; j <= 2; j++) {
        box(face, dark, (j * w) / 4, 1.52, w * 0.52, 0.24, 3.14, 0.32);
        rod(
          face,
          dark,
          [(j * w) / 4, 2, w * 0.5],
          [(j * w) / 4, 3.4, w * 0.5 + 1.58],
          0.122,
        );
      }
      box(face, dark, 0, 1.4, w * 0.5, w * 0.37, 2.8, 0.15);
      box(face, gold, 0, 2.78, w * 0.5, w * 0.39, 0.142, 0.22);
      panel(face, jaali, 0, 1.671, w * 0.5 + 0.161, w * 0.344, 1.79);
      frieze(face, 2.625, w * 0.5 + 0.202, w * 0.444, 0.286);
      for (const s of [-1, 1])
        box(
          face,
          "#6e3623",
          s * w * 0.18,
          1.313,
          w * 0.5 + 0.19,
          0.125,
          2.675,
          0.113,
        );
      box(face, "#985930", 0, 0.57, w * 0.5 + 0.182, w * 0.411, 0.137, 0.16);
      frieze(face, 2.62, w * 0.52 + 0.168, w + 0.2, 0.245);
    }
    for (let k = 0; k < 4; k++) {
      let roof = cyl(
        g,
        k == 0 ? "#d88c34" : k == 1 ? "#4a2221" : "#74322a",
        0,
        y + 3.1 + k * 0.46,
        0,
        (w + 4.4 - k * 1.62) * 0.707,
        0.53,
        0.84,
        4,
      );
      roof.rotation.y = pi / 4;
    }
    for (let a of [-1, 1])
      for (let b of [-1, 1])
        rod(
          g,
          gold,
          [a * w * 0.5, y + 3.28, b * w * 0.5],
          [a * (w * 0.5 + 2.29), y + 3.57, b * (w * 0.5 + 2.29)],
          0.11,
          0.42,
        );
  }
  cyl(g, gold, 0, 16, 0, 0.48, 3, 0.04);
  ball(g, gold, 0, 16, 0, 1, 0.8, 1);
}
export const storefront = new T.MeshLambertMaterial({
  map: facadeMap,
  emissiveMap: facadeMap,
  emissive: 0x696058,
});
const altFront = new T.MeshLambertMaterial({
  map: homes,
  emissiveMap: homes,
  emissive: 0x595148,
});
const faces = Array.from({ length: 16 }, (_, i) => {
  const b = new T.PlaneGeometry();
  const uv = b.getAttribute("uv");
  for (let j = 0; j < 4; j++)
    uv.setXY(
      j,
      ((i % 4) + 0.013 + 0.974 * uv.getX(j)) / 4,
      (3 - Math.floor(i / 4) + 0.013 + 0.974 * uv.getY(j)) / 4,
    );
  return b;
});
export function frontage(
  g: G,
  i: number,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
) {
  const m = new T.Mesh(faces[i % 16], i >= 16 ? altFront : storefront);
  m.position.set(x, y, z);
  m.scale.set(w, h, 1);
  g.add(m);
}
export function district() {
  const lamps: number[] = [];
  const root = new G();
  root.position.copy(local(0, 0));
  root.rotation.y = -angle;
  const r = random(787),
    boards = signs.map(
      (s, i) =>
        new T.MeshBasicMaterial({
          map: painted(768, 128, (c) => {
            c.fillStyle = ["#bf2427", "#115588", "#d44226", "#188164"][i % 4];
            c.fillRect(0, 0, 768, 128);
            c.strokeStyle = ivory;
            c.lineWidth = 6;
            c.strokeRect(5, 6, 758, 116);
            c.fillStyle = "#fff6d3";
            c.font =
              i == 1 || i == 4 || i == 6
                ? "800 82px Barlow"
                : "700 78px Noto Sans Devanagari";
            c.textAlign = "center";
            c.fillText(s, 384, 96, 720);
          }),
        }),
    );
  const plaster = colors.map(
    (color) => new T.MeshLambertMaterial({ color, map: lime.map }),
  );
  for (let side of [-1, 1]) {
    let edge = group(root, side * 8, 0, 0);
    box(edge, paving, side * 2.1, 0.015, -80, 4.3, 0.242, 240);
    for (let k = -18; k < 96; k++)
      box(edge, k % 2 ? "#302e30" : ivory, 0, 0.076, -2 * k, 0.3, 0.222, 2);
    for (let i = -2; i < 16; i++) {
      let z = -i * 11.6 - 2;
      if ((side == 1 && i >= 1 && i <= 4) || (side == -1 && i >= 4 && i <= 6))
        continue;
      lamps.push(side * 10.78, 2.24, z);
      const wall = group(root, side * 12, 0, z, (-side * pi) / 2),
        stories = 2 + Math.floor(r() * 3),
        col = colors[Math.floor(r() * 8)];
      // Two hand-placed examples in the market keep the shopfront interaction lane clear.
      if (side === -1 && (i === 2 || i === 10)) {
        const shop = group(wall, 0, 0, -3.68);
        shop.scale.set(1.72, 1.4, 1.6);
        newari(shop);
        frontage(shop, i === 2 ? 17 : 6, 0, 1.42, 2.36, 5.42, 1.96);
        panel(shop, boards[i === 2 ? 8 : 2], 0, 2.65, 2.64, 4.62, 0.59);
        continue;
      }
      if (side === 1 && i === 7) {
        const home = group(wall, 0, 0, -4.2);
        home.scale.set(1.7, 1.43, 1.68);
        hillHouse(home);
        continue;
      }
      box(
        wall,
        i % 3 == 0 ? brickwork : plaster[colors.indexOf(col)],
        0,
        stories * 1.62,
        -5.9,
        11.5,
        stories * 3.24,
        11.8,
      );
      box(wall, "#413a3b", 0, 1.44, 0, 10.98, 2.74, 0.16);
      for (let j = -1; j <= 1; j++) {
        const id =
          side === -1 && i === 9
            ? [6, 2, 4][j + 1]
            : (i + j + side) % 3 === 0
              ? 16 + ((i * 7 + j + 25) % 8)
              : (i * 3 + 32 + j + side + 2) % 8;
        frontage(wall, id, j * 3.61, 1.453, 0.105, 3.57, 2.67);
        box(wall, "#41271d", j * 3.61 - 1.8, 1.4, 0.19, 0.147, 2.67, 0.26);
        box(wall, "#665143", j * 3.61, 0.17, 0.24, 3.58, 0.16, 0.52);
        if (id == 2 || id == 0) {
          for (let d of [-1, 1]) {
            box(
              wall,
              "#76452d",
              j * 3.61 + d * 1.32,
              0.454,
              0.95,
              0.46,
              0.61,
              0.44,
            );
            cyl(
              wall,
              "#cca760",
              j * 3.61 + d * 1.32,
              0.845,
              0.95,
              0.192,
              0.2,
              1,
            );
          }
        }
      }
      if (i % 2 === 0) {
        let stall = group(wall, 3.2, 0, 1.06);
        box(stall, "#633920", 0, 0.564, 0, 2.4, 0.875, 0.874);
        for (let u = -2; u <= 2; u++) {
          box(stall, "#ae743d", u * 0.458, 1.02, 0, 0.431, 0.191, 0.813);
          for (let v = 0; v < 8; v++)
            ball(
              stall,
              ["#b22317", "#ed9e24", "#7e953c", "#cd5e13", "#a9b146"][u + 2],
              u * 0.458 + 0.17 * (v % 2) - 0.085,
              1.139,
              (v % 4) * 0.182 - 0.29 + (v > 3 ? 0.06 : 0),
              0.173,
              0.18,
              0.186,
              true,
            );
        }
      }
      let idx = ((i + 8) * 3 + (side == 1 ? 2 : 0)) % 8;
      if (i % 3 === 1) {
        const blade = group(wall, 4.53, 5.19, 1.48, (side * pi) / 2);
        box(blade, metal, 0, 0, 0, 2.95, 1.22, 0.16);
        for (let dir of [-1, 1])
          panel(
            blade,
            boards[(idx + 2) % 8],
            0,
            0,
            dir * 0.09,
            2.93,
            1.153,
            dir < 0 ? pi : 0,
          );
      }
      if (side === -1 && i === 9) {
        idx = 9;
        // Keep the counter behind the pavement edge used by the guide.
        box(wall, "#63371e", -2.97, 0.64, 0.5, 2.5, 0.94, 0.7);
        box(wall, "#452a1a", -2.97, 1.14, 0.51, 2.56, 0.1, 0.78);
        for (let bottle = 0; bottle < 6; bottle++) {
          const x = -3.85 + bottle * 0.23,
            glass = bottle % 2 ? "#2b4a31" : "#79401a";
          cyl(wall, glass, x, 1.33, 0.52, 0.072, 0.27, 1, 10);
          cyl(wall, glass, x, 1.5, 0.52, 0.034, 0.12, 1, 10);
          cyl(wall, ivory, x, 1.33, 0.52, 0.073, 0.1, 1, 10);
        }
      }
      panel(wall, boards[idx], 0, 3.05, 0.35, 9.05, 1.39);
      for (let j = 0; j < 18; j++)
        box(
          wall,
          j % 2 ? ivory : idx % 2 ? "#194483" : "#bb2a29",
          -4.67 + j * 0.55,
          2.34,
          0.8,
          0.557,
          0.09,
          1.38,
        ).rotation.x = 0.29;
      for (let f = 1; f < stories; f++) {
        let y = f * 3.24;
        for (let side of [-1, 1]) {
          let edge = group(wall, side * 5.76, y, -6, (side * pi) / 2);
          for (let x of [-3.9, 0, 3.9]) {
            box(edge, dark, x, 1.67, 0.012, 1.914, 1.89, 0.092);
            box(edge, "#304358", x, 1.67, 0.064, 1.69, 1.76, 0.028);
            box(edge, ivory, x, 2.69, 0.07, 2.2, 0.094, 0.481);
            box(edge, dark, x, 1.67, 0.112, 0.065, 1.87, 0.035);
          }
        }
        if ((i + side + f) % 3 === 0) {
          // A split AC unit with a metal fan grille and a rainwater downpipe.
          box(wall, "#c9c4ae", -4.63, y + 1.04, 0.33, 1.06, 0.76, 0.52);
          cyl(
            wall,
            "#494441",
            -4.78,
            y + 1.04,
            0.602,
            0.289,
            0.039,
            1,
            14,
          ).rotation.x = pi / 2;
          for (let slat = -3; slat <= 3; slat++)
            box(
              wall,
              "#a89f91",
              -4.78,
              y + 1.04 + slat * 0.069,
              0.63,
              0.577,
              0.021,
              0.012,
            );
        }
        cyl(wall, metal, 5.01, y + 1.62, 0.146, 0.061, 3.24, 1, 7);
        for (let j = -1; j <= 1; j++) {
          let x = j * 3.34;
          frontage(
            wall,
            (i % 3 === 0 ? 8 : 12) + ((j + f + 3) % 4),
            x,
            y + 1.74,
            0.02,
            3.35,
            3,
          );
          if ((i + f + j) % 3 === 0) {
            box(wall, "#73462a", x, y + 0.56, 0.842, 0.96, 0.496, 0.31);
            for (let v = -2; v <= 2; v++)
              ball(
                wall,
                v % 2 ? "#51702e" : "#394e25",
                x + v * 0.18,
                y + 0.94,
                0.814,
                0.38,
                0.42,
                0.376,
                true,
              );
          }
          box(wall, ivory, x, y + 2.92, 0.175, 2.67, 0.119, 0.56);
        }
        box(wall, ivory, 0, y + 0.2, 0.49, 11.49, 0.22, 1.55);
        for (let j = 0; j <= 30; j++)
          box(wall, metal, -5.36 + j * 0.357, y + 0.8, 1.198, 0.04, 1, 0.045);
        for (let j of [0.55, 1.25])
          box(wall, metal, 0, y + j, 1.196, 10.99, 0.067, 0.072);
      }
      box(wall, ivory, 0, stories * 3.24, 0, 11.56, 0.29, 1.6);
      box(
        wall,
        i % 3 == 0 ? brickwork : plaster[colors.indexOf(col)],
        0,
        stories * 3.24 + 0.456,
        -0.22,
        11.4,
        0.82,
        0.38,
      );
      const roof = stories * 3.24;
      const X = i % 2 === 0 ? 2 : -3.8;
      cyl(wall, "#242932", X, roof + 1, -1.39, 0.89, 1.94, 0.974, 18);
      for (const y of [0.35, 0.64, 1.54, 1.78])
        cyl(wall, "#35373a", X, roof + y, -1.39, 0.926, 0.072, 1, 18);
      cyl(wall, "#1c1d22", X, roof + 2, -1.39, 0.5, 0.134);
      if (i % 3 === 0) {
        box(wall, "#756358", -X, roof + 1.14, -3.79, 3.43, 2.28, 3.39);
        box(wall, ivory, -X, roof + 2.31, -3.79, 3.71, 0.17, 3.65);
        box(wall, dark, -X, roof + 1.31, -2.064, 1.65, 1.05, 0.082);
        box(wall, metal, -X, roof + 1.31, -2, 0.094, 1.05, 0.092);
      }
    }
    for (let i = -1; i < 8; i++) {
      let z = -i * 27 - 7;
      if (!(side == 1 && i == 1)) tree(root, side * 9.9, z + 2, r);
      let x = side * 8.65;
      cyl(root, "#77726c", x, 4.7, z, 0.126, 9.6, 0.62);
      for (let y of [7.9, 8.7, 9.2]) {
        box(root, metal, x, y, z, 1.66, 0.1, 0.1);
        for (let k of [-0.6, 0.6]) {
          let last = [x + k, y, z];
          for (let j = 1; j <= 6; j++) {
            let next = [
              x + k,
              y - Math.sin((j * pi) / 6) * (0.69 + k * 0.38),
              z - j * 4.5,
            ];
            rod(root, "#241e22", last, next, 0.026, 1, 4);
            last = next;
          }
        }
      }
      rod(root, metal, [x, 6.45, z], [side * 6, 7.25, z], 0.075);
      lamps.push(side * 6, 7.12, z);
      box(root, metal, side * 6, 7.25, z, 1.16, 0.16, 0.395);
    }
  }
  for (let z of [-13, -60, -135])
    flags(root, [-12, 9.7, z], [12, 8.4, z - 5], 0.69);
  // Nepali double pennant on a roadside pole
  cyl(root, metal, 9.8, 4.9, -19, 0.052, 9.8);
  let flag = new T.MeshBasicMaterial({
    side: T.DoubleSide,
    transparent: true,
    alphaTest: 0.35,
    map: painted(256, 320, (c) => {
      c.beginPath();
      c.moveTo(5, 5);
      c.lineTo(229, 132);
      c.lineTo(102, 132);
      c.lineTo(231, 301);
      c.lineTo(5, 301);
      c.closePath();
      c.fillStyle = "#dc1636";
      c.strokeStyle = "#193a86";
      c.lineWidth = 10;
      c.fill();
      c.stroke();
      c.fillStyle = "white";
      c.beginPath();
      c.arc(62, 84, 25, 0, pi);
      c.fill();
      c.beginPath();
      for (let i = 0; i < 24; i++) {
        let a = (i * pi) / 12,
          r = i % 2 ? 22 : 34;
        c.lineTo(65 + Math.sin(a) * r, 218 + Math.cos(a) * r);
      }
      c.fill();
    }),
  });
  panel(root, flag, 10.82, 8.45, -19, 2.18, 2.86);
  let temple = group(root, -16, 0, -59, pi / 2);
  triplePagoda(temple);
  let shrine = group(root, 20, 0, -34);
  stupa(shrine).scale.setScalar(0.81);
  bake(root);
  const bulbs = new T.BufferGeometry();
  bulbs.setAttribute("position", new T.Float32BufferAttribute(lamps, 3));
  const glow = new T.PointsMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    size: 3,
    map: painted(128, 128, (c) => {
      const grad = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, "#ffffef");
      grad.addColorStop(0.08, "#ffdb9edd");
      grad.addColorStop(0.36, "#ffa33f40");
      grad.addColorStop(1, "#ff813000");
      c.fillStyle = grad;
      c.fillRect(0, 0, 128, 128);
    }),
  });
  root.add(new T.Points(bulbs, glow));
  return { root, glow };
}

export function courtyard(parent: T.Scene) {
  // Centroid of the named OSM Chabahil Stupa polygon.
  const root = group(parent, 2551.44, 0, -1758.98);
  const plaza = cyl(root, stone, 0, -0.07, 0, 19, 0.188, 1, 48);
  plaza.receiveShadow = true;
  stupa(root).scale.setScalar(0.86);
  for (let i = 0; i < 8; i++) {
    const a = group(root, 0, 0, 0, (pi * (i + 0.5)) / 4);
    box(a, stone, 0, 0.26, 10.5, 1.72, 0.52, 1.69);
    box(a, lime, 0, 0.66, 10.5, 1.412, 0.321, 1.393);
    if (i % 2 === 0) {
      ball(a, lime, 0, 0.906, 10.5, 1.402, 1.28, 1.42);
      box(a, gold, 0, 1.574, 10.5, 0.45, 0.38, 0.45);
      cyl(a, gold, 0, 2.21, 10.5, 0.384, 1.07, 0.02);
    } else {
      // Cast bronze figures in arched niches
      box(a, "#642825", 0, 1.42, 10.234, 1.424, 1.382, 0.212);
      cyl(a, "#642825", 0, 2.09, 10.234, 0.71, 0.221, 1, 24).rotation.x =
        pi / 2;
      let body = group(a, 0, 0.94, 10.64);
      ball(body, "#c88428", 0, 0.41, 0, 0.612, 0.883, 0.436);
      ball(body, gold, 0, 1, 0.025, 0.426, 0.511, 0.427);
      ball(body, "#302421", 0, 1.187, 0, 0.44, 0.28, 0.42);
      ball(body, gold, 0, 1.326, 0, 0.225, 0.189, 0.234);
      for (let s of [-1, 1]) {
        rod(
          body,
          "#c4833b",
          [s * 0.249, 0.665, 0.03],
          [s * 0.406, 0.29, 0.038],
          0.117,
        );
        rod(
          body,
          gold,
          [s * 0.406, 0.29, 0.038],
          [s * 0.042, 0.25, 0.28],
          0.096,
          0.77,
        );
        ball(body, "#cc852a", s * 0.235, 0.085, 0.08, 0.71, 0.304, 0.483);
      }
    }
  }
  for (let j of [-1, 1]) {
    let cart = group(root, 6, 0, j * 10, 0.3);
    box(cart, "#822a25", 0, 0.58, 0, 1.7, 0.965, 0.78);
    box(cart, "#412a1d", 0, 1.09, 0, 1.92, 0.11, 0.92);
    cyl(cart, dark, 0, 1.95, 0, 0.037, 1.83);
    cyl(cart, "#a32d23", 0, 2.74, 0, 1.48, 0.46, 0.15, 12);
    for (let k = -3; k <= 3; k++)
      cyl(cart, gold, k * 0.233, 1.216, 0.153, 0.066, 0.17, 1.55);
  }
  return bake(root);
}
export function tieredTemple(g: T.Object3D, tiers = 3, gilded = false) {
  for (let i = 0; i < 4; i++)
    box(g, "#b67452", 0, i * 0.4 + 0.2, 0, 12 - i, 0.42, 12 - i);
  for (let i = 0; i < tiers; i++) {
    let y = 1.6 + i * 4.25,
      w = 7 - i * (tiers === 5 ? 1.03 : 1.67);
    box(g, brickwork, 0, y + 1.63, 0, w, 3.3, w);
    for (let k = 0; k < 4; k++) {
      let face = group(g, 0, y, 0, (k * pi) / 2);
      for (let j = -2; j <= 2; j++) {
        box(face, dark, (j * w) / 4, 1.52, w * 0.52, 0.24, 3.14, 0.32);
        rod(
          face,
          dark,
          [(j * w) / 4, 2, w * 0.5],
          [(j * w) / 4, 3.4, w * 0.5 + 1.58],
          0.122,
        );
      }
      for (let n = -6; n <= 6; n++) {
        const x = (n * w) / 13;
        box(face, "#291d19", x, 2.79, w * 0.5 + 1, 0.081, 0.114, 2.35);
        box(face, "#43251b", x, 1.48, w * 0.5 + 0.08, 0.065, 2.51, 0.11);
        if (n % 3 === 0) {
          rod(
            face,
            "#896334",
            [x, 2.94, w * 0.5 + 2],
            [x, 2.55, w * 0.5 + 2],
            0.016,
          );
          cyl(face, "#b9863e", x, 2.49, w * 0.5 + 2, 0.094, 0.16, 0.35, 8);
        }
      }
      box(
        face,
        gilded ? "#bab4a8" : dark,
        0,
        1.4,
        w * 0.5,
        w * 0.37,
        2.8,
        0.15,
      );
      box(face, gold, 0, 2.78, w * 0.5, w * 0.39, 0.142, 0.22);
      panel(face, jaali, 0, 1.671, w * 0.5 + 0.161, w * 0.344, 1.79);
      frieze(face, 2.625, w * 0.5 + 0.202, w * 0.444, 0.286);
      for (const s of [-1, 1])
        box(
          face,
          "#6e3623",
          s * w * 0.18,
          1.313,
          w * 0.5 + 0.19,
          0.125,
          2.675,
          0.113,
        );
      box(face, "#985930", 0, 0.57, w * 0.5 + 0.182, w * 0.411, 0.137, 0.16);
    }
    for (let k = 0; k < 4; k++) {
      let roof = cyl(
        g,
        gilded ? goldLeaf : tile,
        0,
        y + 3.1 + k * 0.46,
        0,
        (w + 4.4 - k * 1.62) * 0.707,
        0.53,
        0.84,
        4,
      );
      roof.rotation.y = pi / 4;
    }
    for (let a of [-1, 1])
      for (let b of [-1, 1])
        rod(
          g,
          gold,
          [a * w * 0.5, y + 3.28, b * w * 0.5],
          [a * (w * 0.5 + 2.29), y + 3.57, b * (w * 0.5 + 2.29)],
          0.11,
          0.42,
        );
  }
  cyl(g, gold, 0, 3.25 + tiers * 4.25, 0, 0.48, 3, 0.04);
  ball(g, gold, 0, 3.25 + tiers * 4.25, 0, 1, 0.8, 1);
}
