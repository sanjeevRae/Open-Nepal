"""Validate the shipped, compressed OSM database and relief file."""

import gzip
import json
import sys
import zipfile
from pathlib import Path

with zipfile.ZipFile(Path(sys.argv[1])) as release:
    assert release.testzip() is None
    assert b'id="game"' in release.read("index.html")
    assert len(release.read("relief.f32")) == 676**2 * 4

    def load(name):
        return json.loads(gzip.decompress(release.read(name)))

    keys, paths, border = load("map/index.bin")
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
    seen = set()
    totals = [0] * 5
    for name in release.namelist():
        if (
            not name.startswith("map/")
            or name
            in (
                "map/index.bin",
                "map/places.bin",
                "map/campuses.bin",
                "map/tags.bin",
                "map/streets.bin",
            )
            or not name.endswith(".bin")
        ):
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
            for index, tag in tags.get(k, {}).items():
                assert 0 <= int(index) < len(tile[1]) and 0 < tag < 512
            for i in (0, 2):
                assert all(len(s) == 5 for s in tile[i])
            for i in range(4):
                totals[i] += len(tile[i])
            totals[4] += sum(bool(t) for t in tile[4])
    assert seen == set(keys)
    print("Validated tiles", len(seen), "totals", totals, "POI records", len(points))
