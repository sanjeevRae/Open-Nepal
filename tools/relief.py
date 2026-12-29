"""Generate a 40 m elevation lattice from AWS Terrain Tiles / Skadi N27E085."""

import gzip, sys, numpy as np
from scipy.ndimage import gaussian_filter, map_coordinates

a = np.frombuffer(gzip.open(sys.argv[1]).read(), ">i2").reshape(3601, 3601)
z, x = np.meshgrid(
    np.arange(-12000, 15001, 40), np.arange(-11000, 16001, 40), indexing="ij"
)
h = map_coordinates(
    gaussian_filter(a.astype(float), 2.8),
    [(0.30 + z / 110800) * 3600, (0.32 + x / 98600) * 3600],
    order=1,
)
# Compress grades for the vehicle controller and level the market.
h = (h - 1300) * 0.48
mix = np.clip((np.hypot(x + 3650, z + 1250) - 220) / 380, 0, 1)
h = h * mix * mix * (3 - 2 * mix)
print(h.min(), h.max())
h.astype("<f4").tofile("public/relief.f32")
