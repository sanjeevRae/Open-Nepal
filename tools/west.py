"""Fit west Kathmandu street decoration to packed map edges and two OSM market boundaries.
Run with the gzip JSONL file made by tools/survey.py from the same Nepal PBF.
"""

import gzip, json, math, random, sys
from collections import defaultdict, Counter
from pathlib import Path
from shapely import Polygon, Point, LineString, STRtree
from math import atan2, hypot, cos, sin

rng = random.Random(401)
world = json.load(open("src/grid.json"))
detail = json.load(gzip.open("public/map/detail.bin"))[0]
ref = {
    153237891,
    176144630,
    24684520,
    231786213,
    231202419,
    233087384,
    44105702,
    172320843,
    180834395,
    332495815,
    27705591,
    184867815,
    338949915,
    84035029,
    177086221,
}
ways = {}
for line in gzip.open(sys.argv[1]):
    i = int(line.split(b",", 1)[0][1:])
    if i in ref:
        _, t, c = json.loads(line)
        ways[i] = (t, c)
assert ref == ways.keys(), ref - ways.keys()
market, fish = [Polygon(ways[k][1]) for k in (84035029, 177086221)]
stops = [
    ("Machha Pokhari", -1568, -3961, 1.55),
    ("Lekhnath Sadak", -1638, -3407, -0.26),
    ("Balaju", -1991.75, -3555.25, -1.9238),
    ("Banasthali", -2338, -2679.75, 1.062),
    ("Manjushri Marg", -3067, -1740.75, -2.25),
    ("Kimdol Chowk", -2988, -1431, 1.1),
    ("Museum Marg", -2704, -545.75, 1.88859),
    ("Tahachal Marg", -2347.25, -96, -1.333),
    ("Ganeshman Singh Road", -2353.75, 284.25, 1.2018),
    ("Kalimati Market", -2030, 71, 1.57),
]
paths = []
widths = []
ids = []
lots = []
lots_id = []
wet = []
for a in range(-5, 0):
    for b in range(-5, 2):
        for k, (streets, houses, rivers, parks, _) in json.load(
            gzip.open(f"public/map/{a}_{b}.bin")
        ).items():
            ii, jj = map(int, k.split("_"))
            if ii not in range(-17, -4) or jj not in range(-19, 4):
                continue
            for i, (w, x, z, u, v) in enumerate(streets):
                if (x, z) == (u, v):
                    continue
                dm = detail.get(k, [{}])[0].get(str(i), [0])[0]
                widths.append(dm / 10 if dm else w)
                ids.append((k, i, w))
                paths.append(LineString([(x / 2, z / 2), (u / 2, v / 2)]))
            for i, ring in enumerate(houses):
                poly = Polygon([(a / 2, b / 2) for a, b in zip(ring[::2], ring[1::2])])
                if poly.is_valid:
                    lots.append(poly)
                    lots_id.append((k, i))
            for ring in parks:
                if ring[0] == 1:
                    wet.append(
                        Polygon(
                            [(a / 2, b / 2) for a, b in zip(ring[1::2], ring[2::2])]
                        )
                    )
            for w, x, z, u, v in rivers:
                wet.append(LineString([(x / 2, z / 2), (u / 2, v / 2)]).buffer(w / 2))
roads = STRtree(paths)
water = STRtree(wet)
protected = [Point(t[:2]) for t in world["tiles"]]
anchors = []
for name, x, z, h in stops:
    p = Point(x, z)
    candidates = [
        i for i in roads.query(p, predicate="dwithin", distance=50) if ids[i][2] >= 3
    ]
    i = min(candidates, key=lambda i: p.distance(paths[i]))
    l = paths[i]
    q = l.interpolate(l.project(p))
    a, b = l.coords
    angle = atan2(b[0] - a[0], a[1] - b[1])
    if cos(angle - h) < 0:
        angle += math.pi
    x, z = q.x, q.y
    anchors.append([name, round(x, 2), round(z, 2), round(angle, 5)])
    protected.append(q)
print(anchors, flush=True)
guard = STRtree(protected)
zone = LineString([s[1:3] for s in anchors]).buffer(165)
routes = [LineString(v[1]) for i, v in ways.items() if i not in (84035029, 177086221)]
axis = STRtree(routes)


def key(x, z):
    return f"{math.floor(x/240)}_{math.floor(z/240)}"


def record(x, z):
    return data[key(x, z)]


data = defaultdict(lambda: defaultdict(list))


def out(*vals):
    return [round(float(v), 4) for v in vals]


