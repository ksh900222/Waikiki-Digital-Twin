"""Create spatially partitioned, indexed, centimetre-scale UE source meshes.
Uses only local public data. No aerial or street photographs are imported.
"""

import json
import math
import struct
from collections import defaultdict
from pathlib import Path

import numpy as np

base = Path(__file__).resolve().parents[1]
art = base / "SourceArt" / "Generated"
source = json.loads((art / "scene.json").read_text())
out = art / "Blocks"
out.mkdir(exist_ok=True)
for f in out.glob("*.wkm"):
    f.unlink()
chunks = defaultdict(list)
materials = {}


# material: base image, roughness, metal, texture variations
def material(key, tex="", rough=0.65, metal=0.0, **other):
    materials[key] = dict(tex=tex, rough=rough, metal=metal, **other)


material("Porcelain", "concrete", 0.65, weight=0.12)
material("Metal", "", 0.235, 0.76)
material("Brushed", "", 0.34, 0.52)
material("Lamps", "", 0.24, emit=8.0)
material("Letters", "", 0.28, 0.3, emit=0.16)
material("Windows", "", 0.095, 0.12, glass=True)
material("Palm", "", 0.61, leaves=True)
material("Ground", "concrete", 0.93)
material("Plaster", "concrete", 0.82, weight=0.24)
material("Koa", "wood", 0.71, normal="woodNormal", roughmap="woodRough", weight=0.85)
material("Limestone", "stone", 0.82, normal="stoneNormal", roughmap="stoneRough", weight=0.49)
material("Pavers", "paving", 0.91, normal="pavingNormal", arm="pavingARM")
material("Lane", "asphalt", 0.95, normal="asphaltNormal", arm="asphaltARM")
material("Counters", "shops", 0.46, emit=0.29)
material("Wayfinding", "atlas4", 0.54, emit=0.22)
material("Coconut", "bark", 0.82, normal="barkNormal")
material("Hedge", "atlas5", 0.72, mask="alpha")
material("Fern", "fern", 0.63, leaves=True)
material("Calathea", "leaf", 0.47, mask="cutout", leaves=True)
material("Visitors", "people", 0.65)
material("Showroom", "evPaint", 0.68, normal="evNormal", orm="evFinish")
material("Traffic", "fleetPaint", 0.64, normal="fleetNormal", orm="fleetFinish")
for j in range(4):
    material("Facade" + str(j), "atlas" + str(j), 0.37 if j != 3 else 0.85)


def append(key, v, ix, tile=""):
    if len(ix) == 0:
        return
    used, idx = np.unique(ix.ravel(), return_inverse=True)
    chunks[(key, tile)].append((v[used].astype("<f4"), idx.reshape(-1, 3)))


