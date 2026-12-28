import cv2, numpy as np
g=cv2.imread('gen_tee.jpg').astype(np.float32); t=cv2.imread('tee_ref.png').astype(np.float32)
S=289/143; ox,oy=404-209*S,816-187*S
# --- 1. remove AI graphic: pixels deviating from local shirt colour in box
bx0,by0,bx1,by1=360,690,730,1010
reg=g[by0:by1,bx0:bx1]; med=np.median(g[1000:1080,420:680].reshape(-1,3),0)
dev=np.abs(cv2.GaussianBlur(reg,(0,0),1)-cv2.GaussianBlur(reg,(0,0),12)).sum(2)
m=np.zeros(g.shape[:2],np.uint8); mm=((dev>14)|(np.abs(reg-med).sum(2)>60)).astype(np.uint8)
mm=cv2.dilate(mm,np.ones((7,7),np.uint8)); m[by0:by1,bx0:bx1]=mm
# keep only within shirt (exclude arms/skin): restrict to central ellipse
ell=np.zeros_like(m); cv2.ellipse(ell,(545,850),(190,165),0,0,360,1,-1); m=m*ell
base=cv2.inpaint(g.astype(np.uint8),m*255,11,cv2.INPAINT_TELEA).astype(np.float32)
# smooth the filled area to plain fabric shading, add fine grain
sm=cv2.GaussianBlur(base,(0,0),9); mf=cv2.GaussianBlur(m.astype(np.float32),(0,0),4)[...,None]
nz=cv2.GaussianBlur(np.random.normal(0,1.6,g.shape[:2]).astype(np.float32),(0,0),0.6)[...,None]
base=base*(1-mf)+(sm+nz)*mf
# --- 2. real graphic from reference as delta over fabric
rx0,ry0,rx1,ry1=193,133,362,278
rr=t[ry0:ry1,rx0:rx1]; fab_ref=np.median(t[300:380,200:360].reshape(-1,3),0)
delta=rr-fab_ref
W=int((rx1-rx0)*S); H=int((ry1-ry0)*S)
dl=cv2.resize(delta,(W,H),interpolation=cv2.INTER_CUBIC)
# gentle curvature: horizontal cylinder (edges compressed slightly)
xs=np.linspace(-1,1,W); src_x=(np.arcsin(np.clip(xs*np.sin(1.0),-1,1))/1.0+1)/2*(W-1)
mapx=np.tile(src_x.astype(np.float32),(H,1)); mapy=np.tile(np.arange(H,dtype=np.float32)[:,None],(1,W))
dl=cv2.remap(dl,mapx,mapy,cv2.INTER_LINEAR)
px,py=int(round(ox+rx0*S)),int(round(oy+ry0*S))
# shading: follow fabric lightness of generated shirt
fab_gen=np.median(base[740:960,420:680].reshape(-1,3),0)
loc=cv2.GaussianBlur(base,(0,0),15)[py:py+H,px:px+W]
shade=(loc.mean(2,keepdims=True)/fab_gen.mean())
# colour: map reference fabric->generated fabric, add delta scaled by shade
fade=np.ones((H,W),np.float32); fade=cv2.GaussianBlur(cv2.copyMakeBorder(np.ones((H-16,W-16),np.float32),8,8,8,8,cv2.BORDER_CONSTANT,0),(0,0),4)[...,None]
patch=base[py:py+H,px:px+W]+dl*shade*fade
patch=cv2.GaussianBlur(patch,(0,0),0.5)
out=base.copy(); out[py:py+H,px:px+W]=patch
out=np.clip(out,0,255).astype(np.uint8)
cv2.imwrite('tee_body.png',out)
z=out[680:1020,340:760]; cv2.imwrite('tee_chest_chk.png',cv2.resize(z,None,fx=1.5,fy=1.5))
