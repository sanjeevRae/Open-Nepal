import { MathUtils } from "three";
import type { G, human } from "./art";
import { cycleLength, type Foot } from "./foot";

export function express(
  actor: G,
  time: number,
  speech = 0,
  smile = 0.1,
  gaze = 0,
) {
  const { neck, mood, face } = actor.userData;
  if (!neck) return;
  const blink = (time + face * 0.73) % (3.1 + 0.21 * (face % 4));
  const closing = Math.max(0, 1 - Math.abs(blink - 0.082) / 0.082);
  mood?.set(speech, closing, smile);
  neck.rotation.set(
    0.025 * Math.sin(time * 2.4) + 0.064 * speech,
    MathUtils.clamp(gaze, -0.54, 0.54) + 0.032 * Math.sin(time * 1.4 + face),
    0.037 * Math.sin(time * 1.87 + face),
  );
}
const { smoothstep, lerp, clamp } = MathUtils;
const tau = 2 * Math.PI;

// Every half-cycle begins with a footfall. Weight transfers onto a slightly
// bent leg, then the supporting leg extends into push-off. Running brings
// the low point under the body and leaves a flight between contacts.
export function gait(
  person: ReturnType<typeof human>,
  phase: number,
  weight: number,
  sprint: number,
  air = 0,
  land = 0,
  jumpSide = 0,
) {
  const { limbs, joints, ankles } = person;
  const cycle = cycleLength(weight, sprint);
  // Stance length varies less than stride length. A walk has double
  // support for 15% of a cycle, a full sprint spends 37% on the ground.
  const stance = (0.897 - 0.23 * sprint) / cycleLength(1, sprint);
  const step = weight * (1 - air);
  const load = Math.cos(2 * phase + 0.12 - 1.22 * sprint);
  const bob =
    step * (-0.034 - 0.039 * sprint - (0.026 + 0.025 * sprint) * load) -
    0.089 * land;
  for (let i = 0; i < 2; i++) {
    const n = i * 2;
    const side = i === 0 ? -1 : 1;
    const u = (((phase / tau + i * 0.5) % 1) + 1) % 1;
    const t = Math.max(0, (u - stance) / (1 - stance));
    // Hermite swing matches ground velocity at both ends. The trailing
    // foot continues back after toe-off and sweeps back before touchdown.
    const sweep = t * t * (3 - 2 * t);
    const travel = t
      ? stance * (1 - sweep) +
        (1 - stance) *
          t *
          (1 - t) *
          (1 - 2 * t) *
          (1 - 2.9 * sprint * t * (1 - t))
      : u;
    const ahead = weight * (0.33 - 0.103 * sprint) - cycle * travel;
    const clear = Math.sin(Math.PI * t);
    const heel = 0.205 - 0.145 * sprint;
    const roll = 0.84 - 0.17 * sprint;
    // Pivot around the heel on arrival and around the ball of the shoe
    // during push-off. In flight fold the shin early and extend to land.
    const pitch =
      weight *
      (t
        ? lerp(-roll, heel, smoothstep(t, 0.21, 0.9)) -
          (0.13 + 0.58 * sprint) *
            Math.sin(Math.PI * Math.min(1, t / 0.73)) ** 2
        : heel * (1 - smoothstep(u / stance, 0, 0.16)) -
          roll * smoothstep(u / stance, 0.5 + 0.08 * sprint, 1));
    const pivot = pitch > 0 ? -0.078 : 0.204;
    const shoe = 0.088;
    const lift =
      weight *
      (clear ** 2 * (0.065 + 0.14 * sprint) * (1.53 - t) +
        0.72 * sprint * Math.sin(tau * t) ** 2 * t * (1 - t));
    const ankleY = shoe * Math.cos(pitch) - pivot * Math.sin(pitch) + lift;
    const fwd = ahead + pivot * (1 - Math.cos(pitch)) - shoe * Math.sin(pitch);
    const thigh = limbs[n + 1],
      shin = joints[n + 1],
      ankle = ankles[i];
    // Solve from the bind offsets, including the small forward knee bend
    // already present in both meshes. Narrow the track beneath the hips.
    const spread = side * (0.006 - 0.102 * step + 0.047 * air);
    const reach =
      (thigh.position.y +
        bob -
        ankleY +
        (shin.position.x + ankle.position.x) * Math.sin(spread)) /
      Math.cos(spread);
    const upper = Math.hypot(shin.position.y, shin.position.z);
    const lower = Math.hypot(ankle.position.y, ankle.position.z);
    const bend = Math.acos(
      clamp(
        (reach * reach + fwd * fwd - upper ** 2 - lower ** 2) /
          (2 * upper * lower),
        -1,
        1,
      ),
    );
    const hip =
      Math.atan2(fwd, reach) +
      Math.atan2(lower * Math.sin(bend), upper + lower * Math.cos(bend));
    const a = Math.atan2(-shin.position.z, -shin.position.y);
    const b = Math.atan2(ankle.position.z, -ankle.position.y);
    const lead = i === jumpSide;
    thigh.rotation.set(
      lerp(hip - a, lead ? 1.02 : 0.08, air),
      0,
      spread,
      "ZXY",
    );
    // A fall can skip dismount. Replace the full riding pose, including
    // the sideways knee and elbow angles used to reach pegs and grips.
    shin.rotation.set(lerp(a + b - bend, lead ? -1.06 : -1.32, air), 0, 0);
    ankle.rotation.set(
      lerp(pitch - hip + bend - b, lead ? -0.24 : -0.42, air),
      0,
      -spread,
    );
    // Opposite shoulder and hip advance together. The elbow bends most
    // on the forward drive and relaxes as the hand passes the hip.
    const swing = -Math.cos(tau * u - 0.13);
    const arm =
      -0.115 + weight * (swing * (0.36 + 0.49 * sprint) - 0.165 * sprint);
    limbs[n].rotation.set(
      lerp(arm, lead ? -0.81 : 0.79, air) + land * 0.28,
      side * weight * (0.055 + 0.12 * sprint),
      side * (0.048 + 0.13 * air + 0.09 * land),
    );
    const elbow = lerp(
      0.21 + weight * (0.09 + 0.875 * sprint + (0.11 + 0.15 * sprint) * swing),
      lead ? 0.8 : 1.24,
      air,
    );
    joints[n].rotation.set(elbow, 0, 0);
  }
  return bob;
}

export function stride(
  person: ReturnType<typeof human>,
  foot: Foot,
  time: number,
) {
  const { torso } = person;
  const { phase, gait: weight, sprint } = foot;
  const land = Math.sin(Math.PI * foot.land);
  const air = smoothstep(foot.height, 0, 0.52);
  const breath = Math.sin(time * (foot.energy < 25 ? 5 : 2.84));
  const sway = Math.sin(phase) * weight * (1 - air);
  const lead = Math.cos(phase) >= 0 ? 0 : 1;
  torso.rotation.set(
    -0.026 -
      0.042 * weight -
      0.157 * sprint +
      0.009 * breath -
      0.1 * air -
      0.24 * land,
    lerp(
      Math.cos(phase - 0.12) * (0.105 + 0.045 * sprint) * weight,
      lead ? -0.12 : 0.12,
      air,
    ),
    foot.bank + 0.036 * sway,
  );
  torso.position.y = 0.92 + breath * 0.004;
  torso.position.x = -(0.028 - 0.017 * sprint) * sway;
  return gait(person, phase, weight, sprint, air, land, lead);
}
