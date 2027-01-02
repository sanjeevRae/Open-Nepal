import * as T from "three";
import { painted, random } from "./art";
import { texture, roadSky } from "./material";

// House kits by area. Everything here is modelled and painted in code.
// A bay is 3.6 m wide and 3.08 m high, with +Z facing the street.
export type Kit = "bazaar" | "avenue";
const zones: [Kit, number, number, number, number][] = [
  ["bazaar", -1500, -700, -930, -330],
  ["avenue", -345, -135, -1500, -1085],
];
export function kitAt(x: number, z: number): Kit | undefined {
  return zones.find(([, a, b, c, d]) => x > a && x < b && z > c && z < d)?.[0];
}

// Measured heights in these areas: old bazaar middle 12.1 m, tall 18.6 m.
// Durbar Marg middle 9.4 m, tall 16.1 m. Only unknown heights use the mix.
const mix = {
  bazaar: [3, 4, 4, 5, 4, 6, 4, 5, 3, 5, 4, 7],
  avenue: [2, 3, 3, 4, 3, 5, 3, 4, 2, 5],
};
export const storey = { bazaar: 2.76, avenue: 3.3 };
export function kitFloors(kit: Kit, seed: number, area: number) {
  const list = mix[kit];
  const n = list[(seed >>> 3) % list.length];
  return area < 16 ? Math.min(2, n) : area < 28 ? Math.min(4, n) : n;
}
export type Look = "brick" | "stucco" | "modern" | "glass" | "fins" | "slab";
export function kitLook(kit: Kit, seed: number, floors: number): Look {
  const k = (seed >>> 6) % 10;
  if (kit === "bazaar")
    return floors > 5
      ? "modern"
      : k < 4
        ? "brick"
        : k < 7
          ? "stucco"
          : "modern";
  return floors < 3
    ? k < 5
      ? "stucco"
      : "slab"
    : k < 5
      ? "glass"
      : k < 7
        ? "fins"
        : "slab";
}
const coats = {
  brick: ["#a8583c", "#9c4f37", "#b06446"],
  stucco: ["#e8dcc0", "#d9c08f", "#c9d3c4", "#e3b79a", "#efe8da", "#b9c6cf"],
  modern: ["#d8b48a", "#9fb9ae", "#c98468", "#e0d6c4", "#b9a7c0", "#8fa6b8"],
  glass: ["#b9bdbd", "#8b9296", "#d4cfc4"],
  fins: ["#e6dcc4", "#c9a98a", "#aab7ba"],
  slab: ["#efe6d2", "#d2b184", "#b9c8c4", "#d69f7c"],
};
export const coat = (look: Look, seed: number) =>
  coats[look][(seed >>> 9) % coats[look].length];

// Painted boards. Every business name is invented.
const bazaarSigns = [
  ["श्री गणेश वस्त्रालय", "SHREE GANESH CLOTH", "#7a1f2b"],
  ["लक्ष्मी साडी घर", "LAXMI SAREE HOUSE", "#5b2a6b"],
  ["नमस्ते पश्मिना", "NAMASTE PASHMINA", "#1f4d5c"],
  ["ढाका टोपी पसल", "DHAKA TOPI SHOP", "#8a4a1c"],
  ["असन तामा पित्तल", "ASAN COPPER & BRASS", "#4a2f1a"],
  ["मूर्ति कला भण्डार", "STATUE & CRAFT STORE", "#26453a"],
  ["पूजा सामग्री", "PUJA SUPPLIES", "#a3271f"],
  ["कलश भाँडा पसल", "KALASH UTENSILS", "#2c3e66"],
  ["अन्नपूर्ण मसला", "ANNAPURNA SPICES", "#8c5a12"],
  ["दाल चामल भण्डार", "RICE & LENTIL STORE", "#355e2c"],
  ["सुकुटी र मेवा", "DRY MEAT & NUTS", "#6b2418"],
  ["चिया र मसला", "TEA & MASALA", "#1e5a43"],
  ["इन्द्रचोक पोते", "INDRA CHOWK POTE", "#a81f4a"],
  ["चुरा र श्रृंगार", "BANGLES & BEAUTY", "#6d1d63"],
  ["विद्युत पसल", "ELECTRIC HOUSE", "#1d3f77"],
  ["जुत्ता भण्डार", "SHOE CENTRE", "#3a3a3c"],
];
const avenueSigns = [
  ["हिमशिखर बैंक", "HIMSHIKHAR BANK", "#0f3b6b"],
  ["दरबार कफी", "DURBAR COFFEE", "#3a241b"],
  ["युवा फेसन", "YUWA FASHION", "#111214"],
  ["सगर ट्राभल्स", "SAGAR TRAVELS", "#a5301f"],
  ["नीलगिरी होटल", "HOTEL NILGIRI", "#5a4420"],
  ["ज्योति ज्वेलर्स", "JYOTI JEWELLERS", "#5d1426"],
  ["मार्ग बेकरी", "MARG BAKERY", "#274d3f"],
  ["सृजना घडी", "SRIJANA WATCHES", "#1b2e33"],
  ["उत्तर हवाई टिकट", "UTTAR AIR TICKETS", "#15506e"],
  ["किताब कुनो", "KITAB KUNO BOOKS", "#7b2f1a"],
  ["पदयात्रा जुत्ता", "PADYATRA SHOES", "#2b2b30"],
  ["साँझ रेस्टुरेन्ट", "SANJH RESTAURANT", "#6a2136"],
  ["मोबाइल संसार", "MOBILE SANSAR", "#1548a0"],
  ["आँखा चश्मा घर", "AANKHA OPTICALS", "#1b6a6a"],
  ["राजमार्ग बीमा", "RAJMARG INSURANCE", "#134a35"],
  ["लाली ब्युटी", "LALI BEAUTY", "#8a2552"],
];
function boards() {
  return painted(2048, 2048, (c) => {
    const r = random(77);
    for (const [col, list] of [bazaarSigns, avenueSigns].entries())
      list.forEach(([ne, en, bg], j) => {
        const x = col * 1024,
          y = j * 128;
        c.fillStyle = bg;
        c.fillRect(x, y, 1024, 128);
        c.textAlign = "left";
        if (col) {
          // Modern fascia: a mark, a large English name and a small Nepali one.
          c.fillStyle = "#f6f3ea";
          c.beginPath();
          c.arc(x + 74, y + 64, 36, 0, 7);
          c.fill();
          c.fillStyle = bg;
          c.beginPath();
          if (j % 3 === 0) c.rect(x + 56, y + 46, 36, 36);
          else if (j % 3 === 1) {
            c.moveTo(x + 50, y + 84);
            c.lineTo(x + 74, y + 40);
            c.lineTo(x + 98, y + 84);
          } else c.arc(x + 74, y + 64, 17, 0, 7);
          c.fill();
          c.fillStyle = "#f8f6ef";
          c.font = "800 62px Barlow";
          c.fillText(en, x + 138, y + 84, 620);
          c.font = '700 38px "Noto Sans Devanagari"';
          c.textAlign = "right";
          c.fillText(ne, x + 1000, y + 80, 230);
        } else {
          c.strokeStyle = j % 2 ? "#e9bb59" : "#efe3c8";
          c.lineWidth = 5;
          c.strokeRect(x + 9, y + 8, 1006, 112);
          c.textAlign = "center";
          c.fillStyle = j % 2 ? "#ffd978" : "#fff3d9";
          c.font = '700 66px "Noto Sans Devanagari"';
          c.fillText(ne, x + 512, y + 72, 940);
          c.fillStyle = "#f4ead6";
          c.font = "800 30px Barlow";
          c.fillText(en, x + 512, y + 109, 900);
        }
        for (let k = 0; k < (col ? 120 : 700); k++) {
          c.fillStyle = r() < 0.6 ? "#20100a30" : "#f5e6c41c";
          c.fillRect(x + r() * 1024, y + r() * 128, 1 + r() * 7, 1 + r() * 5);
        }
      });
  });
}
// The back wall of an open shop seen from far away.
export const shelves = new T.MeshLambertMaterial({
  side: T.DoubleSide,
  vertexColors: true,
  map: painted(1024, 256, (c) => {
    const r = random(911);
    c.fillStyle = "#1c130e";
    c.fillRect(0, 0, 1024, 256);
    const dye = [
      "#a3262b",
      "#c98a22",
      "#245f6b",
      "#5c2a68",
      "#2f6a3d",
      "#d9c7a0",
    ];
    for (let bay = 0; bay < 4; bay++)
      for (let row = 0; row < 4; row++) {
        const y = 22 + row * 56;
        for (let x = bay * 256 + 12; x < bay * 256 + 240;) {
          const w = 7 + r() * 20,
            h = 24 + r() * 20;
          c.fillStyle = dye[Math.floor(r() * 6)];
          c.globalAlpha = 0.55 + r() * 0.4;
          c.fillRect(x, y + 46 - h, w, h);
          x += w + 1.5;
        }
        c.globalAlpha = 1;
        c.fillStyle = "#5a3c25";
        c.fillRect(bay * 256, y + 46, 256, 6);
      }
  }),
});

