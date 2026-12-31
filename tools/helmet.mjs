// Run with node tools/helmet.mjs /path/to/helmet.glb from a directory
// with sharp and gltfpack installed. The supplied single mesh faces -X.
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
const sharp = createRequire(resolve("package.json"))("sharp");
const pack = resolve("node_modules/.bin/gltfpack");
const tmp = mkdtempSync(join(tmpdir(), "open-nepal-helmet-"));
try {
  const mesh = join(tmp, "shell.glb");
  execFileSync(pack, [
    "-i",
    process.argv[2],
    "-o",
    mesh,
    "-si",
    "0.008",
    "-noq",
  ]);
  const glb = readFileSync(mesh);
  const end = 20 + glb.readUInt32LE(12);
  const doc = JSON.parse(glb.subarray(20, end));
  const chunks = [];
  let size = 0;
  // Keep the source UV seams, colour, metallic/roughness and normal maps.
  for (const [i, view] of doc.bufferViews.entries()) {
    const offset = end + 8 + (view.byteOffset || 0);
    let data = glb.subarray(offset, offset + view.byteLength);
    const slot = doc.images.findIndex((img) => img.bufferView === i);
    if (slot >= 0) {
      data = await sharp(data)
        .resize([1024, 256, 512][slot])
        .jpeg({ quality: 89, chromaSubsampling: "4:4:4" })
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
  execFileSync(pack, [
    "-i",
    mesh,
    "-o",
    new URL("../public/helmet.glb", import.meta.url).pathname,
    "-c",
    "-noq",
  ]);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
