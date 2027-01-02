"""Fit roadside GLBs to the game's road widths and building polygons.

Run from the repository root after updating the map or local assets.
These are inferred placements, stored separately from surveyed fixtures.
"""

from collections import Counter, defaultdict
import gzip
import json
import math
import random

import numpy as np
import shapely as geo

from clearance import pack, placements, reserved, rectangle
from open_buildings import root, read


def build():
    rng = random.Random(365)
    custom, land, entries = reserved()
    _, houses, roads, _, widths, _, lane = pack(custom)
    # Match the rendered edges of widened alleys, including the space for
    # door frames. Keep the original road widths for signal eligibility.
    setbacks = np.maximum(widths, lane)
    assets = placements()["places"]
    for site in assets:
        land.append(
            rectangle(
                site["x"],
                site["z"],
                site["yaw"],
                site.get("width", 1) + 2,
                site.get("depth", 1) + 2,
            )
        )
    # The hand-built market uses a straightened centreline and fixed kerbs.
    # Its own lamps, stalls and poles already occupy the pavement.
    land.append(rectangle(-3648.57, -1264.5, -0.105, 61, 280))
    # Detailed streets already include fixed rails and wired poles, vendor
    # stalls and parked scooters. Keep the original structures and approaches.
    front = read("frontages")[1]
    front.update(json.load(open("src/west.json"))["cells"])
    for cell in front.values():
        for kind, w, d in [
            ("rails", 4.42, 0.18),
            ("stalls", 3.22, 1.91),
            ("poles", 2.6, 2.6),
            ("scooters", 1.9, 0.84),
            ("carts", 1.9, 1.05),
        ]:
            for x, z, yaw, *_ in cell.get(kind, []):
                land.append(rectangle(x, z, yaw, w, d))
    survey = read("detail")[0]
    for file in sorted(root.glob("*_*.bin")):
        for key, (segments, _, water, *_) in read(file.stem).items():
            for index, end, kind in survey.get(key, [[], [], [], []])[3]:
                if kind == 2:
                    _, x, z, a, b = segments[index]
                    land.append(
                        geo.Point(
                            a / 2 if end else x / 2, b / 2 if end else z / 2
                        ).buffer(18)
                    )
            for ring in water:
                if len(ring) >= 6 and len(ring) % 2 == 0:
                    land.append(geo.Polygon(np.reshape(ring, (-1, 2)) / 2))
    obstacles = geo.STRtree(np.concatenate((houses, land, entries)))
    streets = geo.STRtree(roads)
    ends = defaultdict(list)
    candidates = []
    for i in np.where(widths >= 3)[0]:
        a, b = roads[i].coords
        ends[a].append((b, widths[i]))
        ends[b].append((a, widths[i]))
        length = math.dist(a, b)
        if length < 17 or (length < 36 and widths[i] < 4):
            continue
        count = math.ceil(length / (54 if widths[i] >= 4 else 82))
        for j in range(count):
            t = (j + 0.5) / count
            v = ((1 - t) * a[0] + t * b[0], (1 - t) * a[1] + t * b[1])
            kind = (
                "pole" if rng.random() < (0.16 if widths[i] >= 4 else 0.47) else "lamp"
            )
            candidates.append((kind, v, b, widths[i], 0))
    # In left-hand traffic the near-side mast stands on the driver's left.
    # Local +X points across the lane and the heads look back along +Z.
    corners = []
    for junction, legs in ends.items():
        if (
            len(legs) < 3
            or sorted(w for _, w in legs)[-3] < 3.5
            or max(w for _, w in legs) < 4.5
        ):
            continue
        for end, width in legs:
            back = max(w for e, w in legs if e != end) + 3.2
            if width >= 3.5 and math.dist(junction, end) > back + 1:
                corners.append(("signal", junction, end, width, back))

    used = defaultdict(list)
    out = []
    max_width = setbacks.max()

    def room(shape, gap, setback):
        if len(obstacles.query(shape, predicate="dwithin", distance=gap)):
            return False
        nearby = streets.query(shape, predicate="dwithin", distance=max_width + setback)
        return not np.any(
            geo.distance(shape, roads[nearby]) < setbacks[nearby] + setback
        )

    def add(name, x, z, yaw):
        used[math.floor(x / 32), math.floor(z / 32)].append((x, z))
        out.append([name, round(x, 2), round(z, 2), round(yaw, 4)])

    # Reserve a 3.16 m booth plus a clear walking strip on the verge of a
    # major junction. Rank wider cross streets first, one booth per area.
    booths = [(p["x"], p["z"]) for p in assets if p["id"].startswith("booth-")]

    def capacity(leg):
        return sum(sorted((w for _, w in ends[leg[1]]), reverse=True)[:4])

    for _, a, b, width, back in sorted(corners, key=capacity, reverse=True):
        if width < 4.5 or any(math.dist(a, p) < 535 for p in booths):
            continue
        yaw = math.atan2(b[0] - a[0], b[1] - a[1])
        c, s = math.cos(yaw), math.sin(yaw)
        for side, extra in [(1, 5), (-1, 5), (1, 9), (-1, 9)]:
            if math.dist(a, b) < back + extra + 2:
                continue
            x = a[0] + s * (back + extra) - c * (width + 3.65) * side
            z = a[1] + c * (back + extra) + s * (width + 3.65) * side
            face = yaw + side * math.pi / 2
            if not room(rectangle(x, z, face, 3.2, 3.2), 1.1, 1.85):
                continue
            # Two cones flank a short barrier along the verge. Leave the
            # front of the booth and the full carriageway accessible.
            # Leave the existing booth styles at the Pashupati approaches
            # alone even when a distant junction changes the alternating order.
            fixed = {
                (2282.39, -850.70): "booth-a",
                (2895.21, -1464.07): "booth-a",
                (3960.72, -1331.55): "booth-b",
            }
            style = fixed.get(
                (round(x, 2), round(z, 2)), "booth-a" if len(booths) % 2 else "booth-b"
            )
            add(style, x, z, face)
            booths.append((x, z))
            u, v = x + side * 2.28 * c + 3.65 * s, z - side * 2.28 * s + 3.65 * c
            if room(rectangle(u, v, face, 4.1, 0.78), 0.68, 0.85):
                add("divider", u, v, face)
                for n in [-1.42, 1.42]:
                    add("cone", u + n * s, v + n * c, face)
            break

    # Fit the supplied planting beds beside open shelters where the full
    # model including the foliage fits between the road and the next lot.
    for site in assets:
        if site["id"] not in ("stop-blue", "stop-green", "shelter"):
            continue
        yaw = site["yaw"]
        c, s = math.cos(yaw), math.sin(yaw)
        for side in [1, -1]:
            x, z = site["x"] + side * 7.7 * c, site["z"] - side * 7.7 * s
            if any(math.dist((x, z), b) < 9 for b in booths):
                continue
            if room(rectangle(x, z, yaw, 6.65, 1.56), 0.52, 0.85):
                add("tree", x, z, yaw)
                add("grass", x, z, yaw)
                break

    for name, a, b, width, back in corners + candidates:
        pole = name == "pole"
        dist = {"signal": 9, "lamp": 32, "pole": 27}[name]
        for side in ([1] if back else [1, -1]):
            angle = math.atan2(b[0] - a[0], b[1] - a[1])
            c, s = math.cos(angle), math.sin(angle)
            gap = width + (1.48 if pole else 1.08)
            x = a[0] + back * s - side * gap * c
            z = a[1] + back * c + side * gap * s
            cell = math.floor(x / 32), math.floor(z / 32)
            if any(
                (x - u) ** 2 + (z - v) ** 2 < dist**2
                for j in range(cell[0] - 1, cell[0] + 2)
                for k in range(cell[1] - 1, cell[1] + 2)
                for u, v in used[j, k]
            ):
                continue
            if side < 0:
                angle += math.pi
            if pole:
                angle += math.pi / 2
            # Centre the base, not the projecting arm. Keep transformers
            # parallel to the kerb and reserve both legs.
            offset = 0 if pole else (1.47 if back else 0.79)
            u, v = x + offset * math.cos(angle), z - offset * math.sin(angle)
            if back:
                u += 0.14 * math.sin(angle)
                v += 0.14 * math.cos(angle)
            shape = rectangle(x, z, angle, 2.9, 1.44) if pole else geo.Point(x, z)
            if not room(shape, 0.62 if pole else 1.05, 0.65):
                continue
            used[cell].append((x, z))
            out.append([name, round(u, 2), round(v, 2), round(angle, 4)])
            break
    print(Counter(p[0] for p in out))
    (root / "fixtures.bin").write_bytes(
        gzip.compress(json.dumps(out, separators=(",", ":")).encode(), mtime=0)
    )


if __name__ == "__main__":
    build()
