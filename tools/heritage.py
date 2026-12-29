"""Fit landmark models to oriented rectangles on the local OSM polygons."""
import json
import pickle
import sys
from pathlib import Path
from math import atan2, dist

from shapely.geometry import Polygon

clusters = [
    (-2919,-1654,["Swayambhunath","Pratappur Shikhara","Anantapur Shikhara","Hariti Ajima Temple","Aananta Pur Stupa","Small Chaitya"]),
    (-1402,-443,["Kasthamandap","Narayan Mandir","Trailokya Mohan Mandir","Maju Dega Mandir","Shiva Temple","Simha Sattal"]),
    (490,2923,["Taleju Temple","Krishna Mandir","Hari Shankar Temple","Chyasim Deval","Bhimsenthan Temple","Viswonath Temple","Bhaidega","Taleju Bell"]),
    (-771,-60,["Dharahara"]), (747,2533,["Northern Ashok Stupa"])
]
rows=[]
with (Path(sys.argv[1])/"buildings.pkl").open("rb") as source:
    buildings=pickle.load(source)
for _, name, _, points in buildings:
    if len(points)<4 or not name or not any(name in ns and dist((x,z),points[0])<100 for x,z,ns in clusters):
        continue
    poly=Polygon(points)
    if poly.area<9 or not poly.is_valid: continue
    rect=poly.minimum_rotated_rectangle
    a,b,c=rect.exterior.coords[:3]
    angle=atan2(a[1]-b[1],b[0]-a[0])
    rows.append(dict(name=name,x=round(rect.centroid.x,1),z=round(rect.centroid.y,1),
                     w=round(dist(a,b),1),d=round(dist(b,c),1),angle=round(angle,4),
                     bounds=[round(v,1) for v in poly.bounds]))
Path("src/sites.json").write_text(json.dumps(rows,ensure_ascii=False,indent=2)+"\n")
for r in rows: print(r['name'],r['x'],r['z'],r['w'],r['d'])
