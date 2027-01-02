import { fitPiers } from "./ratna-piers.mjs";
// Run in a scratch folder containing raw/<original name>.glb. Install sharp
// and gltfpack 1.3 there. The Hero is split separately by tools/fleet.py.
import { openPaths } from "./palace-paths.mjs";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
  renameSync,
} from "node:fs";
import { resolve } from "node:path";
const sharp = createRequire(resolve("package.json"))("sharp");
sharp.concurrency(1);
for (const d of ["slim", "working"]) mkdirSync(d, { recursive: true });
const directory = fileURLToPath(new URL("../public/local", import.meta.url));
mkdirSync(directory, { recursive: true });
for (const [name, id] of Object.entries(
  JSON.parse(readFileSync(new URL("local-models.json", import.meta.url))),
)) {
  if (process.argv.length > 2 && !process.argv.slice(2).includes(id)) continue;
  const pack = resolve("node_modules/.bin/gltfpack");
  const mesh = "working/" + id + ".glb";
  const big = [
    "krishna",
    "dharahara",
    "buddhas",
    "pashupati",
    "labim",
    "star",
    "city-center",
    "school",
    "boudha-gate",
    "gwarko",
    "skybridge",
    "skybridge-1",
    "skybridge-2",
    "skybridge-3",
  ].includes(id);
  const small = [
    "grass",
    "lamp",
    "heritage-lamp",
    "cone",
    "divider",
    "signal",
    "tree",
    "pole",
    "dog-a",
    "dog-b",
    "monkey",
  ].includes(id);
  const middle = [
    "hero",
    "tea",
    "momo",
    "house",
    "flats",
    "pyramid",
    "panipuri",
    "hiti",
    "stop-green",
    "stop-blue",
    "shelter",
    "chaitya",
    "prayer-wall",
    "falcha",
    "students",
    "couple",
    "fountain",
  ].includes(id);
  const house = /^house-[1-5]$/.test(id);
  const palace = id === "palace-garden" || id === "narayanhiti";
  const profile = {
    "palace-garden": [
      [0, -0.3],
      [0.23, 0.046],
      [0.26, 0.068],
      [0.29, 0.13],
      [1, 9.1],
    ],
    narayanhiti: [
      [0, -0.3],
      [0.14, 0.05],
      [0.16, 0.076],
      [0.18, 0.14],
      [1, 15.45],
    ],
    kamalpokhari: [
      [0, -0.55],
      [0.06, 0.063],
      [0.122, 0.1],
      [0.26, 0.22],
      [0.29, 0.32],
      [1, 9],
    ],
    "sahid-gate": [
      [0, -0.3],
      [0.05, 0.04],
      [0.086, 0.119],
      [0.102, 0.17],
      [1, 16.3],
    ],
    "kamalpokhari-pavilion": [
      [0, -0.12],
      [0.05, 0.08],
      [0.22, 0.38],
      [1, 5.85],
    ],
  }[id];
  const ratio =
    id === "skybridge-3"
      ? 0.035
      : id.startsWith("skybridge-")
        ? 0.024
        : palace
          ? 0.028
          : id === "balen" || id === "nepal-army"
            ? 0.012
            : id === "kamalpokhari"
              ? 0.022
              : house || profile
                ? 0.013
                : id === "boudha-gate"
                  ? 0.014
                  : big
                    ? 0.018
                    : middle
                      ? 0.01
                      : small &&
                          ![
                            "tree",
                            "pole",
                            "dog-a",
                            "dog-b",
                            "monkey",
                          ].includes(id)
                        ? 0.003
                        : 0.006;
  const source = "slim/" + id + ".glb";
  if (!existsSync(source))
    execFileSync(pack, [
      "-i",
      "raw/" + name + ".glb",
      "-o",
      source,
      "-si",
      String(ratio),
      "-noq",
    ]);
  if (id === "hero") continue;
  const glb = readFileSync("slim/" + id + ".glb");
  const end = 20 + glb.readUInt32LE(12);
  const doc = JSON.parse(glb.subarray(20, end));
  // Lower the display bases to the street. Breakpoints map normalised Y
  // to metres above pavement. Keep the GLB bounds and UVs unchanged and
  // put the actual overall height and offset in neighborhoods.ts.
  if (profile) {
    const pos = doc.accessors[doc.meshes[0].primitives[0].attributes.POSITION];
    const view = doc.bufferViews[pos.bufferView];
    const offset = end + 8 + (view.byteOffset || 0) + (pos.byteOffset || 0) + 4;
    const min = pos.min[1],
      height = pos.max[1] - min;
    const base = profile[0][1],
      range = profile.at(-1)[1] - base;
    for (let i = 0; i < pos.count; i++) {
      const at = offset + (view.byteStride || 12) * i;
      const ratio = Math.max(
        0,
        Math.min(1, (glb.readFloatLE(at) - min) / height),
      );
      const j = profile.findIndex(([t], k) => k > 0 && t >= ratio);
      const [a, b] = profile[j - 1],
        [c, d] = profile[j];
      const y = b + ((d - b) * (ratio - a)) / (c - a);
      glb.writeFloatLE(min + height * ((y - base) / range), at);
    }
  }
  // Discard the duplicate courtyard and side roads outside the mapped lots.
  // Filtering whole triangles keeps the original texture coordinates intact.
  if (id === "school" || id === "gwarko") {
    const prim = doc.meshes[0].primitives[0];
    const xyz = doc.accessors[prim.attributes.POSITION];
    const start = (a) =>
      end +
      8 +
      (doc.bufferViews[a.bufferView].byteOffset || 0) +
      (a.byteOffset || 0);
    const idx = doc.accessors[prim.indices],
      offset = start(idx),
      stride = doc.bufferViews[xyz.bufferView].byteStride || 12;
    const indices =
      idx.componentType === 5123
        ? new Uint16Array(glb.buffer, glb.byteOffset + offset, idx.count)
        : new Uint32Array(glb.buffer, glb.byteOffset + offset, idx.count);
    let kept = 0;
    const coord = (vi, k) =>
      (glb.readFloatLE(start(xyz) + stride * vi + k * 4) - xyz.min[k]) /
      (xyz.max[k] - xyz.min[k]);
    for (let i = 0; i < idx.count; i += 3) {
      const avg = (k) =>
        (coord(indices[i], k) +
          coord(indices[i + 1], k) +
          coord(indices[i + 2], k)) /
        3;
      const z = avg(2),
        x = avg(0);
      if (
        id === "school"
          ? z < 0.071 || z > 0.38 || x < 0.17 || x > 0.993
          : Math.abs(x - 0.54) > 0.136 || (avg(1) < 0.13 && z > 0.4 && z < 0.68)
      )
        continue;
      indices.copyWithin(kept, i, i + 3);
      kept += 3;
    }
    idx.count = kept;
  }
  const paths =
    id === "skybridge-3"
      ? fitPiers(doc, glb, end + 8)
      : palace
        ? openPaths(doc, glb, end + 8, id === "palace-garden")
        : undefined;
  const count = doc.accessors[doc.meshes[0].primitives[0].indices].count / 3;
  const crossing = id.startsWith("skybridge");
  // A single atlas covers both staircases and the entire deck. Preserve
  // fine tread and railing detail at pedestrian viewing distance.
  const mapSize = crossing
    ? 3072
    : id === "kamalpokhari"
      ? 2560
      : palace || id === "sahid-gate"
        ? 2048
        : big || profile || house
          ? 1536
          : small
            ? 512
            : middle || id === "balen" || id === "nepal-army"
              ? 1024
              : 768;
  const chunks = [];
  let size = 0;
  // Keep the source UV seams, colour, metallic/roughness and normal maps.
  for (const [i, view] of doc.bufferViews.entries()) {
    const offset = end + 8 + (view.byteOffset || 0);
    let data = paths?.get(i) ?? glb.subarray(offset, offset + view.byteLength);
    const slot = doc.images.findIndex((img) => img.bufferView === i);
    if (slot >= 0) {
      const map = sharp(data).resize([mapSize, mapSize / 4, mapSize / 2][slot]);
      if (crossing && slot === 0)
        map.sharpen({ sigma: 0.8, m1: 0.65, m2: 1.2 });
      data = await map
        .jpeg({
          quality: crossing ? (slot === 0 ? 91 : 85) : slot === 0 ? 86 : 79,
          chromaSubsampling: !crossing && slot === 0 ? "4:2:0" : "4:4:4",
        })
        .toBuffer();
      doc.images[slot].mimeType = "image/jpeg";
    }
    view.byteOffset = size;
    view.byteLength = data.length;
    const pad = Buffer.alloc((4 - (data.length % 4)) % 4);
    chunks.push(data, pad);
    size += data.length + pad.length;
  }
  doc.buffers[0].byteLength = size;
  const json = Buffer.from(JSON.stringify(doc));
  const n = json.length + ((4 - (json.length % 4)) % 4);
  const header = Buffer.alloc(28 + n, 32);
  header.write("glTF");
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(header.length + size, 8);
  header.writeUInt32LE(n, 12);
  header.write("JSON", 16);
  json.copy(header, 20);
  header.writeUInt32LE(size, n + 20);
  header.write("BIN\0", n + 24);
  writeFileSync(mesh, Buffer.concat([header, ...chunks]));
  const out = "working/" + id + "-ready.glb";
  execFileSync(pack, [
    "-i",
    mesh,
    "-o",
    out,
    "-cc",
    "-vp",
    "14",
    "-vt",
    "14",
    "-vn",
    "10",
  ]);
  const result = readFileSync(out);
  const gd = JSON.parse(result.subarray(20, 20 + result.readUInt32LE(12)));
  console.log(
    id,
    count,
    gd.accessors[gd.meshes[0].primitives[0].indices].count / 3,
    result.byteLength,
  );
  renameSync(out, resolve(directory, id + ".glb"));
}
