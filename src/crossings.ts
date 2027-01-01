// Profiles sampled down the centre of the two supplied bridge meshes.
// At a grade separation, only the ramps/stairs connect the two levels.
export const flyover = { x: 1197, z: 3697, yaw: -0.633 };
export const footbridge = { x: -360.1, z: -724.2, yaw: 1.255 };
const road = [
  5, 7, 9, 10, 12, 15, 18, 21, 25, 28, 31, 35, 38, 41, 44, 48, 51, 53, 56, 59,
  62, 64, 61, 58, 55, 52, 49, 46, 42, 38, 34, 30, 26, 22, 18, 15, 12, 8, 6, 3,
];
const c = Math.cos(flyover.yaw),
  s = Math.sin(flyover.yaw);
export function flyoverHeight(
  x: number,
  z: number,
  previous: number,
  radius = 0,
) {
  const a = x - flyover.x,
    b = z - flyover.z;
  if (Math.abs(a) > 65 || Math.abs(b) > 74) return 0;
  const u = a * c - b * s,
    v = a * s + b * c;
  if (Math.abs(u) > 4.15 - radius || Math.abs(v) > 78) return 0;
  const t = (v / 158 + 0.5) * 40 - 0.5;
  const k = Math.floor(t);
  if (k < 0 || k >= road.length - 1) return 0;
  const y = Math.max(
    0,
    (road[k] + (road[k + 1] - road[k]) * (t - k)) * 0.106 - 1,
  );
  return previous === 0 && y > 0.19 ? 0 : y;
}
export function stairHeight(x: number, z: number, previous: number) {
  const a = x - footbridge.x,
    b = z - footbridge.z;
  if (Math.abs(a) > 14 || Math.abs(b) > 14) return 0;
  const cos = Math.cos(footbridge.yaw),
    sin = Math.sin(footbridge.yaw);
  const u = a * cos - b * sin,
    v = a * sin + b * cos;
  let y = 0;
  if (Math.abs(u - 0.26) < 0.82 && Math.abs(v) < 9.85) y = 5.62;
  else if (Math.abs(v - Math.sign(u) * 9.04) < 0.8) {
    const distance = 10 - Math.abs(u);
    y = Math.max(
      0,
      distance < 4.35
        ? distance * 0.678
        : distance < 5.86
          ? 2.95
          : Math.min(5.62, 2.95 + (distance - 5.86) * 0.84),
    );
  }
  return previous === 0 && y > 0.29 ? 0 : y;
}
