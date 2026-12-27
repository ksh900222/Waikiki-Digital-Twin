"""Blender --background --python tools/waikiki_canoe.py. Local units are metres."""
from math import pi, sin, cos
from pathlib import Path
import struct
import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)


def sweep(file, name, section, rows=40):
    rings = [section(2*i/rows-1) for i in range(rows+1)]
    n = len(rings[0])
    faces = []
    for j in range(rows):
        for k in range(n):
            a, b = j*n+k, j*n+(k+1)%n
            faces.append((a, b, b+n, a+n))
    faces.extend([tuple(reversed(range(n))), tuple(range(rows*n, (rows+1)*n))])
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([p for row in rings for p in row], [], faces)
    mesh.update()
    for face in list(mesh.polygons)[:-2]:
        face.use_smooth = True
    mesh.calc_loop_triangles()
    file.write(struct.pack('<I', 3*len(mesh.loop_triangles)))
    for tri in mesh.loop_triangles:
        for i in tri.loops:
            p = mesh.vertices[mesh.loops[i].vertex_index].co
            v = mesh.corner_normals[i].vector
            file.write(struct.pack('<6f', p.x, p.z, -p.y, v.x, v.z, -v.y))


def shell(t):
    # Hollow U section, open above the thwarts. The keel turns up at the ends.
    w = .402*(1-.975*abs(t)**2.65)
    y = .51 + .06*t*t + .25*t**12
    h = .49 - .265*t**6
    def arc(i, inner):
        a = pi*i/12
        return 5.21*t, -w*cos(a)*(1-.09*inner), y-h*sin(a)*(1-.106*inner)
    return [arc(i,0) for i in range(13)] + [arc(i,1) for i in reversed(range(13))]


def rail(t):
    w = .421*(1-.981*abs(t)**2.65)
    y = .489 + .06*t*t + .25*t**12
    h = .101 + .399*t**18
    return [(t*(5.21+.08*z), w*s, y+h*z) for s,z in
            [(.87,0),(1,0),(1,1.08),(.87,1.08)]]


def float_section(t):
    return [(3.21*t,.119*(1-.92*t**6)*cos(a*pi/6),
             .119+.328*t**8+.106*(1-.51*t**8)*sin(a*pi/6)) for a in range(12)]


with (Path(__file__).resolve().parents[1]/'public/island/canoe.bin').open('wb') as out:
    sweep(out,'Waʻa',shell)
    sweep(out,'Gunwales',rail)
    sweep(out,'Ama',float_section,28)
