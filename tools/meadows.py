"""Sample hillside park polygons on the same 10 m lattice as the terrain.

Large land-use polygons can extend kilometres outside their source tile.
Bake the transition belt into row spans so they still show when that tile
is unloaded. Beyond 5.5 km the terrain is already entirely grass.
"""

import gzip
import json
import re
from pathlib import Path

from PIL import Image, ImageDraw

root = Path("public/map")
radius = 550
mask = Image.new("1", (2 * radius + 1,) * 2)
draw = ImageDraw.Draw(mask)


def add(ring):
    if len(ring) >= 6 and max(map(abs, ring)) > 8700:
        # Packed coordinates are half metres. 20 packed units = 1 sample.
        draw.polygon([round(c / 20) + radius for c in ring], fill=1)


for rings in json.loads(Path("src/commons.json").read_text()).values():
    for ring in rings:
        add(ring)

for path in sorted(root.glob("*_*.bin")):
    if not re.fullmatch(r"-?\d+_-?\d+", path.stem):
        continue
    for cell in json.loads(gzip.decompress(path.read_bytes())).values():
        for kind, *ring in cell[3]:
            if kind != 1:
                add(ring)

rows = {}
for z in range(-radius, radius + 1):
    edges = []
    active = False
    for x in range(-radius, radius + 2):
        present = x <= radius and bool(mask.getpixel((x + radius, z + radius)))
        if present != active:
            edges.append(x)
            active = present
    if edges:
        rows[z] = edges
encoded = json.dumps(rows, separators=(",", ":")).encode()
(root / "meadows.bin").write_bytes(gzip.compress(encoded, mtime=0))
print(len(rows), "grass rows,", sum(len(r) // 2 for r in rows.values()), "spans")
