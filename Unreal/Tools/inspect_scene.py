"""Independent Cycles inspection of the UE source geometry, not an Unreal test."""

import json
import math
import os
import struct
import sys
import time
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

base = Path(__file__).resolve().parents[1]
art = base / "SourceArt" / "Generated"
out = base.parent / "previews" / "ue"
out.mkdir(parents=True, exist_ok=True)
data = json.loads((art / "walk.json").read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "METAL"
prefs.refresh_devices()
for d in prefs.devices:
    d.use = d.type == "METAL"
assert any(d.use for d in prefs.devices)
scene.cycles.device = os.environ.get("CYCLES_DEVICE", "CPU")
scene.cycles.samples = 24
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 6
scene.cycles.transparent_max_bounces = 10
scene.render.resolution_x = 1920
scene.render.resolution_y = 1080
scene.render.resolution_percentage = 100
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.render.image_settings.file_format = "JPEG"
scene.render.image_settings.quality = 94


def image(key):
    path = (
        (base.parent / "public/assets" / data["textures"][key])
        if data["textures"][key]
        else (art / (key + ".png"))
    )
    return bpy.data.images.load(str(path), check_existing=True)


def shader(m):
    mat = bpy.data.materials.new(m)
    mat.use_nodes = True
    n = mat.node_tree.nodes
    link = mat.node_tree.links.new
    p = n.get("Principled BSDF")
    info = data["materials"][m]
    p.inputs["Roughness"].default_value = info["rough"]
    p.inputs["Metallic"].default_value = info["metal"]

    def tex(k, linear=False):
        node = n.new("ShaderNodeTexImage")
        node.image = image(k)
        if linear:
            node.image.colorspace_settings.name = "Non-Color"
        return node

    c = n.new("ShaderNodeVertexColor")
    c.layer_name = "Color"
    tint = c.outputs["Color"]
    if info["tex"]:
        albedo = tex(info["tex"])
        mul = n.new("ShaderNodeMixRGB")
        mul.blend_type = "MULTIPLY"
        mul.inputs[0].default_value = info.get("weight", 1)
        link(tint, mul.inputs[1])
        link(albedo.outputs[0], mul.inputs[2])
        tint = mul.outputs[0]
        if info.get("mask"):
            link(
                albedo.outputs[1] if info["mask"] == "alpha" else tex(info["mask"], True).outputs[0],
                p.inputs["Alpha"],
            )
    link(tint, p.inputs["Base Color"])
    if info.get("normal"):
        norm = n.new("ShaderNodeNormalMap")
        norm.inputs["Strength"].default_value = 0.68
        link(tex(info["normal"], True).outputs[0], norm.inputs["Color"])
        link(norm.outputs[0], p.inputs["Normal"])
    if info.get("arm") or info.get("orm"):
        parts = n.new("ShaderNodeSeparateColor")
        link(tex(info.get("arm") or info["orm"], True).outputs[0], parts.inputs[0])
        link(parts.outputs[1], p.inputs["Roughness"])
        if "orm" in info:
            link(parts.outputs[2], p.inputs["Metallic"])
    if info.get("roughmap"):
        link(tex(info["roughmap"], True).outputs[0], p.inputs["Roughness"])
    if "emit" in info:
        link(tint, p.inputs["Emission Color"])
        p.inputs["Emission Strength"].default_value = info["emit"]
    if info.get("glass"):
        mix = n.new("ShaderNodeMixShader")
        tr = n.new("ShaderNodeBsdfTransparent")
        fresnel = n.new("ShaderNodeFresnel")
        fresnel.inputs[0].default_value = 1.6
        link(fresnel.outputs[0], mix.inputs[0])
        link(tr.outputs[0], mix.inputs[1])
        link(p.outputs[0], mix.inputs[2])
        link(mix.outputs[0], n.get("Material Output").inputs[0])
        p.inputs["Metallic"].default_value = 0.9
    return mat


mats = {key: shader(key) for key in data["materials"]}
for asset in data["assets"]:
    key = asset["name"]
    with (art / "Blocks" / (key + ".wkm")).open("rb") as f:
        sig, n, t = struct.unpack("<4sII", f.read(12))
        assert sig == b"WK01"
        v = np.fromfile(f, "<f4", n * 11).reshape(n, 11)
        tri = np.fromfile(f, "<u4", t * 3)
    mesh = bpy.data.meshes.new(key)
    mesh.vertices.add(n)
    mesh.loops.add(len(tri))
    mesh.polygons.add(t)
    mesh.vertices.foreach_set("co", (v[:, :3] * [0.01, -0.01, 0.01]).astype("f").ravel())
    mesh.loops.foreach_set("vertex_index", tri.astype("i"))
    mesh.polygons.foreach_set("loop_start", np.arange(t, dtype="i") * 3)
    mesh.update()
    uv = mesh.uv_layers.new(name="UVMap")
    v[:, 7] = 1 - v[:, 7]
    uv.data.foreach_set("uv", v[tri, 6:8].ravel())
    colors = mesh.color_attributes.new(name="Color", type="FLOAT_COLOR", domain="POINT")
    colors.data.foreach_set("color", np.column_stack((v[:, 8:], np.ones(n, dtype="f"))).ravel())
    mesh.materials.append(mats[asset["material"]])
    if asset["material"] in ("Visitors", "Showroom", "Traffic", "Coconut"):
        mesh.polygons.foreach_set("use_smooth", np.ones(t, dtype=bool))
        mesh.normals_split_custom_set_from_vertices((v[:, 3:6] * [1, -1, 1]).tolist())
    obj = bpy.data.objects.new(key, mesh)
    scene.collection.objects.link(obj)
    if asset["dynamic"]:
        j = int(key[-1])
        obj.location = ([-31, 5, -57, 17, -3][j], -[2.1, -1.3, -4.715, 5.5, 2.1][j], -0.113)
world = scene.world = bpy.data.worlds.new("Waikiki")
world.use_nodes = True
env = world.node_tree.nodes.new("ShaderNodeTexEnvironment")
env.image = image("sky")
bg = world.node_tree.nodes.get("Background")
world.node_tree.links.new(env.outputs[0], bg.inputs[0])
bg.inputs[1].default_value = 1.48


def light(kind, pos, power):
    data = bpy.data.lights.new(kind, kind)
    o = bpy.data.objects.new(kind, data)
    scene.collection.objects.link(o)
    o.location = pos
    data.energy = power
    data.color = (1.0, 0.865, 0.705) if kind == "SUN" else (1.0, 0.66, 0.36)
    return o


sun = light("SUN", (-30, -20, 24), 6.25)
sun.rotation_euler = Vector((0.69, 0.64, -0.65)).to_track_quat("-Z", "Y").to_euler()
sun.data.angle = math.radians(1.45)
for x, y, z, power, r in data["lights"]:
    bulb = light("POINT", (x / 100, -y / 100, z / 100), power / 18.0)
    bulb.data.shadow_soft_size = 0.23
cam = scene.camera = bpy.data.objects.new("Walk", bpy.data.cameras.new("Walk"))
scene.collection.objects.link(cam)
views = {
    "home": (-36, -9.67, -11, -10.14, 3.01, 22),
    "front": (-15, 12, -14, -13, 5.25, 24),
    "entry": (-9, 11, -19, 17, 2.11, 20),
    "street": (-42, -9.5, -18, -12, 2.94, 20),
    "arcade": (-14, -12, -16, -52, 3.21, 19),
}
args = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else ["home"]
for view in args:
    x, y, u, v, dz, lens = views[view]
    cam.location = (x, -y, 1.616)
    cam.rotation_euler = Vector((u - x, y - v, dz)).to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = lens
    scene.render.filepath = str(out / (view + "-" + scene.cycles.device + ".jpg"))
    start = time.perf_counter()
    bpy.ops.render.render(write_still=True)
    print("CYCLES_" + scene.cycles.device, view, "seconds", round(time.perf_counter() - start, 2), flush=True)