// Finish codes read by the shader.
const BRICK = 1,
  COAT = 2,
  WOOD = 3,
  PANE = 4,
  BOARD = 5,
  CLOTH = 6,
  BRASS = 7,
  TILE = 8,
  CURTAIN = 9,
  PLAIN = 10,
  LATTICE = 11,
  SLATS = 12,
  CONCRETE = 13;
type P3 = [number, number, number];
class Mod {
  p: number[] = [];
  n: number[] = [];
  c: number[] = [];
  f: number[] = [];
  s: number[] = [];
  i: number[] = [];
  private tone = new T.Color();
  quad(
    kind: number,
    color: string,
    pts: P3[],
    ao: number[] = [1, 1, 1, 1],
    st: number[] = [0, 0, 1, 0, 1, 1, 0, 1],
  ) {
    const k = this.p.length / 3;
    const [a, b, c, e] = pts.map((v) => new T.Vector3(...v)),
      d = e ?? c;
    const n = b.clone().sub(a).cross(d.clone().sub(a)).normalize();
    this.tone.set(color);
    for (let j = 0; j < pts.length; j++) {
      this.p.push(...pts[j]);
      this.n.push(n.x, n.y, n.z);
      this.c.push(this.tone.r, this.tone.g, this.tone.b);
      this.f.push(kind, ao[j] ?? 1);
      this.s.push(st[j * 2] ?? 0, st[j * 2 + 1] ?? 0);
    }
    this.i.push(k, k + 1, k + 2);
    if (pts.length > 3) this.i.push(k, k + 2, k + 3);
  }
  // Faces turned to the wall are never seen, so they are left out.
  box(
    kind: number,
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    ao = 1,
    back = false,
  ) {
    const a = x - w / 2,
      A = x + w / 2,
      b = y - h / 2,
      B = y + h / 2,
      c = z - d / 2,
      C = z + d / 2;
    const low = ao * 0.82;
    const q = (pts: P3[], e = [low, low, ao, ao]) =>
      this.quad(kind, color, pts, e);
    q([
      [a, b, C],
      [A, b, C],
      [A, B, C],
      [a, B, C],
    ]);
    q([
      [A, b, C],
      [A, b, c],
      [A, B, c],
      [A, B, C],
    ]);
    q([
      [a, b, c],
      [a, b, C],
      [a, B, C],
      [a, B, c],
    ]);
    q(
      [
        [a, B, C],
        [A, B, C],
        [A, B, c],
        [a, B, c],
      ],
      [ao, ao, ao, ao],
    );
    q(
      [
        [a, b, c],
        [A, b, c],
        [A, b, C],
        [a, b, C],
      ],
      [low * 0.6, low * 0.6, low * 0.6, low * 0.6],
    );
    if (back)
      q([
        [A, b, c],
        [a, b, c],
        [a, B, c],
        [A, B, c],
      ]);
  }
  board(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    column: number,
    row: number,
    count: number,
  ) {
    // Colour carries the atlas column, first row and number of rows.
    const k = this.c.length;
    this.quad(BOARD, "#fff", [
      [x - w / 2, y - h / 2, z],
      [x + w / 2, y - h / 2, z],
      [x + w / 2, y + h / 2, z],
      [x - w / 2, y + h / 2, z],
    ]);
    for (let j = 0; j < 4; j++)
      this.c.splice(k + j * 3, 3, column, row / 16, count / 16);
  }
  lathe(
    kind: number,
    color: string,
    x: number,
    y: number,
    z: number,
    profile: number[][],
    sides = 8,
    ao = 1,
  ) {
    this.tone.set(color);
    const k = this.p.length / 3;
    for (const [j, [r, h]] of profile.entries()) {
      const [r0, h0] = profile[Math.max(0, j - 1)],
        [r1, h1] = profile[Math.min(profile.length - 1, j + 1)];
      const ny = -(r1 - r0),
        nr = h1 - h0,
        l = Math.hypot(ny, nr) || 1;
      for (let a = 0; a <= sides; a++) {
        const t = (a / sides) * Math.PI * 2;
        this.p.push(x + r * Math.cos(t), y + h, z + r * Math.sin(t));
        this.n.push((nr / l) * Math.cos(t), ny / l, (nr / l) * Math.sin(t));
        this.c.push(this.tone.r, this.tone.g, this.tone.b);
        this.f.push(kind, ao);
        this.s.push(a / sides, h);
        if (j && a) {
          const e = k + j * (sides + 1) + a;
          this.i.push(e - sides - 2, e - 1, e, e - sides - 2, e, e - sides - 1);
        }
      }
    }
  }
  geometry() {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(this.c, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(this.f, 2));
    g.setAttribute("uv1", new T.Float32BufferAttribute(this.s, 2));
    g.setIndex(this.i);
    return g;
  }
}

const dark = "#2e1a10",
  timber = "#4b2c1a",
  honey = "#70462a",
  sill = "#8d8376",
  steel = "#3c4043";
const masks = ["#8c1d1a", "#b98a3c", "#25221f", "#2c5344", "#7a4a24"];
const dyes = [
  "#b0222c",
  "#d08a1e",
  "#1f6a74",
  "#6a2a78",
  "#2f7a45",
  "#d8447a",
  "#274b92",
  "#e2cfa6",
];

