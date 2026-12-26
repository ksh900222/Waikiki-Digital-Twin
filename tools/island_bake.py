"""Blender 5.2. Bake diffuse sky + wall bounce separately from the moving sun."""

import json
from pathlib import Path

import bpy
from mathutils import Vector
from mathutils.geometry import tessellate_polygon

root = Path(__file__).resolve().parents[1] / "public"
(root.parent / "previews/island").mkdir(parents=True, exist_ok=True)
data = json.loads((root / "assets/waikiki.json").read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "METAL"
prefs.refresh_devices()
for d in prefs.devices:
    d.use = d.type == "METAL"
scene.cycles.device = "GPU" if any(d.use for d in prefs.devices) else "CPU"
scene.cycles.samples = 64
scene.cycles.max_bounces = 4
scene.cycles.diffuse_bounces = 3
world = scene.world = bpy.data.worlds.new("Diffuse overcast")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.95, 0.98, 1, 1)


def surface(name, p, f, color):
    geo = bpy.data.meshes.new(name)
    geo.from_pydata(p, [], f)
    geo.update()
    ob = bpy.data.objects.new(name, geo)
    scene.collection.objects.link(ob)
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = 1
    geo.materials.append(mat)
    return ob


points, faces = [], []
for b in data["buildings"]:
    loops = []
    for ring in [b["p"], *b["holes"]]:
        ring = ring[:-1] if ring[0] == ring[-1] else ring
        if len(ring) < 3:
            continue
        loops.append([Vector((x, -z, b["h"])) for x, z in ring])
        for (a, c), (x, z) in zip(ring, ring[1:] + ring[:1]):
            if (a, c) == (x, z):
                continue
            n = len(points)
            points.extend([(a, -c, -0.1), (x, -z, -0.1), (x, -z, b["h"]), (a, -c, b["h"])])
            faces.append((n, n + 1, n + 2, n + 3))
    if loops:
        n = len(points)
        for path in loops:
            points.extend(path)
        for face in tessellate_polygon(loops):
            faces.append(tuple(n + i for i in face))
surface("Massings", points, faces, (0.44, 0.39, 0.34))
floor = surface(
    "Irradiance",
    [(-640, -640, 0), (640, -640, 0), (640, 640, 0), (-640, 640, 0)],
    [(0, 1, 2, 3)],
    (0.52, 0.48, 0.41),
)
layer = floor.data.uv_layers.new()
for i, uv in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]):
    layer.data[i].uv = uv
img = bpy.data.images.new("Bounce", 2048, 2048, alpha=False, float_buffer=True)
img.colorspace_settings.name = "Non-Color"
nodes = floor.data.materials[0].node_tree.nodes
tex = nodes.new("ShaderNodeTexImage")
tex.image = img
nodes.active = tex
floor.select_set(True)
bpy.context.view_layer.objects.active = floor
bpy.ops.object.bake(type="DIFFUSE", pass_filter={"DIRECT", "INDIRECT"}, margin=0)
import numpy as np

pixels = np.empty(2048 * 2048 * 4, dtype="f")
img.pixels.foreach_get(pixels)
pix = pixels.reshape(2048, 2048, 4)
scale = np.median(pix[:128, :128, 2])
print("Sky level", scale, "range", pix.min(), pix.max(), flush=True)
assert scale > 0
# Bilateral filter a static diffuse bake without blurring shadow discontinuities.
rgb = pix[:, :, :3] / scale
for stride in (1, 2, 3):
    acc = rgb.copy()
    weight = 1
    for dx, dy in [(0, 1), (1, 0), (-1, 0), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)]:
        sample = np.roll(rgb, (stride * dx, stride * dy), axis=(0, 1))
        k = np.exp(-(((rgb[:, :, 1:2] - sample[:, :, 1:2]) / 0.19) ** 2))
        weight = weight + k
        acc += sample * k
    rgb = acc / weight
pix[:, :, :3] = np.clip(rgb, 0, 1)
img.pixels.foreach_set(pixels)
img.filepath_raw = str(root.parent / "previews/island/bounce.png")
img.file_format = "PNG"
img.save()
# Transport the luminance field in north-to-south order. Each byte is linear.
(pix[::-1, :, 1] * 255).round().astype("u1").tofile(root.parent / "previews/island/sky.raw")
