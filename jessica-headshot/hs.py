from PIL import Image, ImageOps
import numpy as np, cv2
from rembg import remove, new_session
im=ImageOps.exif_transpose(Image.open('src.jpg')).convert('RGB')
m1=np.asarray(Image.open('mask.png')).astype(np.float32)/255
m2=np.asarray(Image.open('mask2.png')).astype(np.float32)/255
Hh=m1.shape[0]; y=np.arange(Hh)[:,None]/Hh
r=np.clip((y-0.44)/0.05,0,1)
hsv=cv2.cvtColor(np.asarray(im),cv2.COLOR_RGB2HSV)
ch=((hsv[...,0]>=6)&(hsv[...,0]<=22)&(hsv[...,1]>70)&(hsv[...,2]>110)).astype(np.uint8)
ch=cv2.morphologyEx(ch,cv2.MORPH_OPEN,np.ones((7,7),np.uint8)); ch=cv2.dilate(ch,np.ones((5,5),np.uint8))
ch=cv2.GaussianBlur(ch.astype(np.float32),(0,0),3)
a=np.maximum(m1,m2*r)
Image.fromarray((a*255).astype(np.uint8)).save('mask_final.png')
a=cv2.GaussianBlur(a,(0,0),1.5)[...,None]
img=np.asarray(im).astype(np.float32)/255
# mask-aware blur of background so subject doesn't bleed into it
w=(1-a)
k=(0,0); s=28
bg=cv2.GaussianBlur(img*w,k,s)/np.maximum(cv2.GaussianBlur(w,k,s)[...,None] if w.ndim==2 else cv2.GaussianBlur(w,k,s)[...,None],1e-3)
bg=np.clip(bg,0,1)
g=bg.mean(2,keepdims=True); bg=g+(bg-g)*0.45; bg=bg*0.9+0.08
out=img*a+bg*(1-a)
# gentle white balance (half gray-world) + slight exposure/contrast
mean=out.reshape(-1,3).mean(0); gain=(mean.mean()/mean)**0.5; out=out*gain
out=np.clip((out-0.5)*1.05+0.5+0.02,0,1)
o8=(out*255).astype(np.uint8)
o8=cv2.fastNlMeansDenoisingColored(o8,None,3,3,7,21)
res=Image.fromarray(o8); res.save('full.png')
W,H=res.size
res.crop((0,0,W,W)).resize((1000,1000),Image.LANCZOS).save('headshot-square.jpg',quality=92)
h=int(W*1.25); res.crop((0,0,W,h)).resize((800,1000),Image.LANCZOS).save('headshot-4x5.jpg',quality=92)
b=im.crop((0,0,W,h)).resize((800,1000)); af=res.crop((0,0,W,h)).resize((800,1000))
c=Image.new('RGB',(1620,1000),'white'); c.paste(b,(0,0)); c.paste(af,(820,0)); c.save('before-after.png')
# edge check crops at full res
res.crop((0,0,W,int(W*0.7))).save('chk_top.png')
