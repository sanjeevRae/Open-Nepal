"""Carry forward the core city's OSM use/roof/level metadata from an unpacked pre-valley map directory."""

import gzip, json, sys
from pathlib import Path
from collections import defaultdict


def load(f):
    return json.loads(gzip.decompress(f.read_bytes()))


def bounds(poly):
    return [op(poly[j::2]) for j in (0, 1) for op in (min, max)]


grid = defaultdict(list)
# Bounding boxes use half metres. Permit less than 5 m of total edge error.
candidates = []
for file in Path(sys.argv[1]).glob("*_*.bin"):
    data = load(file)
    if len(data) < 5:
        continue
    for index, tag in data[4].items():
        box = bounds(data[1][int(index)])
        grid[box[0] // 12, box[2] // 12].append((box, tag, (file.stem, index)))
out = {}
for file in Path("public/map").glob("*_*.bin"):
    for k, data in load(file).items():
        x, z = map(int, k.split("_"))
        if abs(x) > 23 or abs(z) > 23:
            continue
        for i, poly in enumerate(data[1]):
            box = bounds(poly)
            for a in range(box[0] // 12 - 1, box[0] // 12 + 2):
                for b in range(box[2] // 12 - 1, box[2] // 12 + 2):
                    for old, tag, source in grid.get((a, b), ()):
                        diff = sum(abs(u - v) for u, v in zip(old, box))
                        if diff < 10:
                            candidates.append((diff, source, k, i, tag))

# Prefer the closest pair, and never reuse a building after a split or merger.
used = set()
for diff, source, k, i, tag in sorted(candidates):
    if source not in used and i not in out.get(k, {}):
        out.setdefault(k, {})[i] = tag
        used.add(source)
print(sum(map(len, out.values())), "matched of", sum(map(len, grid.values())))
Path("public/map/tags.bin").write_bytes(
    gzip.compress(json.dumps(out).encode(), mtime=0)
)
