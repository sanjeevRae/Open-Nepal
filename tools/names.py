"""Index a point on each named road using the local OSM extract."""
import gzip
import json
import pickle
import sys
from pathlib import Path

from shapely.geometry import LineString, Polygon

ROAD_TYPES = {
    "trunk", "primary", "secondary", "tertiary", "residential",
    "living_street", "unclassified", "service", "pedestrian",
}


def build(cache, out):
    with gzip.open(out / "index.bin") as source:
        _, _, boundary = json.load(source)
    area = Polygon([
        (x / 2, z / 2) for x, z in zip(boundary[::2], boundary[1::2])
    ]).buffer(-2)
    streets = {}
    # As in tiles.py, only use trusted caches produced by extract.py.
    with (cache / "roads.pkl").open("rb") as source:
        roads = pickle.load(source)
    for kind, name, _, points in roads:
        if not name or kind not in ROAD_TYPES:
            continue
        clipped = area.intersection(LineString(points))
        for part in getattr(clipped, "geoms", [clipped]):
            if part.length < 6 or part.geom_type != "LineString":
                continue
            # Store the midpoint of the longest piece that bears this name.
            if name in streets and streets[name][2] >= part.length:
                continue
            mid = part.interpolate(0.5, normalized=True)
            streets[name] = (round(mid.x, 1), round(mid.y, 1), part.length)
    rows = [[k, x, z] for k, (x, z, _) in sorted(streets.items())]
    payload = json.dumps(rows, ensure_ascii=False, separators=(",", ":"))
    (out / "streets.bin").write_bytes(gzip.compress(payload.encode(), mtime=0))
    print(len(rows), "named streets")


if __name__ == "__main__":
    build(Path(sys.argv[1]), Path("public/map"))
