import { elevation } from "./relief";
import { fabricRail } from "./textiles";
import * as T from "three";
import {
  box,
  cyl,
  rod,
  ball,
  group,
  painted,
  panel,
  pi,
  random,
  G,
  V,
  put,
} from "./art";
import { frontage, flags } from "./street";
import { goldLeaf, stone, scanned } from "./material";
import { goldenTemple } from "./monuments";
import { statue } from "./sculpture";
import streets from "./patan.json";

export const patanTiles: Record<
  string,
  {
    shops: Record<string, number[]>;
    spans: number[][];
    poles: number[][];
    trees: number[][];
  }
> = streets;
export const lanes: [string, number, number, number][] = [
  ["Mahapal Road", 332, 2913.5, 1.9],
  ["Mangalbazar Marg", 400, 2956, 2.24],
  ["Okubahal · Rudrabarna Road", 585, 3320.5, 2.57],
  ["Chha Baha Jagmadu Pukhu Marg", 101.5, 2706, -1.04],
  ["Sundhara Okubhal Street", 749.2, 3424.5, 0.542],
  ["Mahabouddha Marga", 843, 3391, 2.25],
];
const signs = [
  ["लालीगुराँस किराना पसल", "LALIGURANS KIRANA STORE", "#ad3029"],
  ["पाटन चिया घर", "PATAN TEA HOUSE", "#165e59"],
  ["मंगलबजार कपडा पसल", "MANGALBAZAR TEXTILES", "#843544"],
  ["ललित कला", "METAL CRAFTS", "#313c49"],
  ["नेवारी खाजा घर", "NEWARI KHAJA GHAR", "#92322a"],
  ["महापाल पुस्तक पसल", "MAHAPAL BOOKS", "#204d69"],
  ["पाटन हस्तकला", "PATAN HANDICRAFTS", "#704329"],
  ["फलफूल पसल", "FRESH FRUIT", "#536c38"],
];
let boards: T.MeshLambertMaterial | undefined;
function fascia(g: G, i: number, w: number) {
  if (!boards)
    boards = new T.MeshLambertMaterial({
      map: painted(1024, 1024, (c) => {
        signs.forEach(([ne, en, bg], j) => {
          const y = 128 * j;
          c.fillStyle = bg;
          c.fillRect(0, y, 1024, 128);
          c.strokeStyle = "#dfb976";
          c.lineWidth = 3;
          c.strokeRect(6, y + 6, 1012, 116);
          c.fillStyle = "#ffedcb";
          c.textAlign = "center";
          c.font = '700 69px "Noto Sans Devanagari"';
          c.fillText(ne, 512, y + 77, 960);
          c.font = "800 26px Barlow";
          c.fillText(en, 512, y + 109, 960);
        });
      }),
      emissive: 0x271505,
      emissiveIntensity: 0.28,
    });
  const b = new T.PlaneGeometry();
  const uv = b.getAttribute("uv");
  for (let j = 0; j < 4; j++)
    uv.setY(j, (7 - i + 0.02 + 0.96 * uv.getY(j)) / 8);
  put(g, b, boards, 0, 2.8, 0.55, w, 0.75, 1);
}
const ink = "#2b211e",
  bronze = "#be9258";
