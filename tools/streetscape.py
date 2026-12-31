"""Read the two private street-view ZIPs and derive district and lot attributes.
Run from the repository with Python, Pillow, NumPy and Shapely 2.
python tools/streetscape.py account1.zip account2.zip
No image samples or coordinates from the game screenshots are baked into textures.
"""

import gzip, json, sys, zipfile
from collections import Counter, defaultdict
from functools import lru_cache
from math import floor, hypot
from pathlib import Path
from PIL import Image
import numpy as np
from shapely import LineString, Point, Polygon, STRtree

grid = json.loads(Path("src/grid.json").read_text())
skip = {"H11", "C05", "G07", "H09", "H12", "I09"}


def measure(stream):
    im = Image.open(stream)
    im.draft("RGB", (440, 216))
    a = np.asarray(im, dtype=np.float32)
    h, w = a.shape[:2]

    # Keep street signs, sky, avatar, map, arrival card and touch HUD out of
    # the road sample. Reject bright specular and nearly black pixels.
    def sides(lo, hi, left, right):
        return np.concatenate(
            [
                a[int(lo * h) : int(hi * h), int(left * w) : int(right * w)],
                a[
                    int(lo * h) : int(hi * h),
                    int((1 - right) * w) : int((1 - left) * w),
                ],
            ],
            axis=0,
        )

    upper = sides(0.205, 0.525, 0.03, 0.32)
    lower = sides(0.685, 0.844, 0.272, 0.406)
    gray = upper.mean(axis=2)
    r, g, b = upper.reshape(-1, 3).T
    keep = (
        (gray.ravel() > 53)
        & (gray.ravel() < 218)
        & (g < r + 9)
        & (g < b + 18)
        & (b < r + 32)
    )
    # Candidate sunlit plaster colours, normalised so a photograph's
    # exposure or time of day cannot overwrite the scene lighting.
    walls = upper.reshape(-1, 3)[keep]
    if len(walls) < 40:
        walls = np.array([[182, 163, 151]], dtype=float)
    chroma = walls / np.maximum(1, walls.max(axis=1, keepdims=True))
    cool = chroma[:, 2] - chroma[:, 0]

    def paint(k):
        group = chroma[np.argsort(cool)]
        v = np.median(
            group[int(len(group) * k) : max(1, int(len(group) * (k + 0.26)))], axis=0
        )
        return "#%02x%02x%02x" % tuple(np.rint((0.12 + 0.88 * v) * 239).astype(int))

    # Vertical edges in the building band signal denser street furniture.
    density = np.mean(abs(np.diff(gray, axis=1)) > 19)
    ground = lower.mean(axis=2)
    mask = (ground > 39) & (ground < 207) & (np.ptp(lower, axis=2) < 58)
    road = lower[mask]
    warm = np.median(road[:, 0] - road[:, 2]) if len(road) > 32 else 7
    edge = abs(np.diff(ground, axis=1))
    bounded = mask[:, 1:] & mask[:, :-1]
    relief = np.mean(edge[bounded] > 9) if bounded.sum() > 60 else 0.08
    # Additional samples from the two near sidewalls. Use coherent colour
    # fields only, rejecting sky, vegetation, lettering and deep shadow.
    street = sides(0.275, 0.545, 0.036, 0.239)
    spread = np.ptp(street, axis=2)
    light = street.mean(axis=2)
    calm = np.abs(np.diff(light, axis=1, prepend=light[:, :1])) < 8
    pigment = street[
        (spread > 19)
        & (spread < 100)
        & (light > 62)
        & (light < 206)
        & calm
        & (street[:, :, 2] < street[:, :, 0] + 18)
        & (street[:, :, 1] < street[:, :, 0] + 7)
    ]
    if len(pigment) < 26:
        pigment = walls
    hue = np.median(pigment / pigment.max(axis=1, keepdims=True), axis=0)
    accent = "#%02x%02x%02x" % tuple(np.rint((0.08 + 0.92 * hue) * 218).astype(int))
    # Look for repeated short seams in the roadway, away from the rider.
    # Use horizontal and vertical contrast so road paint alone scores low.
    grey = lower.mean(axis=2)
    cross = abs(np.diff(grey, axis=0))
    rows = mask[1:] & mask[:-1]
    cross_relief = np.mean(cross[rows] > 8) if rows.sum() > 60 else 0
    joints = int(np.clip(np.sqrt(cross_relief * relief) * 310, 0, 100))
    # Green coverage on the walls drives hanging planters and balcony vines.
    r, g, b = street.transpose(2, 0, 1)
    garden = int(np.clip(np.mean((g > r + 5) & (g > b + 13) & (g > 43)) * 780, 0, 100))
    return [
        paint(0.09),
        paint(0.64),
        int(np.clip(density * 540, 0, 100)),
        int(np.clip(warm * 3, 0, 100)),
        int(np.clip(relief * 240, 0, 100)),
        accent,
        joints,
        garden,
    ]


def profiles(paths):
    result = {}
    for f in paths:
        n = 0
        with zipfile.ZipFile(f) as archive:
            for name in sorted(archive.namelist()):
                if not name.endswith("/screenshot.jpg"):
                    continue
                tile = name.split("/")[-2]
                if tile in skip:
                    continue
                index = 32 * (ord(tile[0]) - 65) + int(tile[1:]) - 1
                assert index not in result
                with archive.open(name) as stream:
                    result[index] = measure(stream)
                n += 1
        print(Path(f).name, n, flush=True)
    assert len(result) == 305
    return result


