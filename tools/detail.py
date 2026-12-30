"""Join OSM attributes to the game's existing tile indexes, without snapping unrelated ways together."""

import collections, gzip, json, sys, math, re
from pathlib import Path
import shapely


def load(p):
    with gzip.open(p) as f:
        return json.load(f)


def save(name, obj):
    Path("public/map/" + name + ".bin").write_bytes(
        gzip.compress(
            json.dumps(obj, separators=(",", ":"), ensure_ascii=False).encode(), mtime=0
        )
    )


def colour(v):
    if not v:
        return ""
    s = v.strip().lower()
    if re.fullmatch("#[a-f0-9]{6}", s):
        return s
    return dict(
        red="#ad4d39",
        white="#efe8d7",
        green="#547866",
        blue="#507898",
        grey="#898888",
        gray="#898888",
        brown="#734536",
        pink="#d39589",
        yellow="#deaf67",
        maroon="#732f2c",
        black="#413a39",
        cream="#eee1bd",
        orange="#d07c44",
    ).get(s, "")


def metric(s):
    m = re.fullmatch(r"(\d+(?:\.\d+)?)\s*(m|ft|metres|meters|\x27)?", s or "")
    if not m:
        return 0
    v = float(m[1]) * (0.3048 if m[2] in ("'", "ft") else 1)
    return round(v * 10) if 0.65 <= v <= 28 else 0


def coords(c):
    return [(round(2 * x), round(2 * z)) for x, z in c]


def key(x, z):
    return str(math.floor(x / 240)) + "_" + str(math.floor(z / 240))


buildings = {}
segments = {}
nodes = {}
orient = {}
areas = collections.defaultdict(list)
counts = collections.Counter()
for line in gzip.open(sys.argv[1]):
    id, t, c = json.loads(line)
    if not c:
        continue
    kind = t.get("highway")
    if len(c) == 1:
        if kind in ("traffic_signals", "crossing") and t.get("crossing") not in (
            "no",
            "unmarked",
            "informal",
        ):
            nodes[coords(c)[0]] = 2 if kind == "traffic_signals" else 1
        continue
    b = t.get("building")
    if b and len(c) > 3 and c[0] == c[-1]:
        shape = t.get("roof:shape")
        roof = {
            "hipped": 1,
            "pyramidal": 1,
            "gabled": 3,
            "double_pitch": 3,
            "flat": 2,
            "skillion": 4,
            "monopitch": 4,
            "dome": 5,
        }.get(shape, 0)
        use = (
            1
            if b
            in (
                "house",
                "residential",
                "apartments",
                "detached",
                "terrace",
                "semidetached_house",
            )
            else (
                2
                if b in ("retail", "commercial", "office", "mixed_use", "shop")
                or "shop" in t
                else (
                    3
                    if b
                    in (
                        "industrial",
                        "warehouse",
                        "hangar",
                        "factory",
                        "shed",
                        "garage",
                        "greenhouse",
                    )
                    else 0
                )
            )
        )
        use = {"residential": 1, "commercial": 2, "office": 2}.get(
            t.get("building:use"), use
        )
        overhang = {"yes": 1, "no": 2}.get(t.get("building:overhang"), 0)
        if b == "no":
            use = 4
        face = colour(t.get("building:colour"))
        cap = colour(t.get("roof:colour"))
        if not face:
            face = {
                "brick": "#be7960",
                "concrete": "#b6b3a7",
                "stone": "#a49c91",
                "wood": "#885539",
            }.get(t.get("building:material"), "")
        if not cap:
            cap = {
                "metal": "#81939c",
                "cgi": "#95969b",
                "metal_sheet": "#799299",
                "tiles": "#984f38",
                "roof_tiles": "#984f38",
                "concrete": "#b5aea3",
                "slate": "#565b62",
            }.get(t.get("roof:material"), "")
        if roof or use or face or cap or overhang:
            buildings[tuple(i for pt in coords(c[:-1]) for i in pt)] = [
                roof,
                use,
                face,
                cap,
                overhang,
            ]
        if b in ("temple", "pagoda", "shrine", "stupa") or t.get("man_made") == "stupa":
            x, z = [round((min(a) + max(a)) / 2, 1) for a in zip(*c)]
            rect = (
                list(
                    shapely.minimum_rotated_rectangle(
                        shapely.Polygon(c)
                    ).exterior.coords
                )
                if shapely.Polygon(c).area > 1
                else []
            )
            if rect:
                a, d, e = rect[:3]
                orient[f"{round(10*x)}:{round(10*z)}"] = [
                    round(math.atan2(a[1] - d[1], d[0] - a[0]), 4),
                    round(math.dist(a, d), 2),
                    round(math.dist(d, e), 2),
                ]
    if not kind:
        continue
    surface = t.get("surface", "")
    mat = (
        1
        if surface == "asphalt"
        else (
            2
            if surface
            in (
                "brick",
                "bricks",
                "sett",
                "paving_stones",
                "cobblestone",
                "stone",
                "flagstone",
            )
            else (
                3
                if surface
                in (
                    "gravel",
                    "dirt",
                    "ground",
                    "unpaved",
                    "earth",
                    "mud",
                    "grass",
                    "fine_gravel",
                    "compacted",
                    "sand",
                )
                else (
                    4
                    if surface
                    in ("cement", "concrete", "concrete:plates", "concrete:lanes")
                    else 0
                )
            )
        )
    )
    if (
        t.get("area") == "yes"
        and c[0] == c[-1]
        and len(c) > 3
        and kind in ("pedestrian", "footway", "service", "residential", "living_street")
    ):
        x, z = [sum(a) / len(a) for a in zip(*c)]
        areas[key(x, z)].append([mat or 2, *[i for pt in coords(c[:-1]) for i in pt]])
    sidewalk = {
        "yes": 3,
        "both": 3,
        "no": 4,
        "none": 4,
        "separate": 4,
        "left": 1,
        "right": 2,
    }.get(t.get("sidewalk"), 0)
    lanes = int(t["lanes"]) if re.fullmatch("[1-8]", t.get("lanes", "")) else 0
    width = metric(t.get("width:carriageway") or t.get("width"))
    bridge = int(
        t.get("bridge") in ("yes", "viaduct", "movable", "cantilever", "beam", "arch")
    )
    oneway = int(t.get("oneway") in ("-1", "1", "yes", "true"))
    meta = [width, mat, lanes, sidewalk, bridge, oneway]
    pts = coords(c)
    for a, d in zip(pts, pts[1:]):
        if a == d or not (any(meta) or a in nodes or d in nodes):
            continue
        steps = math.ceil(math.dist(a, d) / 100)
        p = a
        for i in range(1, steps + 1):
            q = tuple(round(x + (y - x) * i / steps) for x, y in zip(a, d))
            segments[(*p, *q)] = meta
            p = q
