import type { VehicleSpec } from "./fleet";
import { MathUtils, Quaternion, Vector3 as V } from "three";
import type { human } from "./art";
import { exchangeAt, mountProgress, turn, type Transfer } from "./boarding";

type Actor = ReturnType<typeof human>;
const { smoothstep: s, lerp, clamp } = MathUtils;
const up = new V(0, 1, 0);
export const doorAngle = (p: number) =>
  s(p, 0.13, 0.37) * (1 - s(p, 0.775, 0.978));

// Two-link IK in the parent frame. Preserve the actual bind offsets of
// both characters, and steer the bend with a knee/elbow pole vector.
export function reach(
  a: Actor,
  index: number,
  end: V,
  pole: V,
  weight: number,
) {
  if (weight <= 0) return;
  const arm = !(index % 2),
    side = index < 2 ? -1 : 1;
  const first = a.limbs[index],
    second = a.joints[index];
  const ankle = a.ankles[index >> 1];
  const hand = arm ? new V(side * 0.021, -0.367, -0.015) : ankle.position;
  if (arm) {
    const inv = a.torso.quaternion.clone().invert();
    end.sub(a.torso.position).applyQuaternion(inv);
    pole.applyQuaternion(inv);
  }
  const delta = end.sub(first.position);
  const upper = second.position.length(),
    lower = hand.length();
  const d = clamp(
    delta.length(),
    Math.abs(upper - lower) + 0.001,
    upper + lower - 0.001,
  );
  const axis = delta.normalize();
  const length = (upper * upper - lower * lower + d * d) / (2 * d);
  const bend = Math.sqrt(Math.max(0, upper * upper - length * length));
  pole.addScaledVector(axis, -pole.dot(axis)).normalize();
  const middle = axis
    .clone()
    .multiplyScalar(length)
    .addScaledVector(pole, bend);
  const top = new Quaternion().setFromUnitVectors(
    second.position.clone().normalize(),
    middle.clone().normalize(),
  );
  const tip = axis
    .multiplyScalar(d)
    .sub(middle)
    .applyQuaternion(top.clone().invert())
    .normalize();
  const bottom = new Quaternion().setFromUnitVectors(
    hand.clone().normalize(),
    tip,
  );
  first.quaternion.slerp(top, weight);
  second.quaternion.slerp(bottom, weight);
  if (!arm) ankle.quaternion.slerp(top.multiply(bottom).invert(), weight);
}

// Both the sliding boot and the final driving pose end in the footwell.
// Keep these targets in metres, including for the shorter Classic rig.
const footwell = new V(0.126, 0.26, -0.606);
const seatHeight = -0.56;
export function driving(
  a: Actor,
  vehicle: { position: V; quaternion: Quaternion },
  spec: VehicleSpec | undefined,
  side: number,
  classic: boolean,
  travel = 0,
  steering = 0,
) {
  a.g.position
    .set(
      side * (spec?.seatX ?? 0.333),
      spec?.seatY ?? seatHeight,
      spec?.seatZ ?? 0.026,
    )
    .applyQuaternion(vehicle.quaternion)
    .add(vehicle.position);
  a.g.quaternion.copy(vehicle.quaternion);
  seated(a, !spec?.saddle, classic, 1);
  if (spec && (spec.id === "scooter" || spec.id === "hero")) {
    handlebarContact(a, spec, 1, steering);
  } else if (spec?.saddle && !spec.poweredBike) {
    const phase = travel * 1.89;
    // Opposing cranks and a narrower grip than the Bullet.
    for (const i of [0, 1]) {
      const sign = i ? 1 : -1;
      reach(
        a,
        2 * i + 1,
        new V(
          sign * 0.135,
          0.355 + sign * 0.163 * Math.cos(phase),
          -0.154 + sign * 0.163 * Math.sin(phase),
        ),
        new V(sign * 0.18, 0, -1),
        1,
      );
      reach(
        a,
        2 * i,
        new V(sign * 0.18, 1.02, -0.48),
        new V(sign * 0.18, -1, 0.25),
        1,
      );
    }
  }
}

