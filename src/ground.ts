import { setPads, type Pad } from "./relief";
import { places } from "./neighborhoods";
import { skybridges, flyover } from "./crossings";
import { additional } from "./valley";
import { parkX, parkZ } from "./buddhaPark";
import { angle, local } from "./street";
import ponds from "./ponds.json";
import sites from "./sites.json";

// Every site that was modelled on flat ground. Levels come from the survey
// at the site centre unless a measured level is given here.
export function levelSites() {
  const pads: Pad[] = [];
  const add = (
    x: number,
    z: number,
    w: number,
    d: number,
    yaw = 0,
    radius = 4,
    level?: number,
    rim?: number,
  ) =>
    pads.push({
      x,
      z,
      halfWidth: w / 2,
      halfDepth: d / 2,
      yaw,
      radius,
      level,
      rim,
    });
  const market = local(0, -80);
  add(market.x, market.z, 50, 250, -angle, 6);
  // The precinct has its own court, ghats and hill above this level. The
  // court adds 4.8 m, which puts the temple at its surveyed 20.1 m.
  add(3100, -910, 850, 900, 0, 4, 15.3, 230);
  // The game adds the 36 m temple hill above the level of the east gate.
  add(-2919.4, -1654.4, 0, 0, 0, 133, 58, 170);
  add(4141.6, -2376.1, 0, 0, 0, 62);
  add(4119, -2302, 14, 26, 0, 4);
  add(-1396, -438, 62, 62, -0.2);
  add(496, 2930, 50, 120, -0.262);
  add(713, 3521, 30, 30, -0.55);
  add(704, 3435, 24, 24, -0.55);
  add(10777, 3185, 56, 56, -0.35);
  add(10638, -1811, 40, 40, -0.25);
  add(flyover.x, flyover.z, 16, 176, flyover.yaw);
  add(4398, 2826, 32, 42, 0, 4);
  add(2551.44, -1758.98, 0, 0, 0, 21);
  add(parkX, parkZ, 14, 34, -0.123);
  for (const b of skybridges) add(b.x, b.z, b.width, b.depth, b.yaw);
  const inside = (x: number, z: number) =>
    (x > 2675 && x < 3525 && z > -1360 && z < -460) ||
    Math.hypot(x + 2919.4, z + 1654.4) < 130;
  for (const p of places) {
    const w = p.width ?? 0,
      d = p.depth ?? 0;
    if (Math.max(w, d) >= 9 && !inside(p.x, p.z) && !p.id.startsWith("skyb"))
      add(p.x, p.z, w, d, p.yaw, 2);
  }
  for (const s of sites)
    if (Math.max(s.w, s.d) >= 9 && !inside(s.x, s.z))
      add(s.x, s.z, s.w, s.d, s.angle, 2);
  for (const [, x, z, r] of additional)
    if (!inside(x, z)) add(x, z, 0, 0, 0, r * 1.3 + 2);
  for (const [x, z, r] of ponds) if (!inside(x, z)) add(x, z, 0, 0, 0, r);
  setPads(pads);
  return pads;
}
