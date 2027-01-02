"""Validate the shipped, compressed OSM database and relief file."""

import gzip
import json
import sys
import re
import zipfile
from pathlib import Path

with zipfile.ZipFile(Path(sys.argv[1])) as release:
    assert release.testzip() is None
    assert b'id="game"' in release.read("index.html")
    assert len(release.read("relief.f32")) == 676**2 * 4

    def load(name):
        return json.loads(gzip.decompress(release.read(name)))

    keys, paths, border = load("map/index.bin")
    detail, temples = load("map/detail.bin")
    assert detail and set(detail).issubset(keys)
    assert temples and all(w > 0 and d > 0 for angle, w, d in temples.values())
    for kind in (
        "grass_ground",
        "red_brick_pavers",
        "red_bricks_04",
        "concrete_pavement",
        "gravel",
    ):
        for layer in ("Diffuse", "nor_gl"):
            assert release.read(f"surfaces/{kind}_{layer}.webp")[8:12] == b"WEBP"
    print(
        "Road segments with attributes",
        sum(len(q[0]) for q in detail.values()),
        "building records",
        sum(len(q[1]) for q in detail.values()),
        "site fits",
        len(temples),
    )
    streets = load("map/streets.bin")
    tags = load("map/tags.bin")
    assert streets and all(len(s) == 3 and s[0] for s in streets)
    assert tags and set(tags).issubset(keys)
    print("Named streets", len(streets), "building tags", sum(map(len, tags.values())))
    campuses = load("map/campuses.bin")
    for kind, label, x, z, outline in campuses:
        assert kind in {"school", "college", "university", "hospital", "clinic"}
        assert -10500 < x < 15500 and -11500 < z < 14500
        assert len(outline) % 2 == 0
        if outline:
            assert abs((min(outline[::2]) + max(outline[::2])) / 4 - x) < 0.31
            assert abs((min(outline[1::2]) + max(outline[1::2])) / 4 - z) < 0.31
    if len(sys.argv) > 2:
        raw = Path(sys.argv[2])
        assert campuses == json.loads((raw.parent / "campuses.json").read_text())
    print("Facilities", len(campuses), "named", sum(bool(a[1]) for a in campuses))
    points = load("map/places.bin")
    assert all(len(p) == 14 for p in points)
    # Supplemental layers share the map directory with the numbered
    # 4x4 bundles. Validate their own schemas before resolving tile IDs.
    extra = load("map/infill.bin")
    estimates = load("map/estimates.bin")
    assert set(extra).issubset(keys) and set(estimates).issubset(keys)
    assert len(gzip.decompress(release.read("map/landcover.bin"))) == 1350**2
    assert len(gzip.decompress(release.read("map/ridges.bin"))) == 1024**2 * 3
    assert all(len(p) == 4 for p in load("map/fixtures.bin"))
    for key in (
        "approaches",
        "clearance",
        "frontages",
        "meadows",
        "streetscape",
        "walk",
    ):
        assert load(f"map/{key}.bin"), key
    seen = set()
    totals = [0] * 5
    for name in release.namelist():
        if not re.fullmatch(r"map/-?\d+_-?\d+\.bin", name):
            continue
        for k, tile in load(name).items():
            x, z = map(int, k.split("_"))
            assert name == f"map/{x//4}_{z//4}.bin" and k not in seen
            if len(sys.argv) > 2:
                assert tile == json.loads(
                    gzip.decompress((raw / (k + ".bin")).read_bytes())
                )
            seen.add(k)
            assert len(tile) == 5 and len(tile[1]) == len(tile[4])
            if k in estimates:
                assert len(estimates[k]) == len(tile[1]) + len(extra.get(k, []))
                for i, estimate in enumerate(estimates[k]):
                    if not estimate:
                        continue
                    assert 25 <= estimate <= 800
                    if i < len(tile[4]):
                        assert not tile[4][i] and not (
                            tags.get(k, {}).get(str(i), 0) & 31
                        )
            if k in detail:
                roads, buildings, plazas, nodes = detail[k]
                for index, (
                    width,
                    surface,
                    lanes,
                    foot,
                    bridge,
                    direction,
                ) in roads.items():
                    assert 0 <= int(index) < len(tile[0])
                    assert (
                        0 <= width <= 280 and surface in range(5) and lanes in range(9)
                    )
                    assert foot in range(5) and bridge in (0, 1) and direction in (0, 1)
                for index, (roof, use, wall, cap, overhang) in buildings.items():
                    assert 0 <= int(index) < len(tile[1])
                    assert roof in range(6) and use in range(5) and overhang in range(3)
                for surface, *ring in plazas:
                    assert (
                        len(ring) >= 6 and len(ring) % 2 == 0 and surface in range(1, 5)
                    )
                for index, end, kind in nodes:
                    assert (
                        0 <= index < len(tile[0]) and end in (0, 1) and kind in (1, 2)
                    )
            for index, tag in tags.get(k, {}).items():
                assert 0 <= int(index) < len(tile[1]) and 0 < tag < 512
            for i in (0, 2):
                assert all(len(s) == 5 for s in tile[i])
            for i in range(4):
                totals[i] += len(tile[i])
            totals[4] += sum(bool(t) for t in tile[4])
    assert seen == set(keys)
    print("Validated tiles", len(seen), "totals", totals, "POI records", len(points))
