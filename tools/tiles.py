"""Project the cached OSM records to 240 m game chunks. Only read own extract caches."""
import sys,pickle,collections,json,gzip,math
from pathlib import Path
import shapely as s
cache=Path(sys.argv[1])
out=Path('public/map')
out.mkdir(parents=True,exist_ok=True)
def load(k):return pickle.load((cache/(k+'.pkl')).open('rb'))
def save(k,data):
 (out/(k+'.bin')).write_bytes(gzip.compress(json.dumps(data,separators=(',',':')).encode(),mtime=0))
roads=load('roads')
def ring(n,r):return r=='NH39' or (r=='H16' and n=='Ring Road')
belt=s.union_all([s.LineString(c) for t,n,r,c in roads if ring(n,r)]).buffer(180)
area=s.Polygon(belt.exterior).buffer(90).simplify(5)
# Add the mapped approach from Chabahil and the Boudha precinct.
corridor=s.union_all([s.LineString(c) for t,n,r,c in roads if n in
    ('Boudha Main Road','Chabhil-Baudha-Jorpati Sadak','Chabhil-Baudha-Jorpati Road') and 2300<c[0][0]<4600])
area=s.Polygon(area.union(corridor.buffer(235)).union(s.Point(4142,-2376).buffer(392)).exterior).simplify(3)
# Include the neighbourhoods on the outer carriageway, Pashupati and the Bagmati ghats.
area=area.buffer(445).union(s.Point(2830,-1160).buffer(455)).simplify(4)
print('Coverage km2',round(area.area/1e6,2),'bounds',area.bounds)
s.prepare(area)
tags=load('tags')
meta=collections.defaultdict(dict)
def inside(x,z):return s.contains_xy(area,x,z)
tiles=collections.defaultdict(lambda:[[],[],[],[]])
def key(x,z):return f'{int(x//240)}_{int(z//240)}'
def flat(cs):return [round(v*2) for a in cs for v in a]
width={'trunk':12,'primary':10,'secondary':8,'tertiary':7,'residential':5,'living_street':4,'unclassified':4,'service':3,'track':3,'pedestrian':3,'footway':2,'path':2}
overview=[]
counts=collections.Counter(p for t,n,r,c in roads for p in c)
for kind in ['roads','rivers']:
 for t,n,r,c in roads if kind=='roads' else load(kind):
  w=22 if kind=='rivers' else 16 if ring(n,r) else width.get(str(t).split('_')[0],0)
  if not w:continue
  # keep intersections through simplification
  start=0
  for i in range(1,len(c)):
   if i!=len(c)-1 and (kind=='rivers' or counts[c[i]]==1):continue
   line=s.LineString(c[start:i+1]).simplify(.75)
   start=i
   if not area.intersects(line):continue
   for l in s.get_parts(line.intersection(area)):
    if l.length<.5:continue
    if w>=3:overview.append([w,*flat(l.coords)])
    pts=s.segmentize(l,55).coords
    for a,b in zip(pts,pts[1:]):
     k=key((a[0]+b[0])/2,(a[1]+b[1])/2)
     tiles[k][2 if kind=='rivers' else 0].append([w,*flat([a,b])])
for kind in ['parks','buildings']:
 for t,n,r,c in load(kind):
  if len(c)<4 or c[0]!=c[-1] or not inside(*c[0]):continue
  p=s.Polygon(c).simplify(.65)
  if p.area<9 or not p.is_valid:continue
  x,z=p.centroid.coords[0]
  if kind=='buildings' and tuple(c[0]) in tags:
   meta[key(x,z)][len(tiles[key(x,z)][1])]=tags[tuple(c[0])]
  tiles[key(x,z)][1 if kind=='buildings' else 3].append(flat(list(p.exterior.coords)[:-1]))
for k,v in tiles.items():save(k,v+[meta[k]] if k in meta else v)
print(sum(map(len,meta.values())),"tagged buildings in game")
save('index',[list(tiles),overview,flat(area.exterior.coords)])
print(len(tiles),'tiles',len(overview),'paths', [sum(len(v[i]) for v in tiles.values()) for i in range(4)])
