"""Bake a clothed CC0 MakeHuman base into the game's compact bind pose.
Run with a directory of the CC0 sources listed in public/licenses/people.txt.
"""

import sys, gzip, json
from collections import defaultdict
from pathlib import Path

import numpy as np
from scipy.ndimage import gaussian_filter

root = Path(sys.argv[1])
groups = defaultdict(list)
base = []
for line in (root / "base.obj").read_text().splitlines():
    if line.startswith("v "):
        base.append(list(map(float, line.split()[1:])))
    if line.startswith("g "):
        group = line.split()[1]
    if line.startswith("f "):
        groups[group].append([int(k.split("/")[0]) - 1 for k in line.split()[1:]])
base = np.asarray(base)


def morph(name):
    model = base.copy()
    for l in (root / (name + ".target")).read_text().splitlines():
        if not l.strip() or l[0] == "#":
            continue
        k, *d = map(float, l.split())
        model[int(k)] += d
    return model


def smooth(a, b, t):
    u = min(1, max(0, (t - a) / (b - a)))
    return u * u * (3 - 2 * u)


def basis(axis):
    a = axis / np.linalg.norm(axis)
    side = np.cross([0, 0, 1], a)
    side = side / np.linalg.norm(side)
    return np.array([side, -a, np.cross(a, side)])


def body(v):
    # The seamless garment proxy is used as the surface of both trousers and jacket.
    # Unbend the two-segment arms about the actual elbows before assigning weights.
    shoulder = np.array([1.76, 4.67, 0.10])
    elbow = np.array([3.33, 2.87, 0.08])
    wrist = np.array([4.58, 1.69, 1.84])
    upper = basis(elbow - shoulder)
    lower = basis(wrist - elbow)

    def dress(i, hand):
        x, y, z = v[i]
        side = -1 if x < 0 else 1
        x = abs(x)
        pt = np.array([x, y, z])
        # Partition at the inside of the arm rather than a vertical cut.
        arm = smooth(1.58, 2.22, x) * smooth(0.3, 1.22, x + y - 3.48)
        a = 1 if side < 0 else 5
        q = upper @ (pt - elbow)
        r = lower @ (pt - elbow)
        bend = smooth(0.48, -0.46, (q[1] + r[1]) * 0.5)
        h = q * (1 - bend) + r * bend
        leg = smooth(0.84, -0.63, y)
        knee = smooth(-2.91, -4.35, y)
        weights = [
            1 - arm - leg,
            arm * (1 - bend),
            arm * bend,
            leg * (1 - knee),
            leg * knee,
        ]
        # Straight neutral leg, leave enough material at the knees and cuffs.
        legx = 1.02 + (0.42 * smooth(0.38, -3.62, y) + 0.37 * smooth(-3.62, -7.52, y))
        px = (x * (1.14 - 0.09 * smooth(3.5, 5.62, y))) * (1 - leg) + (
            0.98 + (x - legx) * 1.19
        ) * leg
        py = (y + 8.29) * 0.113
        pz = z * (1.22 - 0.29 * smooth(4.5, 6.3, y)) + 0.11
        pz -= leg * (0.25 - 0.12 * smooth(-5.2, -7.55, y))
        # Soft jacket hem and denim folds.
        crease = 0.034 * np.sin(y * 13 + x * 3) + 0.022 * np.sin(y * 18 - z * 5)
        pz += crease * np.sign(z)
        px += crease * np.sign(x - legx) * leg
        if y > 5.5:
            py -= 0.046 * smooth(5.5, 6.25, y)
        if arm > 0:
            ax = 2.09 + 0.22 * smooth(2, -2, h[1]) + h[0] * (0.96 if hand else 1.12)
            az = h[2] * (0.98 if hand else 1.15) + 0.03
            ay = 1.191 + h[1] * 0.119
            px, py, pz = (
                px * (1 - arm) + arm * ax,
                py * (1 - arm) + arm * ay,
                pz * (1 - arm) + arm * az,
            )
        return (
            [px * 0.113 * side, py, -pz * 0.113],
            weights,
            [0, a, a + 1, a + 2, a + 3],
            arm,
            h,
        )

    tri = []
    rows = []
    lookup = {}
    for hand, part in enumerate(["helper-tights", "body"]):
        for face in groups[part]:
            x, y, z = v[face].mean(0)
            if hand and not (abs(x) > 4.04 and z > 1.30 and y < 2.24):
                continue
            arm = abs(x) > 1.76 and y > 1.3
            if arm and not hand and z > 1.85 and y < 2:
                continue
            kind = (
                3
                if hand
                else 4
                if y < -7.18
                else 2
                if y < 0.46
                else 5
                if y > 5.65
                else 1
                if arm
                else 0
            )
            ids = []
            front = int(z > 0.1 and kind == 0)
            for idx in face:
                k = (idx, kind, front)
                if k not in lookup:
                    pos, weights, bones, amount, h = dress(idx, hand)
                    X, Y, Z = pos
                    u = 0.5 + X * 2 if not arm else 0.5 + h[0] * 0.66
                    if kind == 2:
                        u = (abs(X) - 0.109) * 4 + 0.5
                    t = (Y - 0.968) * 1.71 if kind < 2 else (Y - 0.05) * 1.1
                    if kind == 1:
                        t = (Y - 0.844) * 1.38
                    lookup[k] = len(rows)
                    rows.append([*pos, *weights, *bones, kind, front, u, t])
                ids.append(lookup[k])
            for i in range(2, len(ids)):
                tri.extend([ids[0], ids[i], ids[i - 1]])
    return [np.round(rows, 4).tolist(), tri]


