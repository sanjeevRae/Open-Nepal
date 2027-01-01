"""Generate sparse corrections to building outlines for the game.

Keep the source map and IDs intact. Each entry in clearance.bin is keyed
by cell and original house index. Empty rings suppress a redundant volume.
All other rings use the same metres as West Kathmandu's existing setbacks.
Run from the project root with Node, Vite, NumPy and Shapely 2.
"""

import gzip
import json
import math
import subprocess
from collections import defaultdict, Counter
import numpy as np
import shapely as geo
from open_buildings import read, root


def placements():
    # Use the actual dimensions and rotation of each project-supplied model.
    code = """
    import {runnerImport} from 'vite';
    const {module:{places,sights}}=await runnerImport('./src/neighborhoods.ts');
    process.stdout.write(JSON.stringify({places,sights}));
    """
    return json.loads(
        subprocess.check_output(["node", "--input-type=module", "-e", code])
    )


def rectangle(x, z, yaw, width, depth):
    c, s = math.cos(yaw), math.sin(yaw)
    return geo.Polygon(
        [
            (x + u * c + v * s, z - u * s + v * c)
            for u, v in [
                (-width / 2, -depth / 2),
                (-width / 2, depth / 2),
                (width / 2, depth / 2),
                (width / 2, -depth / 2),
            ]
        ]
    )


def reserved():
    assets = placements()
    custom = set()
    land = []
    entries = []
    for p in assets["places"]:
        if not (
            "lot" in p
            or "site" in p
            or p["id"]
            in (
                "boudha-gate",
                "kamalpokhari-pavilion",
                "prayer-wall",
                "pyramid",
                "fountain",
                "falcha",
                "hiti",
                "chaitya",
                "lion",
                "shelter",
                "stop-blue",
                "stop-green",
            )
        ):
            continue
        x, z, y, w, d = (p[q] for q in ("x", "z", "yaw", "width", "depth"))
        if "lot" in p:
            custom.add(p["lot"])
            # Preserve the approach to the centre of a shop door.
            s, c = math.sin(y), math.cos(y)
            entries.append(
                rectangle(x + (d / 2 + 0.76) * s, z + (d / 2 + 0.76) * c, y, 1.55, 1.56)
            )
        land.append(rectangle(x, z, y, w, d))
    for name, x, z, u, v, *_ in assets["sights"]:
        # These lines are views along the street, not pedestrian entrances.
        if name.endswith("Skybridge") or name in ("Gwarko · Flyover", "Skybridge", "New Road · Street lamps",
                    "Gaushala · Traffic police booth", "Swayambhu · East junction",
                    "Ratna Park · Traffic lights"):
            continue
        entries.append(geo.LineString([(x, z), (u, v)]).buffer(0.74, quad_segs=3))
    for site in json.load(open("src/sites.json")):
        land.append(
            rectangle(site["x"], site["z"], site["angle"], site["w"], site["d"])
        )
    # Site footprints and clearances used in the heritage and valley renderers.
    for x, z, r in [
        (4141.6, -2376.1, 40),
        (-2919.4, -1654.4, 115),
        (704.2, 3435, 5),
        (713.1, 3521, 7),
        (494.6, 2959.1, 1.6),
        (-495.6, 45.9, 13),
        (515, 2969.3, 9),
        (10638.6, -1811.2, 8),
        (2724.7, -3227.7, 12),
    ]:
        land.append(geo.Point(x, z).buffer(r, quad_segs=12))
    land.append(rectangle(10784.1, 3167.8, -0.3474, 21.74, 26.78))
    fit = read("detail")[1]
    for x, z, w, _, kind, h, m, *_ in read("places"):
        if w > 50:
            continue
        if kind in ("temple", "shrine", "pagoda", "stupa") or m == "stupa":
            dims = fit.get(f"{round(x*10)}:{round(z*10)}")
            if dims:
                land.append(rectangle(x, z, *dims))
            else:
                land.append(
                    geo.Point(x, z).buffer(max(2, min(w or 4, 15)) * 0.42, quad_segs=4)
                )
        elif h == "monument":
            land.append(geo.Point(x, z).buffer(1.1, quad_segs=4))
    return custom, land, entries


