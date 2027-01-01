"""Rebuild Open Nepal's 40 m lattice using Tilezen / Mapzen Terrain Tiles.

Run from the repository root. The argument is a cache directory for Terrarium
PNGs, or an existing .hgt.gz file to rebuild the previous Skadi terrain.
"""

from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
import gzip
import sys
import time
import urllib.request

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates

z, x = np.meshgrid(
    np.arange(-12000, 15001, 40), np.arange(-11000, 16001, 40), indexing="ij"
)
source = Path(sys.argv[1])
if source.is_file():
    a = np.frombuffer(gzip.open(source).read(), ">i2").reshape(3601, 3601)
    h = map_coordinates(
        gaussian_filter(a.astype(float), 2.8),
        [(0.30 + z / 110800) * 3600, (0.32 + x / 98600) * 3600],
        order=1,
    )
    mix = np.clip((np.hypot(x + 3650, z + 1250) - 220) / 380, 0, 1)
    h = 1300 + (h - 1300) * mix * mix * (3 - 2 * mix)
else:
    # Sample Web Mercator at pixel centres. Map coordinates are local metres,
    # with positive z pointing south. Keep a pixel border for interpolation.
    zoom = 13
    scale = 256 * 2**zoom
    col = (85.32 + x / 98600 + 180) / 360 * scale - 0.5
    lat = np.radians(27.70 - z / 110800)
    row = (1 - np.arcsinh(np.tan(lat)) / np.pi) * scale / 2 - 0.5
    x0 = int((col.min() - 1) // 256)
    z0 = int((row.min() - 1) // 256)
    nx = int((col.max() + 1) // 256) + 1 - x0
    nz = int((row.max() + 1) // 256) + 1 - z0
    surface = np.empty((nz * 256, nx * 256), dtype=np.float32)
    source.mkdir(parents=True, exist_ok=True)
    urls = [f"{zoom}/{x0+i}/{z0+j}.png" for j in range(nz) for i in range(nx)]
    base = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"

    def fetch(key):
        path = source / key
        if not path.exists():
            path.parent.mkdir(parents=True, exist_ok=True)
            for n in range(4):
                try:
                    with urllib.request.urlopen(base + key, timeout=45) as r:
                        path.write_bytes(r.read())
                    break
                except OSError:
                    if n == 3:
                        raise
                    time.sleep(2**n)
        with Image.open(path) as img:
            assert img.size == (256, 256)
            rgb = np.asarray(img.convert("RGB"), dtype=np.float32)
        return rgb[:, :, 0] * 256 + rgb[:, :, 1] + rgb[:, :, 2] / 256 - 32768

    with ThreadPoolExecutor(5) as pool:
        for k, heights in enumerate(pool.map(fetch, urls)):
            i, j = k % nx * 256, k // nx * 256
            surface[j : j + 256, i : i + 256] = heights
    assert surface.min() > 700 and surface.max() < 3400
    h = map_coordinates(surface, [row - z0 * 256, col - x0 * 256], order=1)
    # Smooth across the mosaic, never separately at tile edges. Preserve
    # smaller ridgelines while suppressing single-cell SRTM spikes.
    h = gaussian_filter(h, 1.58)
    print(len(urls), "Terrarium tiles", urls[0], urls[-1])
    print(
        "Tile digest",
        sha256(b"".join((source / k).read_bytes() for k in urls)).hexdigest(),
    )

# Store heights relative to 1300 m. Gameplay compresses slopes to 48%.
# Market and mission levelling is applied at runtime, not to the atlas.
print("Metres above sea level", h.min(), h.max())
game = (h - 1300) * 0.48
assert np.all(np.isfinite(game))
game.astype("<f4").tofile("public/relief.f32")
