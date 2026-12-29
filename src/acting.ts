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
export function stride(
  person: ReturnType<typeof human>,
  foot: Foot,
  time: number,
) {
  const { torso, limbs, joints } = person;
  const phase = foot.phase,
    weight = foot.gait,
    sprint = foot.sprint;
  const air = Math.min(1, foot.height * 8),
    land = foot.land,
    breath = Math.sin(time * (foot.energy < 25 ? 5 : 2.84));
  const step = weight * (1 - air);
  const sway = Math.sin(phase) * step;
  torso.rotation.set(
    -0.024 - 0.155 * sprint + 0.012 * breath - 0.12 * air - 0.22 * land,
    Math.cos(phase) * 0.127 * step,
    foot.bank - 0.034 * sway,
  );
  torso.position.y = 0.92 + breath * 0.006;
  for (let i = 0; i < 2; i++) {
    const n = i * 2,
      side = i === 0 ? 1 : -1;
    const swing = side * sway;
    const lift = Math.max(0, -Math.cos(phase) * side);
    const bend =
      step * (0.14 + lift * lift * (0.78 + 0.62 * sprint)) + 0.57 * land;
    limbs[n + 1].rotation.x =
      -swing * (0.49 + 0.22 * sprint) +
      bend * 0.48 +
      air * (i === 0 ? 1.04 : 0.25);
    joints[n + 1].rotation.x = -bend - air * (i === 0 ? 0.91 : 1.24);
    limbs[n].rotation.x =
      swing * (0.52 + 0.23 * sprint) -
      0.12 -
      0.32 * sprint +
      air * (i === 0 ? -0.48 : 1.06) +
      land * 0.38;
    limbs[n].rotation.z = -side * (0.042 + 0.24 * air + 0.13 * land);
    joints[n].rotation.x =
      0.245 + 0.97 * sprint + 0.29 * air + 0.11 * lift * step;
    limbs[n].position.y = 1.515 + breath * 0.006 - 0.02 * sprint;
    limbs[n].position.z = -0.09 * sprint;
  }
  return (
    0.036 * step * Math.abs(Math.cos(phase)) - 0.067 * land + 0.003 * breath
  );
}
