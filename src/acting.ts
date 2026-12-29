import { MathUtils } from "three";
import type { G, human } from "./art";
import type { Foot } from "./foot";

export function express(
  actor: G,
  time: number,
  speech = 0,
  smile = 0.1,
  gaze = 0,
) {
  const { neck, mood, face } = actor.userData;
  if (!neck || !mood) return;
  const blink = (time + face * 0.73) % (3.1 + 0.21 * (face % 4));
  const closing = Math.max(0, 1 - Math.abs(blink - 0.082) / 0.082);
  mood.set(speech, closing, smile);
  neck.rotation.set(
    0.025 * Math.sin(time * 2.4) + 0.064 * speech,
    MathUtils.clamp(gaze, -0.54, 0.54) + 0.032 * Math.sin(time * 1.4 + face),
    0.037 * Math.sin(time * 1.87 + face),
  );
}
// Solve a two-link leg against a moving contact patch. During stance the
// foot travels back at ground speed. During swing the heel lifts before the toe.
export function gait(
  person: ReturnType<typeof human>,
  phase: number,
  weight: number,
  sprint: number,
  air = 0,
  land = 0,
) {
  const { limbs, joints, ankles } = person;
  const stride = (2 * Math.PI) / (3.43 - 1.66 * sprint);
  const stance = 0.45 - 0.196 * sprint;
  const step = weight * (1 - air);
  const half = (((phase / Math.PI) % 1) + 1) % 1;
  const bob =
    step * (-0.095 + (0.078 + 0.067 * sprint) * Math.sin(half * Math.PI) ** 2) -
    0.078 * land;
  for (let i = 0; i < 2; i++) {
    const n = i * 2;
    const u = (((phase / (2 * Math.PI) + i * 0.5) % 1) + 1) % 1;
    const travel = (u - stance) / (1 - stance);
    const swing = MathUtils.smootherstep(travel, 0, 1);
    const ahead =
      stride * stance * (u < stance ? 0.5 - u / stance : swing - 0.5);
    const lift = Math.sin(Math.PI * Math.max(0, travel));
    const reach =
      0.82 + bob - step * (0.146 + 0.25 * sprint) * lift * (1.2 - 0.5 * swing);
    const fwd = ahead * step;
    const bend = Math.acos(
      MathUtils.clamp(
        (reach * reach + fwd * fwd - 0.392 ** 2 - 0.43 ** 2) /
          (2 * 0.392 * 0.43),
        -1,
        1,
      ),
    );
    const thigh =
      Math.atan2(fwd, reach) +
      Math.atan2(0.43 * Math.sin(bend), 0.392 + 0.43 * Math.cos(bend)) -
      0.04;
    limbs[n + 1].rotation.x = MathUtils.lerp(thigh, i === 0 ? 1.09 : 0.19, air);
    joints[n + 1].rotation.x = MathUtils.lerp(
      0.078 - bend,
      i === 0 ? -0.99 : -1.22,
      air,
    );
    ankles[i].rotation.x =
      -thigh + bend - 0.078 - lift * (0.37 + 0.35 * sprint) * step - 0.37 * air;
    const side = i === 0 ? -1 : 1;
    limbs[n + 1].rotation.z = side * (0.023 + 0.027 * step * Math.cos(phase));
    limbs[n].rotation.x =
      -ahead * step * (1.08 + 0.54 * sprint) -
      0.11 -
      0.38 * sprint +
      air * (i === 0 ? -0.48 : 1.06) +
      land * 0.38;
    limbs[n].rotation.z = side * (0.07 + 0.18 * air + 0.08 * land);
    joints[n].rotation.x =
      0.25 + 0.98 * sprint + 0.29 * air + 0.19 * lift * step;
  }
  return bob;
}
export function stride(
  person: ReturnType<typeof human>,
  foot: Foot,
  time: number,
) {
  const { torso } = person;
  const { phase, gait: weight, sprint, land } = foot;
  const air = Math.min(1, foot.height * 8);
  const breath = Math.sin(time * (foot.energy < 25 ? 5 : 2.84));
  const sway = Math.sin(phase) * weight * (1 - air);
  torso.rotation.set(
    -0.024 - 0.162 * sprint + 0.01 * breath - 0.12 * air - 0.24 * land,
    Math.cos(phase) * 0.148 * weight,
    foot.bank - 0.048 * sway,
  );
  torso.position.y = 0.92 + breath * 0.004;
  torso.position.x = 0.025 * sway;
  return gait(person, phase, weight, sprint, air, land) + 0.003 * breath;
}
