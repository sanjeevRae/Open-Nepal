"""Connect Open Buildings facades to nearby OSM lanes with illustrative paving.

Run after open_buildings.py. All geometry tests use the source half-metre grid.
Store just the facade index, two road-edge coordinates and the path half-width.
"""

from collections import defaultdict
import gzip
import json

import numpy as np
import shapely as geo

from open_buildings import read, root, polygon

survey, _ = read("detail")
infill = read("infill")
footprints, streets, rivers, widths = [], [], [], []
for path in sorted(root.glob("*_*.bin")):
    for key, (roads, houses, water, parks, _) in read(path.stem).items():
        footprints.extend(polygon(p) for p in houses if len(p) >= 6)
        footprints.extend(polygon(p[1:]) for p in parks if len(p) >= 7)
        rivers.extend([(x, z), (a, b)] for _, x, z, a, b in water)
        attrs = survey.get(key, [{}])[0]
        for j, (w, x, z, a, b) in enumerate(roads):
            dm, _, _, _, bridge, *_ = attrs.get(str(j), [0] * 5)
            if bridge or w < 2 or (x == a and z == b):
                continue
            streets.append([(x, z), (a, b)])
            widths.append(dm / 10 or w)

sites = []
for k, rows in infill.items():
    for n, (_, *outline) in enumerate(rows):
        sites.append((k, n, len(footprints), outline))
        footprints.append(polygon(outline))

walls = geo.STRtree(footprints)
streams = geo.STRtree(geo.linestrings(rivers))
lines = geo.linestrings(streets)
centers = geo.centroid([footprints[idx] for _, _, idx, _ in sites])
matches = geo.STRtree(lines).nearest(centers)
output = defaultdict(dict)
paths = []
path_index = []
for (k, n, idx, outline), i in zip(sites, matches):
    (x, z), (u, v) = streets[i]
    dx, dz = u - x, v - z
    length2 = dx * dx + dz * dz
    best = 1e9
    front = None
    for e in range(0, len(outline), 2):
        px, pz = outline[e : e + 2]
        qx, qz = outline[(e + 2) % len(outline)], outline[(e + 3) % len(outline)]
        a, b = (qx + px) / 2, (qz + pz) / 2
        w = np.hypot(qx - px, qz - pz)
        if w < 6:
            continue
        t = min(1, max(0, ((a - x) * dx + (b - z) * dz) / length2))
        rx, rz = x + t * dx - a, z + t * dz - b
        d = np.hypot(rx, rz)
        if not d:
            continue
        # Shapely precision reduction outputs clockwise outer rings.
        facing = ((pz - qz) * rx + (qx - px) * rz) / (w * d)
        gap = d - widths[i]
        if facing < 0.63 or not 4 <= gap <= 33:
            continue
        score = gap + 12 * (1 - facing) - min(w, 21) * 0.12
        if score >= best:
            continue
        best = score
        end = (round(a + rx * (gap + 0.4) / d), round(b + rz * (gap + 0.4) / d))
        span = min(w * 0.42, 2.2 + widths[i] * 0.29)
        front = ([e // 2, *end, round(span * 5)], [(a, b), end], span)
    if front:
        data, path, span = front
        paths.append(path)
        path_index.append((idx, k, n, data, span))
# Omit paths which cross another house, a mapped open space, a river
# or a higher-priority path. Buildings without a clear approach stay intact.
links = geo.linestrings(paths)
reject = set(streams.query(links, predicate="dwithin", distance=25)[0])
for i, j in walls.query(
    links, predicate="dwithin", distance=[t[-1] for t in path_index]
).T:
    if j != path_index[i][0]:
        reject.add(i)
taken = set()
neighbors = geo.STRtree(links)
for i, (idx, k, n, data, span) in enumerate(path_index):
    if i in reject or i in taken:
        continue
    output[k][n] = data
    taken.update(neighbors.query(links[i], predicate="dwithin", distance=span * 2))
payload = json.dumps(output, separators=(",", ":"), sort_keys=True).encode()
(root / "approaches.bin").write_bytes(gzip.compress(payload, mtime=0))
print(sum(map(len, output.values())), "paved approaches in", len(output), "cells")
