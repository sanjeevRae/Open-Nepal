// Run from a scratch directory containing sharp and gltfpack 1.3.
// node .../tools/pashupati.mjs /path/to/pashupati-parts [01-01 ...]
// Never write to the input folders. One PBR material per landmark.
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
  readdirSync,
} from "node:fs";
import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import { execFileSync } from "node:child_process";
const pack = resolve("node_modules/.bin/gltfpack");
const sharp = createRequire(resolve("package.json"))("sharp");
const root = resolve(process.argv[2]);
const out = new URL("../public/local/", import.meta.url);
for (const dir of ["slim", "working"]) mkdirSync(dir, { recursive: true });
const selected = [
  "123",
  "134",
  "134",
  "2",
  "13",
  "134",
  "134",
  "1234",
  "",
  "",
  "23",
  "123",
];
const ratios = {
  "02-01": 0.04,
  "01-01": 0.022,
  "06-01": 0.021,
  "04-02": 0.025,
  "05-03": 0.027,
  "12-01": 0.014,
  "07-03": 0.016,
  "11-02": 0.016,
  "08-01": 0.016,
};
const parse = (b) => JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)));
const faces = (d) => d.accessors[d.meshes[0].primitives[0].indices].count / 3;
for (const dir of readdirSync(root)
  .filter((d) => /^part-\d\d-/.test(d))
  .sort()) {
  for (const file of readdirSync(join(root, dir))
    .filter((f) => /^0[1-4].*\.glb$/i.test(f))
    .sort()) {
    const id = dir.slice(5, 7) + "-" + file.slice(0, 2);
    if (
      !selected[Number(id.slice(0, 2)) - 1].includes(id[4]) ||
      (process.argv.length > 3 && !process.argv.slice(3).includes(id))
    )
      continue;
    const source = join(root, dir, file),
      reduced = "slim/" + id + ".glb",
      mesh = "working/" + id + ".glb";
    if (!existsSync(reduced))
      execFileSync(pack, [
        "-i",
        source,
        "-o",
        reduced,
        "-si",
        String(ratios[id] ?? 0.009),
        "-noq",
      ]);
    const glb = readFileSync(reduced),
      doc = parse(glb),
      end = 20 + glb.readUInt32LE(12);
    const prim = doc.meshes[0].primitives[0];
    const offset = (a) =>
      end +
      8 +
      (doc.bufferViews[a.bufferView].byteOffset || 0) +
      (a.byteOffset || 0);
    const pos = doc.accessors[prim.attributes.POSITION];
    const xyz = (j, k) => glb.readFloatLE(offset(pos) + j * 12 + k * 4);
    const unit = (j, k) => (xyz(j, k) - pos.min[k]) / (pos.max[k] - pos.min[k]);
    // Extract only the actual bridge span and dry west quay. The two
    // surrounding towns and the baked water would duplicate the site.
    if (["05-03", "04-02", "06-01"].includes(id)) {
      const idx = doc.accessors[prim.indices],
        array = idx.componentType === 5123 ? Uint16Array : Uint32Array;
      const ids = new array(
        glb.buffer,
        glb.byteOffset + offset(idx),
        idx.count,
      );
      let n = 0;
      for (let i = 0; i < ids.length; i += 3) {
        const mean = (k) =>
          (unit(ids[i], k) + unit(ids[i + 1], k) + unit(ids[i + 2], k)) / 3;
        const x = mean(0),
          y = mean(1),
          z = mean(2);
        if (
          id === "05-03" &&
          !(
            x > 0.486 &&
            x < 0.718 &&
            z > 0.695 &&
            z < 0.84 &&
            y > 0.108 &&
            y < 0.27
          )
        )
          continue;
        if (id === "04-02" && (x < 0.37 || y < 0.162)) continue;
        // Remove the thin vertical slice of canopy and the floating rear block.
        if (
          id === "06-01" &&
          ((z < 0.197 && y > 0.27) || (x > 0.8 && z < 0.37 && y > 0.27))
        )
          continue;
        ids.copyWithin(n, i, i + 3);
        n += 3;
      }
      idx.count = n;
      if (n < 300) throw Error("Empty crop " + id);
    }
    // Repair only collapsed normals, retaining authored normals elsewhere.
    const normal = doc.accessors[prim.attributes.NORMAL];
    for (let j = 0; j < normal.count; j++) {
      const i = offset(normal) + j * 12;
      if (
        Math.hypot(
          glb.readFloatLE(i),
          glb.readFloatLE(i + 4),
          glb.readFloatLE(i + 8),
        ) < 0.001
      )
        glb.writeFloatLE(1, i + 4);
    }
    const count = faces(doc);
    const mapSize =
      id === "02-01"
        ? 2560
        : id === "05-03"
          ? 2048
          : ["01-01", "06-01", "04-02"].includes(id)
            ? 1792
            : id === "07-01"
              ? 768
              : 1024;

    const chunks = [];
    let size = 0;
    // Keep the source UV seams, colour, metallic/roughness and normal maps.
    for (const [i, view] of doc.bufferViews.entries()) {
      const offset = end + 8 + (view.byteOffset || 0);
      let data = glb.subarray(offset, offset + view.byteLength);
      const slot = doc.images.findIndex((img) => img.bufferView === i);
      if (slot >= 0) {
        const map = sharp(data).resize(
          [mapSize, mapSize / 4, mapSize / 2][slot],
        );
        if (slot === 0) map.sharpen({ sigma: 0.8, m1: 0.65, m2: 1.2 });
        data = await map
          .jpeg({
            quality: slot === 0 ? 91 : 85,
            chromaSubsampling: !slot === 0 ? "4:2:0" : "4:4:4",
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
    const baked = "working/" + id + "-ready.glb";
    const limit = id === "02-01" ? 78000 : ratios[id] ? 35000 : 19000;
    execFileSync(pack, [
      "-i",
      mesh,
      "-o",
      baked,
      "-si",
      String(Math.min(1, limit / count)),
      "-se",
      "0.03",
      "-sp",
      "-cc",
      "-vp",
      "14",
      "-vt",
      "14",
      "-vn",
      "10",
    ]);
    const result = readFileSync(baked),
      gd = parse(result);
    writeFileSync(new URL("pas-" + id + ".glb", out), result);
    const b = gd.accessors[gd.meshes[0].primitives[0].attributes.POSITION];
    console.log(
      id,
      faces(gd),
      result.length,
      b.max
        .map((v, k) => +((v - b.min[k]) / (b.max[1] - b.min[1])).toFixed(2))
        .join(","),
    );
  }
}
