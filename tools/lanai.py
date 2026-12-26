"""Model a hotel room grid for the far LOD. Orthographic Cycles atlas, no photographs."""

import math
import random
from pathlib import Path

import bpy

rng = random.Random(93742)
r = rng.random
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "METAL"
prefs.refresh_devices()
for d in prefs.devices:
    d.use = d.type == "METAL"
scene.cycles.device = "GPU" if any(d.use for d in prefs.devices) else "CPU"
scene.cycles.samples = 24
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 5
scene.render.resolution_x = scene.render.resolution_y = 2048
scene.render.resolution_percentage = 100
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.world = bpy.data.worlds.new("Courtyard")
scene.world.color = (0.62, 0.78, 0.95)
scene.world.use_nodes = True
scene.world.node_tree.nodes["Background"].inputs[0].default_value = (0.68, 0.83, 1, 1)
materials = {}
verts = []
faces = []
slots = []


def mat(hexcolor):
    if hexcolor not in materials:
        m = bpy.data.materials.new(str(hexcolor))
        m.diffuse_color = tuple(((hexcolor >> j & 255) / 255) ** 2.2 for j in [16, 8, 0]) + (1,)
        m.use_nodes = True
        shader = m.node_tree.nodes["Principled BSDF"]
        shader.inputs["Base Color"].default_value = m.diffuse_color
        shader.inputs["Roughness"].default_value = 0.69
        materials[hexcolor] = m
    return list(materials).index(hexcolor)


def face(points, c):
    faces.append(list(range(len(verts), len(verts) + len(points))))
    verts.extend([(X + x, -depth, Z + z) for x, z, depth in points])
    slots.append(mat(c))


def box(x, y, z, w, h, d, c):
    p = [
        (x + i * w * 0.5, y + j * h * 0.5, z + k * d * 0.5) for i in [-1, 1] for j in [-1, 1] for k in [-1, 1]
    ]
    for row in [(1, 5, 7, 3), (4, 0, 2, 6), (3, 7, 6, 2), (0, 4, 5, 1), (0, 1, 3, 2), (5, 4, 6, 7)]:
        face([p[i] for i in row], c)


white = 0xFFF8EB
for j in range(8):
    for i in range(8):
        X, Z = i * 4 + 2, j * 4
        frame = rng.choice([0x4C4944, 0x625F55, 0x364043, 0xABA797])
        sky = rng.choice([0x426473, 0x355165, 0x33515E, 0x284551, 0x3E5561, 0x577387])
        box(0, 2, -0.15, 4, 4, 0.15, sky)
        box(0, 0.1, 0.64, 4, 0.2, 1.7, white)
        box(0, 3.84, 0.28, 4, 0.32, 0.84, white)
        for side in [-1, 1]:
            box(side * 1.924, 2, 0.43, 0.15, 4, 1.08, white)
            cover = r() ** 2 * 1.48 + 0.1
            curtain = rng.choice([0xC6B8A3, 0xE5DBC6, 0x95A2A4, 0xA4B0AA])
            for q in range(32):

                def cloth(t, y):
                    return side * (1.81 - cover * t / 32), y, 0.014 + math.cos(t * 1.75) * 0.054

                face([cloth(q, 0.2), cloth(q + 1, 0.2), cloth(q + 1, 3.75), cloth(q, 3.75)], curtain)
        for x in [-1.8, -0.88, 0, 0.88, 1.8]:
            box(x, 1.96, 0.113, 0.054, 3.55, 0.097, frame)
        for y in [0.3, 3.03, 3.67]:
            box(0, y, 0.119, 3.7, 0.06, 0.081, frame)
        if r() < 0.52:
            x = rng.choice([-0.96, 0.96])
            for y in [0.58, 0.64, 0.70, 0.76, 0.82, 0.88, 0.94, 1.0, 1.06]:
                box(x, y, 0.78, 0.62, 0.05, 0.055, 0x875837)
            box(x, 0.53, 1, 0.62, 0.09, 0.51, 0xDDD4BD)
            for s in [-1, 1]:
                box(x + s * 0.25, 0.39, 1, 0.046, 0.4, 0.05, 0x584939)
        for y in [0.28, 1.38]:
            box(0, y, 1.37, 4, 0.067, 0.085, 0xDDD8C8)
        for m in range(25):
            box((m - 12) * 0.16, 0.82, 1.37, 0.027, 1.07, 0.034, 0xC7C9BF)
X = 16
Z = 32
box(0, 0, 0.64, 32, 0.2, 1.7, white)
geo = bpy.data.meshes.new("Hotel")
geo.from_pydata(verts, [], faces)
for m in materials.values():
    geo.materials.append(m)
geo.polygons.foreach_set("material_index", slots)
geo.update()
building = bpy.data.objects.new("Lanais", geo)
scene.collection.objects.link(building)
bpy.ops.object.light_add(type="SUN", rotation=(0.97, 0.26, -0.41))
bpy.context.object.data.energy = 2.35
bpy.context.object.data.angle = 0.25
bpy.ops.object.camera_add(location=(16, -50, 16), rotation=(math.pi / 2, 0, 0))
scene.camera = bpy.context.object
scene.camera.data.type = "ORTHO"
scene.camera.data.ortho_scale = 32
scene.render.image_settings.file_format = "JPEG"
scene.render.image_settings.quality = 96
scene.render.filepath = str(Path(__file__).resolve().parents[1] / "public/island/lanai.jpg")
bpy.ops.render.render(write_still=True)
