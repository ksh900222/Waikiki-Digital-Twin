"""Export reusable local-metre Blender meshes with hard and split normals."""

import struct
from math import cos, pi, sin
from pathlib import Path

import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)
out = Path(__file__).resolve().parents[1] / "public/island/furniture.bin"


def export(stream, ob):
    ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get())
    mesh = ev.to_mesh()
    mesh.calc_loop_triangles()
    stream.write(struct.pack("<I", 3 * len(mesh.loop_triangles)))
    for tri in mesh.loop_triangles:
        for i in tri.loops:
            p = mesh.vertices[mesh.loops[i].vertex_index].co
            n = mesh.corner_normals[i].vector
            stream.write(struct.pack("<6f", p.x, p.z, -p.y, n.x, n.z, -n.y))
    ev.to_mesh_clear()


def object_from(name, vs, fs):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vs, [], fs)
    mesh.update()
    ob = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(ob)
    return ob


def canopy():
    vs = []
    fs = []
    # Model one fabric gore, from the centre cap to the scalloped valance.
    for j in range(10):
        t = min(1, j / 7)
        for i in range(9):
            u = i / 8
            phi = (u - 0.5) * pi / 6
            sag = sin(pi * u)
            r = 0.015 + t * 1.575
            radius = r * (1 - 0.028 * sag * t) + 0.011 * sin(pi * u * 6) * max(0, j - 7)
            drop = 0.54 * t**1.86 + sag * 0.074 * t**1.5
            drop += max(0, j - 7) * (0.052 + 0.046 * sag)
            h = 2.477 - drop + 0.009 * sin(pi * u * 10) * t * t
            vs.append((radius * cos(phi), radius * sin(phi), h))
            k = len(vs) - 1
            if i and j:
                fs.append((k - 10, k - 1, k, k - 9))
    ob = object_from("Woven canopy", vs, fs)
    for f in ob.data.polygons:
        f.use_smooth = True
    return ob


def pillow(w, h, d):
    bpy.ops.mesh.primitive_cube_add(size=1)
    ob = bpy.context.object
    ob.dimensions = (w, d, h)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bevel = ob.modifiers.new("Round fabric piping", "BEVEL")
    bevel.width = min(h * 0.44, 0.055)
    bevel.segments = 4
    bpy.ops.object.modifier_apply(modifier=bevel.name)
    sub = ob.modifiers.new("Soft edges", "SUBSURF")
    sub.levels = 1
    bpy.ops.object.modifier_apply(modifier=sub.name)
    for v in ob.data.vertices:
        p = v.co
        p.z += 0.1 * h * (1 - (p.x * 2 / w) ** 2) * (1 - (p.y * 2 / d) ** 2)
        p.x /= w
        p.y /= d
        p.z /= h
    for f in ob.data.polygons:
        f.use_smooth = True
    return ob


def pot():
    vs = []
    fs = []
    # Lathed ceramic planter with recessed earth line and rolled lip.
    for rad, h in [
        (0.001, 0.01),
        (0.28, 0.01),
        (0.32, 0.06),
        (0.34, 0.30),
        (0.416, 0.79),
        (0.44, 0.82),
        (0.44, 0.92),
        (0.41, 0.96),
        (0.37, 0.96),
        (0.36, 0.91),
        (0.36, 0.81),
        (0.001, 0.81),
    ]:
        for j in range(24):
            a = 2 * pi * j / 24
            vs.append((cos(a) * rad, sin(a) * rad, h))
            i = len(vs) - 1
            if i >= 24:
                k = i + 1 if j < 23 else i - 23
                fs.append((i - 24, k - 24, k, i))
    ob = object_from("Terracotta", vs, fs)
    for f in ob.data.polygons:
        f.use_smooth = True
    return ob


def square():
    """Eight tensioned panels and a soft drop edge for the pool parasols."""
    vs, fs = [], []
    for side in range(4):
        a = pi * side / 2
        for j in range(15):
            r = min(1, j / 12)
            for i in range(21):
                u = i / 10 - 1
                x, y = 1.57*r*u, 1.57*r
                sag = sin(pi*u)**2
                z = -.60*r**.78 - .069*r*sag
                if j > 12:
                    z -= (j-12)*(.05+.011*sag)
                    y += (j-12)*.007
                vs.append((x*cos(a)-y*sin(a), x*sin(a)+y*cos(a), z))
                k = len(vs)-1
                if i and j:
                    fs.append((k-22,k-21,k,k-1) if j>1 else (k-22,k,k-1))
    ob = object_from("Canvas",vs,fs)
    for face in ob.data.polygons:
        face.use_smooth = True
    return ob


with out.with_name("parasol.bin").open("wb") as stream:
    export(stream, square())


with out.open("wb") as stream:
    for ob in [canopy(), pillow(0.68, 0.082, 1.49), pillow(0.56, 0.12, 0.211), pot()]:
        export(stream, ob)