def skull(v):
    # Resample the outer surface. Fill eyelid and lip openings for the facial atlas.
    a = v[:13380].copy()
    eye = v[np.unique(groups["joint-l-eye"])].mean(0)
    jaw = v[np.unique(groups["joint-jaw"])].mean(0)
    a[:, 1] = (a[:, 1] - eye[1]) * 0.997 / (eye[1] - jaw[1]) + 7.02
    a[:, 0] *= 0.294 / eye[0]
    a[:, 2] *= 1.183 / eye[2]
    a = a[(a[:, 1] > 5.78) & (abs(a[:, 0]) < 1)]
    rings = []
    for y in np.linspace(5.84, 8.06, 40):
        center = np.interp(
            y, [5.84, 6.15, 6.54, 7, 8.06], [0.89, 0.76, 0.55, 0.46, 0.45]
        )
        angle = np.arctan2(a[:, 0], a[:, 2] - center)
        r = np.hypot(a[:, 0], a[:, 2] - center)
        out = []
        for b in np.linspace(-np.pi, np.pi, 48, endpoint=False):
            d = (a[:, 1] - y) ** 2 + (0.76 * np.angle(np.exp(1j * (angle - b)))) ** 2
            mask = np.argpartition(d, 6)[:6]
            radius = max(0.07, np.max(r[mask] - np.sqrt(d[mask]) * 0.45))
            # The underside of the chin closes toward the neck, excluding neck vertices.
            if y < 6.48:
                edge = np.interp(y, [5.84, 6, 6.22, 6.48], [0.17, 0.44, 0.56, 0.78])
                radius = min(radius, edge + max(0, np.cos(b)) * 0.21)
            out.append(radius)
        rings.append(out)
    return np.round(
        gaussian_filter(rings, [0.63, 0.54], mode=["nearest", "wrap"]), 4
    ).tolist()


male = morph("asian-male-young")
fig = [
    body(male),
    skull(male),
    skull(morph("asian-female-young")),
    skull(morph("asian-male-old")),
]
Path("public/people.bin").write_bytes(
    gzip.compress(json.dumps(fig, separators=(",", ":")).encode(), mtime=0)
)
print(len(fig[0][0]), len(fig[0][1]) // 3)