def pack(custom):
    survey, _ = read("detail")
    front = read("frontages")[1]
    front.update(json.load(open("src/west.json"))["cells"])
    infill = read("infill")
    refs = []
    rings = []
    road = []
    width = []
    pavement = []
    lane = []
    score = []
    for file in sorted(root.glob("*_*.bin")):
        for k, (roads, houses, _, _, heights) in read(file.stem).items():
            ways, types, *_ = survey.get(k, [{}, {}])
            adjustments = front.get(k, {}).get("setbacks", {})
            for i, h in enumerate(houses + [v[1:] for v in infill.get(k, [])]):
                if len(h) < 6 or f"{k}:{i}" in custom:
                    continue
                if types.get(str(i), [0, 0])[1] == 4:
                    continue
                refs.append((k, i))
                rings.append(adjustments.get(str(i)) or [v * 0.5 for v in h])
                score.append(
                    int(i < len(heights) and bool(heights[i])) + int(str(i) in types)
                )
            for i, (w, x, z, a, b) in enumerate(roads):
                dm, _, _, _, bridge, *_ = ways.get(str(i), [0] * 5)
                if bridge or (x, z) == (a, b):
                    continue
                road.append([(x / 2, z / 2), (a / 2, b / 2)])
                # Traffic uses two offset lanes on roads >=7 m. Preserve the
                # drive line on narrow streets and leave kerbside houses intact.
                radius = (
                    min(w * 0.5, w * 0.26 + 1.08)
                    if w >= 7
                    else (1.2 if w >= 3 else 0.55)
                )
                width.append(min(radius, dm / 20) if dm else radius)
                pavement.append(dm / 20 if dm else w / 2)
                # A margin for door frames on both sides of local streets.
                # Retain the measured width on tagged ways. Keep the temple
                # study area untouched until the separate site review.
                held = 2120 < (x + a) / 4 < 4420 and -1910 < (z + b) / 4 < -100
                span = dm / 10 if dm else {2:3.3, 3:4.35}.get(w,w)
                lane.append(0 if held or w>5 else span/2+.22)
    q = np.asarray([len(r) // 2 for r in rings])
    coords = np.fromiter((x for r in rings for x in r), dtype=float).reshape(-1, 2)
    polys = geo.polygons(
        geo.linearrings(coords, indices=np.repeat(np.arange(len(q)), q))
    )
    bad = ~geo.is_valid(polys)
    polys[bad] = geo.buffer(polys[bad], 0)
    return (
        refs,
        polys,
        geo.linestrings(road),
        np.array(width),
        np.array(pavement),
        score,
        np.asarray(lane),
    )


def retain(shape, original):
    # Never grow a footprint. Preserve the occupied side of a clipped lot
    # and discard tiny slivers that would leave freestanding pieces of wall.
    if shape.is_empty:
        return None
    shape = max(
        (p for p in geo.get_parts(shape) if p.geom_type == "Polygon"),
        key=lambda p: p.area,
        default=None,
    )
    if (
        shape is None
        or shape.area < min(6, original.area * 0.7)
        or shape.area < original.area * 0.1
    ):
        return None
    if shape.interiors:
        # Cut to the closest edge so the renderer cannot fill an opening.
        from shapely.ops import nearest_points

        while shape.interiors:
            a, b = nearest_points(shape.interiors[0], shape.exterior)
            notch = geo.LineString([a, b]).buffer(0.6, quad_segs=2)
            shape = max(
                (
                    p
                    for p in geo.get_parts(shape.difference(notch))
                    if p.geom_type == "Polygon"
                ),
                key=lambda p: p.area,
                default=None,
            )
            if shape is None:
                return None
    if shape.buffer(-0.54).is_empty:
        return None
    return shape


def compile_clearance():
    custom, land, entries = reserved()
    refs, initial, roads, widths, pavement, score, lane = pack(custom)
    print(len(initial), "ordinary outlines,", len(custom), "protected custom lots")
    tree = geo.STRtree(initial)
    cuts = defaultdict(list)
    reasons = defaultdict(set)
    for label, obstacles in [("landmark or custom model", land), ("entrance", entries)]:
        for i, j in tree.query(obstacles, predicate="intersects").T:
            if initial[j].intersection(obstacles[i]).area > 0.01:
                cuts[j].append(obstacles[i].buffer(0.035, join_style="mitre"))
                reasons[j].add(label)
    i, j = tree.query(roads, predicate="dwithin", distance=widths)
    # A tangential touch to a corridor is not an obstruction.
    inside = geo.distance(roads[i], initial[j]) < widths[i] - 0.001
    i, j = i[inside], j[inside]
    print("Nearby road segments", len(i))
    # Where a road cuts through a building, pull the wall all the way
    # back to the pavement edge. Avoid widening minor corner corrections.
    crossed = geo.intersects(roads[i], initial[j])
    through = np.isin(j, j[crossed])
    setback = np.where(through, pavement[i], widths[i])
    masks = geo.buffer(roads[i], setback + np.where(through, 0.06, 0.04), quad_segs=8)
    across_i, across_j = i[crossed], j[crossed]
    for pos, k in enumerate(j):
        cuts[k].append(masks[pos])
        reasons[k].add("road or path")
    result = initial.copy()
    for k, parts in cuts.items():
        result[k] = retain(initial[k].difference(geo.union_all(parts)), initial[k])
    print("Cut lots", len(cuts), "removed", sum(result[k] is None for k in cuts))
    # Resolve crossing edges even across bundle boundaries. Shared party
    # walls have zero intersection area and require no edits.
    a, b = tree.query(initial, predicate="intersects")
    pairs = a < b
    a, b = a[pairs], b[pairs]
    for i, j in zip(a, b):
        if result[i] is None or result[j] is None:
            continue
        pair = result[i].intersection(result[j])
        if pair.area < 0.001:
            continue
        if (score[j], result[j].area) > (score[i], result[i].area):
            i, j = j, i
        rest = result[j].difference(result[i])
        reasons[j].add(
            "duplicate" if rest.area < 0.1 * result[j].area else "building overlap"
        )
        result[j] = retain(rest, initial[j])
    # Open obscured alleys without deleting any additional houses. Apply
    # only to the surviving outline, so adjacent lots cannot grow back.
    ii,jj=geo.STRtree(result).query(roads,predicate="dwithin",distance=lane)
    widening=defaultdict(list)
    for i,j in zip(ii,jj):
        if lane[i]>0:
            widening[j].append(i)
    adjusted=0
    for j, ids in widening.items():
        mask=geo.union_all(geo.buffer(roads[ids],lane[ids]+.025,quad_segs=4))
        shape=retain(result[j].difference(mask),result[j])
        if shape is not None and .62*result[j].area<=shape.area<result[j].area-.02:
            result[j]=shape
            reasons[j].add("alley setback")
            adjusted+=1
    print("Alley setbacks",adjusted,"of",len(widening))
    output = defaultdict(dict)
    stats = Counter()
    for j, labels in sorted(reasons.items()):
        k, n = refs[j]
        shape = result[j]
        if shape is not None and shape.equals(initial[j]):
            continue
        if shape is None:
            ring = []
        else:
            assert shape.is_valid and not shape.interiors
            ring = np.array(shape.exterior.coords[:-1]).round(5).flatten().tolist()
            if not geo.Polygon(np.array(ring).reshape(-1, 2)).is_valid:
                ring = np.array(shape.exterior.coords[:-1]).flatten().tolist()
        output[k][n] = ring
        for reason in labels:
            stats[reason, "trimmed" if ring else "hidden"] += 1
    payload = json.dumps(output, sort_keys=True, separators=(",", ":")).encode()

    print(
        "Corrected",
        sum(map(len, output.values())),
        "hidden",
        sum(not r for items in output.values() for r in items.values()),
        "reasons",
        stats,
    )
    # No outlines added. Every remaining original is checked globally.
    assert all(f"{k}:{i}" not in custom for k, m in output.items() for i in m)
    assert not np.any(geo.area(result) > geo.area(initial) + 0.001)
    assert not np.any(geo.area(geo.intersection(result[a], result[b])) > 0.001)
    # Verify the values that will actually reach the browser, after rounding.
    for idx in reasons:
        key, n = refs[idx]
        if n in output[key]:
            ring = output[key][n]
            if ring:
                result[idx] = geo.Polygon(np.array(ring).reshape(-1, 2))
                assert result[idx].is_valid
    # A 1 mm tolerance covers near-tangency and 5-place JSON coordinates.
    assert not np.any(
        geo.distance(roads[across_i], result[across_j]) < pavement[across_i] - 0.001
    )
    index = geo.STRtree(result)
    assert index.query(roads, predicate="dwithin", distance=widths - 0.0011).size == 0
    for obstacles in (entries, land):
        for i, j in index.query(obstacles, predicate="intersects").T:
            assert obstacles[i].intersection(result[j]).area <= 0.011
    assert not np.any(geo.area(geo.intersection(result[a], result[b])) > 0.0011)
    print("Verified surviving outlines, entrances, landmarks and road corridors")
    (root / "clearance.bin").write_bytes(gzip.compress(payload, mtime=0))


if __name__ == "__main__":
    compile_clearance()