// The grips rotate with the steering head. Ankle and palm targets are
// measured in metres from the same origin as the two wheel axles.
function handlebarContact(
  a: Actor,
  spec: VehicleSpec,
  weight: number,
  steering = 0,
) {
  const hero = spec.id === "hero";
  const seat = new V(0, spec.seatY, spec.seatZ);
  for (const sign of [-1, 1]) {
    const index = sign + 1;
    reach(
      a,
      index + 1,
      (hero
        ? new V(sign * 0.174, 0.374, 0.02)
        : new V(sign * 0.155, 0.4, -0.203)
      )
        .sub(seat)
        .divide(a.g.scale),
      new V(sign * 0.31, 0.14, -1),
      weight,
    );
    const grip = (
      hero
        ? new V(sign * 0.37, 1.105, 0.149)
        : new V(sign * 0.342, 1.021, 0.138)
    ).applyAxisAngle(up, -steering);
    grip.z -= 0.446;
    reach(
      a,
      index,
      grip.sub(seat).divide(a.g.scale),
      new V(sign * 0.33, -1, 0.19),
      weight,
    );
  }
}

export function seated(
  actor: Actor,
  car: boolean,
  classic: boolean,
  amount: number,
  moving = false,
) {
  const { torso, limbs, joints, ankles } = actor;
  const neck = actor.g.userData.neck;
  torso.position.lerp(new V(0, 0.92, 0), amount);
  torso.rotation.set(
    lerp(torso.rotation.x, car ? -0.065 : -0.26, amount),
    torso.rotation.y * (1 - amount),
    torso.rotation.z * (1 - amount),
  );
  neck.rotation.x = lerp(
    neck.rotation.x,
    car ? 0.075 : classic ? 0 : 0.2,
    amount,
  );
  neck.rotation.y *= 1 - amount;
  neck.rotation.z *= 1 - amount;
  for (const i of [0, 1]) {
    const side = i ? 1 : -1,
      n = i * 2;
    const blend = (x: number, y: number, z: number, joint: number) => {
      const q = new Quaternion().setFromAxisAngle(new V(1, 0, 0), x);
      q.multiply(new Quaternion().setFromAxisAngle(up, y));
      q.multiply(new Quaternion().setFromAxisAngle(new V(0, 0, 1), z));
      limbs[joint].quaternion.slerp(q, amount);
    };
    blend(
      car ? 0.9 : classic ? 0.72 : 0.635,
      0,
      side * (car ? 0.028 : classic ? 0.235 : 0.236),
      n,
    );
    joints[n].rotation.x = lerp(
      joints[n].rotation.x,
      car ? 1.0 : classic ? 0.76 : 0.665,
      amount,
    );
    if (car) {
      if (!moving)
        reach(
          actor,
          n + 1,
          new V(
            side * footwell.x,
            footwell.y - seatHeight,
            footwell.z - 0.026,
          ).divide(actor.g.scale),
          new V(0.1 * side, 0.17, -1),
          amount,
        );
      continue;
    }
    blend(1.08, 0, side * (classic ? 0.25 : 0.23), n + 1);
    joints[n + 1].rotation.x = lerp(joints[n + 1].rotation.x, -1.45, amount);
    ankles[i].rotation.set(
      lerp(ankles[i].rotation.x, 0.39, amount),
      0,
      ankles[i].rotation.z * (1 - amount),
    );
  }
}