# Three conflicts confirmed by sampling each routed line every 50 cm.
# Maintain the road and set the frontage back to the carriageway edge.
# Keep the same lot index, surveyed attributes and collider as its mesh.
for k, ix, adjacent in [
    ("-7_-17", 122, [35, 36]),
    ("-11_-11", 43, [33, 34]),
    ("-12_-2", 27, [8]),
]:
    j = lots_id.index((k, ix))
    parcel = lots[j]
    for wi in adjacent:
        i = next(i for i, id_ in enumerate(ids) if id_[:2] == (k, wi))
        parcel = parcel.difference(paths[i].buffer(widths[i] / 2 + 0.06, quad_segs=3))
    parcel = parcel.simplify(0.12)
    assert parcel.geom_type == "Polygon" and parcel.area > lots[j].area * 0.5
    data[k].setdefault("setbacks", {})[str(ix)] = out(
        *(a for p in list(parcel.exterior.coords)[:-1] for a in p)
    )
    lots[j] = parcel
bld = STRtree(lots)


def free(p, r):
    if (
        guard.query(p, predicate="dwithin", distance=r + 6).size
        or bld.query(p, predicate="dwithin", distance=r + 0.24).size
        or water.query(p, predicate="dwithin", distance=r + 0.2).size
    ):
        return False
    return all(
        p.distance(paths[i]) > widths[i] / 2 + r + 0.06
        for i in roads.query(p, predicate="dwithin", distance=r + 12)
    )


sel = []
for i, l in enumerate(paths):
    k, ix, w = ids[i]
    m = l.interpolate(0.5, normalized=True)
    if w < 3 or not (-3700 < m.x < -1340 and -4180 < m.y < 535):
        continue
    if (
        hypot(m.x + 2919, m.y + 1654) < 130
        or hypot(m.x + 3531, m.y + 1779) < 93
        or hypot(m.x + 3660, m.y + 1176) < 280
    ):
        continue
    named = axis.query(m, predicate="dwithin", distance=0.6).size
    if not named and not (w >= 7 and zone.contains(m)):
        continue
    if w == 16 and not zone.contains(m):
        continue
    if w >= 5 and 4.8 <= widths[i] <= 18:
        data[k]["street"].append(ix)
        # Break both pavements at intersecting roads, including T junctions
        # where a packed edge continues through a node on the opposite side.
        openings = []
        start, end = l.coords
        dx, dz = ((end[j] - start[j]) / l.length for j in [0, 1])
        for side in [-1, 1]:
            dist = side * (widths[i] / 2 + 0.6)
            edge = LineString([(x - dz * dist, z + dx * dist) for x, z in l.coords])
            exposed = edge
            for other in roads.query(edge, predicate="dwithin", distance=12):
                if i == other or ids[other][2] < 3:
                    continue
                first, last = paths[other].coords
                along = (
                    abs((last[0] - first[0]) * dx + (last[1] - first[1]) * dz)
                    / paths[other].length
                )
                if along > 0.91:
                    continue
                exposed = exposed.difference(
                    paths[other].buffer(widths[other] / 2 + 0.48, quad_segs=3)
                )
            spans = [exposed] if exposed.geom_type == "LineString" else exposed.geoms
            for piece in spans:
                if piece.length < 0.38:
                    continue
                bounds = sorted(edge.project(Point(piece.coords[t])) for t in [0, -1])
                openings.append([side, *out(*bounds)])
        data[k].setdefault("pavement", {})[str(ix)] = openings
    sel.append(i)
fronts = STRtree([paths[i] for i in sel])
for j, lot in enumerate(lots):
    if (
        not 14 < lot.area < 630
        or not fronts.query(lot, predicate="dwithin", distance=15).size
    ):
        continue
    k, ix = lots_id[j]
    best = 0
    edge = None
    for a, b in zip(lot.exterior.coords, list(lot.exterior.coords)[1:]):
        span = math.dist(a, b)
        if not 3.2 < span < 22:
            continue
        x, z = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        p = Point(x, z)
        i = sel[fronts.nearest(p)]
        l = paths[i]
        d = p.distance(l)
        if not widths[i] / 2 + 0.5 < d < widths[i] / 2 + 8:
            continue
        q = l.interpolate(l.project(p))
        dx, dz = (b[0] - a[0]) / span, (b[1] - a[1]) / span
        dot = (dx * (q.y - z) - dz * (q.x - x)) / d
        if abs(dot) < 0.78:
            continue
        if dot < 0:
            dx, dz = -dx, -dz
        ray = LineString([(x - dz * 0.15, z + dx * 0.15), q.coords[0]])
        if bld.query(ray, predicate="intersects").size:
            continue
        rank = abs(dot) * min(span, 9) / (d + 1)
        if rank > best:
            best = rank
            edge = [
                ix,
                *out(
                    x,
                    z,
                    atan2(-dz, dx),
                    span,
                    min(1.35, max(0.38, d - widths[i] / 2 - 0.2)),
                ),
            ]
    if edge:
        data[k]["shops"].append(edge)
