"""Bake local sidewalks, shop frontages and street furniture from the same OSM snapshot.
Requires shapely 2 and osmium. Run from project root after prepare.py.
"""

import json
import math
from pathlib import Path

import osmium
from shapely import LineString, Point, Polygon, STRtree, box, union_all
from shapely.geometry.polygon import orient

assets = Path("public/assets")
data = json.loads((assets / "waikiki.json").read_text())
bounds = box(-485, -610, 530, 480)
shops, crossings, lights, stops = [], [], [], []


class Nodes(osmium.SimpleHandler):
    def node(self, node):
        x = round((node.location.lon + 157.827) * 103770, 1)
        z = round((21.277 - node.location.lat) * 110730, 1)
        if not (-485 < x < 530 and -610 < z < 480):
            return
        tags = node.tags
        kind = tags.get("highway")
        if kind in ("traffic_signals", "crossing"):
            crossings.append((Point(x, z), kind == "traffic_signals"))
        if kind == "street_lamp":
            lights.append((x, z))
        if kind == "bus_stop":
            stops.append((x, z))
        name = tags.get("name")
        if not name or len(name) > 32:
            return
        shop = tags.get("shop")
        if tags.get("amenity") in (
            "cafe",
            "restaurant",
            "fast_food",
            "bar",
            "ice_cream",
            "pub",
        ):
            tile = 3
        elif shop in ("convenience", "supermarket", "gift", "chemist"):
            tile = 5
        elif shop in ("clothes", "shoes", "sports", "surf"):
            tile = 4 if shop in ("sports", "surf") else 2
        elif shop in ("watches", "jewelry", "jewellery"):
            tile = 1
        elif shop:
            tile = 0
        else:
            return
        shops.append((Point(x, z), name, tile))


Nodes().apply_file("previews/hawaii.osm.pbf")
roads = [
    (LineString(p), w, n)
    for w, p, n in data["roads"]
    if w >= 4 and bounds.intersects(LineString(p))
]
index = STRtree([line for line, _, _ in roads])
carriageway = union_all([line.buffer(w / 2, quad_segs=4) for line, w, n in roads])
avenue = union_all([line for line, w, n in roads if n == "Kalākaua Avenue"])
paved = union_all(
    [
        line.buffer(w / 2 + (14 if n == "Kalākaua Avenue" else 6), quad_segs=5)
        for line, w, n in roads
        if w >= 6
    ]
)
# Round corners; clip against canal, parks and shoreline.
land = bounds.difference(Polygon(data["canal"]).buffer(1)).difference(
    LineString(data["coast"]).buffer(16)
)
paved = paved.intersection(land).difference(
    union_all([Polygon(p).buffer(0) for p in data["parks"]])
)
paved = (
    paved.difference(carriageway)
    .buffer(-0.82, quad_segs=3)
    .buffer(0.82, quad_segs=3)
    .simplify(0.055)
)


def coords(ring):
    return [[round(x, 2), round(y, 2)] for x, y in list(ring.coords)[:-1]]


pavement = []
for p in paved.geoms:
    if p.area < 3:
        continue
    for area, red in (
        (p.intersection(avenue.buffer(22)), 1),
        (p.difference(avenue.buffer(22)), 0),
    ):
        for part in getattr(area, "geoms", [area]):
            if part.area > 1:
                pavement.append(
                    [red, coords(part.exterior), [coords(r) for r in part.interiors]]
                )
# Only edges next to the asphalt have a stone curb.
curb = []
for p in paved.geoms:
    if p.area < 3:
        continue
    for line in (p.exterior, *p.interiors):
        ring = coords(line)
        for a, b in zip(ring, ring[1:] + ring[:1]):
            if (
                carriageway.distance(Point(a)) < 0.17
                and carriageway.distance(Point(b)) < 0.17
            ):
                curb.append([a, b])

junctions = []
for pt, signal in sorted(crossings, key=lambda item: not item[1]):
    i = index.nearest(pt)
    line, w, n = roads[i]
    if w < 6 or line.distance(pt) > 1.2 or avenue.distance(pt) < 12:
        continue
    t = line.project(pt)
    a, b = line.interpolate(max(0, t - 2)), line.interpolate(t + 2)
    if any(math.hypot(pt.x - x, pt.y - z) < 10 for x, z, *_ in junctions):
        continue
    junctions.append(
        [pt.x, pt.y, round(math.atan2(a.y - b.y, b.x - a.x), 4), w, int(signal), n]
    )

# Allocate each POI to one exterior bay, preferring a facade visible from a public street.
buildings = union_all(
    [
        Polygon(b["p"]).buffer(0)
        for b in data["buildings"]
        if bounds.intersects(Polygon(b["p"]))
    ]
)
bays = []
for b in data["buildings"]:
    poly = Polygon(b["p"]).buffer(0)
    if poly.geom_type != "Polygon" or not bounds.intersects(poly):
        continue
    ring = coords(orient(poly, sign=-1).exterior)
    for (x, z), (u, v) in zip(ring, ring[1:] + ring[:1]):
        length = math.hypot(u - x, v - z)
        if length < 4.8:
            continue
        count = max(1, round(length / 8.8))
        dx, dz = (u - x) / length, (v - z) / length
        for k in range(count):
            t = (k + 0.5) * length / count
            mid = Point(x + t * dx, z + t * dz)
            if avenue.distance(mid) < 36 or not bounds.contains(mid):
                continue
            if any(
                buildings.contains(Point(mid.x - dz * r, mid.y + dx * r))
                for r in (0.4, 2.4, 4)
            ):
                continue
            ray = LineString([mid, (mid.x - dz * 22, mid.y + dx * 22)])
            if not ray.intersects(carriageway):
                continue
            bays.append(
                [
                    mid,
                    round(-math.atan2(dz, dx), 4),
                    round(length / count, 2),
                    b["name"],
                    b["h"],
                ]
            )
faces = []
used = set()
for mid, angle, width, building, height in sorted(
    bays, key=lambda b: carriageway.distance(b[0])
):
    if any(mid.distance(p) < 3 for p in used):
        continue
    options = [
        (mid.distance(p), i)
        for i, (p, _, _) in enumerate(shops)
        if p is not None and mid.distance(p) < 14
    ]
    title = ""
    tile = -1
    if options:
        _, i = min(options)
        _, title, tile = shops[i]
        shops[i] = (None, "", -1)
    elif building and not any(f[4] == building for f in faces) and len(building) < 34:
        title = building
    elif width < 6:
        continue
    used.add(mid)
    faces.append(
        [
            round(mid.x, 2),
            round(mid.y, 2),
            angle,
            width,
            title,
            tile,
            round(min(height, 4.1), 1),
        ]
    )
result = dict(
    pavement=pavement,
    curb=curb,
    junctions=junctions,
    fronts=faces,
    lamps=[p for p in lights if 6.9 < avenue.distance(Point(p)) < 9.6],
    stops=stops,
)
print({k: len(v) for k, v in result.items()})
(assets / "streets.json").write_text(
    json.dumps(result, ensure_ascii=False, separators=(",", ":"))
)
