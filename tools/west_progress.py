"""Summarize the map pass for each travel tile. Pass the Phase 0 tiles.csv as argument."""

import csv
import json
import sys
from bisect import bisect_right
from collections import Counter
from pathlib import Path

world = json.loads(Path("src/grid.json").read_text())
area = json.loads(Path("src/west.json").read_text())
with open(sys.argv[1], encoding="utf-8-sig") as f:
    rows = list(csv.DictReader(f))
assert len(rows) == 1024
with open("qa-output/grid/streaming.csv") as f:
    qa = {r["tile"]: r for r in csv.DictReader(f)}


def square(x, z):
    col = bisect_right(world["xs"], x) - 1
    row = bisect_right(world["zs"], z) - 1
    assert 0 <= row < 32 and 0 <= col < 32
    return rows[row * 32 + col]["tile"]


candidates = Counter()
objects = Counter()
for c in area["cells"].values():
    for x, z, *_ in c.get("shops", {}).values():
        candidates[square(x, z)] += 1
    for item in ("trees", "scooters", "poles", "carts", "rails", "stalls"):
        for x, z, *_ in c.get(item, []):
            objects[square(x, z)] += 1
stops = {square(x, z): label for label, x, z, _ in area["stops"]}
stops[square(-2893.6, -1654.4)] = "Swayambhunath summit"
reviewed = "K12 K13 M11 N09 O08 O10 P09 R10 S11 T11 T12 S12".split()
states = Counter()
output = Path("qa-output/west/progress.csv")
output.parent.mkdir(parents=True, exist_ok=True)
with output.open("w", newline="", encoding="utf-8-sig") as f:
    writer = csv.writer(f)
    writer.writerow(
        [
            "tile",
            "reference_status",
            "reference_reviewed",
            "spawn_check",
            "road_route",
            "walking_route",
            "west_tour",
            "candidate_shop_edges",
            "placed_street_objects",
            "west_detail_status",
        ]
    )
    for r in rows:
        name = r["tile"]
        checks = qa[name]
        state = (
            "in progress"
            if candidates[name] + objects[name] or name in stops
            else "base map"
        )
        states[state] += 1
        writer.writerow(
            [
                name,
                r["state"],
                "yes" if name in reviewed else "",
                checks["checks"],
                checks["driving_route"],
                checks["walking_route"],
                stops.get(name, ""),
                candidates[name],
                objects[name],
                state,
            ]
        )
print(states)
