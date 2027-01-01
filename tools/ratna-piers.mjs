// The two inner piers straddle a different junction on the source model.
// Relocate each complete support under a branch on the pavement. Split
// vertices at the soffit so a shared UV seam never drags the deck along.
export function fitPiers(doc, glb, start) {
  const prim = doc.meshes[0].primitives[0];
  const view = (a) => {
    const v = doc.bufferViews[a.bufferView],
      off = start + v.byteOffset;
    return glb.subarray(off, off + v.byteLength);
  };
  const xyz = doc.accessors[prim.attributes.POSITION];
  const idx = doc.accessors[prim.indices];
  const points = view(xyz);
  if (xyz.componentType !== 5126 || idx.componentType !== 5123)
    throw Error("Fit the unquantised Ratna Park mesh first");
  const indices = view(idx);
  const pos = (i, k) =>
    (points.readFloatLE(i * 12 + 4 * k) - xyz.min[k]) /
    (xyz.max[k] - xyz.min[k]);
  const moved = new Map(),
    extra = [];
  const count = xyz.count;
  const result = new Map();
  for (const [x, z, u, v] of [
    [0.37, 0.534, 0.279, 0.654],
    [0.677, 0.497, 0.696, 0.445],
  ]) {
    const pier = (i) =>
      Math.abs(pos(i, 0) - x) < 0.032 &&
      Math.abs(pos(i, 2) - z) < 0.039 &&
      pos(i, 1) < 0.405;
    for (let i = 0; i < idx.count * 2; i += 6) {
      const tri = [0, 2, 4].map((j) => indices.readUInt16LE(i + j));
      if (tri.some((j) => j >= count) || !tri.some(pier)) continue;
      for (const [k, j] of tri.entries()) {
        if (!moved.has(j)) {
          moved.set(j, count + extra.length);
          extra.push([
            j,
            u + 0.8 * (pos(j, 0) - x),
            pos(j, 1) > 0.41 ? 0.498 : pos(j, 1),
            v + 0.8 * (pos(j, 2) - z),
          ]);
        }
        indices.writeUInt16LE(moved.get(j), i + k * 2);
      }
    }
  }
  if (extra.length < 200 || extra.length + count > 65535)
    throw Error("Inspect changed support topology");
  for (const id of Object.values(prim.attributes)) {
    const a = doc.accessors[id],
      data = view(a),
      size = doc.bufferViews[a.bufferView].byteStride;
    const out = Buffer.alloc(size * (count + extra.length));
    data.copy(out);
    extra.forEach(([j, ...q], n) => {
      const at = (count + n) * size;
      data.copy(out, at, j * size, (j + 1) * size);
      if (a === xyz)
        for (let k = 0; k < 3; k++)
          out.writeFloatLE(a.min[k] + q[k] * (a.max[k] - a.min[k]), at + 4 * k);
    });
    a.count = count + extra.length;
    result.set(a.bufferView, out);
  }
  return result;
}
