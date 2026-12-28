import cv2,numpy as np
from rembg import remove
from PIL import Image
src=Image.open('src.jpg').convert('RGB')
a=np.array(remove(src,post_process_mask=True))[...,3].astype(np.float32)/255
cv2.imwrite('mask_src.png',(a*255).astype(np.uint8))
s=cv2.imread('src.jpg').astype(np.float32);g=cv2.imread('gen.jpg').astype(np.float32)
M=np.load('M.npy');H,W=g.shape[:2]
# erode slightly then feather
a=cv2.erode(a,np.ones((5,5)),1);a=cv2.GaussianBlur(a,(0,0),2.5)
# fade near bottom/side edges of source frame
e=np.ones((1000,1000),np.float32);F=40
r=np.minimum(np.arange(1000),999-np.arange(1000))
fx=np.clip(r/F,0,1);e*=fx[None,:];e*=np.clip((999-np.arange(1000))/F,0,1)[:,None]
a*=e
ws=cv2.warpAffine(s,M,(W,H),flags=cv2.INTER_LINEAR);wm=cv2.warpAffine(a,M,(W,H))[...,None]
# remove extra leading chevron in gen: region left of K stem
wall=np.median(g[330:420,330:420].reshape(-1,3),0)
gg=g.copy();x1=255;y0,y1=318,782
reg=np.zeros((H,W),np.uint8);reg[y0:y1,0:x1]=255
navy=(g[...,0]<120)&(g[...,2]<90)
fill=reg.astype(bool)&navy
fm=cv2.dilate(fill.astype(np.uint8)*255,np.ones((9,9)))
fm[:y0]=0;fm[y1:]=0;fm[:,x1:]=0
gg[fm>0]=wall
gg=cv2.inpaint(np.clip(gg,0,255).astype(np.uint8),(cv2.dilate(fm,np.ones((5,5)))-cv2.erode(fm,np.ones((9,9)))) ,5,cv2.INPAINT_TELEA).astype(np.float32)
out=np.clip(ws*wm+gg*(1-wm),0,255).astype(np.uint8)
cv2.imwrite('comp2.png',out)
