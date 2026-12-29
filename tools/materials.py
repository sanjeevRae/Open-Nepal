"""Generate compact tiling surface maps with detail at multiple scales."""
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
r=np.random.default_rng(92)
n=768
def noise(x,y):
 a=r.normal(size=(y,x)).astype('f')
 a[:,0]=a[:,-1]
 a[0]=a[-1]
 return np.array(Image.fromarray(a).resize((n,n),Image.Resampling.BICUBIC))
def save(name,pixels):
 Image.fromarray(pixels.clip(0,255).astype('uint8')).save('public/'+name+'.webp',quality=87)
grain=sum(noise(6*2**k,6*2**k)*v for k,v in enumerate([6,6,5,3,4,6,7,10]))
im=Image.new('RGB',(n,n),(58,53,50))
d=ImageDraw.Draw(im)
for i in range(16):
 for j in range(-1,8):
  x,y=j*96+(i%2)*48,i*48
  v=int(r.uniform(124,176))
  d.rounded_rectangle((x+1,y+1,x+95,y+47),radius=4,fill=(v+4,v+1,v),outline=(111,106,102),width=2)
  d.line((x+4,y+3,x+91,y+3),fill=(203,199,191),width=2)
save('stone',np.array(im.filter(ImageFilter.GaussianBlur(.79)))+grain[:,:,None])
dirt=abs(noise(150,4)*11+noise(48,6)*14)
save('lime',np.array([244,238,226])+((.73*grain-dirt)[:,:,None]))
save('gilt',np.array([248,231,189])+(grain*.56)[:,:,None]-abs(noise(200,5)*.7+noise(47,4))[:,:,None]*[12,34,52])
save('asphalt',np.array([83,81,81])+grain[:,:,None]+noise(8,8)[:,:,None]*5)
save('wet',np.clip(noise(6,7)+noise(15,18)*.42+noise(58,58)*.17+noise(206,220)*.08-1,0,1)*250)
