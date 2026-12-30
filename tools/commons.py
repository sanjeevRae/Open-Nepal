"""Clip mapped open grounds to the 240 m streaming grid. Run after pack.py."""

from collections import defaultdict
from pathlib import Path
import sys, math, gzip, json
import osmium
from shapely import Polygon, box

keys = set(json.load(gzip.open("public/map/index.bin"))[0])
grounds = defaultdict(list)
count = 0
source = (
    osmium.FileProcessor(sys.argv[1], osmium.osm.NODE | osmium.osm.WAY)
    .with_locations()
    .with_filter(osmium.filter.EntityFilter(osmium.osm.WAY))
    .with_filter(
        osmium.filter.TagFilter(
            ("leisure", "common"),
            ("landuse", "recreation_ground"),
            ("surface", "grass"),
        )
    )
)
for w in source:
    c = w.nodes
    if (
        len(c) < 4
        or not c[0].location.valid()
        or not w.is_closed()
        or not (85.21 < c[0].lon < 85.48 and 27.56 < c[0].lat < 27.81)
    ):
        continue
    t = w.tags
    if (
        t.get("building")
        or t.get("highway")
        or t.get("leisure") in ("park", "garden", "pitch", "golf_course")
        or t.get("landuse") in ("forest", "grass", "meadow", "farmland")
        or t.get("natural") in ("water", "wood", "grassland")
        or t.get("surface") in ("asphalt", "paved", "concrete")
    ):
        continue
    poly = Polygon(
        [
            ((n.lon - 85.32) * 98600, (27.7 - n.lat) * 110800)
            for n in c
            if n.location.valid()
        ]
    ).buffer(0)
    if poly.area < 25:
        continue
    xmin, zmin, xmax, zmax = [math.floor(v / 240) for v in poly.bounds]
    included = False
    for x in range(xmin, xmax + 1):
        for z in range(zmin, zmax + 1):
            k = f"{x}_{z}"
            if k not in keys:
                continue
            piece = poly.intersection(
                box(x * 240, z * 240, x * 240 + 240, z * 240 + 240)
            )
            for part in getattr(piece, "geoms", [piece]):
                if part.area < 2:
                    continue
                grounds[k].append(
                    [round(v * 2) for pt in list(part.exterior.coords)[:-1] for v in pt]
                )
                included = True
    count += included
Path("src/commons.json").write_text(json.dumps(grounds, separators=(",", ":")) + "\n")
print("Open ground polygons", count, "tiles", len(grounds))
