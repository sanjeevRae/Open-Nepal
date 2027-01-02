"""Join Open Buildings 2.5D Temporal v1 estimates to existing lots only.

Run from repository root with Python, numpy, pyproj, shapely 2, requests,
tifffile and imagecodecs. Pass a cache directory as the first argument.
Uses the 2 m overview of the official 2023 UTM 45N tiles. Store only
decimetres by cell and building index, 0 means no reliable match.
"""

from pathlib import Path
import gzip
import json
import sys
import numpy as np
import pyproj
import requests
import shapely as geo
import tifffile
from clearance import reserved
from open_buildings import root, read

BASE = "https://storage.googleapis.com/open-buildings-temporal-data/v1/"
UTM = pyproj.Transformer.from_crs(4326, 32645, always_xy=True)


def overview(url, path):
    # A native tile is up to 1.8 GB. Fetch the TIFF directory and only the
    # bytes of the 6250 x 6250 overview. Never treat this as a full TIFF.
    if not path.exists():
        temp = path.with_suffix(".partial")
        with temp.open("wb+") as f:

            def fetch(start, stop):
                r = requests.get(
                    url, headers={"Range": f"bytes={start}-{stop-1}"}, timeout=100
                )
                r.raise_for_status()
                assert r.status_code == 206 and len(r.content) == stop - start
                assert r.headers["Content-Range"].startswith(f"bytes {start}-")
                f.seek(start)
                f.write(r.content)
                return int(r.headers["Content-Range"].split("/")[-1])

            f.truncate(fetch(0, 2097152))
            f.flush()
            with tifffile.TiffFile(temp) as doc:
                p = next(p for p in doc.pages if p.shape == (3, 6250, 6250))
                start = min(s for s in p.dataoffsets if s)
                stop = max(s + n for s, n in zip(p.dataoffsets, p.databytecounts))
            for k in range(start, stop, 8388608):
                fetch(k, min(stop, k + 8388608))
        temp.replace(path)
    with tifffile.TiffFile(path) as doc:
        page = next(p for p in doc.pages if p.shape == (3, 6250, 6250))
        _, height, presence = page.asarray(maxworkers=4)
        ok = (presence >= 0.65) & (height >= 2.5) & (height < 80)
        return np.where(ok, np.rint(height * 10), 0).astype(np.uint16)


def lattice(folder):
    folder.mkdir(exist_ok=True, parents=True)
    manifest = requests.get(
        BASE + "manifests/39_EPSG_32645_2023_06_30.json", timeout=60
    )
    manifest.raise_for_status()
    m = manifest.json()
    assert [x["id"] for x in m["bands"][1:]] == ["building_height", "building_presence"]
    raster = np.zeros((18750, 18750), dtype=np.uint16)
    seen = set()
    for source in m["tilesets"][0]["sources"]:
        a = source["affineTransform"]
        x, y = (a["translateX"] - 319912) / 2, (3082700 - a["translateY"]) / 2
        if not (0 <= x < 18750 and 0 <= y < 18750):
            continue
        assert x % 6250 == y % 6250 == 0
        x, y = int(x), int(y)
        url = (m["uriPrefix"] + source["uris"][0]).replace(
            "gs://", "https://storage.googleapis.com/"
        )
        print(Path(url).name, x, y)
        raster[y : y + 6250, x : x + 6250] = overview(
            url, folder / (Path(url).stem + ".overview")
        )
        seen.add((x, y))
    assert len(seen) == 9
    return raster


def estimate(polys, raster):
    # Sample only the inside of each polygon. Require a majority of
    # high-presence hits and reject split roofs with conflicting heights.
    a, b, c, d = geo.bounds(polys).T[:, :, None]
    u, v = np.meshgrid(np.linspace(0.14, 0.86, 5), np.linspace(0.14, 0.86, 5))
    x, z = a + (c - a) * u.ravel(), b + (d - b) * v.ravel()
    inside = geo.contains_xy(polys[:, None], x, z)
    east, north = UTM.transform(85.32 + x / 98600, 27.7 - z / 110800)
    i = np.floor((3082700 - north) / 2).astype(int)
    j = np.floor((east - 319912) / 2).astype(int)
    inside &= (i >= 0) & (j >= 0) & (i < len(raster)) & (j < len(raster))
    h = np.zeros(x.shape, dtype=np.uint16)
    h[inside] = raster[i[inside], j[inside]]
    n = (h > 0).sum(axis=1)
    valid = (n >= 5) & (n > inside.sum(axis=1) * 0.5) & (geo.area(polys) >= 12)
    h.sort(axis=1)
    row = np.arange(len(polys))
    med = h[row, -1 - n // 2]
    spread = h[row, -1 - n // 4] - h[row, -1 - 3 * n // 4]
    valid &= spread <= np.maximum(30, med * 0.35)
    return np.where(valid, med, 0)


def build(folder):
    raster = lattice(folder)
    extra, tags, clearance = read("infill"), read("tags"), read("clearance")
    custom = reserved()[0]
    result, rings, refs = {}, [], []
    matched = [0, 0]

    def flush():
        if not rings:
            return
        n = np.array([len(r) // 2 for r in rings])
        points = np.concatenate(rings).reshape(-1, 2)
        p = geo.polygons(
            geo.linearrings(points, indices=np.repeat(np.arange(len(rings)), n))
        )
        for (key, i, google), h in zip(refs, estimate(p, raster)):
            if h:
                result[key][i] = int(h)
                matched[google] += 1
        rings.clear()
        refs.clear()

    for file in sorted(root.glob("*_*.bin")):
        for k, (_, houses, _, _, heights) in read(file.stem).items():
            lots = houses + [h[1:] for h in extra.get(k, [])]
            result[k] = [0] * len(lots)
            for i, points in enumerate(lots):
                if i < len(houses) and (
                    heights[i] or (tags.get(k, {}).get(str(i), 0) & 31)
                ):
                    continue
                if len(points) < 6 or f"{k}:{i}" in custom:
                    continue
                if clearance.get(k, {}).get(str(i)) == []:
                    continue
                # Keep the Pashupatinath review area and its margins untouched.
                if 4120 < points[0] < 8960 and -3940 < points[1] < -80:
                    continue
                rings.append(np.asarray(points, dtype=float) / 2)
                refs.append((k, i, int(i >= len(houses))))
            if len(rings) >= 12500:
                flush()
    flush()
    result = {k: row for k, row in result.items() if any(row)}
    print("Accepted heights for OSM / Google outlines", matched)
    payload = json.dumps(result, sort_keys=True, separators=(",", ":")).encode()
    (root / "estimates.bin").write_bytes(gzip.compress(payload, mtime=0))


if __name__ == "__main__":
    build(Path(sys.argv[1]))
