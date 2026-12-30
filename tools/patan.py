"""Fit original commercial frontage to the mapped street edges. Pass the cache from survey.py."""

import gzip, json, math, sys, collections
from pathlib import Path
from shapely import Point, LineString, Polygon, STRtree

ids = {232518482, 172126341, 120443316, 124188167, 164326803, 193292273, 411006327}
ways = {}
for line in gzip.open(sys.argv[1]):
    if int(line.split(b",", 1)[0][1:]) in ids:
        id, t, c = json.loads(line)
        if "highway" in t:
            ways[id] = c
assert len(ways) == len(ids)


def chain(*parts):
    out = []
    for k in parts:
        p = ways[abs(k)][:: 1 if k > 0 else -1]
        if k == 120443316:
            p = p[:7]
        if out:
            assert out[-1] == p[0]
        out.extend(p[1:] if out else p)
    return LineString(out)


paths = [
    chain(232518482, 172126341, 120443316),
    chain(-124188167),
    chain(193292273, 411006327),
    chain(164326803),
]
data = collections.defaultdict(
    lambda: {"shops": {}, "spans": [], "poles": [], "trees": []}
)


def key(x, z):
    return f"{math.floor(x/240)}_{math.floor(z/240)}"


lots = []
references = []
streets = []
pools = []
for a in range(-1, 2):
    for b in range(2, 4):
        for k, (roads, buildings, _, parks, *_) in json.load(
            gzip.open(f"public/map/{a}_{b}.bin")
        ).items():
            for ring in parks:
                if ring[0] == 1:
                    pools.append(
                        Polygon(
                            [(x / 2, z / 2) for x, z in zip(ring[1::2], ring[2::2])]
                        )
                    )
            for w, x, z, u, v in roads:
                if w >= 3:
                    streets.append(LineString([(x / 2, z / 2), (u / 2, v / 2)]))
            for i, p in enumerate(buildings):
                poly = Polygon(zip(p[::2], p[1::2]))
                if not poly.is_valid or poly.area < 5:
                    continue
                lots.append(Polygon([(x / 2, z / 2) for x, z in poly.exterior.coords]))
                references.append((k, i))
tree = STRtree(lots)
streetTree = STRtree(streets)
wet = STRtree(pools)
for j, lot in enumerate(lots):
    if lot.area < 10 or lot.area > 450:
        continue
    line = min(paths, key=lambda r: r.distance(lot))
    if line.distance(lot) > 7:
        continue
    k, i = references[j]
    best = 0
    for a, b in zip(lot.exterior.coords, list(lot.exterior.coords)[1:]):
        length = math.dist(a, b)
        if length < 3 or length > 22:
            continue
        x, z = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        m = Point(x, z)
        q = line.interpolate(line.project(m))
        d = q.distance(m)
        if d < 1.25 or d > 9:
            continue
        dx, dz = (b[0] - a[0]) / length, (b[1] - a[1]) / length
        cross = (dx * (q.y - z) - dz * (q.x - x)) / d
        if abs(cross) < 0.84:
            continue
        if cross < 0:
            dx, dz = -dx, -dz
        sight = LineString([(x - 0.09 * dz, z + 0.09 * dx), q.coords[0]])
        if len(tree.query(sight, predicate="intersects")):
            continue
        score = abs(cross) * min(length, 9) / (d + 2)
        if score <= best:
            continue
        best = score
        data[k]["shops"][i] = [
            round(x, 2),
            round(z, 2),
            round(math.atan2(-dz, dx), 5),
            round(length, 2),
        ]
for j, line in enumerate(paths):
    prev = None
    for step in range(9, int(line.length), 23):
        p = line.interpolate(step)
        for offset in (0, 3, -3, 6, -6):
            pos = min(step + offset, line.length - 1)
            a = line.interpolate(pos - 1)
            b = line.interpolate(pos + 1)
            p = line.interpolate(pos)
            dx, dz = (b.x - a.x) / a.distance(b), (b.y - a.y) / a.distance(b)
            dist = [3.6, 2.18, 2.98, 2.65][j]
            if j == 3:
                dist *= -1
            x, z = p.x - dz * dist, p.y + dx * dist
            tip = Point(x, z)
            if (
                len(tree.query(tip, predicate="dwithin", distance=0.28))
                or len(wet.query(tip, predicate="dwithin", distance=0.18))
                or streets[streetTree.nearest(tip)].distance(tip) < 1.6
            ):
                continue
            if prev is not None and math.dist(prev, (x, z)) < 42:
                data[key(x, z)]["spans"].append([round(u, 2) for u in (*prev, x, z)])
            data[key(x, z)]["poles"].append(
                [round(x, 2), round(z, 2), round(math.atan2(p.y - z, p.x - x), 5)]
            )
            prev = x, z
            break
        if step % 3 == 0:
            x, z = p.x + dz * (dist + math.copysign(0.92, dist)), p.y - dx * (
                dist + math.copysign(0.92, dist)
            )
            t = Point(x, z)
            if (
                not len(tree.query(t, predicate="dwithin", distance=1.1))
                and not len(wet.query(t, predicate="dwithin", distance=0.5))
                and streets[streetTree.nearest(t)].distance(t) > 2.3
            ):
                data[key(x, z)]["trees"].append([round(x, 2), round(z, 2)])
print(
    [round(l.length) for l in paths],
    {
        kind: sum(len(q[kind]) for q in data.values())
        for kind in ("shops", "poles", "spans", "trees")
    },
)
Path("src/patan.json").write_text(
    json.dumps(dict(sorted(data.items())), separators=(",", ":")) + "\n"
)
