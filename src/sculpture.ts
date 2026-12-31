import * as T from "three";
import { G, group, ball, rod, cyl, box, pi, put } from "./art";
import { faceShape } from "./figure";
import { stone, texture } from "./material";
const grain = texture("wear", 1.6);
const rock = new T.MeshPhongMaterial({
    map: grain,
    color: 0xb4a28c,
    bumpMap: grain,
    bumpScale: 0.006,
    specular: 0x151210,
    shininess: 9,
  }),
  edge = new T.MeshLambertMaterial({ map: grain, color: 0xe0caa9 }),
  bronze = "#927044";
// Local +Z is the direction the guardian faces.
function figure(
  g: G,
  c: string | T.Material,
  seated = false,
  crown = false,
  prayer = false,
) {
  const body = group(g, 0, seated ? 0.4 : 0.88, 0);
  cyl(body, c, 0, 0.28, 0, 0.21, 0.62, 1.49, 12).scale.z = 0.175;
  ball(body, c, 0, 0.55, 0, 0.73, 0.36, 0.425);
  ball(body, c, 0, 0.03, 0, 0.53, 0.29, 0.42);
  cyl(body, c, 0, 0.78, 0, 0.108, 0.35);
  if (c === rock) {
    const head = group(body, 0, 0.734, 0.034, pi);
    head.scale.setScalar(1.49);
    put(head, faceShape(crown ? 3 : 5), rock, 0, -0.757, 0);
    // Carved headband, crest, belt and garment folds on the guardians.
    cyl(body, edge, 0, 1.104, 0, 0.184, 0.056, 1, 16);
    cyl(body, rock, 0, 1.171, 0, 0.185, 0.097, 0.67, 16);
    if (!crown) ball(body, rock, 0, 1.246, -0.025, 0.191, 0.135, 0.164);
    cyl(body, edge, 0, 0.041, 0, 0.275, 0.097, 0.96, 16);
    for (const side of [-1, 1]) {
      rod(
        body,
        edge,
        [0, 0.03, 0.243],
        [0.18 * side, -0.25, 0.239],
        0.052,
        0.82,
        8,
      );
      rod(
        body,
        rock,
        [0.137 * side, -0.095, 0.159],
        [0.245 * side, -0.282, 0.151],
        0.176,
        0.81,
        10,
      );
      ball(body, edge, side * 0.143, 0.847, 0.014, 0.065, 0.114, 0.069);
      cyl(body, edge, 0.282 * side, -0.712, 0.024, 0.109, 0.057, 1, 9);
    }
    for (let j = -5; j <= 5; j++) {
      const a = j * 0.275;
      ball(
        body,
        edge,
        0.249 * Math.sin(a),
        0.56 - 0.134 * Math.cos(a),
        0.215 * Math.cos(a),
        0.055,
        0.068,
        0.055,
      );
    }
  } else {
    ball(body, c, 0, 0.94, 0, 0.38, 0.48, 0.39);
    ball(body, c, 0, 1.08, 0, 0.41, 0.285, 0.426);
    rod(body, c, [0, 1, 0.18], [0, 0.915, 0.235], 0.034);
  }
  if (crown) {
    cyl(body, bronze, 0, 1.27, 0, 0.24, 0.34, 0.17, 9);
    ball(body, bronze, 0, 1.49, 0, 0.105, 0.134, 0.105);
  }
  for (let i of [-1, 1]) {
    ball(body, c, i * 0.18, 0.935, 0, 0.08, 0.14, 0.082);
    rod(body, c, [i * 0.27, 0.56, 0], [i * 0.45, 0.25, 0.125], 0.107, 0.82);
    rod(
      body,
      c,
      [i * 0.45, 0.25, 0.125],
      [i * (prayer ? 0.048 : 0.254), prayer ? 0.49 : 0.125, 0.39],
      0.09,
      0.7,
    );
    ball(
      body,
      c,
      i * (prayer ? 0.048 : 0.254),
      prayer ? 0.5 : 0.125,
      0.39,
      0.11,
      0.23,
      0.122,
    );
    if (seated) {
      ball(body, c, i * 0.23, -0.05, 0.2, 0.66, 0.33, 0.58);
      rod(body, c, [i * 0.451, -0.07, 0.29], [-i * 0.15, -0.09, 0.4], 0.121);
    } else {
      rod(
        body,
        c,
        [i * 0.126, 0.015, 0],
        [i * 0.268, -0.37, 0.13],
        0.139,
        0.84,
      );
      rod(
        body,
        c,
        [i * 0.268, -0.37, 0.13],
        [i * 0.288, -0.82, 0],
        0.111,
        0.73,
      );
      ball(body, c, i * 0.288, -0.816, 0.073, 0.2, 0.136, 0.35);
    }
    for (let j = 0; j < 4; j++)
      rod(
        body,
        c,
        [i * 0.21, 0.67 - j * 0.042, 0.117],
        [0, 0.48 - j * 0.05, 0.235],
        0.015,
      );
  }
}
export function guardian(g: G, tier: number) {
  const q = group(g, 0, 0.54, 0);
  if (!tier || tier === 4) {
    q.scale.setScalar(1.22);
    figure(q, rock, false, tier === 4);
    if (tier === 4)
      for (let i of [-1, 1])
        for (let h of [0.82, 1.38])
          rod(q, rock, [i * 0.2, 1.37, 0], [i * 0.76, h, 0], 0.074);
    return;
  }
  const elephant = tier === 1;
  ball(q, rock, 0, 0.86, 0, 1.23, 1.22, 1.82);
  ball(q, rock, 0, 1.32, 0.59, 1.12, 1.18, 1.08);
  for (let i of [-1, 1]) {
    for (let z of [-0.52, 0.59])
      rod(q, rock, [i * 0.38, 0.02, z], [i * 0.36, 0.91, z], 0.159, 1.23);
    ball(
      q,
      edge,
      i * 0.48,
      1.47,
      0.55,
      0.32,
      elephant ? 0.89 : 0.54,
      elephant ? 0.62 : 0.29,
    );
    ball(q, "#332d25", i * 0.216, 1.5, 1.067, 0.091, 0.085, 0.08);
    if (elephant)
      rod(
        q,
        "#c6b89e",
        [i * 0.26, 1.14, 1],
        [i * 0.32, 1.18, 1.56],
        0.079,
        0.12,
      );
    if (tier === 3)
      for (let j = 0; j < 6; j++)
        rod(
          q,
          edge,
          [i * 0.42, 0.89, 0.21],
          [i * (0.61 + j * 0.035), 1.46 + j * 0.13, -1.07 + j * 0.09],
          0.102,
          0.14,
        );
  }
  if (elephant) {
    rod(q, rock, [0, 1.46, 1], [0, 0.48, 1.26], 0.182, 0.65);
    rod(q, rock, [0, 0.48, 1.26], [0, 0.32, 0.92], 0.12, 0.86);
  } else {
    ball(q, edge, 0, 1.24, 1.061, 0.63, 0.44, 0.44);
    for (let j = 0; j < 15; j++) {
      let a = (j * pi * 2) / 15;
      ball(
        q,
        edge,
        0.56 * Math.sin(a),
        1.32 + 0.6 * Math.cos(a),
        0.53,
        0.29,
        0.28,
        0.33,
      );
    }
  }
}
export function statue(q: G, name: string, bust: boolean) {
  box(q, stone, 0, 0.22, 0, 1.42, 0.44, 1.38);
  box(q, "#463937", 0, 0.78, 0, 1.01, 0.8, 1.01);
  box(q, stone, 0, 1.22, 0, 1.22, 0.12, 1.22);
  box(q, bronze, 0, 0.83, 0.51, 0.71, 0.31, 0.029);
  const seated = /buddha|king|praying/i.test(name);
  if (bust) {
    ball(q, bronze, 0, 1.56, 0, 1, 0.64, 0.54);
    ball(q, bronze, 0, 2, 0, 0.469, 0.6, 0.51);
  } else
    figure(group(q, 0, 1.28, 0), bronze, seated, !/buddha/i.test(name), seated);
}
