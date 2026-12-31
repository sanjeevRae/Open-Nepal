import * as T from "three";
import { painted, random, pi } from "./art";
import { texture } from "./material";

// One 4 m square of individually cut setts. The colour and height layers
// share the same joints and chips. Higher stones have smoother, worn tops.
function sets() {
  const size = 768;
  const layer = (height: boolean) =>
    painted(size, size, (c) => {
      const rng = random(87);
      c.fillStyle = height ? "#141414" : "#4d4742";
      c.fillRect(0, 0, size, size);
      for (let j = 0; j < 24; j++) {
        const y = j * 32,
          offset = (j % 2) * 32;
        for (let i = 0; i < 12; i++) {
          const x = i * 64 - offset;
          const value = Math.floor(128 + rng() * 60),
            h = 28.8 + rng() * 1.5;
          const missing = rng() * 3;
          const a = rng() * 1.8 - 0.9;
          for (const start of x < 0 ? [x, x + size] : [x]) {
            c.save();
            c.translate(start + 32, y + 16);
            c.rotate(a * 0.016);
            const path = new Path2D();
            path.moveTo(-28 + missing, -h / 2);
            path.lineTo(28, -h / 2);
            path.lineTo(31, -h / 2 + 2 + missing);
            path.lineTo(31, h / 2 - 2);
            path.lineTo(27, h / 2);
            path.lineTo(-29, h / 2);
            path.lineTo(-31, h / 2 - 3);
            path.lineTo(-31, -h / 2 + 3 + missing);
            path.closePath();
            const g = c.createLinearGradient(0, -h / 2, 0, h / 2);
            for (const [t, delta] of [
              [0, -28],
              [0.1, 9],
              [0.23, 5],
              [0.78, 0],
              [1, -24],
            ]) {
              const v = value + delta;
              g.addColorStop(
                t,
                height
                  ? "rgb(" + [v, v, v] + ")"
                  : "rgb(" + [v + 8, v + 3, v - 4] + ")",
              );
            }
            c.fillStyle = g;
            c.fill(path);
            c.strokeStyle = height ? "#535353" : "#6e6458";
            c.lineWidth = 1.7;
            c.stroke(path);
            c.restore();
          }
        }
      }
      const pixels = c.getImageData(0, 0, size, size);
      for (let i = 0; i < pixels.data.length; i += 4) {
        const noise = (rng() + rng() - 1) * (height ? 12 : 32);
        for (let n = 0; n < 3; n++) pixels.data[i + n] += noise;
      }
      c.putImageData(pixels, 0, 0);
    });
  const map = layer(false),
    relief = layer(true);
  relief.colorSpace = T.NoColorSpace;
  map.repeat.setScalar(2);
  relief.repeat.setScalar(2);
  const grit = texture("wear");
  grit.colorSpace = T.NoColorSpace;
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    map,
    bumpMap: relief,
    bumpScale: 0.011,
    roughness: 1,
    side: T.DoubleSide,
  });
  mat.onBeforeCompile = (s) => {
    s.uniforms.grit = { value: grit };
    s.fragmentShader =
      "uniform sampler2D grit;\n" +
      s.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
        #include <map_fragment>
        float deposit = texture2D(grit,vMapUv*.36).r;
        diffuseColor.rgb *= (.54 + .73*deposit + .19*texture2D(grit,vMapUv*2.14).g);
      `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
        #include <roughnessmap_fragment>
        roughnessFactor = mix(.98,.59,smoothstep(.41,.74,texture2D(bumpMap,vBumpMapUv).r)*deposit);
      `,
        );
  };
  return mat;
}
export const setts = sets();

// A flush cast-iron hatch, built as a material so it cannot catch a wheel.
const iron = painted(384, 384, (c) => {
  c.fillStyle = "#514e48";
  c.fillRect(0, 0, 384, 384);
  c.translate(192, 192);
  for (const [radius, color] of [
    [185, "#292625"],
    [176, "#8d8273"],
    [169, "#211e1d"],
    [162, "#504941"],
    [130, "#988874"],
    [126, "#393531"],
  ] as const) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(0, 0, radius, 0, pi * 2);
    c.fill();
  }
  for (let j = 0; j < 24; j++) {
    c.rotate(pi / 12);
    c.fillStyle = "#8f806f";
    c.fillRect(-6, 134, 11, 19);
    c.fillStyle = "#26221f";
    c.fillRect(-7, 134, 4, 18);
  }
  c.rotate(0.77);
  for (let x = -110; x <= 110; x += 20)
    for (let y = -110; y <= 110; y += 20)
      if (Math.hypot(x, y) < 112) {
        c.fillStyle = "#231d19";
        c.fillRect(x - 7, y - 4, 13, 12);
        c.fillStyle = "#837765";
        c.fillRect(x - 6, y - 7, 11, 11);
      }
  c.rotate(-0.77);
  for (const x of [-95, 95]) {
    c.fillStyle = "#211e1a";
    c.fillRect(x - 8, -19, 16, 38);
  }
});
export const hatch = new T.MeshStandardMaterial({
  map: iron,
  bumpMap: iron,
  bumpScale: 0.007,
  roughness: 0.69,
  metalness: 0.23,
  side: T.DoubleSide,
});
const contact = painted(128, 128, (c) => {
  const g = c.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(0.65, "rgba(0,0,0,.20)");
  g.addColorStop(1, "rgba(0,0,0,.62)");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  c.globalCompositeOperation = "destination-in";
  const side = c.createLinearGradient(0, 0, 128, 0);
  side.addColorStop(0, "transparent");
  side.addColorStop(0.05, "black");
  side.addColorStop(0.95, "black");
  side.addColorStop(1, "transparent");
  c.fillStyle = side;
  c.fillRect(0, 0, 128, 128);
});
contact.wrapS = contact.wrapT = T.ClampToEdgeWrapping;
export const footShade = new T.MeshBasicMaterial({
  map: contact,
  transparent: true,
  depthWrite: false,
  side: T.DoubleSide,
  forceSinglePass: true,
  opacity: 0.85,
});
