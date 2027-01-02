import { box, G, rod } from "./art";
import { type Cell } from "./west";
import { elevation } from "./relief";

type Support = {
  x: number;
  z: number;
  y: number;
  yaw: number;
  pole: boolean;
  links: number;
  ground: number;
};

// Each span belongs to one streaming cell. Both anchors enter and leave
// the scene with it. Local X runs along a frontage, local Z points outside.
export class Distribution {
  private anchors: Support[] = [];
  pole(x: number, z: number, yaw: number) {
    const ground = elevation(x, z);
    this.anchors.push({ x, z, y: 5.72, yaw, pole: true, links: 0, ground });
  }
  // Brackets sit on a wall, which starts from the level base of its house.
  mount(x: number, z: number, y: number, yaw: number, base?: number) {
    const ground = base ?? elevation(x, z);
    this.anchors.push({ x, z, y, yaw, pole: false, links: 0, ground });
  }
  build(
    parent: G,
    fixtures: Cell | undefined,
    obstructed: (x: number, z: number) => boolean,
  ) {
    for (const [x, z, yaw] of fixtures?.poles ?? []) this.pole(x, z, yaw);
    const pairs: { a: Support; b: Support; d: number }[] = [];
    for (let i = 0; i < this.anchors.length; i++) {
      const a = this.anchors[i];
      for (let j = 0; j < i; j++) {
        const b = this.anchors[j],
          dx = b.x - a.x,
          dz = b.z - a.z;
        const d = Math.hypot(dx, dz);
        const service = a.pole !== b.pole;
        if (d < 2.5 || d > (service ? 24 : a.pole ? 41 : 24)) continue;
        // Wall runs stay on a common street face. Service drops can fan
        // out to a pole facing the other way across a narrow lane.
        const A = (dx * Math.sin(a.yaw) + dz * Math.cos(a.yaw)) / d;
        const B = -(dx * Math.sin(b.yaw) + dz * Math.cos(b.yaw)) / d;
        if ((!a.pole && A < -0.16) || (!b.pole && B < -0.16)) continue;
        if (
          !service &&
          (Math.abs(A) > 0.34 ||
            Math.abs(B) > 0.34 ||
            (a.pole
              ? Math.abs(Math.cos(a.yaw - b.yaw))
              : Math.cos(a.yaw - b.yaw)) < 0.8)
        )
          continue;
        if (
          a.pole &&
          b.pole &&
          fixtures?.wires?.some(
            ([x, z, u, v]) =>
              (x === a.x && z === a.z && u === b.x && v === b.z) ||
              (u === a.x && v === a.z && x === b.x && z === b.z),
          )
        )
          continue;
        pairs.push({ a, b, d });
      }
    }
    pairs.sort((p, q) => p.d - q.d);
    let spans = 0;
    for (const { a, b, d } of pairs) {
      if (spans >= 14) break;
      if (a.links >= (a.pole ? 4 : 2) || b.links >= (b.pole ? 4 : 2)) continue;
      const dx = b.x - a.x,
        dz = b.z - a.z;
      const sag = Math.min(0.78, d * 0.035);
      const height = (t: number) => a.y + (b.y - a.y) * t;
      const qa = a.ground,
        qb = b.ground;
      let clear = true;
      for (let t = 0.75 / d; t < 1 - 0.5 / d; t += 1.2 / d) {
        const x = a.x + dx * t,
          z = a.z + dz * t;
        if (
          obstructed(x, z) ||
          height(t) - sag + qa + (qb - qa) * t - elevation(x, z) < 4.45
        ) {
          clear = false;
          break;
        }
      }
      if (!clear) continue;
      for (const p of [a, b]) {
        if (!p.pole && !p.links) {
          const s = Math.sin(p.yaw),
            c = Math.cos(p.yaw);
          const x = p.x - s * 0.24,
            z = p.z - c * 0.24;
          const plate = box(
            parent,
            "#4b4340",
            x,
            p.y,
            z,
            0.12,
            0.39,
            0.13,
          );
          plate.rotation.y = p.yaw;
          const arm = rod(
            parent,
            "#343339",
            [x, p.y, z],
            [p.x, p.y, p.z],
            0.045,
            1,
            5,
          );
          plate.userData.base = arm.userData.base = p.ground;
        }
        p.links++;
      }
      const count = d > 10 ? 6 : 4;
      for (const k of a.pole && b.pole ? [0, 1, 2, 3, 4] : [0, 1]) {
        const at = (t: number) => [
          a.x + dx * t - (k > 1 ? ((k - 3) * 0.53 * dz) / d : 0),
          qa +
            (qb - qa) * t +
            height(t) +
            (k > 1 ? 0.7 : k * 0.093) -
            4 * t * (1 - t) * sag * (k > 1 ? 0.39 : k ? 0.71 : 1),
          a.z + dz * t + (k > 1 ? ((k - 3) * 0.53 * dx) / d : 0),
        ];
        for (let j = 0; j < count; j++)
          rod(
            parent,
            "#242323",
            at(j / count),
            at((j + 1) / count),
            k ? 0.018 : 0.032,
            1,
            3,
          ).userData.base = 0;
      }
      spans++;
    }
    return spans;
  }
}
