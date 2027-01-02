import { places } from "./neighborhoods";
import { schoolPair } from "./school";
import type { human } from "./art";
import { reach } from "./boardingPose";
import { turn } from "./boarding";
import { dogStride } from "./dog";
import { animal } from "./castModels";
import * as T from "three";
import { G, V, bake, group, ball, box, cyl, rod, pi } from "./art";
import { shadowPaint } from "./market";
import { angle, local } from "./street";
import * as sound from "./sound";
const circle = new T.CircleGeometry(1, 16).rotateX(-pi / 2);
function shadow(parent: G, w: number, d: number) {
  const m = new T.Mesh(circle, shadowPaint);
  m.scale.set(w, 1, d);
  m.position.y = 0.015;
  parent.add(m);
}
function dog(
  parent: G,
  name: string,
  home: V,
  id: string,
  height = id === "dog-a" ? 0.72 : 0.79,
) {
  const root = group(parent);
  root.visible = false;
  root.position.copy(home);
  if (id !== "monkey") shadow(root, 0.48, 0.69);
  const { torso, head, legs, tail, poseDog } = animal(root, id, height);
  return {
    root,
    poseDog,
    stand: 0,
    restSince: 0,
    pace: 0,
    torso,
    head,
    legs,
    tail,
    name,
    home,
    happy: 0,
    nextBark: 0,
    height,
    monkey: id === "monkey",
    chase: 0,
    cooldown: 0,
    rest: 0,
    trail: [] as V[],
    phase: 0,
    following: false,
  };
}
function pigeon(g: G, i: number) {
  const body = group(g);
  const grey = ["#777782", "#b1aea4", "#535866", "#9c9fab"][i % 4];
  ball(body, grey, 0, 0.135, 0, 0.148, 0.172, 0.291);
  ball(body, "#394b4a", 0, 0.218, -0.08, 0.109, 0.155, 0.123);
  ball(body, "#495364", 0, 0.277, -0.104, 0.113, 0.108, 0.114);
  cyl(body, "#ce8c5d", 0, 0.266, -0.172, 0.026, 0.071, 0.086, 6).rotation.x =
    -pi / 2;
  box(body, "#454552", 0, 0.16, 0.178, 0.104, 0.027, 0.169).rotation.x = -0.24;
  for (const s of [-1, 1]) {
    ball(body, "#221715", s * 0.05, 0.287, -0.126, 0.017, 0.017, 0.017);
    rod(body, "#b96b4d", [s * 0.027, 0.11, 0], [s * 0.027, 0, -0.018], 0.009);
  }
  bake(body);
  const wings = [-1, 1].map((s) => {
    const wing = group(body, s * 0.045, 0.172, 0);
    ball(wing, grey, s * 0.071, 0, 0.027, 0.185, 0.041, 0.18);
    for (let k = 0; k < 4; k++)
      ball(
        wing,
        "#393b49",
        s * (0.142 + 0.013 * k),
        0,
        k * 0.029,
        0.195,
        0.023,
        0.047,
      ).rotation.y = -s * k * 0.157;
    return bake(wing);
  });
  return { body, wings };
}
export function neighborhood(scene: T.Scene) {
  const pack = group(scene);
  const dogs = [
    dog(pack, "Moti", local(8.95, -14).setY(0.145), "dog-a"),
    dog(pack, "Kali", local(-9.2, -60).setY(0.145), "dog-b"),
    dog(pack, "Seti", new V(4151, 0.05, -2330), "dog-b"),
  ];
  const school = schoolPair(pack);
  const monkeys: ReturnType<typeof dog>[] = [];
  const perches = [
    [22, 4, 0.89],
    [-10, 16, 0.76],
    [8, -14, 0.85],
    [118, 2.28, 0.92],
    [76, -3.17, 0.82],
    [52, 3.17, 0.86],
  ];
  for (const [x, z, height] of perches)
    monkeys.push(
      dog(pack, "Monkey", new V(-2919.4 + x, 0, -1654.4 + z), "monkey", height),
    );
  for (const place of places) {
    if (!["dog-a", "dog-b", "monkey"].includes(place.id)) continue;
    const monkey = place.id === "monkey";
    const actor = dog(
      pack,
      monkey ? "Monkey" : "Street dog",
      new V(place.x, 0, place.z),
      place.id,
      place.height,
    );
    place.actor = actor.root;
    (monkey ? monkeys : dogs).push(actor);
  }
  const pets = [...dogs, ...monkeys];
  const planarDistance = (a: V, b: V) => Math.hypot(a.x - b.x, a.z - b.z);
  const fruit = group(scene);
  ball(fruit, "#e44324", 0, 0, 0, 0.115, 0.103, 0.115);
  cyl(fruit, "#653114", 0, 0.055, 0, 0.004, 0.028);
  ball(fruit, "#579328", 0.02, 0.057, 0, 0.056, 0.015, 0.029).rotation.z = 0.3;
  bake(fruit);
  fruit.visible = false;
  let feeding: (typeof pets)[number] | undefined;
  function nearbyMonkey(p: V) {
    return monkeys
      .filter((m) => m.root.visible && planarDistance(m.root.position, p) < 3.1)
      .sort(
        (a, b) =>
          planarDistance(a.root.position, p) -
          planarDistance(b.root.position, p),
      )[0];
  }
  function feed(p: V, t: number) {
    const m = nearbyMonkey(p);
    if (!m || m.happy > t) return false;
    feeding = m;
    m.chase = 0;
    m.cooldown = t + 10;
    m.happy = t + 5;
    return true;
  }
  function offer(t: number, walker: ReturnType<typeof human>, onFoot: boolean) {
    fruit.visible = false;
    if (!feeding) return;
    const m = feeding,
      age = t - (m.happy - 5);
    if (
      !onFoot ||
      age > 2.6 ||
      !m.root.visible ||
      planarDistance(walker.g.position, m.root.position) > 3.7
    ) {
      feeding = undefined;
      return;
    }
    const { smoothstep } = T.MathUtils;
    const bend = smoothstep(age, 0, 0.45) * (1 - smoothstep(age, 0.91, 1.38));
    const { g, torso } = walker;
    const pos = m.root.position;
    const target = Math.atan2(g.position.x - pos.x, g.position.z - pos.z);
    g.rotation.y = turn(g.rotation.y, target, bend);
    torso.rotation.x -= 0.66 * bend;
    const hand = new V(0.16, 0.77, -0.82);
    reach(walker, 2, hand.clone(), new V(0.5, -1, 0.32), bend);
    const release = smoothstep(age, 0.59, 1.05);
    const palm = walker.joints[2].localToWorld(new V(0.021, -0.367, -0.015));
    fruit.position
      .copy(palm)
      .lerp(m.root.localToWorld(new V(0, m.height * 0.63, -0.19)), release);
    fruit.position.y += 0.15 * Math.sin(release * pi);
    fruit.scale.setScalar(
      smoothstep(age, 0, 0.16) * (1 - smoothstep(age, 1.75, 2.6)),
    );
    fruit.visible = true;
  }
  const grounds = [
    local(10, -27).setY(0.15),
    local(-9, -93).setY(0.15),
    new V(4138, 0.05, -2332),
    new V(-2801, 0, -1656),
  ];
  const birds = Array.from({ length: 8 }, (_, i) => pigeon(pack, i));
  let nextSong = 0,
    flight = -10,
    site = -1,
    previous = 0;
  function nearby(p: V) {
    return dogs.find(
      (d) => d.root.visible && planarDistance(d.root.position, p) < 2.9,
    );
  }
  function update(
    t: number,
    p: V,
    mounted: boolean,
    blocked: (x: number, z: number) => boolean,
    ground: (a: V) => number,
    bikeSpeed: number,
    jump: boolean,
  ) {
    const dt = Math.min(0.12, t - previous);
    previous = t;
    school?.update(dt, p, ground, blocked);
    for (const [i, d] of pets.entries()) {
      const pos = d.root.position;
      const range = planarDistance(pos, p),
        homeRange = planarDistance(d.home, p);
      if (mounted || range > 35) d.following = false;
      d.root.visible = range < 65 || homeRange < 65;
      if (!d.root.visible) {
        pos.copy(d.home);
        d.chase = d.stand = d.pace = d.restSince = 0;
        d.trail.length = 0;
        continue;
      }
      const monkey = d.monkey;
      pos.y = ground(pos) + (monkey ? -0.14 * d.height : 0.023);
      const trigger = monkey
        ? (jump && range < 4.5) || (bikeSpeed > 1.5 && range < 5.4)
        : bikeSpeed > 6.94 && range < 8.8;
      if (trigger && t >= d.cooldown && d.happy < t && !d.chase) {
        d.following = false;
        d.chase = t + (monkey ? 2.85 : 4.2);
        d.cooldown = t + (monkey ? 8 : 11);
        d.trail.length = 0;
        if (!monkey) {
          sound.bark(range);
          d.nextBark = t + 10;
        }
      }
      if (
        d.chase &&
        (t > d.chase ||
          planarDistance(pos, d.home) > (monkey ? 8 : 22) ||
          range > (monkey ? 13 : 30) ||
          (!monkey && !mounted) ||
          range < (mounted ? 2.25 : 1.45))
      ) {
        d.chase = 0;
        d.rest = t + 0.82;
      }
      const friendly = !mounted && range < 3.25;
      const petting = d.happy > t + (monkey ? 2.45 : 4.48) && friendly;
      const chase = d.chase > t;
      const attend = chase || petting || d.following;
      const returning = !attend && d.trail.length > 0;
      const target = attend ? p : (d.trail.at(-1) ?? d.home);
      const gap = planarDistance(pos, target);
      let pace = 0;
      const stop = chase
        ? mounted
          ? 2.18
          : 1.4
        : petting
          ? monkey
            ? 0.94
            : 1.53
          : d.following
            ? 1.62
            : returning
              ? 0.06
              : 0.14;
      if (returning && gap <= stop) d.trail.pop();
      const moving = (attend || (!friendly && t > d.rest)) && gap > stop;
      if (!monkey) {
        if (moving) d.restSince = t + 1.35;
        const rise = moving || t < d.restSince;
        d.stand = T.MathUtils.clamp(
          d.stand + dt * (rise ? (chase ? 3.7 : 2.25) : -1.7),
          0,
          1,
        );
      }
      if (moving && (monkey || d.stand === 1)) {
        const stride = Math.min(
          gap - stop,
          dt *
            (chase
              ? monkey
                ? 4.15
                : 6.2
              : monkey
                ? 1.64
                : Math.min(
                    d.pace + dt * 5.8,
                    d.following ? 5.4 : 2.78,
                    0.72 + (gap - stop) * 1.01,
                  )),
        );
        for (const offset of [0, 0.56, -0.56, 1.05, -1.05]) {
          const dir = Math.atan2(target.z - pos.z, target.x - pos.x) + offset;
          const q = new V(
            pos.x + Math.cos(dir) * stride,
            0,
            pos.z + Math.sin(dir) * stride,
          );
          if (
            blocked(q.x, q.z) ||
            Math.abs(ground(q) - ground(pos)) > 0.32 ||
            pets.some(
              (peer) =>
                peer !== d &&
                peer.root.visible &&
                planarDistance(peer.root.position, q) < 0.46,
            )
          )
            continue;
          if (
            chase &&
            (!d.trail.length || planarDistance(pos, d.trail.at(-1)!) > 0.57)
          )
            d.trail.push(pos.clone());
          pace = stride / Math.max(dt, 0.001);
          pos.copy(q);
          pos.y = ground(pos) + (monkey ? -0.14 * d.height : 0.023);
          break;
        }
      }
      const look = attend || friendly || t < d.rest ? p : target;
      const dir =
        planarDistance(pos, look) > 0.16
          ? Math.atan2(pos.x - look.x, pos.z - look.z)
          : angle + pi * (i % 2);
      d.root.rotation.y = turn(d.root.rotation.y, dir, 1 - Math.exp(-dt * 10));
      if (!monkey && range < 4.7 && t > d.nextBark) {
        sound.bark(range);
        d.nextBark = t + 19;
      }
      d.pace = pace;
      if (d.poseDog) {
        d.phase = (d.phase + (dt * pace) / dogStride(pace, d.height)) % 1;
        d.poseDog(d.stand, pace, d.phase, t);
      } else {
        d.phase += dt * pace * 4.9;
        const gait = Math.min(1, pace * 0.6);
        d.torso.position.y =
          Math.sin(t * 3) * 0.006 + Math.abs(Math.cos(d.phase)) * 0.079 * gait;
        d.torso.rotation.x = -0.16 * gait;
      }
      d.head.rotation.z = (friendly ? 0.16 : 0.041) * Math.sin(t * 2.8);
      d.head.rotation.x =
        monkey && d.happy > t
          ? -0.17 + 0.13 * Math.sin(10 * t)
          : friendly
            ? 0.09 + 0.08 * Math.sin(4 * t)
            : -0.05;
      d.tail.rotation.y =
        Math.sin(t * (friendly || chase ? 14 : 5)) *
        (d.happy > t || friendly || chase ? 0.46 : 0.13);
    }
    const index = grounds.reduce(
      (best, g, i) =>
        planarDistance(g, p) <
        (best === -1 ? 46 : planarDistance(grounds[best], p))
          ? i
          : best,
      -1,
    );
    if (index !== site) {
      site = index;
      flight = -10;
      for (const b of birds) b.body.visible = site >= 0;
    }
    if (site < 0) return;
    const center = grounds[site],
      distance = planarDistance(center, p);
    center.y = ground(center) + 0.05;
    if (distance < 22 && t > nextSong) {
      nextSong = t + 7 + Math.sin(t) * 2;
      sound.birds(distance, (center.x - p.x) * 0.1);
    }
    if (distance < (mounted ? 6 : 3.1) && t - flight > 8) {
      flight = t;
      sound.wings();
    }
    const u = Math.min(1, (t - flight) / 7);
    const h = Math.sin(u * pi);
    birds.forEach(({ body, wings }, i) => {
      const a = i * 2.4 + t * 0.22;
      body.position
        .copy(center)
        .add(
          new V(Math.sin(a) * 0.85, h * (4.5 + i * 0.52), Math.cos(a) * 1.45),
        );
      body.position.x += h * Math.sin(2 * pi * u + i * 0.27) * 3;
      body.position.z += h * Math.cos(2 * pi * u + i * 0.27) * 5;
      body.rotation.y = h > 0.1 ? pi * 2 * u + i * 0.27 - pi / 2 : -a;
      body.rotation.x =
        h > 0.1
          ? 0.15 * Math.cos(pi * u)
          : -0.29 * Math.max(0, Math.sin(t * 3 + i));
      wings.forEach(
        (w, j) =>
          (w.rotation.z =
            (j ? 1 : -1) * (h > 0.05 ? 0.87 * Math.cos(t * 19 + i) : -0.97)),
      );
    });
  }
  return {
    dogs,
    pets,
    monkeys,
    school,
    nearby,
    nearbyMonkey,
    update,
    feed,
    offer,
    fruit,
  };
}
