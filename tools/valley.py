"""Build Open Nepal's ODbL valley database from Geofabrik Nepal using pyosmium."""

import osmium, sys, gzip, json, collections, math, re
from pathlib import Path

out = Path(sys.argv[2])
out.mkdir(exist_ok=True)
tiles = collections.defaultdict(lambda: [[], [], [], [], []])
paths = []
names = {}


def save(k, data):
    (out / (k + ".bin")).write_bytes(
        gzip.compress(
            json.dumps(data, separators=(",", ":"), ensure_ascii=False).encode(),
            compresslevel=6,
            mtime=0,
        )
    )


def key(x, z):
    return f"{int(x//480)}_{int(z//480)}"


width = {
    "motorway": 14,
    "trunk": 12,
    "primary": 10,
    "secondary": 8,
    "tertiary": 7,
    "residential": 5,
    "living_street": 4,
    "unclassified": 4,
    "service": 3,
    "track": 3,
    "pedestrian": 3,
    "footway": 2,
    "path": 2,
    "steps": 2,
    "cycleway": 2,
}


def number(v):
    m = re.match(r"\d+\.?\d*", v or "")
    return float(m[0]) if m else 0


def project(n):
    return round((n.lon - 85.32) * 197200), round((27.70 - n.lat) * 221600)


def inside(x, z):
    return -21000 <= x <= 31000 and -23000 <= z <= 29000


def flat(c):
    return [v for p in c for v in p]


source = (
    osmium.FileProcessor(sys.argv[1], osmium.osm.NODE | osmium.osm.WAY)
    .with_locations()
    .with_filter(osmium.filter.EntityFilter(osmium.osm.WAY))
)
refs = collections.Counter()
for way in source:
    ns = way.nodes
    if len(ns) < 2 or not ns[0].location.valid() or not inside(*project(ns[0])):
        continue
    t = way.tags
    name = t.get("name:en") or t.get("name", "")
    kind = t.get("highway", "").split("_")[0]
    water = t.get("waterway") in ["river", "stream"]
    b = t.get("building")
    park = (
        t.get("leisure") in ("park", "garden", "pitch", "golf_course")
        or t.get("natural") in ("wood", "grassland", "water")
        or t.get("landuse") in ("forest", "grass", "meadow", "farmland")
    )
    if not (kind in width or water or b or park):
        continue
    c = [project(n) for n in ns if n.location.valid()]
    if len(c) < 2:
        continue
    if kind in width or water:
        ref = t.get("ref", "")
        if ref:
            refs[ref, name] += 1
        w = (
            22
            if water
            else (
                16
                if "NH39" in ref or "Ring Road" in name and kind in ("trunk", "primary")
                else width[kind]
            )
        )
        line = []
        for a, d in zip(c, c[1:]):
            if a == d:
                continue
            if not inside(*a) or not inside(*d):
                if len(line) > 1 and w >= 3:
                    paths.append([w, *flat(line)])
                line = []
                continue
            if not line:
                line.append(a)
            line.append(d)
            steps = math.ceil(math.dist(a, d) / 100)
            p = a
            for i in range(1, steps + 1):
                q = tuple(round(x + (y - x) * i / steps) for x, y in zip(a, d))
                tiles[key((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)][
                    2 if water else 0
                ].append([w, *p, *q])
                p = q
        if len(line) > 1 and w >= 3:
            paths.append([w, *flat(line)])
    elif len(c) >= 4 and c[0] == c[-1]:
        c.pop()
        x, z = [sum(a) // len(a) for a in zip(*c)]
        if not inside(x, z):
            continue
        tile = tiles[key(x, z)]
        if b:
            h = number(t.get("height")) or number(t.get("building:levels")) * 3.1
            tile[1].append(flat(c))
            tile[4].append(round(min(110, h) * 10))
        else:
            tile[3].append([int(t.get("natural") == "water"), *flat(c)])
        if name and (
            t.get("amenity")
            or t.get("tourism")
            or t.get("historic")
            or b in ("temple", "stupa", "shrine")
            or park
        ):
            names[name] = (x / 2, z / 2, b or "park", t.get("amenity", ""))
print(refs.most_common(25), flush=True)
Path("/tmp/names.json").write_text(json.dumps(names, ensure_ascii=False))
for k, v in tiles.items():
    save(k, v)
save(
    "index",
    [list(tiles), paths, [-21000, -23000, 31000, -23000, 31000, 29000, -21000, 29000]],
)
print(
    len(tiles),
    len(paths),
    [sum(len(v[i]) for v in tiles.values()) for i in range(4)],
    sum(sum(bool(h) for h in v[4]) for v in tiles.values()),
)
