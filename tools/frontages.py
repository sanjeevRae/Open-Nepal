"""Generate street detailing from the three private screenshot archives and the packed OSM survey.
Usage from repo root: python tools/frontages.py account1.zip account2.zip account3.zip
Requires numpy, Pillow, shapely 2. No source images are distributed.
"""

import gzip, json, math, re, sys
from pathlib import Path
from itertools import pairwise
from collections import defaultdict, Counter
from functools import lru_cache
from math import hypot, atan2, floor
import numpy as np
from street_refs import SOUTH, read_samples
from PIL import Image
from shapely import Point, Polygon, LineString, STRtree

grid = json.load(open("src/grid.json"))
west = json.load(open("src/west.json"))
patan = json.load(open("src/patan.json"))
survey = json.load(gzip.open("public/map/detail.bin"))[0]


def sample(stream):
    im = Image.open(stream)
    im.draft("RGB", (320, 160))
    pix = np.asarray(im, dtype=np.int16)
    h, w = pix.shape[:2]
    # Street walls, trees and shop bands on either side, excluding road, rider and HUD.
    side = np.r_[
        pix[int(h * 0.23) : int(h * 0.62), int(w * 0.035) : int(w * 0.31)],
        pix[int(h * 0.23) : int(h * 0.62), int(w * 0.69) : int(w * 0.965)],
    ]
    r, g, b = side.reshape(-1, 3).T
    warm = (r > g + 17) & (r > b + 21) & (r > 64)
    leaf = (g > b + 9) & (g >= r - 4) & (g > 43)
    pale = (r > 145) & (abs(r - g) < 26) & (abs(g - b) < 32)
    return [
        min(100, round(float(mask.mean()) * scale))
        for mask, scale in zip([warm, leaf, pale], [220, 530, 320])
    ]


