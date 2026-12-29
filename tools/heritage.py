"""Fit landmark models to oriented rectangles on the local OSM polygons."""

import json
import pickle
import sys
from pathlib import Path
from math import atan2, dist

from shapely.geometry import Polygon

clusters = [
    (
        -2919,
        -1654,
        [
            "Swayambhunath",
            "Pratappur Shikhara",
            "Anantapur Shikhara",
            "Hariti Ajima Temple",
            "Aananta Pur Stupa",
            "Small Chaitya",
        ],
    ),
    (
        -1402,
        -443,
        [
            "Kasthamandap",
            "Narayan Mandir",
            "Trailokya Mohan Mandir",
            "Maju Dega Mandir",
            "Shiva Temple",
            "Simha Sattal",
        ],
    ),
    (
        490,
        2923,
        [
            "Taleju Temple",
            "Krishna Mandir",
            "Hari Shankar Temple",
            "Chyasim Deval",
            "Bhimsenthan Temple",
            "Viswonath Temple",
            "Bhaidega",
            "Taleju Bell",
        ],
    ),
    (-771, -60, ["Dharahara"]),
    (747, 2533, ["Northern Ashok Stupa"]),
]
rows = []
with (Path(sys.argv[1]) / "buildings.pkl").open("rb") as source:
    buildings = pickle.load(source)
import gzip, re
from shapely import Point, STRtree, LineString
from math import cos, sin, pi

outline = json.loads(gzip.open("public/map/index.bin").read())[2]
area = Polygon([(x / 2, z / 2) for x, z in zip(outline[::2], outline[1::2])])
for _, name, _, points in buildings:
    if len(points) < 4:
        continue
    if dist((2826.4, -1159.5), points[0]) < 20 and abs(Polygon(points).area - 371) < 2:
        name = "Pashupatinath"
    if name in [
        "Chabahil Stupa",
        "Dental Temple",
        "Cafe Terrace D'Stupa",
        "Sitting Area (outside) of Mahadevshtag Temple",
    ]:
        continue
    known = name and any(
        name in ns and dist((x, z), points[0]) < 100 for x, z, ns in clusters
    )
    if not known:
        if not name or not (
            re.search(r"(temple|mandir|chaitya|mahavihar|stupa)$", name, re.I)
            or name
            in [
                "Shechen Gompa",
                "Narayanhiti Palace Museum",
                "Kesh chandra parabrat mahabihar",
                "Pashupatinath",
                "seto machendra bahal",
                "Durbar High School",
            ]
        ):
            continue
        if name in (
            "Bal Mandir Jawalakhel",
            "Mahalaxmisthan Temple",
            "Temple",
            "Aarya Chaitya Inn",
            "Buddhist Stupa Pharmacy",
        ) or not area.contains(Point(points[0])):
            continue
        if dist(points[0], (4142, -2376)) < 55:
            continue
    poly = Polygon(points)
    if poly.area < 9 or not poly.is_valid:
        continue
    if not known and (poly.area < 18 or poly.area > 2000):
        continue
    rect = poly.minimum_rotated_rectangle
    a, b, c = rect.exterior.coords[:3]
    angle = atan2(a[1] - b[1], b[0] - a[0])
    rows.append(
        dict(
            name=name,
            x=round(rect.centroid.x, 1),
            z=round(rect.centroid.y, 1),
            w=round(dist(a, b), 1),
            d=round(dist(b, c), 1),
            angle=round(angle, 4),
            bounds=[round(v, 1) for v in poly.bounds],
        )
    )
# Use the game polygons themselves to find a clear view at street level.
polys = []
for key in json.loads(gzip.open("public/map/index.bin").read())[0]:
    for flat in json.loads(gzip.open("public/map/" + key + ".bin").read())[1]:
        poly = Polygon([(x / 2, z / 2) for x, z in zip(flat[::2], flat[1::2])])
        if poly.is_valid:
            polys.append(poly)
tree = STRtree(polys)
for row in rows:
    x, z, w, d, angle = (row[k] for k in ["x", "z", "w", "d", "angle"])
    best = (-1, None)
    for k in range(32):
        a = angle + k * pi / 16
        for radius in [16, 20, 24, 27, 12, 10, 8]:
            p = Point(x + radius * sin(a), z + radius * cos(a))
            if len(tree.query(p, predicate="dwithin", distance=1.15)):
                continue
            # Leave a corridor behind the visitor for the chase camera and roof overhangs.
            camera = Point(p.x + 6 * sin(a), p.y + 6 * cos(a))
            corridor = LineString([p, camera])
            if len(tree.query(corridor, predicate="dwithin", distance=2.0)):
                continue
            line = LineString([(x, z), p])
            hits = tree.query(line, predicate="intersects")
            score = (
                (20 if len(hits) <= 1 else -len(hits) * 5)
                + 2 * cos(4 * (a - angle))
                - abs(radius - min(26, max(w, d) * 1.45)) * 0.28
            )
            if score > best[0]:
                best = (score, [round(p.x, 1), round(p.y, 1)])
    if best[1]:
        row["view"] = best[1]
Path("src/sites.json").write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n")
print(len(rows), "landmarks")
for r in rows:
    print(r["name"], r["x"], r["z"], r["w"], r["d"], r.get("view"))