// A wall panel with a hole for a door or window.
function wall(
  m: Mod,
  kind: number,
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  H = 3.08,
) {
  const z = 0.03;
  const face = (a: number, A: number, b: number, B: number) =>
    m.quad(
      kind,
      "#fff",
      [
        [a, b, z],
        [A, b, z],
        [A, B, z],
        [a, B, z],
      ],
      [
        b < 0.1 ? 0.7 : 0.96,
        b < 0.1 ? 0.7 : 0.96,
        B > 3 ? 0.8 : 1,
        B > 3 ? 0.8 : 1,
      ],
    );
  face(-1.8, x0, 0, H);
  face(x1, 1.8, 0, H);
  if (y0 > 0) face(x0, x1, 0, y0);
  if (y1 < H) face(x0, x1, y1, H);
}
function pots(
  m: Mod,
  x: number,
  y: number,
  z: number,
  s: number,
  color = "#c98b35",
  ao = 1,
  sides = 9,
) {
  m.lathe(
    BRASS,
    color,
    x,
    y,
    z,
    [
      [0.55 * s, 0],
      [0.98 * s, 0.34 * s],
      [s, 0.72 * s],
      [0.62 * s, 1.12 * s],
      [0.5 * s, 1.24 * s],
      [0.74 * s, 1.42 * s],
      [0, 1.36 * s],
    ],
    sides,
    ao,
  );
}
function sack(m: Mod, x: number, y: number, z: number, fill: string, s = 1) {
  m.lathe(
    PLAIN,
    "#b39a72",
    x,
    y,
    z,
    [
      [0.2 * s, 0],
      [0.245 * s, 0.14 * s],
      [0.225 * s, 0.34 * s],
      [0.25 * s, 0.38 * s],
      [0.21 * s, 0.37 * s],
    ],
    8,
  );
  m.lathe(
    PLAIN,
    fill,
    x,
    y,
    z,
    [
      [0.215 * s, 0.35 * s],
      [0.13 * s, 0.45 * s],
      [0, 0.53 * s],
    ],
    8,
  );
}
function hanging(
  m: Mod,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  color: string,
  ao = 1,
) {
  // Three folds catch the light like real drape.
  for (let j = 0; j < 4; j++) {
    const a = x - w / 2 + (w * j) / 4,
      b = a + w / 4,
      p = j % 2 ? 0.045 : 0,
      q = j % 2 ? 0 : 0.045;
    m.quad(
      CLOTH,
      color,
      [
        [a, y - h, z + p],
        [b, y - h, z + q],
        [b, y, z + q * 0.4],
        [a, y, z + p * 0.4],
      ],
      [ao * 0.8, ao * 0.8, ao, ao],
      [j / 4, 0, (j + 1) / 4, 0, (j + 1) / 4, 1, j / 4, 1],
    );
  }
}
// The shared shell of an open shop: posts, lintel, shelves, step and board.
// From a distance only this shell is drawn, in front of the static shelves.
let shell = false;
function shop(row: number, count: number, awning: string) {
  const m = new Mod();
  if (!shell)
    m.quad(
      PLAIN,
      "#54402f",
      [
        [-1.72, 0.1, -1.12],
        [1.72, 0.1, -1.12],
        [1.72, 2.5, -1.12],
        [-1.72, 2.5, -1.12],
      ],
      [0.42, 0.42, 0.3, 0.3],
    );
  if (!shell)
    m.quad(
      PLAIN,
      "#8a7c69",
      [
        [-1.72, 0.14, 0.06],
        [1.72, 0.14, 0.06],
        [1.72, 0.14, -1.12],
        [-1.72, 0.14, -1.12],
      ],
      [0.9, 0.9, 0.4, 0.4],
    );
  m.box(CONCRETE, sill, 0, 0.07, 0.2, 3.6, 0.15, 0.5);
  for (const s of [-1, 1]) {
    m.box(WOOD, timber, s * 1.72, 1.3, 0.05, 0.16, 2.5, 0.2);
    if (!shell)
      m.quad(
        PLAIN,
        "#6a5240",
        s > 0
          ? ([
              [1.72, 0.1, 0.04],
              [1.72, 0.1, -1.12],
              [1.72, 2.5, -1.12],
              [1.72, 2.5, 0.04],
            ].reverse() as P3[])
          : [
              [-1.72, 0.1, 0.04],
              [-1.72, 0.1, -1.12],
              [-1.72, 2.5, -1.12],
              [-1.72, 2.5, 0.04],
            ],
        [0.8, 0.35, 0.3, 0.6],
      );
  }
  m.box(WOOD, dark, 0, 2.53, 0.07, 3.6, 0.12, 0.24);
  m.quad(COAT, "#fff", [
    [-1.8, 2.58, 0.03],
    [1.8, 2.58, 0.03],
    [1.8, 3.08, 0.03],
    [-1.8, 3.08, 0.03],
  ]);
  m.box(PLAIN, "#221d1b", 0, 2.82, 0.12, 3.42, 0.47, 0.1);
  m.board(0, 2.82, 0.176, 3.36, 0.42, 0, row, count);
  // A short cloth shade with a scalloped hem.
  for (let j = 0; j < 8; j++) {
    const a = -1.7 + j * 0.425,
      b = a + 0.425,
      tone = j % 2 ? "#e9dfc8" : awning;
    m.quad(
      CLOTH,
      tone,
      [
        [a, 2.2, 0.78],
        [b, 2.2, 0.78],
        [b, 2.56, 0.1],
        [a, 2.56, 0.1],
      ],
      [1, 1, 0.8, 0.8],
      [0, 0, 1, 0, 1, 1, 0, 1],
    );
    m.quad(
      CLOTH,
      tone,
      [
        [a + 0.03, 2.08, 0.785],
        [b - 0.03, 2.08, 0.785],
        [b, 2.2, 0.78],
        [a, 2.2, 0.78],
      ],
      [0.85, 0.85, 1, 1],
    );
  }
  return m;
}
// Rooms narrow towards the back, so they stay inside houses with odd corners.
function deep(m: Mod) {
  for (let i = 0; i < m.p.length; i += 3)
    m.p[i] *= 1 - 0.24 * Math.max(0, (-m.p[i + 2] - 0.06) / 1.06);
  return m.geometry();
}
function rack(m: Mod, levels: number[], z = -0.92) {
  for (const y of levels) m.box(WOOD, honey, 0, y, z, 3.34, 0.04, 0.36, 0.6);
}
function clothShop() {
  const m = shop(0, 4, "#9c2430"),
    r = random(5);
  if (shell) return m.geometry();
  rack(m, [0.72, 1.2, 1.68, 2.12]);
  for (const y of [0.74, 1.22, 1.7])
    for (let j = 0; j < 15; j++)
      m.box(
        CLOTH,
        dyes[Math.floor(r() * 8)],
        -1.54 + j * 0.22,
        y + 0.17,
        -0.9,
        0.19,
        0.3 + r() * 0.08,
        0.3,
        0.72,
      );
  // Folded stacks on a low counter, with shawls hung across the front.
  m.box(WOOD, honey, 0.55, 0.44, -0.18, 2.1, 0.6, 0.42, 0.9);
  for (let j = 0; j < 7; j++)
    for (let k = 0; k < 4; k++)
      m.box(
        CLOTH,
        dyes[(j * 3 + k) % 8],
        -0.32 + j * 0.285,
        0.78 + k * 0.06,
        -0.17,
        0.26,
        0.054,
        0.34,
      );
  for (let j = 0; j < 5; j++)
    hanging(
      m,
      -1.42 + j * 0.2 + (j > 2 ? 1.95 : 0),
      2.44,
      0.14 + 0.02 * j,
      0.36,
      1.2 + r() * 0.5,
      dyes[(j * 5 + 2) % 8],
    );
  return deep(m);
}
function brassShop() {
  const m = shop(4, 4, "#3f5e49"),
    r = random(8);
  if (shell) return m.geometry();
  rack(m, [0.62, 1.12, 1.62, 2.08]);
  for (const y of [0.64, 1.14, 1.64])
    for (let j = 0; j < 9; j++)
      pots(
        m,
        -1.46 + j * 0.365,
        y,
        -0.9,
        0.11 + r() * 0.05,
        r() < 0.34 ? "#a9552e" : "#c99a45",
        0.75,
      );
  for (let j = 0; j < 6; j++)
    pots(
      m,
      -1.35 + j * 0.54,
      0.14,
      0.16 + (j % 2) * 0.1,
      0.15 + (j % 3) * 0.035,
      j % 3 ? "#c99a45" : "#a9552e",
    );
  for (let j = 0; j < 5; j++)
    m.lathe(
      BRASS,
      "#d2a64e",
      -1.3 + j * 0.66,
      2.02,
      0.02,
      [
        [0.14, 0],
        [0.12, 0.09],
        [0.06, 0.17],
        [0.015, 0.22],
        [0.012, 0.42],
      ],
      8,
    );
  return deep(m);
}
function spiceShop() {
  const m = shop(8, 4, "#b06a1a"),
    r = random(11);
  if (shell) return m.geometry();
  rack(m, [0.9, 1.34, 1.78, 2.16]);
  for (const y of [0.92, 1.36, 1.8])
    for (let j = 0; j < 13; j++)
      m.lathe(
        PLAIN,
        ["#b5341f", "#d5a02a", "#6b4a26", "#8a9a4a", "#e3d9bd"][
          Math.floor(r() * 5)
        ],
        -1.5 + j * 0.25,
        y,
        -0.9,
        [
          [0.09, 0],
          [0.095, 0.22],
          [0.07, 0.25],
          [0.07, 0.29],
          [0, 0.29],
        ],
        6,
        0.75,
      );
  const grain = [
    "#d79a1e",
    "#b32d17",
    "#e7dcc0",
    "#8f5a2b",
    "#c9b15c",
    "#5f6a2c",
    "#d9732a",
  ];
  for (let j = 0; j < 7; j++)
    sack(m, -1.5 + j * 0.5, 0.14, -0.1, grain[j], 1.02);
  for (let j = 0; j < 6; j++)
    sack(m, -1.26 + j * 0.5, 0.08, 0.32, grain[(j * 3 + 1) % 7], 0.84);
  return deep(m);
}
function poteShop() {
  const m = shop(12, 2, "#a02a63"),
    r = random(14);
  if (shell) return m.geometry();
  rack(m, [0.66, 1.1]);
  for (let j = 0; j < 12; j++)
    m.box(
      PLAIN,
      dyes[j % 8],
      -1.52 + j * 0.277,
      0.8 + (j % 2) * 0.44,
      -0.86,
      0.2,
      0.22,
      0.24,
      0.75,
    );
  // Bead strands hang in dense curtains, as in the lane behind Indra Chowk.
  for (const z of [-0.64, -0.02])
    for (let j = 0; j < 44; j++) {
      const x = -1.6 + j * 0.0745,
        h = z < -0.1 ? 1.2 : 0.55 + 0.35 * Math.abs(Math.sin(j * 0.62));
      if (z > -0.1 && Math.abs(x) < 0.55) continue;
      m.quad(
        BRASS,
        dyes[Math.floor(r() * 7)],
        [
          [x, 2.46 - h, z],
          [x + 0.05, 2.46 - h, z],
          [x + 0.05, 2.46, z],
          [x, 2.46, z],
        ],
        [0.9, 0.9, 1, 1],
      );
    }
  m.box(WOOD, honey, 0, 0.42, -0.2, 2.6, 0.56, 0.4);
  for (let j = 0; j < 10; j++)
    m.lathe(
      BRASS,
      dyes[(j * 3) % 7],
      -1.12 + j * 0.25,
      0.7,
      -0.16,
      [
        [0.07, 0],
        [0.07, 0.2],
        [0.035, 0.2],
        [0.035, 0],
      ],
      8,
    );
  return deep(m);
}
function generalShop() {
  const m = shop(14, 2, "#2f567c"),
    r = random(19);
  if (shell) return m.geometry();
  rack(m, [0.6, 1.02, 1.44, 1.86, 2.2]);
  for (const y of [0.62, 1.04, 1.46, 1.88])
    for (let x = -1.56; x < 1.5;) {
      const w = 0.16 + r() * 0.2;
      m.box(
        PLAIN,
        ["#c9b48c", "#d8d4c8", "#b5402e", "#315f95", "#d9a830", "#3c3c40"][
          Math.floor(r() * 6)
        ],
        x + w / 2,
        y + 0.13,
        -0.9,
        w,
        0.2 + r() * 0.11,
        0.28,
        0.72,
      );
      x += w + 0.02;
    }
  m.box(PANE, "#8b9a9c", 0.3, 0.52, -0.1, 2.4, 0.76, 0.44);
  for (let j = 0; j < 8; j++)
    m.box(PLAIN, dyes[j], -0.72 + j * 0.29, 0.96, -0.1, 0.2, 0.11, 0.3);
  for (let j = 0; j < 7; j++)
    m.box(
      PLAIN,
      j % 2 ? "#2b2b2f" : "#6d3c25",
      -1.56 + (j % 2) * 0.2,
      0.7 + j * 0.2,
      0.17,
      0.11,
      0.09,
      0.24,
    );
  return deep(m);
}
function shutters() {
  const m = new Mod();
  wall(m, COAT, -1.5, 1.5, 0, 2.44);
  m.box(CONCRETE, sill, 0, 0.07, 0.14, 3.6, 0.15, 0.3);
  m.box(WOOD, dark, 0, 2.5, 0.1, 3.3, 0.16, 0.2);
  for (let j = 0; j < 6; j++) {
    const x = -1.25 + j * 0.5;
    m.box(
      WOOD,
      j % 2 ? "#5d3a24" : "#54331f",
      x,
      1.28,
      0.05 + (j % 2) * 0.02,
      0.48,
      2.28,
      0.07,
    );
    for (const y of [0.72, 1.78])
      m.box(WOOD, "#3f2515", x, y, 0.1 + (j % 2) * 0.02, 0.34, 0.8, 0.03);
  }
  m.box(PLAIN, "#26221f", 0, 1.2, 0.15, 0.1, 0.16, 0.05);
  m.box(PLAIN, "#221d1b", 0, 2.8, 0.09, 2.9, 0.42, 0.1);
  m.board(0, 2.8, 0.146, 2.84, 0.37, 0, 0, 16);
  return m.geometry();
}
// Lattice window of the old Newar houses, with long winged lintel and sill.
function lattice() {
  const m = new Mod();
  wall(m, BRICK, -0.78, 0.78, 0.72, 2.2);
  m.quad(PLAIN, "#140d09", [
    [-0.78, 0.72, -0.02],
    [0.78, 0.72, -0.02],
    [0.78, 2.2, -0.02],
    [-0.78, 2.2, -0.02],
  ]);
  for (const [w, t, z] of [
    [1.72, 0.13, 0.13],
    [1.44, 0.1, 0.18],
    [1.2, 0.08, 0.1],
  ]) {
    for (const s of [-1, 1])
      m.box(
        WOOD,
        w > 1.5 ? timber : dark,
        (s * (w - t)) / 2,
        1.46,
        z / 2 + 0.02,
        t,
        1.52,
        z,
      );
    m.box(
      WOOD,
      w > 1.5 ? timber : dark,
      0,
      2.18 - (1.72 - w) * 0.22,
      z / 2 + 0.03,
      w,
      t,
      z,
    );
  }
  m.quad(
    LATTICE,
    honey,
    [
      [-0.56, 0.84, 0.07],
      [0.56, 0.84, 0.07],
      [0.56, 2.08, 0.07],
      [-0.56, 2.08, 0.07],
    ],
    [0.8, 0.8, 0.66, 0.66],
    [0, 0, 1.12, 0, 1.12, 1.24, 0, 1.24],
  );
  m.box(WOOD, timber, 0, 2.3, 0.12, 2.5, 0.13, 0.24);
  m.box(WOOD, dark, 0, 2.4, 0.09, 2.1, 0.07, 0.18);
  m.box(WOOD, timber, 0, 0.68, 0.13, 2.3, 0.11, 0.26);
  m.box(WOOD, dark, 0, 0.58, 0.08, 1.9, 0.09, 0.16);
  for (const s of [-1, 1])
    m.quad(WOOD, dark, [
      [s > 0 ? 0.86 : -1.2, 1.9, 0.06],
      [s > 0 ? 1.2 : -0.86, 1.9, 0.06],
      [s > 0 ? 1.16 : -0.86, 2.24, 0.12],
      [s > 0 ? 0.86 : -1.16, 2.24, 0.12],
    ]);
  m.box(BRICK, "#fff", 0, 3.0, 0.05, 3.6, 0.12, 0.12);
  return m.geometry();
}
function plain(kind: number) {
  const m = new Mod();
  wall(m, kind, 0, 0, 0, 3.08);
  return m.geometry();
}
// The wide leaning bay window of the main room, the san jhya.
function sanjhya() {
  const m = new Mod();
  wall(m, BRICK, -1.5, 1.5, 0.5, 2.36);
  m.quad(PLAIN, "#120c08", [
    [-1.5, 0.5, -0.02],
    [1.5, 0.5, -0.02],
    [1.5, 2.36, -0.02],
    [-1.5, 2.36, -0.02],
  ]);
  const lean = (y: number) => 0.16 + ((y - 0.5) / 1.86) * 0.3;
  for (let j = 0; j < 3; j++) {
    const x = -0.98 + j * 0.98;
    m.quad(
      LATTICE,
      honey,
      [
        [x - 0.42, 0.66, lean(0.66)],
        [x + 0.42, 0.66, lean(0.66)],
        [x + 0.42, 2.14, lean(2.14)],
        [x - 0.42, 2.14, lean(2.14)],
      ],
      [0.9, 0.9, 0.62, 0.62],
      [0, 0, 0.84, 0, 0.84, 1.48, 0, 1.48],
    );
    for (const y of [1.02, 1.56])
      m.box(WOOD, dark, x, y, lean(y) + 0.02, 0.86, 0.05, 0.05);
  }
  for (let j = 0; j < 4; j++) {
    const x = -1.47 + j * 0.98;
    for (let k = 0; k < 4; k++) {
      const y = 0.72 + k * 0.45;
      m.box(
        WOOD,
        k % 2 ? timber : dark,
        x,
        y,
        lean(y) * 0.5 + 0.03,
        0.13,
        0.45,
        lean(y) + 0.04,
      );
    }
  }
  m.box(WOOD, timber, 0, 2.34, 0.29, 3.44, 0.16, 0.56);
  m.box(WOOD, dark, 0, 2.47, 0.24, 3.2, 0.1, 0.46);
  m.box(WOOD, timber, 0, 0.52, 0.15, 3.34, 0.14, 0.3);
  m.box(WOOD, dark, 0, 0.41, 0.1, 3, 0.09, 0.2);
  for (let j = 0; j < 9; j++)
    m.box(WOOD, honey, -1.4 + j * 0.35, 2.25, 0.58, 0.1, 0.06, 0.05);
  return m.geometry();
}
function tiledEaves() {
  const m = new Mod();
  m.box(WOOD, dark, 0, -0.1, 0.08, 3.6, 0.14, 0.16);
  m.quad(
    TILE,
    "#b0603f",
    [
      [-1.8, -0.22, 1.02],
      [1.8, -0.22, 1.02],
      [1.8, 0.42, -0.2],
      [-1.8, 0.42, -0.2],
    ],
    [1, 1, 0.9, 0.9],
    [0, 0, 3.6, 0, 3.6, 1.38, 0, 1.38],
  );
  m.quad(
    WOOD,
    dark,
    [
      [-1.8, 0.3, -0.1],
      [1.8, 0.3, -0.1],
      [1.8, -0.27, 1],
      [-1.8, -0.27, 1],
    ],
    [0.5, 0.5, 0.8, 0.8],
  );
  m.box(WOOD, timber, 0, -0.25, 1, 3.6, 0.07, 0.07);
  for (let j = 0; j < 3; j++) {
    const x = -1.2 + j * 1.2;
    // Slanted struts hold the overhang.
    for (const s of [-1, 1])
      m.quad(WOOD, honey, [
        [x + s * 0.05, -0.98, 0.06],
        [x + s * 0.05, -0.9, 0.14],
        [x + s * 0.05, -0.16, 0.86],
        [x + s * 0.05, -0.16, 0.72],
      ]);
    m.quad(WOOD, honey, [
      [x - 0.05, -0.92, 0.13],
      [x + 0.05, -0.92, 0.13],
      [x + 0.05, -0.16, 0.86],
      [x - 0.05, -0.16, 0.86],
    ]);
  }
  return m.geometry();
}
// Stucco house with tall shuttered windows, after the Rana period fashion.
function stuccoWindow() {
  const m = new Mod();
  wall(m, COAT, -0.56, 0.56, 0.42, 2.42);
  m.quad(
    PANE,
    "#39444a",
    [
      [-0.56, 0.42, -0.06],
      [0.56, 0.42, -0.06],
      [0.56, 2.42, -0.06],
      [-0.56, 2.42, -0.06],
    ],
    [0.8, 0.8, 0.6, 0.6],
  );
  for (const x of [-0.5, 0, 0.5])
    m.box(WOOD, "#6b4a33", x, 1.42, 0.01, 0.07, 2, 0.07);
  for (const y of [0.46, 1.1, 1.74, 2.38])
    m.box(WOOD, "#6b4a33", 0, y, 0.01, 1.06, 0.06, 0.06);
  for (const s of [-1, 1]) {
    m.box(SLATS, "#4f6f5e", s * 0.86, 1.42, 0.08, 0.54, 1.98, 0.05);
    m.box(COAT, "#fff", s * 1.68, 1.54, 0.08, 0.24, 3.08, 0.1);
  }
  m.box(COAT, "#fff", 0, 2.56, 0.13, 1.6, 0.14, 0.24);
  m.box(COAT, "#fff", 0, 2.7, 0.18, 1.8, 0.09, 0.34);
  m.box(COAT, "#fff", 0, 0.36, 0.12, 1.5, 0.11, 0.22);
  m.box(COAT, "#fff", 0, 3.02, 0.12, 3.6, 0.13, 0.22);
  return m.geometry();
}
function cornice() {
  const m = new Mod();
  m.box(COAT, "#fff", 0, -0.12, 0.13, 3.6, 0.16, 0.24);
  m.box(COAT, "#fff", 0, 0.03, 0.2, 3.6, 0.14, 0.38);
  for (let j = 0; j < 9; j++)
    m.box(COAT, "#fff", -1.6 + j * 0.4, -0.25, 0.12, 0.16, 0.1, 0.16);
  m.box(COAT, "#fff", 0, 0.66, -0.06, 3.6, 0.1, 0.24, 1, true);
  for (let j = 0; j < 9; j++)
    m.lathe(
      COAT,
      "#fff",
      -1.6 + j * 0.4,
      0.1,
      -0.06,
      [
        [0.07, 0],
        [0.1, 0.16],
        [0.05, 0.32],
        [0.08, 0.52],
      ],
      6,
    );
  return m.geometry();
}
function bladeSign(column: number) {
  const m = new Mod();
  m.box(PLAIN, steel, 0, 0.3, 0.55, 0.04, 0.04, 1.1);
  m.box(PLAIN, "#25211f", 0, 0, 0.62, 0.08, 0.5, 0.92, 1, true);
  for (const s of [-1, 1]) {
    const k = m.c.length;
    m.quad(
      BOARD,
      "#fff",
      s > 0
        ? [
            [0.045, -0.22, 1.05],
            [0.045, -0.22, 0.19],
            [0.045, 0.22, 0.19],
            [0.045, 0.22, 1.05],
          ]
        : [
            [-0.045, -0.22, 0.19],
            [-0.045, -0.22, 1.05],
            [-0.045, 0.22, 1.05],
            [-0.045, 0.22, 0.19],
          ],
    );
    for (let j = 0; j < 4; j++) m.c.splice(k + j * 3, 3, column, 0, 1);
  }
  return m.geometry();
}
// Durbar Marg: full height glass, ribbon windows with fins, and showrooms.
function curtain() {
  const m = new Mod();
  m.quad(
    CURTAIN,
    "#5f7d8c",
    [
      [-1.8, 0, 0.05],
      [1.8, 0, 0.05],
      [1.8, 3.08, 0.05],
      [-1.8, 3.08, 0.05],
    ],
    [1, 1, 1, 1],
    [0, 0, 3, 0, 3, 1, 0, 1],
  );
  for (const x of [-1.8, -0.6, 0.6, 1.8])
    m.box(PLAIN, "#8f979a", x, 1.54, 0.09, 0.055, 3.08, 0.11);
  for (const y of [0.04, 0.62])
    m.box(PLAIN, "#7b8386", 0, y, 0.075, 3.6, 0.06, 0.07);
  return m.geometry();
}
function fins() {
  const m = new Mod();
  wall(m, COAT, -1.62, 1.62, 0.86, 2.62);
  m.quad(
    CURTAIN,
    "#4f646c",
    [
      [-1.62, 0.86, -0.05],
      [1.62, 0.86, -0.05],
      [1.62, 2.62, -0.05],
      [-1.62, 2.62, -0.05],
    ],
    [0.85, 0.85, 0.66, 0.66],
    [0, 0.3, 3, 0.3, 3, 0.95, 0, 0.95],
  );
  for (const x of [-0.54, 0.54])
    m.box(PLAIN, "#34393b", x, 1.74, 0, 0.06, 1.76, 0.08);
  for (const x of [-1.71, -0.9, 0, 0.9])
    m.box(COAT, "#fff", x, 1.6, 0.25, 0.13, 2.96, 0.44);
  m.box(COAT, "#fff", 0, 2.68, 0.2, 3.6, 0.1, 0.34);
  m.box(COAT, "#fff", 0, 0.8, 0.12, 3.6, 0.1, 0.2);
  return m.geometry();
}
function slab() {
  const m = new Mod();
  wall(m, COAT, -1.5, 1.5, 0.12, 2.5);
  m.quad(
    CURTAIN,
    "#55666a",
    [
      [-1.5, 0.12, -0.08],
      [1.5, 0.12, -0.08],
      [1.5, 2.5, -0.08],
      [-1.5, 2.5, -0.08],
    ],
    [0.7, 0.7, 0.5, 0.5],
    [0, 0, 3, 0, 3, 0.9, 0, 0.9],
  );
  for (const x of [-1.46, -0.5, 0.5, 1.46])
    m.box(PLAIN, "#e4e1d8", x, 1.3, -0.02, 0.07, 2.36, 0.08);
  // Balcony slab, glass rail and an air conditioner.
  m.box(COAT, "#fff", 0, 0, 0.42, 3.6, 0.2, 0.82);
  m.box(PLAIN, "#9ba1a1", 0, 1.06, 0.79, 3.6, 0.06, 0.06);
  m.quad(
    PANE,
    "#9fb9bd",
    [
      [-1.78, 0.14, 0.79],
      [1.78, 0.14, 0.79],
      [1.78, 1.03, 0.79],
      [-1.78, 1.03, 0.79],
    ],
    [1, 1, 1, 1],
  );
  m.box(PLAIN, "#dedcd3", 1.1, 2.74, 0.2, 0.86, 0.34, 0.32);
  m.lathe(
    PLAIN,
    "#4a4d4e",
    1.3,
    2.74,
    0.37,
    [
      [0.13, 0.0],
      [0, 0.0],
    ],
    10,
  );
  return m.geometry();
}
function showroom() {
  const m = new Mod(),
    r = random(31);
  m.quad(
    PLAIN,
    "#cfc4ae",
    [
      [-1.78, 0.1, -1.12],
      [1.78, 0.1, -1.12],
      [1.78, 2.42, -1.12],
      [-1.78, 2.42, -1.12],
    ],
    [0.7, 0.7, 0.95, 0.95],
  );
  m.quad(
    PLAIN,
    "#b9ad98",
    [
      [-1.78, 0.12, 0.05],
      [1.78, 0.12, 0.05],
      [1.78, 0.12, -1.12],
      [-1.78, 0.12, -1.12],
    ],
    [0.8, 0.8, 0.6, 0.6],
  );
  for (let k = 0; k < 3; k++) {
    m.box(PLAIN, "#efe9dc", 0.55, 0.9 + k * 0.5, -1, 2.1, 0.04, 0.24, 0.9);
    for (let j = 0; j < 8; j++)
      m.box(
        PLAIN,
        dyes[Math.floor(r() * 8)],
        -0.36 + j * 0.26,
        1.02 + k * 0.5,
        -0.98,
        0.15,
        0.13 + r() * 0.16,
        0.16,
      );
  }
  // Two dress forms in the window.
  for (const x of [0.25, 1.15]) {
    m.lathe(
      CLOTH,
      dyes[x > 1 ? 2 : 0],
      x,
      0.5,
      -0.45,
      [
        [0.26, 0],
        [0.15, 0.52],
        [0.13, 0.6],
        [0.19, 0.86],
        [0.17, 1],
        [0.05, 1.06],
        [0.05, 1.12],
        [0.09, 1.2],
        [0.07, 1.34],
        [0, 1.37],
      ],
      9,
    );
    m.box(PLAIN, "#e8e2d5", x, 0.3, -0.45, 0.5, 0.4, 0.5);
  }
  m.quad(
    PANE,
    "#a9c0c4",
    [
      [-0.72, 0.16, 0.03],
      [1.74, 0.16, 0.03],
      [1.74, 2.42, 0.03],
      [-0.72, 2.42, 0.03],
    ],
    [1, 1, 1, 1],
    [0, 0, 1, 0, 1, 1, 0, 1],
  );
  for (const x of [-1.74, -0.74, 0.5, 1.74])
    m.box(PLAIN, "#33383a", x, 1.28, 0.06, 0.08, 2.32, 0.12);
  m.box(PLAIN, "#33383a", 0, 0.1, 0.1, 3.6, 0.2, 0.2);
  m.box(PLAIN, "#1d2022", 0, 2.76, 0.18, 3.6, 0.68, 0.34);
  m.board(0, 2.76, 0.356, 3.5, 0.5, 1, 0, 16);
  m.box(PLAIN, "#fff3cf", 0, 2.4, 0.24, 3.3, 0.03, 0.1);
  return deep(m);
}
function crown() {
  const m = new Mod();
  m.box(COAT, "#fff", 0, 0.42, -0.02, 3.6, 0.9, 0.26, 1, true);
  m.box(PLAIN, "#8b9296", 0, 0.9, 0, 3.6, 0.1, 0.36);
  return m.geometry();
}
// Street trade. Each stands on a 1.9 by 1.2 m patch.
function produce() {
  const m = new Mod(),
    r = random(41);
  m.quad(CLOTH, "#2d5f8a", [
    [-1, 0.02, 0.62],
    [1, 0.02, 0.62],
    [1, 0.02, -0.62],
    [-1, 0.02, -0.62],
  ]);
  const crops = [
    "#c8281c",
    "#4f7f2c",
    "#e9e3cf",
    "#d97a1f",
    "#5c8f35",
    "#7c3f7a",
    "#d9bd3a",
    "#3f6b2a",
  ];
  for (let j = 0; j < 8; j++) {
    const x = -0.72 + (j % 4) * 0.48,
      z = j < 4 ? 0.3 : -0.24;
    m.lathe(
      PLAIN,
      "#a97c48",
      x,
      0.03,
      z,
      [
        [0.13, 0],
        [0.22, 0.1],
        [0.235, 0.12],
        [0.2, 0.1],
      ],
      8,
    );
    for (let k = 0; k < 9; k++) {
      const a = k * 2.4,
        q = k ? 0.05 + 0.012 * k : 0,
        s = 0.045 + r() * 0.022;
      const y = 0.13 + (k < 4 ? 0.07 : 0);
      m.lathe(
        PLAIN,
        crops[j],
        x + q * Math.cos(a),
        y,
        z + q * Math.sin(a),
        [
          [0, -s],
          [s, 0],
          [0, s],
        ],
        5,
      );
    }
  }
  return m.geometry();
}
function grains() {
  const m = new Mod();
  const grain = [
    "#d79a1e",
    "#b32d17",
    "#e7dcc0",
    "#8f5a2b",
    "#c9b15c",
    "#5f6a2c",
    "#d9732a",
    "#3e2a1b",
  ];
  for (let j = 0; j < 8; j++)
    sack(
      m,
      -0.72 + (j % 4) * 0.48,
      0,
      j < 4 ? 0.26 : -0.26,
      grain[j],
      j < 4 ? 0.86 : 1.06,
    );
  return m.geometry();
}
function flowers() {
  const m = new Mod();
  m.quad(CLOTH, "#7d2432", [
    [-0.95, 0.02, 0.55],
    [0.95, 0.02, 0.55],
    [0.95, 0.02, -0.55],
    [-0.95, 0.02, -0.55],
  ]);
  for (const s of [-1, 1])
    m.box(WOOD, honey, s * 0.9, 0.86, -0.5, 0.06, 1.72, 0.06, 1, true);
  m.box(WOOD, honey, 0, 1.7, -0.5, 1.9, 0.05, 0.05, 1, true);
  for (let j = 0; j < 13; j++) {
    const x = -0.82 + j * 0.137,
      c = ["#e8780f", "#f0b018", "#b3202b"][j % 3];
    m.lathe(
      PLAIN,
      c,
      x,
      0.72 + (j % 3) * 0.14,
      -0.47,
      [
        [0.02, 0],
        [0.05, 0.05],
        [0.045, 0.9 - (j % 3) * 0.14],
        [0.02, 0.96 - (j % 3) * 0.14],
      ],
      5,
    );
  }
  for (let j = 0; j < 5; j++)
    m.lathe(
      PLAIN,
      ["#e8780f", "#f0b018", "#b3202b", "#f4ede0", "#e8780f"][j],
      -0.7 + j * 0.35,
      0.03,
      0.16,
      [
        [0.18, 0],
        [0.17, 0.08],
        [0.08, 0.19],
        [0, 0.22],
      ],
      7,
    );
  return m.geometry();
}
function crafts() {
  const m = new Mod();
  m.box(WOOD, honey, 0, 0.56, 0, 1.9, 0.06, 1, 1, true);
  hanging(m, 0, 0.56, 0.51, 1.88, 0.46, "#7d2432");
  for (let j = 0; j < 9; j++)
    pots(
      m,
      -0.78 + j * 0.195,
      0.59,
      0.24 - (j % 2) * 0.2,
      0.065 + (j % 3) * 0.012,
      j % 3 ? "#c99a45" : "#a9552e",
    );
  // Painted masks on a back board, low enough to see over.
  m.box(WOOD, dark, 0, 0.98, -0.44, 1.8, 0.76, 0.05, 1, true);
  for (let j = 0; j < 10; j++) {
    const x = -0.72 + (j % 5) * 0.36,
      y = j < 5 ? 1.18 : 0.82;
    m.lathe(
      PLAIN,
      masks[j % 5],
      x,
      y - 0.13,
      -0.4,
      [
        [0.03, 0],
        [0.09, 0.08],
        [0.1, 0.18],
        [0.03, 0.25],
      ],
      8,
    );
    for (const e of [-1, 1])
      m.box(
        PLAIN,
        "#f2e6c4",
        x + e * 0.036,
        y + 0.03,
        -0.3,
        0.03,
        0.022,
        0.012,
      );
    m.box(BRASS, "#d2a64e", x, y + 0.11, -0.37, 0.15, 0.04, 0.12);
  }
  return m.geometry();
}
function souvenirs() {
  const m = new Mod(),
    r = random(61);
  m.quad(CLOTH, "#8a2a2c", [
    [-0.98, 0.02, 0.6],
    [0.98, 0.02, 0.6],
    [0.98, 0.02, -0.6],
    [-0.98, 0.02, -0.6],
  ]);
  for (let j = 0; j < 18; j++) {
    const x = -0.82 + (j % 6) * 0.32,
      z = -0.4 + Math.floor(j / 6) * 0.38,
      k = Math.floor(r() * 4);
    if (k < 2)
      pots(m, x, 0.03, z, 0.06 + r() * 0.03, k ? "#c99a45" : "#a9552e", 1, 6);
    else if (k < 3)
      m.lathe(
        BRASS,
        "#b98a3c",
        x,
        0.03,
        z,
        [
          [0.05, 0],
          [0.095, 0.06],
          [0.1, 0.075],
          [0.08, 0.07],
          [0, 0.02],
        ],
        6,
      );
    else
      m.lathe(
        PLAIN,
        masks[j % 5],
        x,
        0.03,
        z,
        [
          [0.05, 0],
          [0.035, 0.09],
          [0.05, 0.13],
          [0.03, 0.2],
          [0, 0.22],
        ],
        6,
      );
  }
  return m.geometry();
}
function garments() {
  const m = new Mod();
  for (const s of [-1, 1])
    m.box(PLAIN, steel, s * 0.92, 0.86, -0.1, 0.045, 1.72, 0.045, 1, true);
  m.box(PLAIN, steel, 0, 1.7, -0.1, 1.9, 0.045, 0.045, 1, true);
  for (let j = 0; j < 9; j++)
    hanging(
      m,
      -0.8 + j * 0.2,
      1.68,
      -0.1 + (j % 2) * 0.05,
      0.26,
      0.86 + (j % 3) * 0.16,
      dyes[(j * 3 + 1) % 8],
    );
  for (let j = 0; j < 5; j++)
    for (let k = 0; k < 3; k++)
      m.box(
        CLOTH,
        dyes[(j + k * 3) % 8],
        -0.7 + j * 0.35,
        0.05 + k * 0.07,
        0.36,
        0.3,
        0.06,
        0.34,
      );
  return m.geometry();
}
function umbrella() {
  const m = new Mod();
  m.lathe(
    PLAIN,
    steel,
    0,
    0,
    0,
    [
      [0.024, 0],
      [0.024, 2.3],
    ],
    5,
  );
  for (let j = 0; j < 8; j++) {
    const a = (j / 8) * Math.PI * 2,
      b = ((j + 1) / 8) * Math.PI * 2;
    m.quad(
      CLOTH,
      j % 2 ? "#e6dcc6" : "#b63a2c",
      [
        [1.15 * Math.cos(b), 2.0, 1.15 * Math.sin(b)],
        [1.15 * Math.cos(a), 2.0, 1.15 * Math.sin(a)],
        [0, 2.42, 0],
      ],
      [0.9, 0.9, 1],
    );
  }
  return m.geometry();
}
// Spans one metre, then stretched between two houses.
function bunting() {
  const m = new Mod();
  const sag = (t: number) => 0.9 * (4 * (t - 0.5) ** 2 - 1);
  for (let j = 0; j < 20; j++) {
    const a = j / 20,
      b = (j + 1) / 20;
    m.quad(PLAIN, "#d8cfba", [
      [a - 0.5, sag(a) - 0.02, 0],
      [b - 0.5, sag(b) - 0.02, 0],
      [b - 0.5, sag(b), 0],
      [a - 0.5, sag(a), 0],
    ]);
    m.quad(
      CLOTH,
      ["#2a5fa8", "#eee8da", "#b8242d", "#2f8248", "#e0ae25"][j % 5],
      [
        [a - 0.494, sag(a) - 0.34, 0.02],
        [b - 0.506, sag(b) - 0.34, 0.02],
        [b - 0.506, sag(b), 0],
        [a - 0.494, sag(a), 0],
      ],
    );
  }
  return m.geometry();
}
function planter() {
  const m = new Mod(),
    r = random(51);
  m.box(CONCRETE, "#b9b2a4", 0, 0.24, 0, 1.5, 0.48, 0.5, 1, true);
  for (let j = 0; j < 22; j++) {
    const x = -0.62 + r() * 1.24,
      z = -0.14 + r() * 0.28,
      s = 0.13 + r() * 0.1;
    m.lathe(
      PLAIN,
      ["#3e6231", "#557a3a", "#2f4f2b"][j % 3],
      x,
      0.5 + r() * 0.16,
      z,
      [
        [0, -s],
        [s, 0],
        [0, s * 1.1],
      ],
      5,
    );
  }
  return m.geometry();
}

