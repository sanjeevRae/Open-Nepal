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
// Each cutout is painted with clusters of individually lit leaves.
const foliage = new T.MeshLambertMaterial({
  side: T.DoubleSide,
  alphaTest: 0.48,
  map: painted(512, 512, (c) => {
    let rnd = random(114);
    for (let k = 0; k < 440; k++) {
      let theta = rnd() * pi * 2,
        r = Math.sqrt(rnd()) * 218,
        x = 256 + Math.sin(theta) * r,
        y = 256 + Math.cos(theta) * r;
      let shade = 0.64 + ((512 - y) / 512) * 0.44 + rnd() * 0.32;
      for (let i = 0; i < 100; i++) {
        let a = rnd() * pi * 2,
          t = Math.sqrt(rnd()) * 37,
          l = shade * (0.6 + rnd() * 0.76);
        c.fillStyle = "rgb(" + l * 53 + "," + l * 87 + "," + l * 25 + ")";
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
export function tree(g: T.Object3D, x: number, z: number, r: () => number) {
  let t = group(g, x, 0, z);
  t.scale.setScalar(0.65 + r() * 0.51);
  cyl(t, "#594233", 0, 2.41, 0, 0.207, 4.87, 0.62, 7);
  for (let i = 0; i < 11; i++) {
    let a = i * 2.4,
      h = 4.25 + r() * 2.98,
      d = (7.9 - h) * 0.78,
      X = Math.sin(a) * d,
      Z = Math.cos(a) * d;
    rod(t, "#47372a", [0, 2.2 + r(), 0], [X, h, Z], 0.097, 0.23, 5);
    let w = r() * 1.6 + 3;
    for (let j = 0; j < 2; j++) {
      let crown = panel(t, foliage, X, h, Z, w, w * 0.84, a + (pi * j) / 2);
      crown.rotation.x = r() * 0.67 - 0.3;
    }
  }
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
function flags(g: T.Object3D, a: number[], b: number[], size = 0.48) {
  let n = Math.floor(new V(...a).distanceTo(new V(...b)) / size);
  function point(i: number) {
    let p = new V(...a).lerp(new V(...b), i / n);
    p.y -= Math.sin((i / n) * pi) * 1.33;
    return p;
  }
  for (let i = 0; i < n; i++) {
    let l = point(i),
      r = point(i + 1),
      p = l.clone().lerp(r, 0.5);
    rod(g, dark, l.toArray(), r.toArray(), 0.014, 1, 4);
    let m = box(
      g,
      ["#1454be", ivory, "#e52c28", "#239e68", "#ffbf19"][i % 5],
      p.x,
      p.y - size * 0.57,
      p.z,
      size * 0.9,
      size * 1.2,
      0.016,
    );
    m.rotation.order = "YXZ";
    m.rotation.y = Math.atan2(l.z - r.z, r.x - l.x);
    m.rotation.x = 0.216 + Math.sin(i * 2.7) * 0.34;
    m.rotation.z = Math.atan2(r.y - l.y, size);
  }
}
export function stupa(g: T.Object3D) {
  let t = group(g);
  for (let i = 0; i < 4; i++)
    cyl(t, ivory, 0, 0.38 + 0.72 * i, 0, 9 - i * 0.8, 0.76, 1, 32);
  ball(t, "#fff9e7", 0, 2.66, 0, 13, 12, 13);
  cyl(t, gold, 0, 8.26, 0, 2.9, 0.49, 0.74, 32);
  box(t, ivory, 0, 9.5, 0, 3.45, 2.28, 3.45);
  let eyes = new T.MeshBasicMaterial({
    map: painted(384, 210, (c) => {
      c.fillStyle = "#ffe5a4";
      c.fillRect(0, 0, 384, 210);
      for (let i of [0, 1]) {
        c.save();
        if (i) {
          c.translate(384, 0);
          c.scale(-1, 1);
        }
        c.strokeStyle = "#18192f";
        c.lineWidth = 12;
        c.beginPath();
        c.moveTo(8, 48);
        c.quadraticCurveTo(91, -1, 161, 62);
        c.stroke();
        c.beginPath();
        c.moveTo(18, 75);
        c.quadraticCurveTo(81, 42, 159, 88);
        c.quadraticCurveTo(95, 162, 18, 75);
        c.fillStyle = "white";
        c.fill();
        c.stroke();
        c.fillStyle = "#152247";
        c.beginPath();
        c.arc(97, 87, 27, 0, pi * 2);
        c.fill();
        c.restore();
      }
      c.fillStyle = "red";
      c.beginPath();
      c.arc(192, 34, 16, 0, pi * 2);
      c.fill();
      c.fillStyle = "#1c4195";
      c.font = "700 110px Noto Sans Devanagari";
      c.fillText("१", 163, 182);
    }),
  });
  for (let i = 0; i < 4; i++)
    panel(group(t, 0, 0, 0, (i * pi) / 2), eyes, 0, 9.56, 1.73, 3.43, 2.05);
  for (let i = 0; i < 14; i++) {
    let r = 2.82 - i * 0.18;
    cyl(t, i % 2 ? "#db8120" : gold, 0, 10.9 + i * 0.55, 0, r, 0.58, 0.84, 24);
    cyl(t, gold, 0, 10.72 + i * 0.55, 0, r + 0.13, 0.105, 1, 24);
  }
  cyl(t, gold, 0, 18.5, 0, 1.53, 0.66, 0.2, 24);
  cyl(t, gold, 0, 19.42, 0, 0.31, 2, 0);
  for (let i = 0; i < 8; i++)
    flags(
      t,
      [0, 17, 0],
      [Math.cos((i * pi) / 4) * 12, 2, Math.sin((i * pi) / 4) * 12],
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
export function district() {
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
  for (let side of [-1, 1]) {
    let edge = group(root, side * 8, 0, 0);
    box(edge, "#c6b4a0", side * 2.1, 0.015, -80, 4.3, 0.242, 240);
    for (let k = -18; k < 96; k++)
      box(edge, k % 2 ? "#302e30" : ivory, 0, 0.076, -2 * k, 0.3, 0.222, 2);
    for (let i = -2; i < 16; i++) {
      let z = -i * 11.6 - 2;
      if ((side == 1 && i >= 1 && i <= 4) || (side == -1 && i >= 4 && i <= 6))
        continue;
      const wall = group(root, side * 12, 0, z, (-side * pi) / 2),
        stories = 2 + Math.floor(r() * 3),
        col = colors[Math.floor(r() * 8)];
      box(
        wall,
        i % 3 == 0 ? brickwork : col,
        0,
        stories * 1.62,
        -5.9,
        11.5,
        stories * 3.24,
        11.8,
      );
      box(wall, "#413a3b", 0, 1.44, 0, 10.98, 2.74, 0.16);
      for (let j = -4; j <= 4; j += 2) {
        if ((j + 10 * i) % 6 !== 0) {
          box(wall, "#202830", j, 1.4, 0.137, 1.986, 2.45, 0.18);
          for (let a of [-1, 1])
            box(wall, "#3d5256", j + a * 0.46, 1.4, 0.25, 0.863, 2.13, 0.06);
          for (let a = 0; a < 4; a++) {
            box(
              wall,
              "#634b39",
              j,
              0.45 + a * 0.396,
              0.31,
              1.874,
              0.048,
              0.194,
            );
            for (let n = 0; n < 6; n++)
              box(
                wall,
                colors[(n + a) % 8],
                j - 0.761 + n * 0.293,
                0.607 + a * 0.396,
                0.32,
                0.177,
                0.236,
                0.136,
              );
          }
          continue;
        }

        box(wall, "#807364", j, 1.35, 0.14, 1.91, 2.42, 0.11);
        for (let y = 0.4; y < 2.4; y += 0.17)
          box(wall, "#504e48", j, y, 0.201, 1.9, 0.028, 0.03);
      }
      let idx = ((i + 8) * 3 + (side == 1 ? 2 : 0)) % 8;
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
        for (let j = -1; j <= 1; j++) {
          let x = j * 3.34;
          box(wall, dark, x, y + 1.8, 0.053, 2.32, 1.99, 0.154);
          for (let m of [-1, 1])
            box(wall, "#36556a", x + m * 0.55, y + 1.75, 0.138, 1, 1.72, 0.042);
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
        i % 3 == 0 ? brickwork : col,
        0,
        stories * 3.24 + 0.456,
        -0.22,
        11.4,
        0.82,
        0.38,
      );
      cyl(wall, "#242932", 2, stories * 3.24 + 1, -1.3, 0.94, 2.01);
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
  let temple = group(root, -16, 0, -59);
  pagoda(temple);
  let shrine = group(root, 20, 0, -34);
  stupa(shrine).scale.setScalar(0.81);
  return bake(root);
}
