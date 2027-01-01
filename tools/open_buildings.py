"""Compile supplementary Open Buildings v3 polygons without changing OSM IDs.

Run from the project root with Python, NumPy and Shapely 2. The input is a
39f_buildings.csv.gz download, or a regional CSV with the same column order.
Use Google Open Buildings v3 under ODbL. The output is part of the ODbL map.
"""

from collections import defaultdict, Counter
import csv
import gzip
import json
from pathlib import Path
import sys

import numpy as np
import shapely as geo

root = Path("public/map")


def read(name):
    with gzip.open(root / (name + ".bin")) as file:
        return json.load(file)


def polygon(points):
    return geo.Polygon(list(zip(points[::2], points[1::2])))


def candidates(source):
    # Google's 90% precision threshold for cell 39f is 0.789. Confidence
    # measures detection, not footprint accuracy or building height.
    with gzip.open(source, "rt") if source.suffix == ".gz" else source.open() as stream:
        for row in csv.reader(line for line in stream if line.startswith("27.")):
            lat, lon, area, confidence = map(float, row[:4])
            if not (27.562 <= lat <= 27.81 and 85.207 <= lon <= 85.484):
                continue
            if confidence >= 0.789 and 27 <= area <= 750:
                yield confidence, row[4]


def project(points):
    return (points - [85.32, 27.7]) * [197200, -221600]


def exclude(polygons, obstacles, gap):
    # Query in half metres, including areas in neighbouring streaming cells.
    index = geo.STRtree(obstacles)
    reject = np.zeros(len(polygons), dtype=bool)
    hits = index.query(polygons, predicate="dwithin", distance=gap)
    reject[hits[0]] = True
    return polygons[~reject]


def compile_map(source):
    rows = sorted(candidates(source), reverse=True)
    shapes = geo.from_wkt([wkt for _, wkt in rows], on_invalid="ignore")
    shapes = shapes[
        geo.is_valid(shapes)
        & (geo.get_type_id(shapes) == 3)
        & (geo.get_num_interior_rings(shapes) == 0)
    ]
    shapes = geo.simplify(geo.transform(shapes, project), 0.75)
    # Round vertices only. Keep centroids exact at streaming cell boundaries.
    shapes = geo.set_precision(geo.set_precision(shapes, 1), 0)
    bounds = geo.bounds(shapes)
    shapes = shapes[
        (geo.get_type_id(shapes) == 3)
        & (geo.area(shapes) >= 100)
        & (geo.get_num_coordinates(shapes) <= 20)
        & (geo.minimum_clearance(shapes) >= 2)
        & (bounds[:, 0] > -21000)
        & (bounds[:, 1] > -23000)
        & (bounds[:, 2] < 31000)
        & (bounds[:, 3] < 29000)
    ]
    print("Candidates", len(rows), "valid in bounds", len(shapes), flush=True)
    survey, _ = read("detail")
    buildings, open_space = [], []
    lines = defaultdict(list)
    known = set()
    for file in sorted(root.glob("*_*.bin")):
        for k, (roads, houses, rivers, parks, _) in read(file.stem).items():
            known.add(k)
            buildings.extend(polygon(r) for r in houses if len(r) >= 6)
            open_space.extend(polygon(r[1:]) for r in parks if len(r) >= 7)
            ways, _, squares, _ = survey.get(k, [{}, {}, [], []])
            open_space.extend(polygon(r[1:]) for r in squares if len(r) >= 7)
            for i, (w, x, z, X, Z) in enumerate(roads + rivers):
                measured = ways.get(str(i), [0])[0] / 10
                lines[max(w, measured)].append([(x, z), (X, Z)])
    # Include footways which have no corresponding road mesh.
    for width, *path in read("walk"):
        if len(path) >= 4:
            open_space.append(
                geo.LineString(list(zip(path[::2], path[1::2]))).buffer(width + 4)
            )
    for rings in json.load(open("src/commons.json")).values():
        open_space.extend(polygon(r) for r in rings if len(r) >= 6)
    for _, _, x, z, outline in read("campuses"):
        open_space.append(
            polygon(outline)
            if len(outline) >= 6
            else geo.Point(2 * x, 2 * z).buffer(18)
        )
    # Hand-authored walks, public plazas, flyovers and airport runway.
    clear = [
        (-3650, -1260, 235),
        (-2919, -1654, 181),
        (-3531, -1779, 55),
        (4142, -2376, 120),
        (2826, -1159, 95),
        (490, 2950, 115),
        (-1285, -450, 212),
        (-772, -60, 98),
        (-360, -724, 30),
        (1197, 3697, 99),
        (4398, 2826, 55),
        (10784, 3168, 68),
        (-590, -862, 70),
        (-570, -632, 40),
        (-496, 46, 45),
    ]
    for x, z, *_ in json.load(open("src/grid.json"))["tiles"]:
        clear.append((x, z, 11))
    for _, x, z, _ in json.load(open("src/local-streets.json")):
        clear.append((x, z, 5))
    for site in json.load(open("src/sites.json")):
        clear.append((site["x"], site["z"], max(site["w"], site["d"]) + 10))
    for x, z, w, name, b, h, m, *_ in read("places"):
        if (
            b in ("temple", "shrine", "stupa", "pagoda")
            or h == "monument"
            or m == "stupa"
        ):
            clear.append((x, z, max(12, w + 3)))
    open_space.extend(geo.Point(2 * x, 2 * z).buffer(2 * r) for x, z, r in clear)
    open_space.append(geo.LineString([(6960, 2460), (8760, -4640)]).buffer(550))
    shapes = exclude(shapes, buildings, 4)
    print("After excluding OSM buildings", len(shapes), flush=True)
    shapes = exclude(shapes, open_space, 3)
    del buildings, open_space
    # A road of width W metres has radius W in half-metre coordinates.
    for width, paths in lines.items():
        shapes = exclude(shapes, geo.linestrings(paths), width + 5)
    print("After rights of way, open space and landmarks", len(shapes), flush=True)

    # Greedy de-duplication in descending confidence order.
    idx = geo.STRtree(shapes)
    removed = set()
    output = defaultdict(list)
    for i, shape in enumerate(shapes):
        if i in removed:
            continue
        center = shape.centroid
        key = f"{int(center.x//480)}_{int(center.y//480)}"
        if key not in known:
            continue
        removed.update(idx.query(shape, predicate="dwithin", distance=3))
        # The Google polygons have no height. Infer one to four levels,
        # keeping the smallest outbuildings low. Do not alter tagged heights.
        area = shape.area / 4
        variation = abs(int(center.x) * 193 + int(center.y) * 71) % 5
        floors = (
            1
            if area < 42
            else (2 if area < 85 else 3) + (variation == 0) - (variation == 1)
        )
        coords = np.array(shape.exterior.coords[:-1], dtype=int)
        output[key].append([round(floors * 30.8), *coords.flatten().tolist()])
    payload = json.dumps(output, sort_keys=True, separators=(",", ":")).encode()
    (root / "infill.bin").write_bytes(gzip.compress(payload, mtime=0))
    counts = Counter({k: len(v) for k, v in output.items()})
    print(
        "Accepted",
        sum(counts.values()),
        "in",
        len(counts),
        "cells. Densest",
        counts.most_common(5),
    )


if __name__ == "__main__":
    compile_map(Path(sys.argv[1]))
