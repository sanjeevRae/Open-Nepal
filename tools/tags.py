"""Keep only public building attributes used to generate architecture."""
import ijson, pickle, sys, zipfile
from pathlib import Path

cache=Path(sys.argv[1])
tags={}
for area in "KL":
    with zipfile.ZipFile(cache/(area+"buildings.zip")) as z:
        for rec in ijson.items(z.open(z.namelist()[0]),'features.item',use_float=True):
            g=rec['geometry']
            if not g or g['type']!='Polygon':continue
            x,y=g['coordinates'][0][0]
            if not (85.25<x<85.39 and 27.63<y<27.77):continue
            p=rec['properties']
            try:
                h=round(float(p.get('building:levels') or p.get('building:level') or 0))
            except (TypeError,ValueError):
                h=0
            if not 1<=h<=24:h=0
            kind=p.get('building')
            use=1 if kind in ('apartments','house','residential','detached') else 2 if p.get('shop') or kind in ('commercial','retail','office') or p.get('amenity') in ('restaurant','cafe','bank','pharmacy') else 0
            roof=p.get('roof:shape')
            bits= h + 32*use + 128*(1 if roof in ('hipped','gabled','pyramidal') else 2 if roof=='flat' else 0)
            if bits:tags[(round((x-85.32)*98600,1),round((27.70-y)*110800,1))]=bits
pickle.dump(tags,(cache/'tags.pkl').open('wb'))
print(len(tags),'features with architecture tags')
