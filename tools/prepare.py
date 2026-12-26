"""Rebuild the local metre map and distant terrain, using the ignored preview cache."""
from pathlib import Path
import json, re, math, subprocess
import numpy as np
from PIL import Image
from shapely import Polygon, LineString, box, STRtree, Point
from shapely.ops import polygonize, unary_union

root = Path(__file__).resolve().parents[1]
cache = root/'previews'
cache.mkdir(exist_ok=True)
out = root/'public/assets'
def read(file,url,*flags):
    path=cache/file
    if not path.exists():
        subprocess.run(['curl','-fsSL','--retry','2','-A','Waikiki-Digital-Twin/1.0 (github.com/ksh900222)',url,*flags,'-o',str(path)],check=True)
    return path
def osm(file,query):
    path=read(file,'https://overpass-api.de/api/interpreter','--data-urlencode','data@'+str(root/'tools'/query))
    return json.loads(path.read_text())['elements']
data= osm('overpass-api.de.json','area.overpass')
extra= osm('extra.json','parts.overpass')
def xy(node):
    return ((node['lon']+157.827)*103770,(21.277-node['lat'])*110730)
def geom(e):
    return list(map(xy,e['geometry']))
def coords(points):
    return [[round(x,1),round(z,1)] for x,z in points]
def number(t,key):
    match=re.match(r'[0-9.]+',t.get(key,''))
    return float(match[0]) if match else 0
region=box(-1250,-1160,1170,1060)
def polygons(p):
    if p.geom_type=='Polygon':
        if p.area>4: yield p
    elif hasattr(p,'geoms'):
        for part in p.geoms: yield from polygons(part)
def footprint(e):
    if 'members' not in e:
        return Polygon(geom(e)).buffer(0)
    def rings(role):
        return unary_union(list(polygonize([LineString(geom(m)) for m in e['members'] if m['role']==role and 'geometry' in m])))
    return rings('outer').difference(rings('inner'))
parts=[e for e in extra if 'building:part' in e['tags'] and e['tags']['building:part']!='no' and len(geom(e))>=4]
polys=[footprint(e) for e in parts]
index=STRtree(polys)
buildings=[]
roads=[]
pools=[]
trees=[]
parks=[]
for e in data+extra:
    t=e['tags']
    if e['type']=='node':
        if t.get('natural')=='tree' and region.contains(Point(xy(e))):
            trees.append(coords([xy(e)])[0]+[t.get('leaf_type')=='palm'])
        continue
    if e['id']==992044784:
        coast=coords(geom(e))
    if e['id']==147237345:
        canal=coords(geom(e))
    if 'highway' in t and 'geometry' in e and t.get('indoor')!='yes' and t.get('tunnel')!='yes':
        road=t['highway']
        if road in ['corridor','steps']:continue
        w={'primary':14,'secondary':12,'tertiary':9,'residential':6,'service':4,'footway':2.1,'pedestrian':4,'cycleway':2,'path':1.6}.get(road,5)
        if t.get('name')=='Kalākaua Avenue':w=14
        if t.get('footway')=='crossing':w=-2.9
        for line in getattr((g:=LineString(geom(e)).intersection(region)),'geoms',[g]):
            if line.length>0.4: roads.append([w,coords(line.simplify(.25).coords),t.get('name','')])
    if t.get('leisure') in ['park','swimming_pool'] and 'geometry' in e and len(geom(e))>3:
        for p in polygons(footprint(e).intersection(region)):
            (pools if t['leisure']=='swimming_pool' else parks).append(coords(p.exterior.coords))
    if 'building' not in t or t['building'] in ('roof','no') or 'geometry' in e and len(geom(e))<4:continue
    shape=footprint(e)
    if not shape.intersects(region):continue
    def add(poly,info,base=0):
        for p in polygons(poly.simplify(.38)):
            levels=number(info,'building:levels')
            h=number(info,'height')
            if h<3 or h<levels*2.25:h=levels*3.12
            h=base or h or (6.4 if p.area<260 else 10.2 if p.area<800 else 16)
            buildings.append(dict(id=e['id'],name=t.get('name',''),h=round(h,1),n=int(levels if levels and not base else max(1,round(h/3.25))),
                p=coords(p.exterior.coords[:-1]),holes=[coords(r.coords[:-1]) for r in p.interiors if Polygon(r).area>10]))
    detailed=[]
    for i in sorted(index.query(shape)):
        piece=polys[i]
        if piece.area<8 or piece.intersection(shape).area<piece.area*.7:continue
        detailed.append(piece)
        add(piece,parts[i]['tags'])
    if detailed:
        for p in polygons(shape.difference(unary_union(detailed))):
            if p.area>15: add(p,t,10.5)
    else:add(shape,t)
result=dict(buildings=buildings,roads=roads,coast=coast,canal=canal,trees=trees,pools=pools,parks=parks)
print({k:len(v) for k,v in result.items()})
(out/'waikiki.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':')))
# USGS / Mapzen terrarium samples. One pixel is approximately 35.6 metres.
def tile(x,y):
    a=np.array(Image.open(read(f'{x}-{y}.png',f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/12/{x}/{y}.png'))).astype(float)
    return a[:,:,0]*256+a[:,:,1]+a[:,:,2]/256-32768
a=np.vstack([np.hstack([tile(x,y) for x in (251,252,253)]) for y in (1799,1800)])
cx=round(256*1.27946667)
cz=round(256*1.15109788)
a[cz-288:cz+161,cx-320:cx+321].round().astype('<i2').tofile(out/'oahu.bin')