print(
    len(segments),
    "segments",
    len(buildings),
    "buildings",
    len(nodes),
    "crossing and signal nodes",
    flush=True,
)
output = {}
fixtures = {}
for pack in sorted(Path("public/map").glob("*_*.bin")):
    for k, tile in load(pack).items():
        bld = {}
        roads = {}
        for j, poly in enumerate(tile[1]):
            info = buildings.get(tuple(poly))
            if info:
                bld[j] = info
                for flag, name in zip(
                    info, ("roof", "use", "wall finish", "roof finish", "overhang")
                ):
                    if flag:
                        counts[name] += 1
        for j, (w, *points) in enumerate(tile[0]):
            info = segments.get(tuple(points))
            if info and any(info):
                roads[j] = info
                for flag, name in zip(
                    info, ("width", "surface", "lanes", "sidewalk", "bridge", "oneway")
                ):
                    if flag:
                        counts[name] += 1
            for end in (0, 1):
                node = tuple(points[end * 2 : end * 2 + 2])
                if node not in nodes:
                    continue
                rank = (w, math.dist(points[:2], points[2:]))
                if rank > fixtures.get(node, ((0, 0),))[0]:
                    fixtures[node] = (rank, k, j, end, nodes[node])
        if bld or roads or k in areas:
            output[k] = [roads, bld, areas[k], []]
for rank, k, j, end, event in fixtures.values():
    if rank[0] < 3:
        continue
    output.setdefault(k, [{}, {}, [], []])[3].append([j, end, event])
    counts["signals" if event == 2 else "crossings"] += 1
print(
    "Attributes",
    counts,
    "plazas",
    sum(len(i[2]) for i in output.values()),
    "temple fits",
    len(orient),
)
save("detail", [output, orient])
