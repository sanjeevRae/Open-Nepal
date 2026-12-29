"""Pack 4x4 tile bundles and simplify the overview while retaining shared vertices."""

import gzip, json, collections, sys, shapely
from pathlib import Path

root = Path(sys.argv[1])
out = Path("public/map")
out.mkdir(exist_ok=True)


def save(k, obj):
    (out / (k + ".bin")).write_bytes(
        gzip.compress(
            json.dumps(obj, separators=(",", ":"), ensure_ascii=False).encode(), mtime=0
        )
    )


keys, paths, bounds = json.load(gzip.open(root / "index.bin"))
blocks = collections.defaultdict(list)
for k in keys:
    x, z = map(int, k.split("_"))
    blocks[f"{x//4}_{z//4}"].append(k)
counts = collections.Counter(pt for w, *p in paths for pt in zip(p[::2], p[1::2]))
lines = []
for w, *p in paths:
    points = list(zip(p[::2], p[1::2]))
    a = 0
    result = [w, *points[0]]
    for j, pt in enumerate(points[1:], 1):
        if counts[pt] == 1 and j < len(points) - 1:
            continue
        if j > a + 1:
            for x, z in (
                shapely.LineString(points[a : j + 1]).simplify(2.2).coords[1:-1]
            ):
                result.extend([int(x), int(z)])
        result.extend(pt)
        a = j
    lines.append(result)
save("index", [keys, lines, bounds])
print(len(blocks), sum(len(p) // 2 - 1 for p in lines))
for group, ks in blocks.items():
    save(group, {k: json.load(gzip.open(root / (k + ".bin"))) for k in ks})
points = json.load(open("/tmp/points.json"))
save("places", points)
save("campuses", json.load(open("/tmp/campuses.json")))
