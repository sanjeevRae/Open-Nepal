// Run in a scratch folder containing raw/<original name>.glb. Install sharp
// and gltfpack 1.3 there. The Hero is split separately by tools/fleet.py.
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
  const ratio =
    id === "boudha-gate"
      ? 0.014
      : big
        ? 0.018
        : middle
          ? 0.01
          : small && !["tree", "pole", "dog-a", "dog-b", "monkey"].includes(id)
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
  const count = doc.accessors[doc.meshes[0].primitives[0].indices].count / 3;
  const mapSize = big ? 1536 : small ? 512 : middle ? 1024 : 768;
  const chunks = [];
  let size = 0;
  // Keep the source UV seams, colour, metallic/roughness and normal maps.
  for (const [i, view] of doc.bufferViews.entries()) {
    const offset = end + 8 + (view.byteOffset || 0);
    let data = glb.subarray(offset, offset + view.byteLength);
    const slot = doc.images.findIndex((img) => img.bufferView === i);
    if (slot >= 0) {
      data = await sharp(data)
        .resize([mapSize, mapSize / 4, mapSize / 2][slot])
        .jpeg({
          quality: slot === 0 ? 86 : 79,
          chromaSubsampling: slot === 0 ? "4:2:0" : "4:4:4",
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
