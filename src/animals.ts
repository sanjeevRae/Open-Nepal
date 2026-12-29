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
function dog(parent: G, name: string, home: V, coat: string, white: string) {
  const root = group(parent),
    torso = group(root, 0, 0.48),
    fur = "#30221d";
  root.position.copy(home);
  shadow(root, 0.53, 0.78);
  ball(torso, coat, 0, 0, 0, 0.349, 0.425, 0.842);
  ball(torso, white, 0, -0.027, -0.246, 0.329, 0.413, 0.364);
  ball(torso, coat, 0, 0.095, -0.08, 0.345, 0.273, 0.62);
  rod(torso, coat, [0, 0.029, -0.22], [0, 0.28, -0.401], 0.16, 0.75);
  cyl(torso, "#a52f2f", 0, 0.195, -0.35, 0.164, 0.064).rotation.x = -0.56;
  ball(torso, "#d4a04a", 0, 0.128, -0.509, 0.073, 0.082, 0.028);
  bake(torso);
  const head = group(root, 0, 0.815, -0.439);
  ball(head, coat, 0, 0, 0, 0.345, 0.327, 0.36);
  ball(head, white, 0, -0.059, -0.148, 0.202, 0.141, 0.202);
  ball(head, fur, 0, -0.026, -0.245, 0.109, 0.067, 0.056);
  ball(head, "#271412", 0, -0.104, -0.152, 0.16, 0.04, 0.161);
  ball(head, "#ca7265", 0, -0.14, -0.212, 0.068, 0.104, 0.051);
  for (const s of [-1, 1]) {
    const ear = cyl(head, coat, s * 0.117, 0.139, 0.016, 0.092, 0.2, 0.025, 5);
    ear.rotation.z = -s * 0.3;
    cyl(
      head,
      "#623d34",
      s * 0.122,
      0.14,
      -0.015,
      0.058,
      0.16,
      0.01,
      5,
    ).rotation.z = -s * 0.27;
    ball(head, fur, s * 0.077, 0.018, -0.147, 0.048, 0.047, 0.05);
    ball(head, "#fff9d9", s * 0.076, 0.026, -0.171, 0.014, 0.013, 0.013);
  }
  bake(head);
  const tail = group(root, 0, 0.55, 0.34);
  rod(tail, coat, [0, 0, 0], [0, 0.204, 0.201], 0.055, 0.82);
  rod(tail, white, [0, 0.2, 0.2], [0, 0.37, 0.195], 0.049, 0.44);
  bake(tail);
  const legs = [];
  for (const s of [-1, 1])
    for (const z of [-0.237, 0.241]) {
      const leg = group(root, s * 0.114, 0.52, z);
      const knee = z > 0 ? -0.066 : 0.027;
      ball(leg, coat, 0, -0.104, 0, 0.146, 0.309, z > 0 ? 0.204 : 0.137);
      rod(leg, coat, [0, -0.14, 0], [0, -0.292, knee], 0.068, 0.61);
      rod(leg, white, [0, -0.282, knee], [0, -0.476, 0], 0.043, 0.73);
      ball(leg, white, 0, -0.474, -0.031, 0.094, 0.09, 0.153);
      legs.push(bake(leg));
    }
  return {
    root,
    torso,
    head,
    legs,
    tail,
    name,
    home,
    happy: 0,
    nextBark: 0,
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
    dog(pack, "Moti", local(8.95, -14).setY(0.145), "#b57036", "#f2dbb5"),
    dog(pack, "Kali", local(-9.2, -60).setY(0.145), "#362d2a", "#cbad86"),
    dog(pack, "Seti", new V(4151, 0.05, -2330), "#dfc8a3", "#fff2d6"),
  ];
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
      (d) => d.root.visible && d.root.position.distanceTo(p) < 2.9,
    );
  }
  function update(
    t: number,
    p: V,
    mounted: boolean,
    blocked: (x: number, z: number) => boolean,
    ground: (a: V) => number,
  ) {
    const dt = Math.min(0.12, t - previous);
    previous = t;
    for (const [i, d] of dogs.entries()) {
      const pos = d.root.position;
      const range = pos.distanceTo(p);
      if (mounted || range > 35) d.following = false;
      d.root.visible = range < 65 || d.home.distanceTo(p) < 65;
      if (!d.root.visible) {
        pos.copy(d.home);
        continue;
      }
      const friendly = range < 3.3 && !mounted;
      const petting = d.happy > t + 4.48 && friendly;
      const target = d.following || petting ? p : d.home;
      const distance = pos.distanceTo(target);
      let pace = 0;
      const stop = petting ? 1.53 : d.following ? 1.62 : 0.14;
      if ((petting || d.following || !friendly) && distance > stop) {
        const q = pos
          .clone()
          .lerp(
            target,
            Math.min(
              1 - stop / distance,
              (dt * (d.following ? 5.4 : 2.78)) / distance,
            ),
          );
        if (!blocked(q.x, q.z)) {
          pace = q.distanceTo(pos) / Math.max(dt, 0.001);
          pos.copy(q);
          pos.y = ground(pos) + 0.03;
        } else d.following = false;
      }
      const look = friendly || d.following ? p : d.home;
      const dir =
        look.distanceTo(pos) > 0.16
          ? Math.atan2(pos.x - look.x, pos.z - look.z)
          : angle + pi * (i % 2);
      const turn = dir - d.root.rotation.y;
      d.root.rotation.y +=
        Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * 7);
      if (range < 4.7 && t > d.nextBark) {
        sound.bark(range);
        d.nextBark = t + 19;
      }
      d.phase += dt * pace * 3.6;
      const gait = Math.min(1, pace * 0.6);
      d.legs.forEach(
        (leg, k) =>
          (leg.rotation.x =
            (k === 0 || k === 3 ? 1 : -1) * 0.6 * gait * Math.sin(d.phase)),
      );
      d.torso.position.y =
        0.48 +
        Math.sin(t * 3) * 0.007 +
        Math.abs(Math.cos(d.phase)) * 0.029 * gait;
      d.head.rotation.z = (friendly ? 0.18 : 0.041) * Math.sin(t * 2.8);
      d.head.rotation.x = friendly ? 0.29 + 0.086 * Math.sin(4 * t) : -0.12;
      d.tail.rotation.y =
        Math.sin(t * (friendly ? 14 : 5)) *
        (d.happy > t || friendly ? 1.2 : 0.45);
    }
    const index = grounds.reduce(
      (best, g, i) =>
        g.distanceToSquared(p) <
        (best === -1 ? 46 ** 2 : grounds[best].distanceToSquared(p))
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
      distance = center.distanceTo(p);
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
  return { dogs, nearby, update };
}
