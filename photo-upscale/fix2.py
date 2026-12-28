import cv2, numpy as np
c=np.load('comp_small.npy'); H,W=c.shape
cx,cy,r=1474.5/3,1093.1/3,1090.3/3
yy,xx=np.mgrid[0:H,0:W]; rr=np.hypot(xx-cx,yy-cy)
ring=((rr>r-2.5)&(rr<r+5.5)).astype(np.uint8)
u8=np.clip(c,0,255).astype(np.uint8)
res=np.where(ring>0,cv2.inpaint(u8,ring,3,cv2.INPAINT_TELEA).astype(np.float32),c)
cm=(cv2.imread('cursor_mask.png',0)>0).astype(np.uint8)
# base: smooth fill (inpaint on 16-bit-ish via scale)
base=cv2.inpaint(np.clip(res,0,255).astype(np.uint8),cm,9,cv2.INPAINT_NS).astype(np.float32)
base=np.where(cm>0,cv2.GaussianBlur(base,(0,0),2),res)
# texture from region above (hair flow), high-pass
dy,dx=-52,8
shifted=np.roll(np.roll(res,-dy,axis=0),-dx,axis=1)
detail=shifted-cv2.GaussianBlur(shifted,(0,0),3)
fill=base+detail
a=cv2.GaussianBlur(cm.astype(np.float32),(0,0),1.5); a=np.clip(a*1.5,0,1)
out=a*fill+(1-a)*res
np.save('fixed_small.npy',out.astype(np.float32))
cv2.imwrite('fixed_small2.png',np.clip(out,0,255).astype(np.uint8))
z=np.clip(out[380:500,640:780],0,255).astype(np.uint8); cv2.imwrite('cur_fixed_zoom3.png',cv2.resize(z,(560,480),interpolation=cv2.INTER_CUBIC))