const redBrick = scanned("red_bricks_04", 2.8, 1.2, 0xb99b88);
export function patanShop(
  parent: G,
  edge: number[],
  height: number,
  style: number,
) {
  const [x, z, yaw, width] = edge;
  const g = group(parent, x, 0, z, yaw);
  const w = width - 0.1;
  const count = Math.max(1, Math.round(w / 3.4));
  const label = style % 8;
  box(g, ink, 0, 1.52, 0.06, w, 3.04, 0.18);
  box(g, stone, 0, 0.095, 0.28, w, 0.19, 0.59);
  for (let i = 0; i < count; i++) {
    const X = ((i + 0.5) / count - 0.5) * w;
    frontage(g, (style + i) % 8, X, 1.33, 0.163, w / count - 0.1, 2.26);
    box(g, "#5e3a28", X - w / count / 2, 1.36, 0.22, 0.15, 2.41, 0.24);
    if (label === 2) {
      fabricRail(g, X, w / count - 0.31, 0.43, style + i);
    } else if ((style + i) % 3 === 0) {
      // Hanging scarves along the lintel.
      for (let a = 0; a < 9; a++) {
        const h = 0.46 + ((a * 13) % 7) * 0.044;
        box(
          g,
          ["#dd9a20", "#c43728", "#efc873", "#176666"][(style + a) % 4],
          X + (a - 4) * 0.22,
          2.34 - h / 2,
          0.34,
          0.193,
          h,
          0.05,
        );
      }
    }
  }
  box(g, signs[label][2], 0, 2.81, 0.27, w + 0.09, 0.83, 0.49);
  fascia(g, label, Math.min(w, 8));
  box(g, ink, 0, 3.23, 0.31, w + 0.14, 0.08, 0.74);
  if (style % 3 === 1) {
    const pole = group(g, w * 0.42, 0, 0.62);
    box(pole, ink, 0, 3.86, 0, 0.065, 1.4, 0.09);
    box(pole, bronze, 0, 4.17, 0.19, 0.17, 0.73, 0.89);
    for (const s of [-1, 1])
      box(pole, ink, s * 0.092, 4.18, 0.18, 0.01, 0.54, 0.69);
  }
  if (label !== 2 && style % 3 !== 0) {
    box(g, "#764832", 0, 0.46, 0.53, 1.95, 0.64, 0.47);
    for (let j = 0; j < 4; j++)
      box(g, "#ae7952", 0, 0.24 + 0.15 * j, 0.78, 1.98, 0.096, 0.036);
    for (let j = 0; j < 10; j++)
      ball(
        g,
        ["#ad4127", "#ed9a15", "#81932b"][(j + label) % 3],
        j * 0.18 - 0.81,
        0.87,
        0.57,
        0.22,
        0.22,
        0.23,
        true,
      );
  }
  for (let y = 3.27; y + 2.35 < height; y += 3.08) {
    box(g, redBrick, 0, y + 1.44, 0.035, w, Math.min(2.98, height - y), 0.14);
    for (let j = 0; j < count; j++) {
      const X = ((j + 0.5) / count - 0.5) * w;
      const span = Math.min(2.45, w / count - 0.34);
      box(g, ink, X, y + 1.49, 0.19, span, 1.62, 0.21);
      box(g, "#526061", X, y + 1.49, 0.303, span - 0.15, 1.44, 0.048);
      for (const s of [-1, 1]) {
        box(g, ink, X + s * span * 0.183, y + 1.49, 0.36, 0.068, 1.5, 0.068);
        box(
          g,
          "#4a3024",
          X,
          y + 1.49 + s * 0.81,
          0.31,
          span + 0.22,
          0.13,
          0.46,
        );
      }
      box(g, ink, X, y + 1.8, 0.36, span, 0.075, 0.07);
    }
  }
}
let blooms: T.MeshLambertMaterial | undefined;
function jacaranda(parent: G, x: number, z: number) {
  if (!blooms)
    blooms = new T.MeshLambertMaterial({
      side: T.DoubleSide,
      alphaTest: 0.46,
      map: painted(384, 384, (c) => {
        const r = random(81);
        for (let j = 0; j < 220; j++) {
          const a = r() * 2 * pi,
            d = Math.sqrt(r()) * 157,
            px = 192 + d * Math.sin(a),
            py = 192 + d * Math.cos(a);
          c.fillStyle = [
            "#5a458a",
            "#957abb",
            "#b594e9",
            "#745699",
            "#394936",
            "#8971c1",
          ][j % 6];
          for (let n = 0; n < 32; n++) {
            c.beginPath();
            c.ellipse(
              px + r() * 41 - 20,
              py + r() * 33 - 16,
              5,
              3,
              r() * pi,
              0,
              2 * pi,
            );
            c.fill();
          }
        }
      }),
    });
  const r = random(Math.round(x * 100 + z)),
    q = group(parent, x, 0, z);
  cyl(q, "#554033", 0, 1.9, 0, 0.19, 3.8, 0.58, 7);
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4,
      X = 1.91 * Math.cos(a),
      Z = 1.91 * Math.sin(a),
      Y = 4.75 + r() * 2.41;
    rod(q, "#48362f", [0, 2.54 + r(), 0], [X, Y, Z], 0.11, 0.23, 6);
    for (let j = 0; j < 3; j++)
      panel(q, blooms, X, Y, Z, 4.8, 3.4, a + (j * pi) / 3).rotation.x =
        j * 0.43;
  }
}
export function streetscape(g: G, k: string, lamps: V[]) {
  const data = patanTiles[k];
  if (!data) return;
  for (const [x, z] of data.trees) jacaranda(g, x, z);
  for (const [X, Z, angle] of data.poles) {
    cyl(g, "#77716b", X, 3.87, Z, 0.135, 7.74, 0.62, 8);
    box(g, "#353536", X, 7.35, Z, 1.28, 0.1, 0.16);
    box(g, "#595456", X, 4.13, Z, 0.44, 0.62, 0.39);
    const arm = group(g, X, 0, Z, -angle);
    rod(arm, "#55504c", [0, 5.2, 0], [1.27, 5.85, 0], 0.05);
    box(arm, "#302f33", 1.49, 5.86, 0, 0.83, 0.15, 0.35);
    box(arm, "!#ffdf9e", 1.49, 5.77, 0, 0.72, 0.06, 0.3);
    lamps.push(
      new V(X + 1.49 * Math.cos(angle), 0, Z + 1.49 * Math.sin(angle)),
    );
  }
  for (const [x, z, X, Z] of data.spans) {
    const qa = elevation(x, z),
      qb = elevation(X, Z);
    for (let i = 0; i < 5; i++) {
      const pt = (t: number) => [
        x + (X - x) * t + ((i % 3) - 1) * 0.39,
        qa + (qb - qa) * t + 7.48 - i * 0.31 - (0.48 + 0.18 * (i % 3)) * 4 * t * (1 - t),
        z + (Z - z) * t,
      ];
      for (let j = 0; j < 5; j++)
        rod(
          g,
          "#292329",
          pt(j / 5),
          pt((j + 1) / 5),
          i === 4 ? 0.038 : 0.022,
          1,
          4,
        ).userData.base = 0;
    }
  }
}