def partition(key, v, ix):
    p = v[ix, :3]
    lo, hi = p.min(1), p.max(1)
    limit = 360 if key.startswith("Facade") or key == "Ground" else (220 if key == "Lane" else 81)
    mask = (
        (lo[:, 0] < limit) & (hi[:, 0] > -limit - 15) & (lo[:, 1] < limit * 0.72) & (hi[:, 1] > -limit * 0.72)
    )
    mask &= np.linalg.norm(np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0]), axis=1) > 1.0e-7
    ix = ix[mask]
    if not len(ix):
        return
    # Keep each object together for distance fields and triangle reduction.
    if key in ("Brushed", "Letters", "Lamps", "Metal", "Wayfinding", "Hedge", "Ground") or key.startswith(
        "Facade"
    ):
        return append(key, v, ix)
    if len(v) < 50000 and np.ptp(v[:, 0]) < 22:
        pt = v[:, :2].mean(0)
        return append(key, v, ix, f"_{int((pt[0] + 100) // 24):02d}_{int(pt[1] > 0)}")
    ctr = p[mask].mean(1)
    tiles = (np.clip((ctr[:, 0] + 100) // 24, 0, 9) * 2 + (ctr[:, 1] > 0)).astype(int)
    for tile in np.unique(tiles):
        append(key, v, ix[tiles == tile], f"_{tile // 2:02d}_{tile % 2}")


a = math.atan2(0.691, 0.723)
C, S = math.cos(a), math.sin(a)
basis = np.array([[C, 0, S], [-S, 0, C], [0, 1, 0]])
for g in source["meshes"]:
    i = g["id"]
    name = g["name"]
    moving = name.startswith("Drive")
    key = {
        "asphalt": "Lane",
        "paving": "Pavers",
        "shops": "Counters",
        "leaf": "Calathea",
        "fern": "Fern",
        "wood": "Koa",
        "stone": "Limestone",
        "bark": "Coconut",
        "evPaint": "Showroom",
        "fleetPaint": "Traffic",
        "people": "Visitors",
        "concrete": "Ground",
        "atlas4": "Wayfinding",
        "atlas5": "Hedge",
    }.get(g["tex"], "Porcelain")
    if g["tex"] in ["atlas0", "atlas1", "atlas2", "atlas3"]:
        key = "Facade" + g["tex"][-1]
    if name == "Leaf sprays":
        key = "Hedge"
        materials[key]["tex"] = g["tex"]
    if name == "Coconut palms":
        key = "DistantPalm"
        material(key, g["tex"], 0.69, mask="alpha")
    if name == "plaster":
        key = "Plaster"
    if name == "Showroom glass":
        key = "Windows"
    if name == "Coconut leaflets":
        key = "Palm"
    if name == "IcosahedronGeometry":
        key = "Palm"
    if g["emit"]:
        key = "Letters"
    elif g["basic"]:
        key = "Lamps"
    elif g["metal"] and not g["tex"]:
        key = "Metal"
    v0 = np.fromfile(art / f"v{i}", dtype="<f4").reshape(-1, 11)
    ix = np.fromfile(art / f"i{i}", dtype="<u4").reshape(-1, 3)
    if g.get("flip"):
        v0[:, 7] = 1 - v0[:, 7]
    for row in np.fromfile(art / f"m{i}", dtype="<f4").reshape(-1, 19):
        mat = row[:16].reshape(4, 4).T
        R = mat[:3, :3]
        if abs(np.linalg.det(R)) < 1.0e-11:
            continue
        v = v0.copy()
        v[:, 8:] *= row[16:]
        if name in ("koa", "plaster", "shell", "BoxGeometry"):
            p = v[:, :3] * np.linalg.norm(R, axis=0)
            sides = np.argmax(abs(v[:, 3:6]), axis=1)
            v[:, 6:8] = (
                np.stack((np.where(sides == 0, p[:, 2], p[:, 0]), np.where(sides == 1, p[:, 2], p[:, 1])), 1)
                / dict(koa=2.6, shell=3.85).get(name, 3.5)
                + mat[[0, 2], 3] * 0.18
            )
        if key == "Pavers":
            v[:, 8:] *= [1.25, 1.06, 0.96]
        if key == "Lane":
            v[:, 8:] *= [1.67, 1.69, 1.7]
        if key == "Windows":
            v[:, 8:] = [0.62, 0.81, 0.86]
        if key == "Koa":
            v[:, 8:] *= 2.2
        if key == "Limestone":
            v[:, 8:] *= 1.22
        if key == "Palm" and name.startswith("Icosa") and np.linalg.norm(R[:, 0]) > 2:
            continue
        if moving:
            v[:, :3] = v0[:, [0, 2, 1]]
            v[:, 3:6] = v0[:, [3, 5, 4]]
            append(key, v, ix, name)
            continue
        v[:, :3] = (v[:, :3] @ R.T + mat[:3, 3] + [0, -2.234, 41]) @ basis.T
        v[:, 3:6] = v[:, 3:6] @ np.linalg.inv(R) @ basis.T
        v[:, 3:6] /= np.maximum(1.0e-12, np.linalg.norm(v[:, 3:6], axis=1, keepdims=True))
        k = key
        if name == "CylinderGeometry" and not g["tex"] and 0.02 < np.linalg.norm(R[:, 0]) < 0.22:
            k = "Brushed"
        partition(k, v, ix)
# Additional depth in the UE storefronts. Side walls and shelves are lit
# independently of the back plates. Units here are metres above the sidewalk.
cube_id = next(g["id"] for g in source["meshes"] if g["name"] == "BoxGeometry" and g["tri"] == 12)
cube = np.fromfile(art / f"v{cube_id}", dtype="<f4").reshape(-1, 11)
faces = np.fromfile(art / f"i{cube_id}", dtype="<u4").reshape(-1, 3)


def box(k, x, y, z, w, d, h, col):
    v = cube.copy()
    v[:, :3] = cube[:, [0, 2, 1]] * [w, d, h] + [x, y, z]
    v[:, 3:6] = cube[:, [3, 5, 4]]
    v[:, 8:] = np.array(col) / 255
    partition(k, v, faces)


lights = []


def bulb(x, y, z, watts, radius):
    lights.append([round(x * 100), round(y * 100), round(z * 100), watts, radius])


for x, y in [(-40, -13.7), (-29.5, -13.7), (-31, 18.5), (-22.5, 18.5), (-7, 18.5), (0.4, 18.5)]:
    for side in [-1, 1]:
        xx = x + side * 2.53
        bulb(xx, y, 2.96, 730, 340)
        box("Lamps", xx, y, 2.985, 1.83, 0.078, 0.036, [255, 211, 139])
        back = y + (-0.82 if y < 0 else 0.55)
        for rz in [1.12, 1.68, 2.24]:
            box("Koa", xx, back, rz, 2.2, 0.35, 0.045, [68, 39, 25])
            box("Metal", xx, back, rz + 0.022, 2.2, 0.37, 0.01, [181, 116, 64])
            for j in range(5):
                xc = xx - 0.79 + 0.39 * j
                box(
                    "Porcelain",
                    xc,
                    back,
                    rz + 0.119,
                    0.24,
                    0.19,
                    0.17,
                    [[40, 24, 15], [194, 146, 89], [19, 24, 29], [90, 22, 11]][(j + int(rz * 8)) % 4],
                )
                box("Metal", xc, back, rz + 0.15, 0.039, 0.204, 0.027, [227, 177, 95])
        for dx in [-1.13, 1.13]:
            box("Metal", xx + dx, back, 1.7, 0.025, 0.32, 1.8, [158, 103, 52])
for x, y in [
    (-14.5, 18.7),
    (-14.5, 22.75),
    (-17.5, -16.3),
    (-11.5, -16.3),
    (-17.5, -22.6),
    (-11.5, -22.6),
    (-14.5, -25.8),
]:
    bulb(x, y, 3.03, 1400, 455)
for x in [-1.8, 1.5, 3.72]:
    bulb(x, -15.2, 3.28, 1080, 420)
    bulb(x, -15.2, 8.9, 940, 448)
box("Ground", 0, 0, -0.34, 850, 720, 0.16, [102, 105, 103])
# Split into independent objects. UE can build these as ordinary static meshes.
assets = []
for (key, tile), parts in sorted(chunks.items()):
    offset = 0
    ind = []
    for v, t in parts:
        ind.append(t + offset)
        offset += len(v)
    v = np.concatenate([p[0] for p in parts])
    f = np.concatenate(ind).astype("<u4")
    assert np.isfinite(v).all() and f.max() < len(v)
    v[:, :3] *= 100
    v[:, 8:] = v[:, 8:].clip(0, 1)
    name = tile if tile.startswith("Drive") else key + tile
    file = out / (name + ".wkm")
    with file.open("wb") as stream:
        stream.write(struct.pack("<4sII", b"WK01", len(v), len(f)))
        v.tofile(stream)
        f.tofile(stream)
    assets.append(dict(name=name, material=key, triangles=len(f), dynamic=name.startswith("Drive")))
route = np.array(source["tour"])
# Blend the source road's 10 cm centreline seam across 4 m to avoid a
# one-frame lateral jerk while looking towards the hotel.
u = route[:, 0]
blend = np.clip((u + 24) / 4, 0, 1)
blend = blend * blend * (3 - 2 * blend)
route[:, 1] = (1 - blend) * (-9.8 - (u + 22) * 0.009) + blend * (-9.7)
route[:, :2] *= 100
route[:, 2:] = np.degrees(route[:, 2:])
np.savetxt(art / "route.csv", route, delimiter=",", fmt="%.6f")
(art / "walk.json").write_text(
    json.dumps(dict(assets=assets, materials=materials, textures=source["textures"], lights=lights), indent=1)
)
import shutil

for part in ("collision.bin", "route.csv"):
    shutil.copyfile(art / part, base / "Content" / "Route" / part)
print(
    len(assets), "objects,", sum(m["triangles"] for m in assets), "triangles,", len(lights), "interior lights"
)
