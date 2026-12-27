# Pack Blender's ID/light passes in a synchronous, one-byte indexed atlas.
from PIL import Image
from collections import Counter
import json,base64
keys,heads=json.loads(Path('art/cast.json').read_text())
raw=Image.open('art/cast.png').load()
atlas=bytearray()
for key,n in keys.items():
 for v in range(32):
  for u in range(32):
   if v<7 and (key.startswith("p") and key[1].isdigit() or key.startswith("acc")):
    atlas.append(0);continue
   x=n%16*64+2*u;y=n//16*64+2*v
   samples=[raw[x+i,y+j] for i in [0,1] for j in [0,1]]
   ids=[round(r/16) for r,g,b,a in samples]
   k=Counter(sorted(ids,reverse=True)).most_common(1)[0][0]
   atlas.append(k*16+round(sum(p[1] for i,p in zip(ids,samples) if i==k)/ids.count(k)/17) if k else 0)
patch('__CAST_DATA__',json.dumps([keys,heads,base64.b64encode(atlas).decode()]))
