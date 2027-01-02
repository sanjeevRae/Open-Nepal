"""Rebuild the valley surface and skyline data from public Earth observations.

Usage: python tools/landscape.py CACHE. Requires rasterio, numpy, scipy,
Pillow and requests. No provider requests are made by the running game.
"""

from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import gzip
import sys
import numpy as np
from PIL import Image
import rasterio
from rasterio.warp import reproject, Resampling
from rasterio.transform import from_origin
import requests
from scipy.ndimage import map_coordinates, gaussian_filter

scene = "https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/45/R/UL/2024/12/S2A_45RUL_20241227_0_L2A/"
cover = "https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_N27E084_Map.tif"
base = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/10/"
cache = Path(sys.argv[1])
cache.mkdir(exist_ok=True, parents=True)
out = Path("public/map")


def download(url, key):
    path = cache / key
    if not path.exists():
        tmp = path.with_suffix(".partial")
        with requests.get(url, stream=True, timeout=120) as r:
            r.raise_for_status()
            with tmp.open("wb") as f:
                for block in r.iter_content(1 << 20):
                    f.write(block)
        tmp.replace(path)
    return path


def raster(key, url, bands=(1,), wide=False, nearest=False):
    n, step, x, z = (1024, 160, -80000, -110000) if wide else (1350, 20, -11000, -12000)
    array = np.zeros((len(bands), n, n), dtype="float32")
    with rasterio.open(download(url, key + ".tif")) as src:
        for dst, band in zip(array, bands):
            reproject(
                rasterio.band(src, band),
                dst,
                dst_crs="EPSG:4326",
                dst_transform=from_origin(
                    85.32 + x / 98600, 27.7 - z / 110800, step / 98600, step / 110800
                ),
                resampling=Resampling.nearest if nearest else Resampling.average,
            )
    return array.squeeze()


def ground():
    # 20 m cells, 3 bits for land type and 5 bits for local tone.
    # The class mask is the annual Sentinel-1/2 composite. TCI, red and
    # near infrared are simultaneous, from the dry-season Sentinel-2 pass.
    code = raster("class", cover, nearest=True)

    # Kathmandu straddles two adjacent swaths. Blend across the overlap
    # and exclude scene edges, terrain shadow, cloud and invalid samples.
    def pass_data(prefix, url):
        r, g, b = raster(prefix + "visual", url + "TCI.tif", (1, 2, 3))
        # Earth Search COGs already have the BOA offset applied.
        red = raster(prefix + "red", url + "B04.tif")
        nir = raster(prefix + "nir", url + "B08.tif")
        scl = raster(prefix + "scl", url + "SCL.tif", nearest=True)
        valid = np.isin(scl, [4, 5, 6]) & (nir + red > 100)
        return (
            valid,
            (nir - red) / np.maximum(nir + red, 100),
            (0.30 * r + 0.55 * g + 0.15 * b) / 255,
        )

    east, a, v = pass_data("", scene)
    west, b, w = pass_data(
        "west-", scene.replace("S2A_45RUL_20241227", "S2B_45RUL_20241215")
    )
    clean = east | west
    print("coverage", east.mean(), west.mean(), clean.mean())
    mix = np.where(east & west, 0.5, east.astype(np.float32))
    ndvi = np.where(clean, a * mix + b * (1 - mix), 0.35)
    light = gaussian_filter(np.where(clean, v * mix + w * (1 - mix), 0.41), 0.8)
    # Never create new roads, buildings, colliders or water surfaces from
    # mixed satellite pixels. They only set the ground's visual character.
    kind = np.select(
        [
            code == 10,
            code == 40,
            np.isin(code, [20, 30, 90, 95]),
            code == 60,
            code == 80,
        ],
        [1, 2, 3, 4, 5],
        default=0,
    )
    kind[(kind == 0) & (ndvi > 0.58)] = 3
    variation = np.clip((light - 0.39) * 0.89 + (0.36 - ndvi) * 0.33, -0.5, 0.5)
    value = np.rint((variation + 0.5) * 31).astype(np.uint8)
    layer = ((kind << 5) | value).astype(np.uint8)
    print(
        "Cells by cover class",
        np.bincount(kind.ravel()),
        "clear fraction",
        clean.mean(),
    )
    assert kind.shape == (1350, 1350) and clean.mean() > 0.88 and code.min() > 0
    (out / "landcover.bin").write_bytes(gzip.compress(layer.tobytes(), mtime=0))


def terrain():
    # True north is -Z. Use a second, far coarser DEM for the view beyond
    # the playable tiles. Keep the 40 m walk/drive grid separate.
    x = -80000 + (np.arange(1024) + 0.5) * 160
    z = -110000 + (np.arange(1024) + 0.5) * 160
    col = (265.32 + x / 98600) / 360 * 262144 - 0.5
    row = (1 - np.arcsinh(np.tan(np.radians(27.7 - z / 110800))) / np.pi) * 131072 - 0.5
    a, b = int((col.min() - 1) // 256), int((row.min() - 1) // 256)
    w, h = int((col.max() + 1) // 256) + 1 - a, int((row.max() + 1) // 256) + 1 - b
    print("Horizon z10", (a, b), (a + w - 1, b + h - 1))

    def fetch(idx):
        i, j = a + idx % w, b + idx // w
        p = download(f"{base}{i}/{j}.png", f"10-{i}-{j}.png")
        with Image.open(p) as im:
            r, g, b0 = np.asarray(im.convert("RGB"), dtype="float32").transpose(2, 0, 1)
        return r * 256 + g + b0 / 256 - 32768

    with ThreadPoolExecutor(5) as pool:
        mosaic = np.vstack(
            [
                np.hstack(t)
                for t in np.array_split(list(pool.map(fetch, range(h * w))), h)
            ]
        )
    y = map_coordinates(
        mosaic, np.meshgrid(row - b * 256, col - a * 256, indexing="ij"), order=1
    )
    code = raster("class", cover, wide=True, nearest=True)
    print("Backdrop DEM", y.min(), y.max(), "snow", np.sum(code == 70))
    assert y.min() > 0 and 6900 < y.max() < 9000 and code.min() > 0
    # RG encodes altitude in metres. B encodes a spectral land colour cue.
    # Forest 0, cropland 70, grass 100, built 130, rock 165, ice 255.
    tone = np.select(
        [code == 10, code == 40, code == 50, code == 60, code == 70],
        [0, 70, 130, 165, 255],
        default=100,
    )
    dem = np.rint(y).astype(np.uint16)
    packed = np.stack((dem >> 8, dem & 255, tone), axis=2).astype(np.uint8)
    (out / "ridges.bin").write_bytes(gzip.compress(packed.tobytes(), mtime=0))


if __name__ == "__main__":
    terrain()
    ground()