export function patanShrine(g: G, type: string) {
  if (type === "vihara") {
    const f = group(g, 0, 0, 0, -pi / 2);
    f.scale.set(0.78, 0.73, 0.78);
    goldenTemple(f, true);
    for (const s of [-1, 1]) {
      const q = group(f, s * 7.2, 0, 5.1, -s * 0.22);
      statue(q, "Praying guardian", false);
      flags(f, [s * 7.2, 4, 5.1], [0, 10, 1.4], 0.26);
    }
    return;
  }
  if (type === "column") {
    for (let i = 0; i < 4; i++)
      box(
        g,
        stone,
        0,
        0.16 + i * 0.32,
        0,
        3.28 - 0.43 * i,
        0.34,
        3.28 - 0.43 * i,
      );
    cyl(g, stone, 0, 5.24, 0, 0.49, 8.04, 0.75, 12);
    for (const y of [1.48, 1.75, 8.81, 9.16])
      cyl(g, stone, 0, y, 0, 0.69, 0.21, 1, 12);
    statue(group(g, 0, 9.12, 0, 1.28), "King Yog Narendra Malla", false);
    rod(g, bronze, [-0.39, 10, 0], [-0.55, 12.25, 0], 0.085);
    ball(g, goldLeaf, 0, 12.29, 0, 1.33, 0.24, 1.39);
    ball(g, bronze, 0, 12.55, 0, 0.28, 0.42, 0.51);
    return;
  }
  // The stepped terracotta spire and its four satellites are built around
  // the shrine's narrow courtyard. Rows of small arched niches use one texture.
  const relief = new T.MeshLambertMaterial({
    map: painted(512, 512, (c) => {
      c.fillStyle = "#78351e";
      c.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 3; j++) {
          c.save();
          c.translate(i * 128 + 64, j * 171 + 101);
          c.fillStyle = "#bf7951";
          c.fillRect(-62, -98, 124, 164);
          c.fillStyle = "#522818";
          c.beginPath();
          c.arc(0, -29, 51, pi, 2 * pi);
          c.lineTo(51, 52);
          c.lineTo(-51, 52);
          c.fill();
          c.fillStyle = "#db9a64";
          for (const [x, y, w, h] of [
            [0, -51, 12, 16],
            [0, -7, 25, 29],
            [0, 22, 42, 13],
            [0, 39, 45, 4],
          ]) {
            c.beginPath();
            c.ellipse(x, y, w, h, 0, 0, 2 * pi);
            c.fill();
          }
          c.restore();
        }
    }),
  });
  function crown(f: G, r: number, height: number, tiers: number) {
    for (let j = 0; j < tiers; j++) {
      const t = j / tiers,
        u = height / tiers,
        w = r * (1 - 0.68 * t * t);
      cyl(f, relief, 0, (j + 0.5) * u, 0, w, u, 0.95, 8).rotation.y = pi / 8;
      cyl(f, "#643828", 0, j * u, 0, w * 1.06, 0.12, 1, 8).rotation.y = pi / 8;
    }
    cyl(f, goldLeaf, 0, height + 0.14 * r, 0, r * 0.44, 0.28 * r, 0.74, 12);
    ball(f, goldLeaf, 0, height + 0.36 * r, 0, 0.44 * r, 0.22 * r, 0.44 * r);
    cyl(f, goldLeaf, 0, height + 0.62 * r, 0, 0.115 * r, r * 0.48, 0.02);
  }
  for (let i = 0; i < 4; i++)
    box(g, stone, 0, 0.16 + i * 0.32, 0, 9 - i * 0.7, 0.34, 9 - i * 0.7);
  box(g, relief, 0, 3.64, 0, 5.64, 4.89, 5.64);
  for (let j = 0; j < 4; j++) {
    const f = group(g, 0, 0, 0, (j * pi) / 2);
    for (const s of [-1, 1])
      box(f, bronze, 1.04 * s, 2.87, 2.95, 0.217, 3.19, 0.33);
    box(f, ink, 0, 2.72, 2.85, 1.92, 3.09, 0.19);
    for (let k = 0; k < 3; k++)
      box(f, bronze, 0, 4.22 + k * 0.21, 3.02, 2.86 - 0.37 * k, 0.16, 0.56);
    crown(group(f, 2.74, 4.99, 2.74), 1.04, 4.42, 7);
  }
  crown(group(g, 0, 5.85, 0), 3.21, 13.62, 16);
}

