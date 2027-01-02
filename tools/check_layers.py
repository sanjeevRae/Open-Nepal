"""Check the shipped footprints, streaming keys, spawn clearances and relief."""

import gzip
import json
from pathlib import Path

import numpy as np
import shapely as geo


def read(name):
    with gzip.open(Path("public/map") / (name + ".bin")) as f:
        return json.load(f)


keys = set(read("index")[0])
extra = read("infill")
assert extra and set(extra).issubset(keys)
rings = []
for key, houses in extra.items():
    i, j = map(int, key.split("_"))
    for height, *points in houses:
        assert height in (31, 62, 92, 123)
        assert len(points) >= 6 and len(points) % 2 == 0
        ring = geo.Polygon(np.asarray(points).reshape(-1, 2) / 2)
        center = ring.centroid
        assert (center.x // 240, center.y // 240) == (i, j)
        rings.append(ring)
assert all(geo.is_valid(rings)) and min(geo.area(rings)) >= 25
tree = geo.STRtree(rings)
pairs = tree.query(rings, predicate="dwithin", distance=1.5)
assert np.all(pairs[0] == pairs[1]), "Overlapping supplementary buildings"

grid = json.loads(Path("src/grid.json").read_text())
starts = geo.points([row[:2] for row in grid["tiles"]])
closest = geo.distance(starts, np.take(rings, tree.nearest(starts)))
assert len(closest) == 1024 and min(closest) >= 11
print(len(rings), "added footprints in", len(extra), "cells")
print(
    len(starts),
    "starts, nearest new building at least",
    round(min(closest), 2),
    "m away",
)
dem = np.fromfile("public/relief.f32", dtype="<f4").reshape(676, 676) / 0.48 + 1300
assert np.isfinite(dem).all() and 700 < dem.min() < 1200 and 2400 < dem.max() < 3400
assert 1230 < dem[300, 275] < 1450, "Unexpected central Kathmandu elevation"
assert max(np.max(abs(np.diff(dem, axis=i))) for i in (0, 1)) < 75
print("Elevation range", round(dem.min()), "to", round(dem.max()), "m")

entrances = read("approaches")
for key, by_id in entrances.items():
    for index, (edge, x, z, half) in by_id.items():
        coords = extra[key][int(index)][1:]
        points = np.array(coords).reshape(-1, 2) / 2
        p = points[edge]
        q = points[(edge + 1) % len(points)]
        toward = np.array([x, z]) / 2 - (p + q) / 2
        assert 1.4 < np.linalg.norm(toward) < 17.5
        assert 0.95 < half / 10 < np.linalg.norm(q - p) * 0.5
        assert (q[0] - p[0]) * toward[1] - (q[1] - p[1]) * toward[0] > 0
print(sum(map(len, entrances.values())), "frontages face their selected lane")

# Temporal values are supplemental. They must never replace a height or
# floor count recorded by OSM, and must be keyed to existing lots.
estimates = read("estimates")
tags = read("tags")
assert estimates and set(estimates).issubset(keys)
totals = np.zeros(3, dtype=int)
for file in Path("public/map").glob("*_*.bin"):
    for cell, (_, houses, _, _, original) in read(file.stem).items():
        totals[2] += sum(
            bool(height or tags.get(cell, {}).get(str(i), 0) & 31)
            for i, height in enumerate(original)
        )
        if cell not in estimates:
            continue
        row = estimates[cell]
        assert len(row) == len(houses) + len(extra.get(cell, []))
        for i, height in enumerate(row):
            if not height:
                continue
            assert 25 <= height <= 800
            if i < len(houses):
                assert not original[i] and not (tags.get(cell, {}).get(str(i), 0) & 31)
            totals[int(i >= len(houses))] += 1
assert all(totals)
print("Height records for OSM, infill, and preserved heights or levels", totals)
with gzip.open("public/map/landcover.bin") as f:
    cover = np.frombuffer(f.read(), dtype=np.uint8).reshape(1350, 1350) >> 5
assert set(np.unique(cover)) == set(range(6))
with gzip.open("public/map/ridges.bin") as f:
    rgb = np.frombuffer(f.read(), dtype=np.uint8).reshape(1024, 1024, 3)
metres = rgb[:, :, 0].astype(int) * 256 + rgb[:, :, 1]
assert metres[:400].max() > 7000 and metres[650:].max() < 4000
assert abs(metres[687, 500] - dem[300, 275]) < 70
print(
    "Northern skyline peak",
    metres.max(),
    "m, urban, forest, crop, grass, bare, water",
    np.bincount(cover.ravel()),
)
