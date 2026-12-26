"""Pack Mint CC0 models for the street renderer. Requires NumPy and Pillow.

Save the GLBs from https://mint.gg/free-3d-models/<slug> under previews/
using <slug>.glb as the file name. Use ev.glb for white-electric-car.
"""
import io
import json
from pathlib import Path
import struct
import numpy as np
from PIL import Image

path = Path("public/assets")


def load(name):
    data = Path("previews", name + ".glb").read_bytes()
    size = struct.unpack_from("<I", data, 12)[0]
    meta = json.loads(data[20 : 20 + size])
    blob = data[28 + size :]

    def segment(i):
        b = meta["bufferViews"][i]
        start = b.get("byteOffset", 0)
        return blob[start : start + b["byteLength"]]

    def array(i, width):
        a = meta["accessors"][i]
        dtype = {5126: "<f4", 5125: "<u4", 5123: "<u2"}[a["componentType"]]
        return np.frombuffer(segment(a["bufferView"]), dtype).reshape(-1, width)

    p, n, uv, ix = array(0, 3), array(1, 3), array(2, 2), array(3, 1)
    images = {a["name"]: segment(a["bufferView"]) for a in meta["images"]}
    return p, n, uv, ix, images


def pack(out, p, n, uv, ix):
    assert ix.max() < len(p) < 65536
    out.write(struct.pack("<II", len(p), len(ix)))
    out.write(np.rint(p * 1000).astype("<i2").tobytes())
    out.write(np.rint(n * 127).astype("i1").tobytes())
    out.write(bytes(len(n) % 2))
    out.write(np.rint(uv * 65535).astype("<u2").tobytes())
    out.write(ix.astype("<u2").tobytes())
    out.write(bytes(-out.tell() % 4))


def sedan():
    p, n, uv, ix, images = load("ev")
    # Street traffic follows local +X with tyres on the road.
    pos = p.copy()
    pos[:, 1] -= p[:, 1].min()
    pos *= 4.79 / np.ptp(pos[:, 2])
    with (path / "sedan.bin").open("wb") as out:
        def rotate(values):
            return values[:, [2, 1, 0]] * [1, 1, -1]
        pack(out, rotate(pos), rotate(n), uv, ix)
    for name, raw in images.items():
        assert name in ("diffuse", "orm", "normal")
        file = path / ("ev-" + name + ".jpg")
        if name == "diffuse":
            file.write_bytes(raw)
        else:
            tex = Image.open(io.BytesIO(raw))
            tex.thumbnail((768, 768), Image.Resampling.LANCZOS)
            tex.save(file, quality=88)


def people():
    models = [
        ("man-in-hawaiian-shirt", 1.79),
        ("woman-in-shorts", 1.66),
        ("man-in-shorts", 1.73),
        ("man-in-polo-shirt", 1.81),
    ]
    atlas = Image.new("RGB", (2048, 2048))
    with (path / "pedestrians.bin").open("wb") as out:
        for i, (slug, height) in enumerate(models):
            p, n, uv, ix, images = load(slug)
            pos = p.copy()
            pos[:, 1] -= p[:, 1].min()
            pos *= height / np.ptp(pos[:, 1])
            x, y = i % 2, i // 2
            tex = Image.open(io.BytesIO(images["diffuse"]))
            atlas.paste(tex.resize((1024, 1024), Image.Resampling.LANCZOS), (x*1024, y*1024))
            pack(out, pos, n, (uv + [x, y]) * 0.5, ix)
    atlas.save(path / "pedestrians.jpg", quality=89)


if __name__ == "__main__":
    sedan()
    people()
