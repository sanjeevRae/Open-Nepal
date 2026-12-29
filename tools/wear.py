"""Build the repeatable surface wear mask for asphalt and painted markings."""
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
import random,math
r=random.Random(977)
n=1024
rng=np.random.default_rng(13)
data=np.full((n,n),176.)
for size,amount in [(16,9),(64,10),(256,12),(512,9),(1024,21)]:
    layer=Image.fromarray(rng.standard_normal((size,size)).astype(np.float32))
    data+=np.asarray(layer.resize((n,n),Image.Resampling.BICUBIC))*amount
im=Image.fromarray(data.clip(0,255).astype(np.uint8))
shade=Image.new("L",(n,n),255)
draw=ImageDraw.Draw(shade)
def crack(x,y,a,num,depth):
    path=[(x,y)]
    for _ in range(num):
        d=r.uniform(2,8)
        a+=r.uniform(-.48,.48)
        x+=math.cos(a)*d
        y+=math.sin(a)*d
        if not 2<x<n-2 or not 2<y<n-2:break
        path.append((x,y))
        if depth and r.random()<.08:crack(x,y,a+r.choice([-1,1]),r.randint(6,17),0)
    if len(path)>1:draw.line(path,fill=50 if depth else 103,width=2 if depth else 1)
for _ in range(4):
    x,y=r.randrange(105,905),r.randrange(105,905)
    draw.rounded_rectangle([x-21,y-36,x+r.randrange(46,93),y+71],radius=9,fill=214,outline=141,width=2)
for _ in range(10):
    crack(r.randrange(45,979),r.randrange(45,979),r.random()*math.tau,r.randint(12,56),1)
result=np.array(im)*(.6*np.array(shade)+.4*np.array(shade.filter(ImageFilter.GaussianBlur(3))))/255
Image.fromarray(result.astype(np.uint8)).save('public/wear.webp',quality=42)
