import * as T from "three";
import { meshIslands } from "./meshIslands";

const { smoothstep: ease, lerp } = T.MathUtils;

// Both original scans have folded rear legs fused to the haunches. Use
// their own paw geometry and fur UVs for the exposed lower hind legs. The
// folded paws tuck into the hip during the sit-to-stand blend.
export function fitDog(
  source: T.BufferGeometry,
  gold: boolean,
  height: number,
) {
  const p = source.attributes.position,
    uv = source.attributes.uv;
  const ids = source.index!.array;
  const islands = meshIslands(source, 0.277 * height);
  const front = new Set<number>();
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) < 0.14 * height && p.getZ(i) < -0.22 * height)
      front.add(islands[i]);
  }
  const sit: number[] = [],
    stand: number[] = [],
    tex: number[] = [],
    bones: number[] = [],
    weights: number[] = [];
  const indices = Array.from(ids);
  const copy = new Map<number, number>();
  function vertex(i: number, rear = false) {
    const x = p.getX(i) / height,
      y = p.getY(i) / height,
      z = p.getZ(i) / height;
    const right = x > 0;
    const sign = right ? 1 : -1;
    const fore = front.has(islands[i]);
    const leg = 3 + (right ? 4 : 0);
    const h = gold ? 0.225 : 0.16;
    let X = x,
      Y = y,
      Z = z;
    if (rear) {
      const paw = gold ? (right ? -0.175 : -0.23) : -0.21;
      X =
        (x - sign * (gold ? 0.105 : 0.162)) *
          (0.91 + 0.46 * ease(y, 0.065, 0.18)) +
        sign * 0.105;
      Y = (y - (gold ? 0.012 : 0.006)) * 1.64 + 0.012;
      Z = 0.348 + (z - paw) * 0.88 - 0.095 * ease(y, 0.11, 0.27);
      sit.push(
        sign * 0.091 * height,
        (0.142 + y * 0.13) * height,
        (h + z * 0.063) * height,
      );
      const bend = ease(y, 0.066, 0.236);
      bones.push(leg + 2, leg + 3, 0, 0);
      weights.push(bend, 1 - bend, 0, 0);
    } else {
      sit.push(x * height, y * height, z * height);
      const rearBody = ease(z, -0.224, 0.09) * (1 - ease(y, 0.53, 0.72));
      const neck = ease(y, 0.55, 0.78);
      const tail = ease(z, h - 0.012, h + 0.087) * (1 - ease(y, 0.12, 0.21));
      const chest = 1 - ease(z, -0.21, -0.09);
      const frontLeg = fore ? 1 : chest * (1 - ease(y, 0.275, 0.5));
      const body = 1 - frontLeg;
      // Level the spine and keep the head upright as the pelvis rises.
      const a = rearBody * (gold ? 0.735 : 0.71);
      Z =
        lerp(z, z * Math.cos(a) - (y - 0.59) * Math.sin(a), body) -
        0.075 * neck;
      Y =
        lerp(
          y,
          0.59 + (y - 0.59) * Math.cos(a) + (z + 0.183) * Math.sin(a),
          body,
        ) -
        0.04 * neck;
      const folded =
        (1 - ease(y, 0.086, 0.175)) * (1 - ease(z, 0.02, h)) * (fore ? 0 : 1);
      Z = lerp(Z, 0.266 + z * 0.32, folded);
      Y = lerp(Y, 0.38 + y * 0.56, folded);
      Y -= (gold ? 0.085 : 0.065) * rearBody * ease(Y, 0.43, 0.75);
      Y -= 0.045 * ease(Z, 0.12, 0.26) * (1 - ease(Y, 0.42, 0.67));
      X = lerp(X, sign * 0.105 + x * 0.13, folded);
      const length = z - h;
      Z -= (gold ? 0.103 : 0.04) * ease(Z, 0.23, 0.52);
      Z = lerp(Z, 0.405 + length, tail);
      Y = lerp(Y, 0.46 + y - 0.21 * Math.sin(length * 5), tail);
      if (fore) {
        Y -= (gold ? 0.012 : 0.006) * (1 - ease(y, 0.09, 0.26));
        X *= gold ? 1 : 0.84 + 0.16 * ease(y, 0.105, 0.28);
      }
      const legWeight = (1 - ease(Y, 0.32, 0.58)) * (1 - neck) * (1 - tail);
      const hind = fore ? 0 : ease(z, -0.173, -0.087);
      const bend = ease(Y, 0.076, 0.305);
      if (neck + tail > 0 && legWeight < 0.001) {
        bones.push(0, 1, 2, 0);
        weights.push(1 - neck - tail, neck, tail, 0);
      } else {
        bones.push(0, leg, leg + 1, leg + 2);
        weights.push(
          1 - legWeight,
          legWeight * (1 - hind) * bend,
          legWeight * (1 - hind) * (1 - bend),
          legWeight * hind,
        );
      }
    }
    stand.push(X * height, Y * height, Z * height);
    tex.push(uv.getX(i), uv.getY(i));
    return sit.length / 3 - 1;
  }
  for (let i = 0; i < p.count; i++) vertex(i);
  for (let i = 0; i < ids.length; i += 3) {
    if (
      !front.has(islands[ids[i]]) ||
      !front.has(islands[ids[i + 1]]) ||
      !front.has(islands[ids[i + 2]])
    )
      continue;
    for (let j = i; j < i + 3; j++) {
      const id = ids[j];
      if (!copy.has(id)) copy.set(id, vertex(id, true));
      indices.push(copy.get(id)!);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setIndex(indices);
  geo.setAttribute("uv", new T.Float32BufferAttribute(tex, 2));
  geo.setAttribute("skinIndex", new T.Uint16BufferAttribute(bones, 4));
  geo.setAttribute("skinWeight", new T.Float32BufferAttribute(weights, 4));
  geo.setAttribute("position", new T.Float32BufferAttribute(stand, 3));
  geo.computeVertexNormals();
  geo.morphAttributes.position = [geo.attributes.position];
  geo.morphAttributes.normal = [geo.attributes.normal];
  geo.deleteAttribute("normal");
  geo.setAttribute("position", new T.Float32BufferAttribute(sit, 3));
  geo.computeVertexNormals();
  return geo;
}

// A four-beat walk closes into diagonal pairs at a trot. Advance by the
// actual distance travelled so an obstructed animal stops moving its paws.
export function dogStride(speed: number, height: number) {
  const trot = ease(speed / height, 1.9, 4.2);
  return (
    height * lerp(1.03, 2.04, trot) + Math.max(0, speed - height * 4.2) * 0.21
  );
}
export function dogAnimator(
  mesh: T.SkinnedMesh,
  legs: T.Bone[],
  height: number,
) {
  return (stand: number, speed: number, phase: number, time: number) => {
    mesh.morphTargetInfluences![0] = ease(stand, 0, 1);
    const trot = ease(speed / height, 1.9, 4.2),
      stride = dogStride(speed, height);
    const gait = ease(speed, 0, 0.76) * stand;
    const stance = Math.min(0.6 - trot * 0.21, (0.88 * height) / stride);
    for (let i = 0; i < 4; i++) {
      const rear = i % 2 === 1;
      const u =
        (phase + (i >= 2 ? 0.5 : 0) + (rear ? 0.25 + 0.25 * trot : 0)) % 1;
      const t = Math.max(0, (u - stance) / (1 - stance));
      const lift = Math.sin(Math.PI * t) ** 2;
      const reach =
        u < stance ? u - 0.5 * stance : stance * (0.5 - ease(t, 0, 1));
      const paw = legs[i * 2 + 1],
        joint = legs[i * 2];
      paw.position.set(
        0,
        (0.115 + 0.092 * trot) * lift * height * gait,
        reach * stride * gait,
      );
      joint.position.set(
        0,
        paw.position.y * 0.47,
        paw.position.z * 0.49 + (rear ? -1 : 1) * height * lift * 0.067 * gait,
      );
    }
    const torso = mesh.skeleton.bones[0];
    torso.position.y =
      height *
      (Math.sin(time * 3) * 0.006 +
        gait * (0.015 - 0.023 * Math.cos(phase * Math.PI * 4)));
  };
}
