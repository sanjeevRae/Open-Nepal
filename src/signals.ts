// Both the roadside lenses and the drivers use simulation time. Opposite
// approaches share a phase, with a one-second all-red interval for clearance.
import * as T from "three";
import type { Body } from "./traffic";

const colors = [0xff2716, 0xffb10d, 0x29ef83];
const lenses = [0, 1].map(() =>
  colors.map((color) => {
    const material = new T.MeshBasicMaterial({ color, toneMapped: false });
    material.userData.signal = true;
    return material;
  }),
);
const phase = (yaw: number) =>
  Math.abs(Math.sin(yaw)) > Math.abs(Math.cos(yaw)) ? 1 : 0;
const states = [-1, -1];
export const signalLenses = (yaw: number) => lenses[phase(yaw)];

export function updateSignals(time: number) {
  for (const axis of [0, 1]) {
    const t = (time + axis * 15) % 30;
    const light = t < 11 ? 2 : t < 14 ? 1 : 0;
    if (states[axis] === light) continue;
    states[axis] = light;
    lenses[axis].forEach((m, k) =>
      m.color.setHex(colors[k]).multiplyScalar(k === light ? 1.65 : 0.042),
    );
  }
}
updateSignals(0);

const disc = new T.CircleGeometry(0.126, 16);
export function addLenses(root: T.Group, yaw: number) {
  // Measured centres of the lower and overhead heads in signal.glb, metres.
  const group = new T.Group();
  group.scale.divide(root.scale);
  root.add(group);
  for (const [x, y, z] of [
    [-1.42, 3.08, 0.253],
    [1.23, 5.21, 0.2],
  ]) {
    signalLenses(yaw).forEach((paint, i) => {
      const lens = new T.Mesh(disc, paint);
      lens.position.set(x, y + (1 - i) * 0.374, z);
      group.add(lens);
    });
  }
}

const approaches = new Map<
  number,
  { x: number; z: number; s: number; c: number; axis: number }[]
>();
const key = (i: number, j: number) => i * 65536 + j;
export function registerHead(x: number, z: number, yaw: number) {
  const head = { x, z, s: Math.sin(yaw), c: Math.cos(yaw), axis: phase(yaw) };
  // Index the approach, so each vehicle needs just one lookup per tick.
  for (let i = Math.floor((x - 30) / 64); i <= Math.floor((x + 30) / 64); i++)
    for (
      let j = Math.floor((z - 30) / 64);
      j <= Math.floor((z + 30) / 64);
      j++
    ) {
      const k = key(i, j);
      let bucket = approaches.get(k);
      if (!bucket) approaches.set(k, (bucket = []));
      if (!bucket.some((b) => b.x === x && b.z === z && b.axis === head.axis))
        bucket.push(head);
    }
}

export function signalSpeed(b: Body) {
  let limit = Infinity;
  const nearby = approaches.get(
    key(Math.floor(b.x / 64), Math.floor(b.z / 64)),
  );
  if (!nearby) return limit;
  for (const { x, z, s, c, axis } of nearby) {
    const light = states[axis];
    if (light === 2 || c * Math.cos(b.yaw) - s * Math.sin(b.yaw) < 0.94)
      continue;
    const across = (b.x - x) * c - (b.z - z) * s;
    const gap = (b.x - x) * s + (b.z - z) * c - b.halfLength;
    if (across < -0.45 || across > 6.25 || gap < 0 || gap > 21) continue;
    if (light === 1 && gap < (b.speed * b.speed) / 11 + 0.75) continue;
    limit = Math.min(limit, Math.sqrt(10 * Math.max(0, gap - 1.25)));
  }
  return limit;
}
