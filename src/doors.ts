import type { VehicleSpec } from "./fleet";
import * as T from "three";
import { box, group } from "./art";

// The taxi comes as a single shell. Cut the driver's panel and window
// along the sill and pillars in model space. Keep the original UVs and
// shading across cut triangles, including the lettering on the door.
function separate(source: T.Mesh, side: number, spec?: VehicleSpec) {
  const input = source.geometry;
  const positions = input.getAttribute("position");
  const index = input.index!;
  const names = Object.keys(input.attributes);
  const attrs = names.map((name) => input.getAttribute(name));
  const values = attrs.map(() => [] as number[]);
  let vertices = positions.count;
  const frame: number[] = [],
    panel: number[] = [];
  const planes = spec
    ? [
        [side, 0, 0, -spec.halfWidth * 0.59],
        [0, 1, 0, -spec.sill],
        [0, -1, 0, spec.top],
        [0, 0, 1, -spec.doorZ],
        [0, 0, -1, spec.doorZ + spec.doorWidth],
      ]
    : [
        [side, 0, 0, -0.55],
        [side, 0.134, 0, -0.675],
        [0, 1, 0, -0.268],
        [0, -1, 0, 1.29],
        [0, 0, 1, 0.825],
        [0, 0.089, -1, 0.157],
        [0, -1.36, 1, 2.056],
      ];
  // Only triangles crossing the seam need extra vertices.
  function read(a: number, i: number, k: number) {
    const attr = attrs[a];
    return i < positions.count
      ? attr.getComponent(i, k)
      : values[a][(i - positions.count) * attr.itemSize + k];
  }
  function cut(i: number, j: number, t: number) {
    for (let a = 0; a < attrs.length; a++)
      for (let k = 0; k < attrs[a].itemSize; k++)
        values[a].push(T.MathUtils.lerp(read(a, i, k), read(a, j, k), t));
    return vertices++;
  }
  const point = names.indexOf("position");
  function add(ids: number[], out: number[]) {
    for (let j = 1; j + 1 < ids.length; j++)
      out.push(ids[0], ids[j], ids[j + 1]);
  }
  for (let n = 0; n < index.count; n += 3) {
    const tri = [index.getX(n), index.getX(n + 1), index.getX(n + 2)];
    if (tri.every((i) => positions.getX(i) * side < -planes[0][3])) {
      frame.push(...tri);
      continue;
    }
    let inside = tri;
    const start = frame.length;
    for (const [x, y, z, c] of planes) {
      const ds = inside.map(
        (i) =>
          x * read(point, i, 0) +
          y * read(point, i, 1) +
          z * read(point, i, 2) +
          c,
      );
      if (ds.every((d) => d >= 0)) continue;
      if (ds.every((d) => d < 0)) {
        inside = [];
        break;
      }
      const outside: number[] = [],
        kept: number[] = [];
      for (let j = 0; j < inside.length; j++) {
        const k = (j + 1) % inside.length;
        (ds[j] >= 0 ? kept : outside).push(inside[j]);
        if (ds[j] < 0 !== ds[k] < 0) {
          const p = cut(inside[j], inside[k], ds[j] / (ds[j] - ds[k]));
          kept.push(p);
          outside.push(p);
        }
      }
      add(outside, frame);
      inside = kept;
    }
    if (inside.length < 3) {
      frame.length = start;
      frame.push(...tri);
    } else add(inside, panel);
  }
  const base = new T.BufferGeometry(),
    leaf = new T.BufferGeometry();
  attrs.forEach((attr, i) => {
    const array = new Float32Array(vertices * attr.itemSize);
    array.set(attr.array);
    array.set(values[i], attr.array.length);
    const layer = new T.BufferAttribute(array, attr.itemSize);
    base.setAttribute(names[i], layer);
    leaf.setAttribute(names[i], layer);
  });
  base.setIndex(frame);
  leaf.setIndex(panel);
  const make = (geo: T.BufferGeometry) => {
    const m = new T.Mesh(geo, source.material);
    m.castShadow = source.castShadow;
    m.receiveShadow = source.receiveShadow;
    return m;
  };
  return [make(base), make(leaf)];
}

// The closed car and traffic keep their original geometry and draw count.
// Prepare each hinge lazily when this particular vehicle is opened.
export function frontDoors(car: T.Group, glass?: T.Mesh, spec?: VehicleSpec) {
  const body = car.getObjectByName("Body") as T.Mesh;
  function prepare(side: number) {
    const open = group(car);
    const hinge = group(
      open,
      side * (spec ? spec.halfWidth * 0.84 : 0.752),
      0,
      spec?.doorZ ?? -0.823,
    );
    for (const part of [body, glass]) {
      if (!part) continue;
      const [frame, door] = separate(part, side, spec);
      open.add(frame);
      hinge.add(door);
      door.position.copy(hinge.position).negate();
    }
    // Finish the cut edge, inside lining and armrest.
    const liner = group(hinge, -side * 0.088, 0.567, 0.515);
    if (spec) {
      liner.scale.z = spec.doorWidth / 1.04;
      liner.position.z = spec.doorWidth * 0.5;
      liner.position.y = spec.sill + 0.293;
    }
    box(liner, "#25232a", 0, 0, 0, 0.105, 0.576, 0.987, true);
    box(
      liner,
      "#443c39",
      -side * 0.063,
      0.025,
      0.063,
      0.073,
      0.102,
      0.69,
      true,
    );
    box(liner, "#1b2024", -side * 0.064, 0.255, 0, 0.067, 0.075, 0.99, true);
    box(liner, "#c5bbae", -side * 0.103, 0.153, -0.149, 0.036, 0.037, 0.139);
    return { open, hinge };
  }
  const panels = new Map<number, ReturnType<typeof prepare>>();
  return (side: number, amount: number) => {
    if (amount > 0 && !panels.has(side)) panels.set(side, prepare(side));
    body.visible = amount <= 0;
    if (glass) glass.visible = body.visible;
    for (const [s, { open, hinge }] of panels) {
      open.visible = s === side && amount > 0;
      hinge.rotation.y = side * amount * 1.11;
    }
  };
}
