# Original procedural cylindrical Himalayan skyline
import numpy as np
from PIL import Image
np.random.seed(21)
W,H=4096,1024
def noise(w,h):
 a=np.random.randn(h,w).astype('f')
 a[:,-1]=a[:,0]
 return np.array(Image.fromarray(a).resize((W,H),Image.Resampling.BICUBIC))
def fb(w,h,it=7,p=.57):
 return sum(noise(w*2**i,h*2**i)*p**i for i in range(it))
y=np.arange(H)[:,None,None]/H
def mix(a,b,f):return a+(np.array(b)-a)*np.clip(f,0,1)
img=mix(np.array([23.,109,194]),[255,246,219],y**1.62)+np.zeros((1,W,1))
cloud=fb(20,11)+fb(7,5)*.49
img=mix(img,[255,252,234],(cloud[:,:,None]-.51)*.85*np.clip((y-.15)*5,0,1))
for i in range(4):
 detail=fb(20+i*7,11,7,.54)
 height=fb(19+i*6,2,7,.54)*.59+detail*.45
 if i==0:
  for j in [180,635,1250,2130,2890,3650]:
   height+=np.maximum(0,2.3-abs(np.arange(W)-j)/73)
 z=H*(.811+i*.064)-height*(48-i*7)
 light=np.clip(.55-np.gradient(z,axis=1)*.32,.05,1)[:,:,None]
 col=mix(np.array([[108,149,185],[98,135,160],[73,119,139],[62,105,115]][i],float),[[196,210,216],[155,174,172],[144,170,143],[121,150,116]][i],light)
 if not i:
  col=mix(col,mix(np.array([151.,184,215]),[255,253,243],light),((705-z)/30+detail*.5)[:,:,None])
 # paint nearest visible face of each ridge
 prof=z+np.arange(H)[:,None]*.46
 for row in range(H-1,-1,-1):
  yy=np.minimum(prof[row].astype(int),H-1)
  if row==H-1:prev=np.full(W,H)
  for a in range(max(0,(prev-yy).max())):
   x=np.where(yy+a<prev)[0];img[yy[x]+a,x]=col[row,x]
  prev=np.minimum(prev,yy)
Image.fromarray(img.clip(0,255).astype('uint8')).save('sky-alternate.webp',quality=91)
