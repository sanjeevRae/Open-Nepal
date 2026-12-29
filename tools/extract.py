# Run with python tools/extract.py CACHE_DIR
import sys,zipfile,ijson,os,pickle,urllib.request,hashlib
from pathlib import Path
cache=Path(sys.argv[1])
cache.mkdir(exist_ok=True)
for row in Path(__file__).with_name('sources').read_text().splitlines():
 n,file,*verify=row.split()
 path=cache/(file[0]+file.split('__')[-1])
 if not path.exists():
  urllib.request.urlretrieve(f'https://raw.githubusercontent.com/osmnepaldata/osm-nepal-ogl-data-{n}/HEAD/{file}',path)
 sha=hashlib.sha256(path.read_bytes()).hexdigest()
 if verify: assert sha==verify[0]
for kind in ['roads','parks','rivers','buildings']:
 dest=cache/(kind+'.pkl')
 if dest.exists():continue
 records={}
 for area in 'KL':
  z=zipfile.ZipFile(cache/(area+kind+'.zip'))
  for f in ijson.items(z.open(z.namelist()[0]),'features.item',use_float=True):
   g=f['geometry']
   if not g or g['type'] not in ('Polygon','LineString'):continue
   c=g['coordinates']
   if g['type']=='Polygon':c=c[0]
   x,y=c[0]
   if not (85.25<x<85.39 and 27.63<y<27.77):continue
   p=f['properties']
   records[f['id']]=(p.get('highway'),p.get('name:en') or p.get('name'),p.get('ref'),[(round((x-85.32)*98600,1),round((27.70-y)*110800,1)) for x,y in c])
 print(kind,len(records),flush=True)
 pickle.dump(list(records.values()),dest.open('wb'))
