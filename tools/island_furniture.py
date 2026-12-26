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


def loft(name, section, rows=36, cols=20):
    """Closed transverse sections swept along the hull or surfboard."""
    vs = [section(i / rows, 2*pi*j/cols) for i in range(rows+1) for j in range(cols)]
    fs = [tuple(reversed(range(cols))), tuple(range(rows*cols, (rows+1)*cols))]
    for i in range(rows):
        for j in range(cols):
            a, b = i*cols+j, i*cols+(j+1)%cols
            fs.append((a, b, b+cols, a+cols))
    ob = object_from(name, vs, fs)
    for face in list(ob.data.polygons)[2:]:
        face.use_smooth = True
    return ob


def hull(t, a):
    # Shallow transom, tapered bow, rising gunwales and a rounded keel.
    deck = .95 + .31*t**4
    beam = .54*(.74+.38*sin(pi*t)-.70*t**3)
    z = sin(a)
    return (11.8*(t-.5)+.31*t*z, beam*cos(a)*(1+.24*z),
            deck - (.74-.26*t**6)*(1-z))


def longboard(t, a):
    # Longitudinal axis maps to Y in the viewer. Upswept nose and a pinched tail.
    beam = .5*(.004+sin(pi*t)**.72)**.51*(.96+.18*(t-.5))
    return beam*cos(a), .36*beam*sin(a)+.54*t**7+.19*(1-t)**6, t-.5


def basalt():
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=.49)
    ob = bpy.context.object
    for v in ob.data.vertices:
        x, y, z = v.co
        v.co *= 1 + .13*sin(11*x+6*y)*cos(8*z-4*y) + .07*sin(23*y+18*z+31*x)
        v.co.z = min(.37+.09*x-.18*y, v.co.z)
        v.co.y += .21*x
    for face in ob.data.polygons:
        face.use_smooth = True
    return ob


with out.with_name("marine.bin").open("wb") as stream:
    for shape in [loft("Hulls", hull), loft("Rocker", longboard), basalt()]:
        export(stream, shape)


def carving():
    """Carved timber figure beside the pool path, facing the +Z visitor."""
    vs, fs = [], []

    def spindle(rings, count=24):
        start = len(vs)
        for row, (x, z, h, w, d) in enumerate(rings):
            for i in range(count):
                a = 2*pi*i/count
                vs.append((x+w*cos(a), -z+d*sin(a), h))
                if row:
                    j = start + (row-1)*count
                    u, v = j+i, j+(i+1)%count
                    fs.append((u, v, v+count, u+count))
        j = len(vs)-count
        fs.extend([tuple(reversed(range(start, start+count))), tuple(range(j, j+count))])

    def relief(x, z, h, w, d, height, lean=0):
        spindle([(x+lean*sin(a), z, h+height*sin(a), w*cos(a), d*cos(a))
                 for a in [(i-5)*.305 for i in range(11)]], 14)

    spindle([(0,0,h,r,d) for h,r,d in [
        (0,.39,.313),(.07,.385,.311),(.095,.345,.296),(.125,.33,.28),
        (.35,.134,.123),(.634,.18,.158),(.77,.188,.169),(.836,.167,.167),
        (1.04,.198,.185),(1.169,.24,.197),(1.21,.243,.202),(1.28,.143,.132),
        (1.353,.172,.16),(1.411,.231,.199),(1.547,.282,.246),
        (1.695,.322,.241),(1.794,.307,.211),(1.84,.23,.182)]])
    spindle([(0,-.132,h,r,d) for h,r,d in [
        (.667,.176,.117),(1.36,.287,.18),(1.73,.359,.259),
        (1.926,.343,.242),(2.096,.367,.194),(2.166,.341,.144)]])
    for side in [-1,1]:
        spindle([(side*x,z,h,r,d) for x,z,h,r,d in [
            (.17,.079,.123,.131,.192),(.174,.058,.198,.093,.148),(.18,.11,.348,.112,.133),
            (.17,.169,.476,.125,.145),(.152,.141,.552,.13,.156),(.118,0,.724,.113,.149)]])
        spindle([(side*x,z,h,r,d) for x,z,h,r,d in [
            (.235,.099,.67,.058,.066),(.239,.077,.745,.082,.094),(.267,-.013,.83,.077,.09),
            (.283,-.05,.951,.064,.086),(.255,-.016,1.122,.081,.1),(.191,.009,1.209,.073,.088)]])
        for i in range(4):
            relief(side*(.077+i*.052),.238,.138,.026,.062,.039)
            relief(side*(.191+i*.03),.166,.727,.016,.033,.047)
        relief(side*.104,.173,1.112,.109,.077,.072)
        relief(side*.156,.195,1.714,.078,.056,.039,side*.042)
        relief(side*.155,.208,1.793,.094,.082,.071,side*.139)
        for i in range(8):
            relief(side*(.042+i*.044),.144-.002*i*i,1.92-.003*i*i,.031,.046,.147,side*(.008+i*.008))
        for i in range(12):
            relief(side*.308,-.029,1.349+i*.058,.045,.139,.032)
    for i in range(-7,8):
        for side in [-1,1]:
            relief(i*.032,.251-.00137*i*i,1.506+.00139*i*i+side*(.058-.00079*i*i),.026,.044,.033)
    relief(0,.197,1.436,.217,.114,.073)
    relief(0,.26,1.653,.071,.107,.089)
    relief(0,.245,1.723,.044,.058,.124)
    ob = object_from('Poolside carving', vs, fs)
    for face in ob.data.polygons:
        face.use_smooth = len(face.vertices) == 4
    return ob


with out.with_name("carving.bin").open("wb") as stream:
    export(stream, carving())
