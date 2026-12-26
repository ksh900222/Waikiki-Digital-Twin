"""Pack the Kenney CC0 Car Kit from Carve's static GLB conversions.
Download https://www.getcarve.app/assets/collections/car.zip to previews/kenney.zip
and run python tools/cars.py with numpy. No network requests at runtime.
"""

from pathlib import Path
import json
import struct
import zipfile
import numpy as np

# name, target length / width / height in metres
models = [
    ("sedan", 4.59, 1.86, 1.48),
    ("suv", 4.73, 1.96, 1.77),
    ("taxi", 4.81, 1.92, 1.76),
    ("van", 5.03, 2.04, 1.91),
    ("sedan-sports", 4.51, 1.89, 1.38),
    ("suv-luxury", 4.92, 2.01, 1.74),
]


def unpack(glb):
    size = struct.unpack_from("<I", glb, 12)[0]
    meta = json.loads(glb[20 : 20 + size])
    blob = glb[size + 28 :]
    primitive = meta["meshes"][0]["primitives"][0]
    attrs = primitive["attributes"]

    def read(idx):
        a = meta["accessors"][idx]
        view = meta["bufferViews"][a["bufferView"]]
        dims = {"VEC3": 3, "VEC4": 4, "SCALAR": 1}[a["type"]]
        dtype = {5126: "<f4", 5121: "B", 5123: "<u2"}[a["componentType"]]
        return np.frombuffer(
            blob,
            dtype,
            a["count"] * dims,
            view.get("byteOffset", 0) + a.get("byteOffset", 0),
        ).reshape((-1, dims))

    return (
        read(attrs["POSITION"]),
        read(attrs["NORMAL"]),
        read(attrs["COLOR_0"]),
        read(primitive["indices"]),
    )


def pack(out, glb, name, length, width, height):
    p, n, colors, indices = unpack(glb)
    # Extend wheelbase and overhangs independently so wheel cross sections stay circular.
    x, y, z = p.T
    a, b = np.unique(z[y < 0.001])
    sy = height / y.max()
    sx = width / np.ptp(x)
    depth = np.ptp(z)
    wheel = 0.304
    stretch = length - depth * sy
    nz = z * sy + stretch * (
        np.interp(
            z,
            [z.min(), a - wheel, a + wheel, b - wheel, b + wheel, z.max()],
            [-0.5, -0.32, -0.32, 0.32, 0.32, 0.5],
        )
    )
    pos = np.column_stack((nz, y * sy, -x * sx))
    normal = np.column_stack((n[:, 2], n[:, 1], -n[:, 0]))
    rgb = colors[:, :3].copy()
    r, g, blue = rgb.astype(float).T
    role = np.zeros(len(x), dtype=np.uint8)
    paint = {
        "sedan": (r > 100) & (g > 21) & (g < 80),
        "sedan-sports": (r > 100) & (g > 21) & (g < 80),
        "suv": (g > 60) & (r < 0.45 * g),
        "van": (blue > 100) & (r < 0.5 * blue),
        "suv-luxury": (r > 160) & (g > 64) & (g < 180),
        "taxi": (r > 160) & (g > 64) & (g < 180),
    }[name]
    role[paint] = 1
    role[(blue > 220) & (g > 180) & (y > 0.56)] = 2
    role[(r > 110) & (g < 21) & (z < -0.91)] = 3
    role[(r > 210) & (g > 99) & (z > 0.96) & (y < 0.81)] = 4
    rgb[role == 2] = [9, 18, 25]
    rgb[role == 4] = [248, 234, 195]
    rgb[role == 1] = np.minimum(
        255, np.max(rgb[role == 1], axis=1)[:, None].astype(float) * 1.12
    )
    # 6 bytes signed millimetres + 3 signed normal bytes + RGB + material ID
    out.write(struct.pack("<II", len(pos), len(indices)))
    out.write(np.round(pos * 1000).astype("<i2").tobytes())
    out.write(np.round(normal * 127).astype("i1").tobytes())
    out.write(rgb.tobytes())
    out.write(role.tobytes())
    out.write(bytes((-out.tell()) % 2))
    out.write(indices.astype("<u2").tobytes())


with zipfile.ZipFile("previews/kenney.zip") as archive, Path(
    "public/assets/vehicles.bin"
).open("wb") as out:
    for name, *dims in models:
        pack(out, archive.read(f"car-{name}.glb"), name, *dims)