function surface() {
  const grit = texture("wear");
  grit.colorSpace = T.NoColorSpace;
  const brick = texture("surfaces/red_bricks_04_Diffuse");
  const relief = texture("surfaces/red_bricks_04_nor_gl");
  relief.colorSpace = T.NoColorSpace;
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 1,
    side: T.DoubleSide,
  });
  mat.name = "Street kit";
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      grit: { value: grit },
      brick: { value: brick },
      relief: { value: relief },
      board: { value: boards() },
      skyTint: roadSky,
    });
    const vary =
      "varying vec3 partPos,paint,side;varying vec2 finish,cell;varying float choice,lot,aged;\n";
    shader.vertexShader =
      "attribute vec2 uv1;\n" +
      vary +
      shader.vertexShader.replace(
        "#include <color_vertex>",
        `
      vColor.rgb=color.rgb;
      paint=instanceColor;
      finish=uv; cell=uv1; partPos=position; side=normal;
      vec3 pivot=instanceMatrix[3].xyz;
      choice=fract(sin(dot(floor(pivot.xz*2.),vec2(.193,.527)))*1187.);
      lot=fract(sin(dot(floor(pivot.xz*1.7),vec2(.317,.711)))*913.);
      aged=pivot.x<-600.?lot:0.;
    `,
      );
    shader.fragmentShader =
      vary +
      "uniform sampler2D grit,brick,relief,board;uniform vec3 skyTint;\n" +
      shader.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
      float kind=floor(finish.x+.5);
      vec3 own=vColor.rgb;
      // Project every texture along the face it lies on, in metres.
      vec2 q=abs(side.x)>.7?partPos.zy:abs(side.y)>.7?partPos.xz:partPos.xy;
      float grain=texture2D(grit,q*.62+choice).r;
      float broad=texture2D(grit,q*vec2(.17,.13)+choice*.7).r;
      float drip=texture2D(grit,vec2(q.x*.93,q.y*.07)+choice).r;
      float rough=.86, metal=0., ao=finish.y;
      vec3 tone=own;
      // Cloth and boards fade out when the camera backs into them.
      if(kind>4.5&&kind<10.5&&kind!=7.&&kind!=9.){
        float gap=length(vViewPosition);
        if(gap<3.1&&fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))>smoothstep(1.7,3.1,gap)) discard;
      }
      if(kind==1.){
        vec3 clay=texture2D(brick,q/vec2(2.3,2.36)).rgb;
        tone=clay*vec3(1.1,.87,.76)*mix(vec3(.8,.72,.7),vec3(1.16,1.04,.98),paint.r)*(.74+.42*broad);
        tone=mix(tone,tone*vec3(.5,.43,.36),smoothstep(.58,.82,drip)*.55);
        rough=.94;
      } else if(kind==2.){
        tone=paint*own*(.74+.3*grain+.2*broad);
        float leak=smoothstep(.52,.8,drip)*smoothstep(.9,3.1,partPos.y+.6);
        tone=mix(tone,tone*vec3(.5,.45,.37),leak*.62);
        // Old coats flake and show the brick under them.
        float flake=smoothstep(.77,.8,broad*.66+grain*.24+.16*drip);
        tone=mix(tone,texture2D(brick,q/vec2(2.3,2.36)).rgb*vec3(1.05,.84,.72),flake*step(.66,aged));
        rough=.9;
      } else if(kind==3.){
        float fibre=texture2D(grit,vec2(q.x*3.3+choice,q.y*.36)).r*.5+texture2D(grit,vec2(q.x*.5,q.y*3.1)).r*.5;
        tone=own*(.62+.74*fibre)*mix(.84,1.2,lot);
        rough=.62+.25*grain;
      } else if(kind==4.){
        tone=own*.34; rough=.13;
      } else if(kind==5.){
        float row=floor(own.g*16.+.5)+floor(choice*own.b*15.999);
        vec2 st=vec2((floor(own.r+.5)+.006+.988*cell.x)*.5,1.-(row+1.-(.02+.96*cell.y))/16.);
        tone=texture2D(board,st).rgb*(.8+.28*grain);
        rough=.55;
      } else if(kind==6.){
        // Dye shifts per shop so two neighbours never stock the same cloth.
        float turn=1.9*(lot-.5);
        vec3 axis=vec3(.57735);
        vec3 dyed=own*cos(turn)+cross(axis,own)*sin(turn)+axis*dot(axis,own)*(1.-cos(turn));
        tone=max(dyed,vec3(.012));
        tone=mix(vec3(dot(tone,vec3(.3,.59,.11))),tone,.8);
        float band=step(.8,fract(q.y*(3.+6.*choice)+choice))*step(.5,fract(own.r*17.+choice));
        tone=mix(tone,tone*vec3(1.5,1.3,.9)+.03,band*.5)*(.82+.28*grain);
        rough=.95;
      } else if(kind==7.){
        tone=own*(.72+.5*grain); rough=.3+.2*grain; metal=.72;
      } else if(kind==8.){
        // Small clay jhingati tiles in overlapping rows.
        vec2 g=cell*vec2(9.,8.5); g.x+=.5*mod(floor(g.y),2.);
        vec2 f=fract(g);
        float id=fract(sin(dot(floor(g),vec2(12.99,78.23)))*437.5);
        tone=own*(.66+.5*id)*(.5+.5*smoothstep(0.,.22,f.y))*(.72+.28*smoothstep(0.,.12,min(f.x,1.-f.x)));
        tone=mix(tone,vec3(.17,.19,.1),smoothstep(.57,.8,broad)*.5);
      } else if(kind==9.){
        vec2 pane=floor(cell*vec2(1.,1.)+vec2(choice*41.,lot*23.));
        float id=fract(sin(dot(floor(cell.xx)+choice*50.,vec2(12.99,78.23)))*437.5);
        float shade=step(.55,id)*step(fract(cell.y),.35+.6*fract(id*7.));
        tone=own*mix(.2,.42,id)+vec3(.24,.2,.14)*shade*.0;
        tone=mix(tone,vec3(.52,.5,.44),(1.-step(1.-.5*fract(id*9.),1.-cell.y))*step(.62,id)*.55);
        if(cell.y<.2) tone=own*.28;
        rough=.1;
      } else if(kind==11.){
        // Carved lattice: two diagonal sets of bars over a dark room.
        vec2 g=cell*11.; vec2 d=vec2(g.x+g.y,g.x-g.y);
        vec2 f=abs(fract(d)-.5);
        float bar=smoothstep(.2,.27,max(f.x,f.y));
        float knot=1.-smoothstep(.1,.17,length(fract(d)-.5));
        tone=own*(.5+.75*grain)*mix(.1,1.,max(bar,knot*.0))*(.7+.5*smoothstep(.27,.46,max(f.x,f.y)));
        rough=.7;
      } else if(kind==12.){
        float slat=fract(q.y*15.);
        tone=own*mix(vec3(1.),vec3(1.5,.86,.66),step(.6,lot))*(.4+.72*smoothstep(0.,.3,slat))*(.74+.4*grain);
        rough=.7;
      } else if(kind==13.){
        tone=own*(.66+.34*grain+.2*broad); rough=.95;
      } else tone=own*(.76+.34*grain);
      diffuseColor.rgb=tone*ao;
    `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          "float roughnessFactor=rough;",
        )
        .replace(
          "#include <metalnessmap_fragment>",
          "float metalnessFactor=metal;",
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
      if(kind==1.){
        vec3 bump=texture2D(relief,q/vec2(2.3,2.36)).xyz*2.-1.;
        vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);
        vec3 across=normalize(cross(up,normal));
        normal=normalize(normal+across*bump.x*.85+up*bump.y*.85);
      }
    `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
      if(kind==4.||kind==9.){
        vec3 ray=reflect(-normalize(vViewPosition),normal);
        float high=(vec4(ray,0.)*viewMatrix).y;
        float fres=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
        vec3 sky=mix(skyTint*.55,skyTint*vec3(.72,.98,1.5),smoothstep(-.02,.5,high));
        float wave=.86+.2*texture2D(grit,q*.11+ray.xy*.35).r;
        outgoingLight+=sky*wave*(kind==9.?.26+.6*fres:.09+.45*fres);
      }
      if(kind==5.) outgoingLight+=diffuseColor.rgb*.16;
      #include <opaque_fragment>
    `,
        );
  };
  return mat;
}

export const sliceShops = [
  "ShopCloth",
  "ShopBrass",
  "ShopSpice",
  "ShopPote",
  "ShopGeneral",
];
export const trades = [
  "Produce",
  "Grains",
  "Flowers",
  "Crafts",
  "Garments",
  "Souvenirs",
];
export function kitParts() {
  const material = surface();
  const makers = [clothShop, brassShop, spiceShop, poteShop, generalShop];
  shell = true;
  const far = makers.map((make, i): [string, T.BufferGeometry] => [
    sliceShops[i] + "Far",
    make(),
  ]);
  // Smaller devices share one far shell between all trades.
  far.push(["ShopFar", shop(0, 16, "#8c3030").geometry()]);
  shell = false;
  const made: [string, T.BufferGeometry][] = [
    ...far,
    ["Souvenirs", souvenirs()],
    ["ShopCloth", clothShop()],
    ["ShopBrass", brassShop()],
    ["ShopSpice", spiceShop()],
    ["ShopPote", poteShop()],
    ["ShopGeneral", generalShop()],
    ["Shutters", shutters()],
    ["BrickWall", plain(BRICK)],
    ["CoatWall", plain(COAT)],
    ["Lattice", lattice()],
    ["Sanjhya", sanjhya()],
    ["TiledEaves", tiledEaves()],
    ["StuccoWindow", stuccoWindow()],
    ["Cornice", cornice()],
    ["BladeOld", bladeSign(0)],
    ["BladeNew", bladeSign(1)],
    ["Curtain", curtain()],
    ["Fins", fins()],
    ["Slab", slab()],
    ["Showroom", showroom()],
    ["Crown", crown()],
    ["Produce", produce()],
    ["Grains", grains()],
    ["Flowers", flowers()],
    ["Crafts", crafts()],
    ["Garments", garments()],
    ["Umbrella", umbrella()],
    ["Bunting", bunting()],
    ["Planter", planter()],
  ];
  return made.map(([id, geometry]) => ({ id, geometry, material }));
}
