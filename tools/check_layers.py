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
