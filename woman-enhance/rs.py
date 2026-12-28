import cv2,numpy as np
from rembg import remove
from PIL import Image
e=cv2.imread('enhanced.jpg');g=cv2.imread('body.jpg')
import os
if not os.path.exists('m_e.png'):
    a=np.array(remove(Image.open('enhanced.jpg').convert('RGB'),post_process_mask=True))[...,3];cv2.imwrite('m_e.png',a)
a=cv2.imread('m_e.png',0).astype(np.float32)/255
hsv=cv2.cvtColor(e,cv2.COLOR_BGR2HSV).astype(np.float32)
# lavender sweatshirt: hue ~140-175 (opencv), low-mid sat, bright
lav=((hsv[...,0]>125)&(hsv[...,0]<178)&(hsv[...,1]>8)&(hsv[...,2]>130)).astype(np.uint8)
lav[:1050]=0
lav=cv2.morphologyEx(lav,cv2.MORPH_OPEN,np.ones((5,5)));lav=cv2.dilate(lav,np.ones((15,15)))
a=a*(1-cv2.GaussianBlur(lav.astype(np.float32),(0,0),4))
# fade bottom of source
y=np.arange(1536)[:,None];a*=np.clip((1500-y)/260,0,1)
xx=np.arange(1536)[None,:]
neck=((xx>600)&(xx<1060)).astype(np.float32)
neck=cv2.GaussianBlur(neck,(0,0),25) if False else neck
nf=np.clip((1125-y)/55,0,1)
cm=np.clip(1-neck*(1-nf),0,1)
cm=cv2.GaussianBlur(cm.astype(np.float32),(0,0),20)
a*=cm
# neutralize lavender tint in remaining hair ends
tint=(((hsv[...,0]>110)|(hsv[...,0]<9))&(hsv[...,1]>4)).astype(np.float32)*(y>1000)*((xx<600)|(xx>1060))
tint=cv2.GaussianBlur(tint,(0,0),8).clip(0,1)
hs=hsv.copy();hs[...,0]=np.where(tint>0.05,18,hs[...,0]);hs[...,1]=hs[...,1]*(1-0.3*tint)+ (tint>0.05)*40*tint
e=cv2.cvtColor(hs.clip(0,255).astype(np.uint8),cv2.COLOR_HSV2BGR)
k=float(os.environ.get('K','0.5'))
ex,ey=830,576  # eye midpoint in enhanced
gx,gy=632,430  # eye midpoint in body (1264)
M=np.float32([[k,0,gx-k*ex],[0,k,gy-k*ey]])
H,W=g.shape[:2]
we=cv2.warpAffine(e,M,(W,H),flags=cv2.INTER_AREA).astype(np.float32)
wa=cv2.warpAffine(cv2.GaussianBlur(a,(0,0),1.5),M,(W,H))[...,None]
# color match her skin/hair to gen lighting slightly: match mean/std in masked area of lab, 50%
L1=cv2.cvtColor(we.astype(np.uint8),cv2.COLOR_BGR2LAB).astype(np.float32)
out=we*wa+g.astype(np.float32)*(1-wa)
out=np.clip(out,0,255).astype(np.uint8)
out=cv2.resize(out,(1536,1536),interpolation=cv2.INTER_LANCZOS4)
cv2.imwrite('restyled.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,94]);cv2.imwrite('rs_chk.png',cv2.resize(out,(1000,1000),interpolation=cv2.INTER_AREA))