// Pond reflection uses the same panorama and sun direction as the sky.
export function pondMaterial(
  sky: T.Texture,
  sun: { value: V },
  dusk: { value: number },
) {
  const clock = { value: 0 };
  const mat = new T.ShaderMaterial({
    uniforms: { panorama: { value: sky }, sun, dusk, clock },
    side: T.DoubleSide,
    vertexShader: `varying vec3 pos;
    void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
    fragmentShader: `uniform sampler2D panorama;uniform vec3 sun;uniform float clock,dusk;
   varying vec3 pos;
   void main(){
    vec2 p=pos.xz;
    vec3 n=normalize(vec3(.024*cos(dot(p,vec2(2.6,4.6))+clock*1.6),1.,.053*sin(p.y*7.+clock*2.+sin(p.x*6.-clock))+.022*cos(p.y*18.+clock)));
    vec3 ray=reflect(normalize(pos-cameraPosition),n);
    vec2 uv=vec2(atan(ray.x,ray.z)/3.14159+.45,clamp(ray.y*1.15+.11,.01,.99));
    vec3 sky=texture2D(panorama,uv).rgb;
    float highlight=pow(max(0.,dot(ray,normalize(sun))),220.);
    vec3 color=mix(vec3(.027,.102,.093),sky,.22+.56*pow(1.-abs(ray.y),3.));
    gl_FragColor=vec4((color+vec3(1.,.73,.4)*highlight*1.5)*mix(1.,.34,dusk),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,
  });
  mat.onBeforeRender = () => {
    clock.value = performance.now() * 0.001;
  };
  return mat;
}
