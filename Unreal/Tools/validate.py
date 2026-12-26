"""Source checks that can run without UE, Xcode or third-party packages."""

import csv
import json
import math
import struct
import sys
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

base = Path(__file__).resolve().parents[1]
folder = base / "SourceArt" / "Generated"
info = json.loads((folder / "walk.json").read_text())
route = base / "Content" / "Route"
grid = (route / "collision.bin").read_bytes()
assert len(grid) == 1101 * 571
samples = list(csv.reader((route / "route.csv").open()))
assert len(samples) == 1001
distance = 0
prev = None
for index, row in enumerate(samples):
    x, y, yaw, pitch = map(float, row)
    assert abs(x + 6000 - 10 * index) < 1.0e-6 and -1100 < y < -900
    assert abs(yaw) < 90 and abs(pitch) < 30
    assert not grid[(round(y / 10) + 320) * 1101 + round(x / 10) + 650], index
    if prev is not None:
        distance += math.hypot(x - prev[0], y - prev[1])
    prev = (x, y)
assert abs(distance - 10000) < 2
assert not grid[520 * 1101 + 505] and grid[560 * 1101 + 505]
files = [folder / "walk.json"]
for d in info["materials"].values():
    for slot in ["mask", "tex", "normal", "arm", "orm", "roughmap"]:
        key = d.get(slot)
        if not key or key == "alpha":
            continue
        file = info["textures"][key]
        if file:
            assert Path(file).name == file
            assert (base.parent / "public" / "assets" / file).is_file(), file
        else:
            files.append(folder / (key + ".png"))
assert {a["name"] for a in info["assets"] if a["dynamic"]} == {f"Drive{i}" for i in range(5)}
assert len(set(a["name"] for a in info["assets"])) == len(info["assets"])
triangles = 0
for asset in info["assets"]:
    assert asset["material"] in info["materials"]
    file = folder / "Blocks" / (asset["name"] + ".wkm")
    files.append(file)
    b = file.read_bytes()
    signature, n, t = struct.unpack_from("<4sII", b)
    assert signature == b"WK01" and len(b) == 12 + n * 44 + t * 12 and t == asset["triangles"]
    vertices = memoryview(b)[12 : 12 + n * 44].cast("f")
    assert all(math.isfinite(x) for x in vertices)
    assert max(memoryview(b)[12 + n * 44 :].cast("I")) < n
    triangles += t
print(
    "Verified",
    len(samples),
    "camera samples,",
    round(distance / 100, 3),
    "m,",
    len(info["assets"]),
    "meshes,",
    triangles,
    "triangles",
)
if "--pack" in sys.argv:
    with ZipFile(base / "SourceArt" / "Street.zip", "w", compression=ZIP_DEFLATED, compresslevel=6) as z:
        for file in sorted(set(files)):
            z.write(file, file.relative_to(folder))
    print("Wrote Street.zip with all meshes and local atlases.")
