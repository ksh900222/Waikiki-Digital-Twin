"""Bake an 8 m periodic dry-sand tile. RG = surface normal XZ, B = cavity depth."""
from pathlib import Path

import numpy as np
from PIL import Image

rng = np.random.default_rng(749)
size = 512
pixels = size / 8
terrain = np.zeros((size, size))
z, x = np.mgrid[-28:29, -28:29]
for _ in range(1140):
    # Displaced sand around a compressed patch, worn down by later traffic.
    angle = rng.uniform(0, np.pi)
    c, s = np.cos(angle), np.sin(angle)
    u = (x * c + z * s) / (pixels * rng.uniform(.048, .097))
    v = (z * c - x * s) / (pixels * rng.uniform(.075, .17))
    r = np.hypot(u + .12 * np.sin(4 * v), v)
    patch = .36 * np.exp(-7 * (r - 1.22)**2) - np.exp(-1.4 * r**2)
    i, j = rng.integers(size, size=2)
    terrain[(i + z) % size, (j + x) % size] += rng.uniform(.009, .037) * patch

for scale, amplitude in [(1, .001), (2, .003), (4, .006), (8, .009)]:
    noise = rng.normal(size=terrain.shape)
    for axis in (0, 1):
        for _ in range(scale**2):
            noise = .5 * noise + .25 * (np.roll(noise, 1, axis) + np.roll(noise, -1, axis))
    terrain += noise * amplitude / noise.std()

nz, nx = [(np.roll(terrain, 1, a) - np.roll(terrain, -1, a)) * pixels / 2 for a in (0, 1)]
length = np.sqrt(1 + nx**2 + nz**2)
data = np.stack([.5 + .5 * nx / length, .5 + .5 * nz / length, .36 - terrain * 14], axis=-1)
out = Path(__file__).resolve().parents[1] / 'public/island/sand-relief.jpg'
Image.fromarray((np.clip(data[::-1], 0, 1) * 255).round().astype('uint8')).save(out, quality=88, subsampling=0)
