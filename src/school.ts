import * as T from "three";
import { castTemplate, surface } from "./castModels";
import { places } from "./neighborhoods";
import { turn } from "./boarding";

const { smoothstep, damp } = T.MathUtils;

// The two students share a single GLB and hold hands. Keep their upper
// bodies together while the four feet move independently.
export function schoolPair(parent: T.Group) {
  const place = places.find((p) => p.id === "students")!;
  const root = new T.Group();
  root.visible = false;
  root.position.set(place.x, 0, place.z);
  parent.add(root);
  const model = castTemplate(place.id)?.getObjectByProperty("isMesh", true) as
    T.Mesh | undefined;
  if (!model) return;
  const geo = surface(model);
  const box = geo.boundingBox!;
  const center = box.getCenter(new T.Vector3());
  const scale = place.height / (box.max.y - box.min.y);
  geo.translate(-center.x, -box.min.y, -center.z);
  geo.scale(scale, scale, scale);
  const pelvis = new T.Bone();
  const legs = [-1, 1].flatMap((person) =>
    [-1, 1].map((side) => {
      const hip = new T.Bone(),
        knee = new T.Bone();
      hip.position.set(
        person * (0.206 - side * 0.069),
        person < 0 ? 0.56 : 0.66,
        0,
      );
      knee.position.y = -hip.position.y * 0.47;
      hip.add(knee);
      pelvis.add(hip);
      return { hip, knee, side };
    }),
  );
  const p = geo.attributes.position;
  const indices = new Uint16Array(p.count * 4),
    weights = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const boy = x > 0.035;
    const side = z > 0 ? 1 : -1;
    const base = boy ? 5 : 1;
    // Unpose the long stride in the source scan before animating it.
    const lower = 1 - smoothstep(y, 0.105, boy ? 0.61 : 0.475);
    const split = 2 * smoothstep(z, -0.078, 0.078) - 1;
    p.setZ(i, z - lower * (split * (boy ? 0.245 : 0.267) - 0.008));
    const hip = 1 - smoothstep(y, boy ? 0.5 : 0.31, boy ? 0.675 : 0.544);
    const shin = 1 - smoothstep(y, boy ? 0.275 : 0.23, boy ? 0.435 : 0.356);
    const blend = smoothstep(z, -0.092, 0.092);
    indices.set([0, base, base + 2, base + (side === 1 ? 3 : 1)], i * 4);
    weights.set(
      [
        1 - hip,
        hip * (1 - shin) * (1 - blend),
        hip * (1 - shin) * blend,
        hip * shin,
      ],
      i * 4,
    );
  }
  geo.setAttribute("skinIndex", new T.BufferAttribute(indices, 4));
  geo.setAttribute("skinWeight", new T.BufferAttribute(weights, 4));
  const mesh = new T.SkinnedMesh(geo, model.material);
  mesh.castShadow = mesh.receiveShadow = true;
  root.add(mesh, pelvis);
  root.updateWorldMatrix(true, true);
  mesh.bind(new T.Skeleton([pelvis, ...legs.flatMap((l) => [l.hip, l.knee])]));
  place.actor = root;
  let along = 0,
    phase = 0,
    sign = -1,
    pace = 0;
  root.rotation.y = Math.PI;
  function update(
    dt: number,
    player: T.Vector3,
    ground: (p: T.Vector3) => number,
    blocked: (x: number, z: number) => boolean,
  ) {
    const d = Math.hypot(player.x - place.x, player.z - place.z);
    root.visible = d < 60;
    if (!root.visible) return;
    const near =
      Math.hypot(root.position.x - player.x, root.position.z - player.z) < 3.7;
    const yaw = near
      ? Math.atan2(player.x - root.position.x, player.z - root.position.z)
      : sign > 0
        ? 0
        : Math.PI;
    root.rotation.y = turn(root.rotation.y, yaw, 1 - Math.exp(-dt * 7));
    const forward = sign * Math.cos(root.rotation.y);
    const delta = sign * 0.72 * dt * smoothstep(forward, 0.42, 1);
    let moved = 0;
    if (!near && Math.abs(delta) > 0.00001) {
      const next = along + delta;
      if (next > 0.65 || next < -3.6 || blocked(place.x, place.z + next))
        sign *= -1;
      else {
        along = next;
        moved = Math.abs(delta);
      }
    }
    root.position.z = place.z + along;
    root.position.y = ground(root.position) + 0.013;
    pace = damp(pace, moved > 0 ? 1 : 0, 12, dt);
    phase += (Math.PI * 2 * moved) / 0.89;
    for (const { hip, knee, side } of legs) {
      const swing = side * Math.sin(phase);
      const bend = 0.52 * Math.max(0, side * Math.cos(phase)) ** 2 * pace;
      hip.rotation.x = -0.355 * swing * pace - bend * 0.51;
      knee.rotation.x = bend;
    }
    pelvis.position.y = -0.019 * pace * Math.sin(phase) ** 2;
  }
  return { root, update };
}