def read(key):
    with gzip.open("public/map/" + key + ".bin") as f:
        return json.load(f)


@lru_cache(15)
def pack(i, j):
    name = f"{i}_{j}"
    return read(name) if Path("public/map/" + name + ".bin").is_file() else {}


def chunk(i, j):
    return pack(i // 4, j // 4).get(f"{i}_{j}", [[], []])


profiles_by_id = profiles(sys.argv[1:])
for k in ["K11", "K12", "B25", "P15", "P23", "N15", "P24", "Q12", "Q14", "P27"]:
    print(k, profiles_by_id[(ord(k[0]) - 65) * 32 + int(k[1:]) - 1])
print(
    np.percentile(
        [v[2:5] + v[6:] for v in profiles_by_id.values()], [10, 50, 90], axis=0
    ),
    flush=True,
)
detail = read("detail")[0]
_, previous = read("frontages")
# Use the real street graph. Include a one-cell apron so terminal paving and
# the chosen front of a house agree even when roads cross a streaming seam.
areas = defaultdict(list)
for k, tile in enumerate(grid["tiles"]):
    if k not in profiles_by_id:
        continue
    x, z = tile[:2]
    for i in range(floor((x - 220) / 240), floor((x + 220) / 240) + 1):
        for j in range(floor((z - 220) / 240), floor((z + 220) / 240) + 1):
            areas[i, j].append((x, z))
for k in previous:
    areas[tuple(map(int, k.split("_")))]


@lru_cache(96)
def way_data(i, j):
    out = []
    tags = detail.get(f"{i}_{j}", [{}])[0]
    for ix, (w, a, b, c, d) in enumerate(chunk(i, j)[0]):
        width, _, _, _, bridge, _ = tags.get(str(ix), [0] * 6)
        if (a, b) == (c, d):
            continue
        out.append(
            (LineString([(a / 2, b / 2), (c / 2, d / 2)]), width / 10 or w, bridge, ix)
        )
    return out


def build(i, j, centres):
    key = f"{i}_{j}"
    roads = [
        road
        for u in range(i - 1, i + 2)
        for v in range(j - 1, j + 2)
        for road in way_data(u, v)
    ]
    if not roads:
        return None
    tree = STRtree([r[0] for r in roads])
    ends = Counter(p for line, _, _, _ in roads for p in line.coords)
    tips = []
    for line, w, bridge, ix in way_data(i, j):
        if bridge or w > 7 or w < 2.5 or line.length < 4:
            continue
        for side, p in enumerate(line.coords):
            if (
                ends[p] == 1
                and len(tree.query(Point(p), predicate="dwithin", distance=1)) == 1
            ):
                tips.append(ix * 2 + side)
    shops = previous.get(key, {}).get("shops", {})

    def nearest(x, z):
        if centres:
            return min(hypot(x - u, z - v) for u, v in centres)
        return 200

    candidates = []
    for idx, ring in enumerate(chunk(i, j)[1]):
        if len(ring) < 6 or str(idx) in shops:
            continue
        pts = [(a / 2, b / 2) for a, b in zip(ring[::2], ring[1::2])]
        x, z = map(lambda col: sum(col) / len(col), zip(*pts))
        dist = nearest(x, z)
        if dist > 230 and key not in previous:
            continue
        poly = Polygon(pts)
        if not poly.is_valid or poly.area < 20:
            continue
        data = detail.get(key, [{}, {}])[1].get(str(idx), [])
        if data and data[1] in (3, 4):
            continue
        # Score road-facing edges with at least a narrow public setback.
        best = None
        for edge, (a, b) in enumerate(zip(pts, pts[1:] + pts[:1])):
            dx, dz = b[0] - a[0], b[1] - a[1]
            length = hypot(dx, dz)
            if length < 4.6 or length > 28:
                continue
            mid = Point(a[0] + dx * 0.5, a[1] + dz * 0.5)
            line, w, bridge, _ = roads[tree.nearest(mid)]
            if bridge or w < 2.5:
                continue
            p = line.interpolate(line.project(mid))
            vx, vz = p.x - mid.x, p.y - mid.y
            gap = hypot(vx, vz) - w / 2
            if not 0.25 < gap < 6.8:
                continue
            if abs(dx * vx + dz * vz) > 0.48 * length * hypot(vx, vz):
                continue
            if (dx * vz - dz * vx > 0) == poly.exterior.is_ccw:
                continue
            rank = gap - 0.28 * length - 0.16 * w
            if best is None or rank < best[0]:
                best = (rank, edge, min(11, int((gap - 0.1) * 10)))
        if best:
            rank, edge, clear = best
            candidates.append((dist + 2 * rank, idx, [edge, clear]))
    faces = {idx: record for _, idx, record in sorted(candidates)[:18]}
    if faces or tips:
        return [faces, tips]


cells = {}
for (i, j), centres in sorted(areas.items()):
    data = build(i, j, centres)
    if data:
        cells[f"{i}_{j}"] = data
print(
    "cells",
    len(cells),
    "fronts",
    sum(len(a) for a, b in cells.values()),
    "terminal paving",
    sum(len(b) for a, b in cells.values()),
)
out = json.dumps([profiles_by_id, cells], separators=(",", ":")).encode()
Path("public/map/streetscape.bin").write_bytes(gzip.compress(out, mtime=0))
