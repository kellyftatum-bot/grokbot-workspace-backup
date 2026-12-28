import numpy as np, cv2
from PIL import Image
src=cv2.imread('src_up.jpg'); gen=cv2.imread('gen.jpg')
H,W=src.shape[:2]
m1=cv2.imread('mask.png',0).astype(np.float32)/255
y=np.arange(H)[:,None]/H
# head region of original: keep up to just below chin, fade into neck
hm=m1*np.clip((0.53-y)/0.04,0,1)
sift=cv2.SIFT_create(4000)
g1=cv2.cvtColor(src,cv2.COLOR_BGR2GRAY); g2=cv2.cvtColor(gen,cv2.COLOR_BGR2GRAY)
k1,d1=sift.detectAndCompute(g1,(hm>0.5).astype(np.uint8)*255)
k2,d2=sift.detectAndCompute(g2,None)
mt=cv2.BFMatcher().knnMatch(d1,d2,k=2)
good=[m for m,n in mt if m.distance<0.7*n.distance]
p1=np.float32([k1[m.queryIdx].pt for m in good]); p2=np.float32([k2[m.trainIdx].pt for m in good])
M,inl=cv2.estimateAffinePartial2D(p1,p2,method=cv2.RANSAC,ransacReprojThreshold=4)
print('matches',len(good),'inliers',int(inl.sum()),'M',M.round(3).tolist())
gh,gw=gen.shape[:2]
ws=cv2.warpAffine(src,M,(gw,gh),flags=cv2.INTER_LANCZOS4)
wm=cv2.warpAffine(hm,M,(gw,gh))
# erode a bit + feather
wm=cv2.erode(wm,np.ones((5,5),np.uint8)); wm=cv2.GaussianBlur(wm,(0,0),3)
# color match warped face to generated face (mean/std per channel in LAB inside mask core)
core=wm>0.9
L1=cv2.cvtColor(ws,cv2.COLOR_BGR2LAB).astype(np.float32); L2=cv2.cvtColor(gen,cv2.COLOR_BGR2LAB).astype(np.float32)
for c in range(3):
    a,b=L1[...,c][core],L2[...,c][core]
    L1[...,c]=(L1[...,c]-a.mean())*(0.5+0.5*b.std()/a.std())+ (a.mean()*0.4+b.mean()*0.6)
ws2=cv2.cvtColor(np.clip(L1,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
out=(ws2*wm[...,None]+gen*(1-wm[...,None])).astype(np.uint8)
cv2.imwrite('comp_full.png',out)
o=cv2.resize(out,(1000,1000),interpolation=cv2.INTER_AREA); cv2.imwrite('kubota-headshot.jpg',o,[cv2.IMWRITE_JPEG_QUALITY,92])
# diff vs gen to see seam; edge crops
cv2.imwrite('chk_seam.png',cv2.resize(out[int(gh*0.45):int(gh*0.8),int(gw*0.25):int(gw*0.75)],(600,420)))
cv2.imwrite('chk_hairtop.png',cv2.resize(out[0:int(gh*0.45),int(gw*0.25):int(gw*0.8)],(600,490)))
b=cv2.resize(src[:int(W*1.25)],(800,1000)); a=cv2.resize(out,(1000,1000))
c=np.full((1000,1820,3),255,np.uint8); c[:,:800]=b; c[:,820:]=a; cv2.imwrite('kubota-before-after.png',c)
