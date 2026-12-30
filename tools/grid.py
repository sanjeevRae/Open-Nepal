"""Compile deterministic travel starts from the Phase 0 tiles.csv and bundled OSM data.
Run from the repository root with Python 3, numpy and Shapely 2.
"""

import csv, gzip, json, math, sys
from pathlib import Path
from collections import Counter
import numpy as np
from shapely import Polygon, LineString, Point, STRtree

records = list(csv.DictReader(open(sys.argv[1], encoding="utf-8-sig")))
edges = json.load(open(Path(sys.argv[1]).with_name("streaming.json")))
xs, zs = edges["x_edges"], edges["z_edges"]
assert len(records) == 1024 and len(xs) == len(zs) == 33
cells = {}
for path in sorted(Path("public/map").glob("*_*.bin")):
    cells.update(json.load(gzip.open(path)))
relief = np.fromfile("public/relief.f32", dtype="<f4").reshape(676, 676)


# Reproduce the runtime undirected routing graph. Prefer a street with
# a continuous route to the Ring Road over a closer, isolated service road.
ks, paths, outline = json.load(gzip.open("public/map/index.bin"))
parent = {}


def root(a):
    while parent[a] != a:
        parent[a] = parent[parent[a]]
        a = parent[a]
    return a


links = []
for w, *p in paths:
    if not (3 <= w < 22):
        continue
    for i in range(2, len(p), 2):
        a, b = tuple(p[i - 2 : i]), tuple(p[i : i + 2])
        if a == b:
            continue
        parent.setdefault(a, a)
        parent.setdefault(b, b)
        parent[root(a)] = root(b)
        links.append((a, b))
sizes = Counter(root(p) for p in parent)

main = sizes.most_common(1)[0][0]
road_index = STRtree([LineString(pair) for pair in links])


def connected(x, z):
    idx = road_index.nearest(Point(x * 2, z * 2))
    return root(links[idx][0]) == main


def polygon(points):
    return Polygon(list(zip(points[::2], points[1::2])))


def cell_range(a, b):
    return range(math.floor((a - 240) / 240), math.floor((b + 240) / 240) + 1)


# Keep geometric tests in half metres, matching the packed data.
obstacles = []
for i in cell_range(xs[0], xs[-1]):
    for j in cell_range(zs[0], zs[-1]):
        if cell := cells.get(f"{i}_{j}"):
            roads, buildings, rivers, parks, _ = cell
            obstacles.extend(polygon(p) for p in buildings if len(p) >= 6)
            obstacles.extend(polygon(p[1:]) for p in parks if p[0] == 1 and len(p) >= 7)
            obstacles.extend(
                LineString([(a, b), (c, d)]).buffer(w) for w, a, b, c, d in rivers
            )
tree = STRtree(obstacles)


def clear(x, z, h):
    # Reserve a launch lane plus clearance for a dismounted player's vehicle.
    dx, dz = math.sin(h), -math.cos(h)
    a, b = x * 2, z * 2
    lane = LineString([(a - 4 * dx, b - 4 * dz), (a + 18 * dx, b + 18 * dz)])
    if tree.query(lane, predicate="dwithin", distance=4).size:
        return False
    return np.isfinite(relief[int((z + 12000) / 40), int((x + 11000) / 40)])


def start(tile, r, c):
    x0, x1 = xs[c : c + 2]
    z0, z1 = zs[r : r + 2]
    cx, cz = (x0 + x1) / 2, (z0 + z1) / 2
    options = []
    for k in edges["overlap"][tile]:
        if k not in cells:
            continue
        for w, a, b, u, v in cells[k][0]:
            if w < 3:
                continue
            x, z = (a + u) / 4, (b + v) / 4
            if not (x0 + 15 < x < x1 - 15 and z0 + 15 < z < z1 - 15):
                continue
            h = math.atan2(u - a, b - v)
            score = (
                math.hypot(cx - x, cz - z)
                - min(16, w) * 7
                - min(23, math.hypot(u - a, v - b) / 2)
            )
            options.append((score, x, z, h, w))
    isolated = None
    for _, x, z, h, w in sorted(options):
        on_network = connected(x, z)
        if isolated and not on_network:
            continue
        for angle in [h, h + math.pi]:
            if clear(x, z, angle):
                if on_network:
                    return [x, z, round(angle, 6), w, True]
                isolated = [x, z, round(angle, 6), w, False]
                break
    if isolated:
        return isolated
    for i in range(240):
        a = i * 2.39996323
        x, z = round(cx + math.sqrt(i) * 9 * math.sin(a), 2), round(
            cz + math.sqrt(i) * 9 * math.cos(a), 2
        )
        for h in [0, math.pi / 2, math.pi, -math.pi / 2]:
            if clear(x, z, h):
                return [x, z, round(h, 6), 0, False]
    raise ValueError(tile)


tiles = []
for n, m in enumerate(records):
    r, c = divmod(n, 32)
    tile = m["tile"]
    assert tile == (
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[r] if r < 26 else "A" + chr(65 + r - 26)
    ) + str(c + 1).zfill(2)
    x, z, h, w, linked = start(tile, r, c)
    assert clear(x, z, h)
    names = list(
        dict.fromkeys(
            [
                s.strip()
                for s in m["landmarks"].split(" / ") + m["place"].split(";")
                if s.strip()
            ]
        )
    )
    tiles.append([x, z, h, w, " · ".join(names[:5]) or tile, linked])
print("Starts by road width (0 = open land)", Counter(t[3] for t in tiles), flush=True)
print("Reachable by road", sum(t[-1] for t in tiles))
Path("src/grid.json").write_text(
    json.dumps(
        dict(xs=xs, zs=zs, tiles=tiles), ensure_ascii=False, separators=(",", ":")
    )
    + "\n"
)

# Overlay local OSM footways on the undirected road network only while on foot.
# Retain paths tied to the main component, so isolated fragments cannot capture GPS.
walk = []
for k in sorted(cells):
    for w, x, z, u, v in cells[k][0]:
        if w != 2 or not (
            xs[0] - 500 < x / 2 < xs[-1] + 500 and zs[0] - 500 < z / 2 < zs[-1] + 500
        ):
            continue
        a, b = (x, z), (u, v)
        if a == b:
            continue
        parent.setdefault(a, a)
        parent.setdefault(b, b)
        parent[root(a)] = root(b)
        walk.append((a, b))
main = root(main)
useful = [[2, *a, *b] for a, b in walk if root(a) == main]
missing = [
    i
    for i, (x, z, h, w, names, linked) in enumerate(tiles)
    if w and not linked and not connected(x, z)
]
print("Walk links", len(useful), "unconnected roads after adding footpaths", missing)
assert not missing
Path("public/map/walk.bin").write_bytes(
    gzip.compress(json.dumps(useful, separators=(",", ":")).encode(), mtime=0)
)