# Clearance-tested sidewalk objects. Each sample keeps the same road normal through bends.
placed = defaultdict(list)


def place(p, r):
    if not free(p, r):
        return False
    a, b = math.floor(p.x / 6), math.floor(p.y / 6)
    for i in range(a - 1, a + 2):
        for j in range(b - 1, b + 2):
            if any(
                (x - p.x) ** 2 + (z - p.y) ** 2 < (r + q + 0.6) ** 2
                for x, z, q in placed.get((i, j), ())
            ):
                return False
    placed[a, b].append((p.x, p.y, r))
    return True


for l in routes:
    prev = None
    for s in range(4, int(l.length) - 3, 9):
        m = l.interpolate(s)
        i = roads.nearest(m)
        if paths[i].distance(m) > 1 or i not in sel:
            prev = None
            continue
        a, b = l.interpolate(s - 2), l.interpolate(s + 2)
        h = atan2(a.y - b.y, b.x - a.x)

        def offset(d):
            return Point(m.x + sin(h) * d, m.y + cos(h) * d)

        side = 1 if s % 27 == 4 else -1
        if side == 1:
            for off in (1.32, 0.86, 1.98):
                p = offset(widths[i] / 2 + off)
                if place(p, 0.18):
                    record(p.x, p.y)["poles"].append(out(p.x, p.y, h))
                    if (
                        prev
                        and 9 < prev.distance(p) < 49
                        and not bld.query(
                            LineString([prev, p]), predicate="intersects"
                        ).size
                    ):
                        record(p.x, p.y)["wires"].append(out(prev.x, prev.y, p.x, p.y))
                    prev = p
                    break
        else:
            p = offset(-widths[i] / 2 - 1.95)
            if s % 27 == 13 and place(p, 0.8):
                record(p.x, p.y)["trees"].append(out(p.x, p.y))
            elif rng.random() < 0.61:
                p = offset(-widths[i] / 2 - 1.46)
                if place(p, 1.06):
                    record(p.x, p.y)["scooters"].append(
                        out(p.x, p.y, h + rng.uniform(-0.5, 0.5))
                    )
        if widths[i] >= 6:
            p = offset(side * (widths[i] / 2 + 0.35))
            segment = LineString(
                [
                    (p.x - cos(h) * 2.2, p.y + sin(h) * 2.2),
                    (p.x + cos(h) * 2.2, p.y - sin(h) * 2.2),
                ]
            )
            if free(segment, 0.12) and all(
                segment.distance(Point(x, z)) > q + 0.12
                for x, z, q in placed.get(
                    (math.floor(p.x / 6), math.floor(p.y / 6)), ()
                )
            ):
                record(p.x, p.y)["rails"].append(out(p.x, p.y, h))
# Market rows respect the two mapped perimeters, service roads and existing office.
for area in [market, fish]:
    for i in roads.query(area, predicate="intersects"):
        l = paths[i]
        if ids[i][2] < 3:
            continue
        a, b = l.coords
        h = atan2(a[1] - b[1], b[0] - a[0])
        for side in [-1, 1]:
            for step in range(2, int(l.length), 5):
                m = l.interpolate(step)
                x = m.x + sin(h) * side * (widths[i] / 2 + 2.14)
                z = m.y + cos(h) * side * (widths[i] / 2 + 2.14)
                p = Point(x, z)
                if not area.contains(p.buffer(2.23)) or not place(p, 1.95):
                    continue
                typ = "carts" if rng.random() < 0.36 else "stalls"
                record(x, z)[typ].append(out(x, z, h + (math.pi if side > 0 else 0)))
for k, v in data.items():
    if v.get("shops"):
        v["shops"] = {str(i): p for i, *p in v["shops"]}
print(
    len(data),
    Counter(
        {
            typ: sum(len(c.get(typ, [])) for c in data.values())
            for typ in set().union(*(v.keys() for v in data.values()))
        }
    ),
)
print(
    "markets",
    [
        (k, len(d.get("stalls", [])), len(d.get("carts", [])))
        for k, d in data.items()
        if "stalls" in d or "carts" in d
    ],
)
Path("src/west.json").write_text(
    json.dumps({"stops": anchors, "cells": data}, separators=(",", ":")) + "\n"
)