// Play the same trajectory backwards to get out. All coordinates are
// metres in the vehicle frame, with negative Z pointing down the road.
export function poseTransfer(
  a: Actor,
  t: Transfer,
  classic: boolean,
  bullet: boolean,
  ground: number,
  owner = false,
) {
  const { car, side, yaw, spec } = t;
  const exchange = t.exchange ? exchangeAt(t) : undefined;
  const pulling = owner === t.leaving;
  const p = exchange
    ? pulling
      ? exchange.enter
      : exchange.exit
    : mountProgress(t);
  const facing =
    owner || t.leaving
      ? yaw
      : t.helmet
        ? turn(t.facing, yaw, s(t.progress, 0, 0.33))
        : t.facing;
  const { torso, g } = a;
  const settle = s(p, car ? 0.355 : 0.18, car ? 0.82 : 0.81);
  const seatedY = car
    ? seatHeight
    : bullet
      ? classic
        ? 0.057
        : 0.032
      : classic
        ? -0.012
        : 0;
  const rootY = lerp(ground, t.center.y, settle);
  const root = new V(),
    neck = g.userData.neck;
  let angle = 0;
  const local = (x: number, y: number, z: number) =>
    new V(x, y, z).sub(root).applyAxisAngle(up, angle).divide(g.scale);
  const plant = s(p, 0, 0.14);
  if (!car) {
    const swing = s(p, 0.215, 0.765);
    const lift = Math.sin(Math.PI * swing);
    const brace = s(p, 0.03, 0.32) * (1 - s(p, 0.575, 0.92));
    const mount = s(p, 0.65, 1);
    root.set(
      side * (0.72 * (1 - settle) - 0.06 * lift),
      lerp(g.position.y - ground, seatedY, settle) +
        0.073 * lift -
        0.041 * brace,
      lerp(0.23, bullet ? 0.3 : 0, settle),
    );
    angle = turn(yaw, facing, 1 - s(p, 0, 0.225)) - yaw - side * 0.32 * brace;
    torso.rotation.x -= 0.46 * brace;
    torso.rotation.y += side * 0.17 * lift;
    torso.rotation.z += side * 0.14 * lift;
    neck.rotation.x += 0.18 * brace;
    seated(a, false, classic, mount);
    for (let i = 0; i < 2; i++) {
      const sign = i ? 1 : -1;
      const isSwing = sign !== side;
      // Keep one boot weighted while the other arcs up, back and
      // across the pillion, then lower both boots onto the pegs.
      const boot = isSwing
        ? local(
            side * (0.56 - 1.02 * swing),
            0.095 + 0.99 * lift + 0.17 * swing,
            0.22 + 0.61 * lift - 0.09 * swing,
          )
        : local(
            side * (0.86 - 0.43 * s(p, 0.39, 0.82)),
            0.095 + 0.15 * s(p, 0.65, 0.87),
            0.22 - 0.088 * settle,
          );
      reach(
        a,
        2 * i + 1,
        boot,
        new V(sign * 0.56, 0.1, -1),
        plant * (1 - mount),
      );
      reach(
        a,
        2 * i,
        local(sign * 0.34, 1.115, bullet ? -0.36 : -0.51),
        new V(sign * 0.38, -1, 0.32),
        s(p, 0.025, 0.315) * (1 - mount),
      );
    }
  } else {
    const pull = doorAngle(exchange?.enter ?? p),
      open = pull * 1.11;
    const dip = s(p, 0.31, 0.56) * (1 - s(p, 0.64, 0.87));
    const down = s(p, 0.395, 0.735),
      slide = s(p, 0.39, 0.813);
    const first = s(p, 0.32, 0.598),
      last = s(p, 0.575, 0.835);
    root.set(
      side * (1.26 + 0.104 * pull * (1 - down) - 0.927 * slide),
      lerp(g.position.y - ground, seatedY, down) - 0.04 * dip,
      0.325 + 0.065 * pull * (1 - down) - 0.299 * slide,
    );
    angle =
      turn(yaw, facing, 1 - s(p, 0, 0.135)) -
      yaw +
      side *
        (-0.92 * s(p, 0, 0.145) * (1 - s(p, 0.19, 0.41)) +
          0.91 * s(p, 0.361, 0.56) * (1 - s(p, 0.586, 0.824)));
    torso.rotation.x -=
      0.155 * s(p, 0, 0.128) * (1 - s(p, 0.16, 0.39)) + 0.67 * dip;
    torso.rotation.z += side * 0.17 * dip;
    neck.rotation.x -= 0.17 * dip;
    const sit = s(p, 0.695, 0.897);
    seated(a, true, classic, sit, true);
    for (let i = 0; i < 2; i++) {
      const sign = i ? 1 : -1,
        outer = sign === side;
      const f = outer ? last : first;
      const boot = local(
        lerp(side * 1.26 + sign * 0.142, side * 0.333 + sign * footwell.x, f),
        lerp(0.092, footwell.y, f) + 0.187 * Math.sin(f * Math.PI),
        lerp(0.32, footwell.z, f),
      );
      reach(
        a,
        i * 2 + 1,
        boot,
        new V(
          lerp(side * (0.32 + 0.5 * dip), sign * 0.1, sit),
          0.17 + 0.64 * dip,
          -1,
        ),
        plant,
      );
      const hold = outer
        ? s(p, 0.01, 0.13) * (1 - s(p, 0.32, 0.478)) +
          s(p, 0.6, 0.799) * (1 - s(p, 0.9, 1))
        : s(p, 0.282, 0.464) * (1 - s(p, 0.685, 0.906));
      const handle = outer
        ? local(
            side *
              (0.752 +
                (p > 0.55 ? 0.69 : 0.878) * Math.sin(open) +
                (p > 0.55 ? -0.133 : 0.046) * Math.cos(open)),
            p > 0.55 ? 0.66 : 0.798,
            -0.823 + (p > 0.55 ? 0.69 : 0.878) * Math.cos(open),
          )
        : local(side * 0.46, 1.019, -0.535);
      reach(a, 2 * i, handle, new V(sign * 0.34, -1, 0.24), hold);
    }
  }
  if (spec) {
    const weight = car ? s(p, 0.39, 0.813) : settle;
    root.x +=
      side *
      lerp(
        spec.halfWidth + 0.38 - (car ? 1.26 : 0.72),
        spec.seatX - (car ? 0.333 : 0),
        weight,
      );
    root.z += lerp(
      (car ? spec.doorZ + spec.doorWidth + 0.108 : spec.seatZ) -
        (car ? 0.325 : 0.23),
      spec.seatZ - (car ? 0.026 : bullet ? 0.3 : 0),
      weight,
    );
    if (spec.id === "scooter" || spec.id === "hero")
      handlebarContact(a, spec, s(p, 0.58, 1));
    // Raise the hips as the driver climbs into a tall cab.
    root.y += (spec.seatY - seatedY) * (car ? s(p, 0.32, 0.73) : settle);
  }
  if (exchange && !car) {
    const { q, pull, shove } = exchange;
    if (pulling) {
      // Stand behind the shoulder so the other rider has space to step off.
      const sidestep = s(q, 0.07, 0.3) * (1 - s(q, 0.465, 0.62));
      const grasp = s(q, 0.025, 0.142) * (1 - s(q, 0.255, 0.39));
      root.z += sidestep * 0.72;
      root.y -= 0.096 * pull;
      root.x += side * (0.085 * sidestep - 0.073 * grasp);
      angle = turn(angle, -side * 1.22, pull);
      torso.rotation.x -= 0.23 * grasp;
      torso.rotation.y += side * 0.09 * grasp;
      for (const sign of [-1, 1]) {
        const arm = sign + 1;
        const lead = sign === side;
        const step = lead
          ? s(q, 0.04, 0.21) * (1 - s(q, 0.47, 0.57))
          : s(q, 0.15, 0.31) * (1 - s(q, 0.52, 0.63));
        const boot = local(
          side * 0.79 + sign * 0.084,
          0.09 + 0.075 * Math.sin(Math.PI * step),
          (spec?.seatZ ?? 0.23) + step * 0.72 - sign * side * 0.14,
        );
        reach(
          a,
          arm + 1,
          boot,
          new V(sign * 0.38, 0, -1),
          s(q, 0, 0.08) * (1 - s(q, 0.56, 0.635)),
        );
        reach(
          a,
          arm,
          local(
            side * (0.22 + 0.24 * s(q, 0.2, 0.38)),
            (lead ? 1.34 : 1.15) + (spec?.seatY ?? 0),
            (spec?.seatZ ?? 0.23) + (lead ? -0.1 : 0.15),
          ),
          new V(sign * 0.63, -1, 0.15),
          grasp,
        );
      }
    } else {
      // A two-step stumble. Plant the outside foot first, then draw the
      // trailing foot in. Blend out to the owner's normal running pose.
      const brace = Math.sin(Math.PI * shove);
      root.x += side * 1.06 * shove;
      root.z += 0.22 * shove;
      root.y -= 0.115 * brace;
      angle += side * 0.67 * shove;
      torso.rotation.z -= side * 0.21 * brace;
      torso.rotation.x -= 0.26 * brace;
      for (const sign of [-1, 1]) {
        const outer = sign === side;
        const step = outer ? s(q, 0.39, 0.565) : s(q, 0.51, 0.7);
        reach(
          a,
          sign + 2,
          local(
            side * (0.72 + step * 1.06) + sign * 0.12,
            0.09 + 0.1 * Math.sin(Math.PI * step),
            (spec?.seatZ ?? 0.23) + step * 0.22 + sign * 0.08,
          ),
          new V(sign * 0.43, 0, -1),
          s(q, 0.395, 0.48) * (1 - s(q, 0.69, 0.77)),
        );
        a.limbs[sign + 1].rotation.z += sign * 0.62 * brace;
        a.limbs[sign + 1].rotation.x += (outer ? 0.24 : 0.63) * brace;
      }
    }
  } else if (exchange) {
    const { pull, shove, q } = exchange;
    if (pulling) {
      root.z += pull * 0.89;
      root.x += side * 0.12 * pull;
      root.y -= 0.081 * pull;
      angle -= side * 0.76 * pull;
      torso.rotation.x -= 0.31 * pull;
      torso.rotation.y += side * 0.22 * pull;
      // Brace and take hold with both hands, then release into the step back.
      for (const i of [0, 2]) {
        a.limbs[i].rotation.set(
          lerp(a.limbs[i].rotation.x, 1.16, pull),
          0,
          (i ? 1 : -1) * 0.18 * pull + a.limbs[i].rotation.z * (1 - pull),
        );
        a.joints[i].rotation.set(
          lerp(a.joints[i].rotation.x, 0.41 + 0.56 * s(q, 0.3, 0.46), pull),
          0,
          0,
        );
      }
    } else {
      root.x += side * 1.06 * shove;
      root.z += 0.22 * shove;
      const stumble = Math.sin(Math.PI * shove);
      angle += side * 0.67 * shove;
      root.y -= 0.18 * stumble;
      torso.rotation.z -= side * 0.54 * stumble;
      torso.rotation.x -= 0.37 * stumble;
      for (const i of [0, 2]) {
        a.limbs[i].rotation.z += (i ? 1 : -1) * 0.97 * stumble;
        a.limbs[i + 1].rotation.x += (i ? 0.46 : -0.52) * stumble;
        a.joints[i + 1].rotation.x -= 0.61 * stumble;
      }
    }
  }
  g.rotation.set(0, -yaw - angle, 0, "YXZ");
  g.position.copy(root).applyAxisAngle(up, -yaw).add(t.center);
  g.position.y += rootY - t.center.y;
}

