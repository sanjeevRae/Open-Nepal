// Both scans include sealed gates. Cut through the gates and the palace's
// south wing offline so the visible gaps match the playable passages.
// Coordinates are in metres, looking north, after levelling the plinth.
export function openPaths(doc, glb, start, garden) {
  const prim = doc.meshes[0].primitives[0];
  const parts = [
    prim.attributes.POSITION,
    prim.attributes.NORMAL,
    prim.attributes.TEXCOORD_0,
    prim.indices,
  ].map((i) => doc.accessors[i]);
  const [pos, , , index] = parts;
  const read = (a, type) => {
    const view = doc.bufferViews[a.bufferView];
    return new type(
      glb.buffer,
      glb.byteOffset + start + (view.byteOffset || 0) + (a.byteOffset || 0),
      view.byteLength / type.BYTES_PER_ELEMENT,
    );
  };
  const arrays = parts
    .slice(0, 3)
    .map((a) => Array.from(read(a, Float32Array)));
  const ids = read(
    index,
    index.componentType === 5123 ? Uint16Array : Uint32Array,
  );
  const norm = (i, k) =>
    (arrays[0][3 * i + k] - pos.min[k]) / (pos.max[k] - pos.min[k]);
  const project = (i) =>
    garden
      ? [
          (norm(i, 0) - 0.5) * 80,
          norm(i, 1) * 9.4 - 0.3,
          (norm(i, 2) - 0.5) * 61,
        ]
      : [
          (norm(i, 2) - 0.5) * 78,
          norm(i, 1) * 15.75 - 0.3,
          (0.5 - norm(i, 0)) * 42,
        ];
  const points = Array.from({ length: pos.count }, (_, i) => project(i));
  const cut = (a, b, u) => {
    const i = points.length;
    arrays.forEach((v, k) => {
      const stride = k === 2 ? 2 : 3;
      for (let j = 0; j < stride; j++)
        v.push(v[a * stride + j] * (1 - u) + v[b * stride + j] * u);
    });
    points.push(project(i));
    return i;
  };
  let triangles = Array.from({ length: index.count / 3 }, (_, i) => [
    ids[i * 3],
    ids[i * 3 + 1],
    ids[i * 3 + 2],
  ]);
  const portals = garden
    ? [
        [-24, -19, 0.071, 6, -31, -20],
        [24, 29, 0.071, 6, -31, -20],
      ]
    : [
        [-3.2, 1.3, 0.05, 4.5, -1.4, 9],
        [-3.05, 2.15, 0.052, 3.5, 16, 20.5],
      ];
  for (const box of portals) {
    const next = [];
    for (let poly of triangles) {
      const side = (i, k) => (points[i][k >> 1] - box[k]) * (k % 2 ? -1 : 1);
      if (box.some((_, k) => poly.every((i) => side(i, k) <= 0))) {
        next.push(poly);
        continue;
      }
      // Each face splits off the surviving portion. Interpolate UVs
      // and normals on every new vertex to preserve the painted façade.
      for (let k = 0; k < 6 && poly.length >= 3; k++) {
        const keep = [],
          inside = [];
        let a = poly.at(-1);
        for (const b of poly) {
          const x = side(a, k),
            y = side(b, k);
          if (x * y < 0) {
            const i = cut(a, b, x / (x - y));
            keep.push(i);
            inside.push(i);
          }
          if (y <= 0) keep.push(b);
          if (y >= 0) inside.push(b);
          a = b;
        }
        for (let j = 2; j < keep.length; j++)
          next.push([keep[0], keep[j - 1], keep[j]]);
        poly = inside;
      }
    }
    triangles = next;
  }
  const indices = triangles.flat();
  const packed = arrays.map((v) => new Float32Array(v));
  packed.push(new Uint32Array(indices));
  index.componentType = 5125;
  return new Map(
    parts.map((a, k) => {
      a.count = k === 3 ? indices.length : points.length;
      return [a.bufferView, Buffer.from(packed[k].buffer)];
    }),
  );
}