photos = read_samples(sys.argv[1:], grid, sample)
# Smooth across a single missing tile only. Do not extrapolate to distant towns.
tones = dict(photos)
for index in range(1024):
    row, col = divmod(index, 32)
    near = [
        v for i, v in photos.items() if max(abs(row - i // 32), abs(col - i % 32)) <= 1
    ]
    if index not in tones and len(near) >= 2:
        tones[index] = [round(sum(s) / len(s)) for s in zip(*near)]


def anchors(path, start):
    text = Path("src/" + path + ".ts").read_text().split(start, 1)[1].split("];", 1)[0]
    for x, z in re.findall(r'\["[^"]+", ([-\d.]+), ([-\d.]+)', text):
        yield float(x), float(z)


old = [
    *anchors("world", "export const places:"),
    *anchors("valley", "export const sites:"),
    *anchors("patan", "export const lanes:"),
    (-3530.6, -1779.3),
]
old.extend((p["x"], p["z"]) for p in json.load(open("src/sites.json")))
old.extend(s[1:3] for s in west["stops"])
starts = [Point(t[:2]) for t in grid["tiles"]]
protected = STRtree(starts + [Point(p) for p in old])
# Center extra geometry around playable approaches and destinations, not whole grid extents.
areas = defaultdict(list)


def add(x, z, rad, green, south=False):
    for i in range(floor((x - rad) / 240), floor((x + rad) / 240) + 1):
        for j in range(floor((z - rad) / 240), floor((z + rad) / 240) + 1):
            if (
                hypot(
                    max(abs(x - 240 * i - 120) - 120, 0),
                    max(abs(z - 240 * j - 120) - 120, 0),
                )
                <= rad
            ):
                areas[i, j].append((x, z, rad, green, south))


for index, (_, green, _) in photos.items():
    add(*grid["tiles"][index][:2], 145, green, index >= SOUTH)
# The south also has starts without a usable view. Fit kerbs and shops
# to mapped roads there without inventing an image sample.
for index in range(SOUTH, len(starts)):
    if index not in photos:
        add(*grid["tiles"][index][:2], 145, 25, True)
for x, z in old:
    add(x, z, 235, 25)


@lru_cache(16)
def chunk(a, b):
    file = Path(f"public/map/{a}_{b}.bin")
    return json.load(gzip.open(file)) if file.exists() else {}


@lru_cache(64)
def cell(i, j):
    k = f"{i}_{j}"
    streets, houses, rivers, parks, _ = chunk(i // 4, j // 4).get(k, [[]] * 5)
    ways, props, *_ = survey.get(k, [{}, {}])
    roads = []
    lots = []
    wet = []
    for ix, (w, x, z, u, v) in enumerate(streets):
        if (x, z) == (u, v):
            continue
        dm, surface, _, side, bridge, _ = ways.get(str(ix), [0] * 6)
        line = LineString([(x / 2, z / 2), (u / 2, v / 2)])
        roads.append((line, dm / 10 or w, ix, bridge, surface, side, w))

    def polygon(ring):
        return Polygon([(a / 2, b / 2) for a, b in zip(ring[::2], ring[1::2])])

    for ix, ring in enumerate(houses):
        if len(ring) < 6:
            continue
        poly = polygon(ring)
        if poly.is_valid:
            lots.append((poly, ix, props.get(str(ix), [0, 0])[1]))
    for ring in parks:
        if ring[0] == 1 and len(ring) >= 7:
            wet.append(polygon(ring[1:]))
    for w, x, z, u, v in rivers:
        wet.append(LineString([(x / 2, z / 2), (u / 2, v / 2)]).buffer(w / 2))
    return roads, lots, wet


def out(*nums):
    return [round(x, 3) for x in nums]


def generate(i, j):
    k = f"{i}_{j}"
    if k in west["cells"] or k in patan:
        return {}
    streets, houses, _ = cell(i, j)
    if not streets:
        return {}
    paths = []
    widths = []
    obstacles = []
    for a in range(i - 1, i + 2):
        for b in range(j - 1, j + 2):
            rs, lots, wet = cell(a, b)
            for line, w, *_ in rs:
                paths.append(line)
                widths.append(w)
            obstacles.extend(l[0] for l in lots)
            obstacles.extend(wet)
    roads = STRtree(paths)
    buildings = STRtree(obstacles)

    def nearby(x, z):
        # Keep the earlier shop and street budgets stable where the expansion
        # overlaps an existing district or landmark approach.
        return min(
            ((distance > 0, south), distance, green)
            for X, Z, radius, green, south in areas[i, j]
            for distance in [hypot(x - X, z - Z) - radius]
        )

    def allowed(x, z):
        return (
            hypot(x + 3658, z + 1175) > 260
            and hypot(x + 2919, z + 1654) > 147
            and hypot(x + 3531, z + 1779) > 55
            and hypot(x - 4138, z + 2380) > 62
        )

    result = defaultdict(list)
    selected = []
    for line, w, ix, bridge, surface, side, roadclass in streets:
        x, z = line.interpolate(0.5, normalized=True).coords[0]
        priority, distance, green = nearby(x, z)
        if bridge or w < 3 or line.length < 4 or not allowed(x, z) or distance > 0:
            continue
        selected.append(
            (
                (priority, distance - min(w, 12) * 4),
                ix,
                line,
                w,
                green,
                side,
                surface,
                roadclass,
            )
        )
    placed = []

    def place(p, r):
        if (
            protected.query(p, predicate="dwithin", distance=r + 8).size
            or buildings.query(p, predicate="dwithin", distance=r + 0.25).size
        ):
            return False
        if any(
            p.distance(paths[t]) < widths[t] / 2 + r + 0.16
            for t in roads.query(p, predicate="dwithin", distance=r + 14)
        ):
            return False
        if any(p.distance(q) < r + s + 1 for q, s in placed):
            return False
        placed.append((p, r))
        return True

    for _, ix, line, w, green, sidewalk, surface, roadclass in sorted(selected):
        if (
            w < 5
            or roadclass < 5
            or surface not in (0, 4)
            or len(result["street"]) >= 10
        ):
            continue
        (x, z), (u, v) = line.coords
        dx, dz = (u - x) / line.length, (v - z) / line.length
        spans = []
        for side in (-1, 1):
            if sidewalk and not (sidewalk & (1 if side < 0 else 2)):
                continue

            def offset(d, t):
                return Point(x + dx * t - side * dz * d, z + dz * t + side * dx * d)

            edge = LineString([offset(w / 2 + 0.6, t) for t in (0, line.length)])
            openedge = edge
            for t in roads.query(edge, predicate="dwithin", distance=13):
                (a, b), (c, d) = paths[t].coords
                if (
                    widths[t] < 2.5
                    or abs((c - a) * dx + (d - b) * dz) > 0.91 * paths[t].length
                ):
                    continue
                openedge = openedge.difference(
                    paths[t].buffer(widths[t] / 2 + 0.5, quad_segs=3)
                )
            for part in getattr(openedge, "geoms", [openedge]):
                if part.length < 0.55:
                    continue
                start, end = sorted(
                    edge.project(Point(part.coords[t])) for t in [0, -1]
                )
                spans.append([side, *out(start, end)])
                angle = atan2(-side * dz, side * dx)
                last = None
                for s in range(math.ceil(start) + 3, math.floor(end) - 2, 11):
                    if (ix + side) % 3 == 0 and len(result["rails"]) < 3:
                        p = offset(w / 2 + 0.46, s)
                        bar = LineString(
                            [offset(w / 2 + 0.46, s + t) for t in (-2.25, 2.25)]
                        )
                        if place(bar, 0.12):
                            result["rails"].append(out(p.x, p.y, angle))
                    if (s + ix) % 2 == 0 and len(result["poles"]) < 4:
                        p = offset(w / 2 + 0.87, s)
                        if place(p, 0.22):
                            result["poles"].append(out(p.x, p.y, angle))
                            if last and last.distance(p) < 33:
                                result["wires"].append(out(last.x, last.y, p.x, p.y))
                            last = p
                    if len(result["trees"]) < 1 + min(4, green // 12):
                        p = offset(w / 2 + 2.15, s + 2)
                        if place(p, 0.71):
                            result["trees"].append(out(p.x, p.y))
                    if len(result["scooters"]) < 2 and (s + ix) % 4 == 0:
                        p = offset(w / 2 + 1.37, s)
                        if place(p, 1):
                            result["scooters"].append(out(p.x, p.y, angle - 0.16))
        if spans:
            result["street"].append(ix)
            result.setdefault("pavement", {})[ix] = spans
    candidates = []
    for lot, ix, use in houses:
        if use not in (0, 2) or not 14 < lot.area < 570:
            continue
        x, z = lot.centroid.coords[0]
        priority, distance, _ = nearby(x, z)
        if distance > 0 or not allowed(x, z):
            continue
        closest = roads.nearest(lot)
        if lot.distance(paths[closest]) > widths[closest] / 2 + 8:
            continue
        for a, b in pairwise(lot.exterior.coords):
            span = math.dist(a, b)
            if not 3.6 < span < 16:
                continue
            x, z = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
            p = Point(x, z)
            t = roads.nearest(p)
            l = paths[t]
            d = p.distance(l)
            gap = d - widths[t] / 2
            if not 0.7 < gap < 7 or widths[t] < 3:
                continue
            q = l.interpolate(l.project(p))
            dx, dz = (b[0] - a[0]) / span, (b[1] - a[1]) / span
            dot = (dx * (q.y - z) - dz * (q.x - x)) / d
            if abs(dot) < 0.82:
                continue
            if dot < 0:
                dx, dz = -dx, -dz
            depth = min(1.27, gap - 0.26)
            ray = LineString([(x - dz * 0.16, z + dx * 0.16), q.coords[0]])
            if buildings.query(ray, predicate="intersects").size:
                continue
            score = distance + gap * 3 - min(widths[t], 12) * 5 - abs(dot) * span
            candidates.append(
                ((priority, score), ix, out(x, z, atan2(-dz, dx), span, depth))
            )
    for _, ix, edge in sorted(candidates):
        result.setdefault("shops", {}).setdefault(ix, edge)
        if len(result["shops"]) >= 8:
            break
    # The corner lot in front of AD20 projects into both surveyed road
    # segments. Reserve the lane and a 1.2 m footway, retaining its lot ID.
    if k == "4_19":
        lot = next(poly for poly, ix, _ in houses if ix == 53)
        fitted = lot
        for line, width, ix, *_ in streets:
            if ix in (57, 58):
                fitted = fitted.difference(line.buffer(width / 2 + 1.2))
        fitted = fitted.simplify(0.08)
        assert fitted.geom_type == "Polygon" and fitted.area > lot.area * 0.75
        result["setbacks"] = {
            53: out(*(v for xy in list(fitted.exterior.coords)[:-1] for v in xy))
        }
    return {k: v for k, v in result.items() if v}


cells = {}
counts = Counter()
for a, b in sorted(areas):
    props = generate(a, b)
    if props:
        cells[f"{a}_{b}"] = props
        counts.update({k: len(v) for k, v in props.items()})
print(len(old), "anchors", len(cells), "cells", len(tones), "tones", counts)
Path("public/map/frontages.bin").write_bytes(
    gzip.compress(json.dumps([tones, cells], separators=(",", ":")).encode(), mtime=0)
)