// Plant the boots, squat, take the bar and rear grab rail, and stand with
// the motorcycle. The hand targets follow the same roll as the chassis.
export function liftBike(
  a: Actor,
  t: Transfer,
  bikeRoll: number,
  ground: number,
) {
  const { side, yaw, progress: q } = t;
  const { g, torso } = a;
  const crouch = s(q, 0.035, 0.3) * (1 - s(q, 0.345, 0.86));
  const grip = s(q, 0.07, 0.275) * (1 - s(q, 0.77, 0.975));
  const face = turn(t.facing, yaw - side * 1.46, s(q, 0, 0.19));
  const angle = turn(face, yaw, s(q, 0.78, 1)) - yaw;
  const close = s(q, 0.45, 0.93);
  const x = side * lerp(1.32, 0.72, close);
  const z = lerp(0.035, 0.23, close);
  const root = new V(x, -0.36 * crouch, z);
  g.position.copy(root).applyAxisAngle(up, -yaw).add(t.center);
  g.position.y += ground - t.center.y;
  g.rotation.set(0, -yaw - angle, 0, "YXZ");
  torso.rotation.set(-0.91 * crouch - 0.16 * grip, 0, 0);
  g.userData.neck.rotation.x = 0.34 * crouch;
  const local = (v: V) => v.sub(root).applyAxisAngle(up, angle).divide(g.scale);
  for (const sign of [-1, 1]) {
    const idx = sign + 1;
    const bar = sign === side;
    const contact = bar
      ? new V(side * 0.32, t.spec?.id === "scooter" ? 1.02 : 1.095, -0.32)
      : new V(side * 0.14, 0.85, 0.41);
    contact.applyAxisAngle(new V(0, 0, 1), bikeRoll);
    contact.y += Math.abs(Math.sin(bikeRoll)) * 0.158;
    reach(a, idx, local(contact), new V(sign * 0.6, -1, 0.37), grip);
    // Stagger the two small steps inwards as the bike comes upright.
    const step = bar ? s(q, 0.48, 0.78) : s(q, 0.64, 0.92);
    const boot = new V(
      side * lerp(1.34, 0.72, step) + sign * 0.11 * step,
      0.09 + 0.075 * Math.sin(Math.PI * step),
      lerp(bar ? -0.18 : 0.255, 0.23, step),
    );
    reach(
      a,
      idx + 1,
      local(boot),
      new V(sign * 0.58, 0, -1),
      s(q, 0, 0.18) * (1 - s(q, 0.92, 1)),
    );
  }
}
