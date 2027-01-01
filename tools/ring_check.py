"""Rebuild the longest enclosed Ring Road cycle and run the motion test.
Requires Python with Shapely 2, NetworkX, plus Node 24 and the game dependencies.
"""

from pathlib import Path
import json, gzip, subprocess
import networkx as nx
from shapely import LineString, Polygon, STRtree

root = Path("qa-output/grid")
root.mkdir(exist_ok=True, parents=True)
g = nx.Graph()
buildings = []
infill = json.load(gzip.open("public/map/infill.bin"))
clearance = json.load(gzip.open("public/map/clearance.bin"))
for p in sorted(Path("public/map").glob("*_*.bin")):
    for key, (roads, builds, *_) in json.load(gzip.open(p)).items():
        if max(map(abs, map(int, key.split("_")))) > 22:
            continue
        for w, x, z, u, v in roads:
            if w == 16:
                g.add_edge((x, z), (u, v))
        for n, b in enumerate(builds + [row[1:] for row in infill.get(key, [])]):
            # Clearance rings are metres, while the source map and motion
            # trace use half metres. An empty ring has no collision shape.
            ring = clearance.get(key, {}).get(str(n))
            if ring is not None:
                b = [v * 2 for v in ring]
            if len(b) > 5:
                buildings.append(Polygon(list(zip(b[::2], b[1::2]))))
tree = STRtree(buildings)
cycle = max(nx.cycle_basis(g), key=lambda c: Polygon(c).area)
# Use a starting point on a straight, away from the sharper turns.
start = cycle.index(min(cycle))
cycle = cycle[start:] + cycle[:start]
route = LineString(cycle + [cycle[0]])
print("Ring Road length in metres", route.length / 2, flush=True)
assert not tree.query(route, predicate="dwithin", distance=4).size
(root / "ring.json").write_text(json.dumps([[x / 2, z / 2] for x, z in route.coords]))
subprocess.run(["node", "ring-check.mjs"], check=True)
for name in ["car", "bike"]:
    samples = json.loads((root / (name + ".json")).read_text())
    # Samples use the same half-metre units as the packed building polygons.
    overlaps = set()
    for i in range(0, len(samples) - 1, 80):
        path = LineString(samples[i : i + 81])
        overlaps.update(
            tree.query(path, predicate="dwithin", distance=2 if name == "car" else 0.8)
        )
    print(name, "footprint conflicts", len(overlaps))
    assert not overlaps
