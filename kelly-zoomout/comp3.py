import cv2,numpy as np
a=cv2.imread('mask_src.png',0).astype(np.float32)/255
s=cv2.imread('src.jpg').astype(np.float32);g=cv2.imread('gen.jpg').astype(np.float32)
M=np.load('M.npy');H,W=g.shape[:2]
a=cv2.erode(a,np.ones((5,5)),1);a=cv2.GaussianBlur(a,(0,0),2.5)
F=130;idx=np.arange(1000)
fx=np.clip(np.minimum(idx,999-idx)/F,0,1);fy=np.clip((999-idx)/F,0,1)
a*=fx[None,:]*fy[:,None]
ws=cv2.warpAffine(s,M,(W,H),flags=cv2.INTER_LINEAR);wm=cv2.warpAffine(a,M,(W,H))[...,None]
gg=g.copy();x1,y0,y1=262,312,762
navy=(g[...,0]<150)&(g[...,2]<120)
reg=np.zeros((H,W),bool);reg[y0:y1,:x1]=True
# keep the bottom navy band rows (lower K leg) : rows where navy spans to x=0
band=navy[:, 0:40].mean(1)>0.6
blk=reg&(g.mean(2)<228)
blk=cv2.dilate(blk.astype(np.uint8),np.ones((11,11)))>0
blk&=reg
# wall color: sample white pixels from columns 262-420 non-navy, per row smoothed
wcol=np.zeros((H,3),np.float32)
for y in range(H):
    row=g[y,0:x1+150];m=~navy[y,0:x1+150]&(row.mean(1)>180)
    wcol[y]=np.median(row[m],0) if m.sum()>5 else np.nan
for c in range(3):
    v=wcol[:,c];ok=~np.isnan(v);wcol[:,c]=np.interp(np.arange(H),np.where(ok)[0],v[ok])
wcol=cv2.GaussianBlur(wcol[:,None,:],(1,31),0)[:,0,:]
fill=np.repeat(wcol[:,None,:],W,1)
bm=cv2.GaussianBlur(blk.astype(np.float32),(0,0),2)[...,None]
gg=fill*bm+gg*(1-bm)
gb=cv2.GaussianBlur(gg,(0,0),3.5)
body=cv2.warpAffine(cv2.GaussianBlur(cv2.imread("mask_src.png",0).astype(np.float32)/255,(0,0),6),M,(W,H))
yy=np.arange(H)[:,None];shirt=(yy>1000).astype(np.float32)*np.clip((np.arange(W)[None,:]-280)/1,0,1)*np.clip((990-np.arange(W)[None,:])/1,0,1)
keep=np.clip(np.maximum(body,cv2.GaussianBlur(cv2.imread("mask_gen.png",0).astype(np.float32)/255,(0,0),3)),0,1)[...,None]
gg=gg*keep+gb*(1-keep)
out=np.clip(ws*wm+gg*(1-wm),0,255).astype(np.uint8)
out=cv2.resize(out,(2000,2000),interpolation=cv2.INTER_LANCZOS4)
cv2.imwrite('kelly-zoomout-square.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,93])
cv2.imwrite('chk.png',cv2.resize(out,(1000,1000),interpolation=cv2.INTER_AREA))
cv2.imwrite('chk_face.png',out[500:1300,600:1400])
