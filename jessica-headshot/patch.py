import cv2, numpy as np
im=cv2.imread('kubota-headshot.jpg'); ref=cv2.imread('ref.png')
# 1) remove fake patch: inpaint expanded box with polo fabric
m=np.zeros(im.shape[:2],np.uint8)
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
box=np.zeros_like(m); box[855:984,607:719]=1
fake=np.zeros_like(m); fake[858:980,610:716]=1
fake=cv2.dilate(fake,np.ones((9,9),np.uint8))
fake=cv2.morphologyEx(fake,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
clean=cv2.inpaint(im,fake*255,7,cv2.INPAINT_TELEA).astype(np.float32)
tex=im[785:830,600:720].astype(np.float32); tex=tex-cv2.GaussianBlur(tex,(0,0),3)
th_,tw_=tex.shape[:2]; T=np.tile(tex,(im.shape[0]//th_+1,im.shape[1]//tw_+1,1))[:im.shape[0],:im.shape[1]]
fm=cv2.GaussianBlur(fake.astype(np.float32),(0,0),2)[...,None]
nz=cv2.GaussianBlur(np.random.normal(0,3.0,im.shape[:2]).astype(np.float32),(0,0),0.7)[...,None]
clean=np.clip(clean+nz*fm,0,255).astype(np.uint8)
cv2.imwrite('nopatch.png',clean)
# 2) real patch from reference
x0,y0,x1,y1=224,341,268,383
pc=ref[y0:y1,x0:x1]
ph=cv2.cvtColor(pc,cv2.COLOR_BGR2HSV)
pm=(ph[...,1]>90).astype(np.uint8)
pm=cv2.morphologyEx(pm,cv2.MORPH_OPEN,np.ones((2,2),np.uint8))
cnts,_=cv2.findContours(pm,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
c=cv2.convexHull(np.vstack([k for k in cnts if cv2.contourArea(k)>4])); pm=np.zeros_like(pm); cv2.drawContours(pm,[c],-1,1,-1); pm=cv2.dilate(pm,np.ones((2,2),np.uint8))
x,y,w,h=cv2.boundingRect(c); print('ref patch px',w,h)
pc=pc[y:y+h,x:x+w]; pm=pm[y:y+h,x:x+w]
tw=88; s=tw/w; th=int(h*s)
up=cv2.resize(pc,(tw,th),interpolation=cv2.INTER_LANCZOS4)
bl=cv2.GaussianBlur(up,(0,0),1.2); up=cv2.addWeighted(up,1.4,bl,-0.4,0)
um=cv2.resize(pm.astype(np.float32),(tw,th),interpolation=cv2.INTER_LINEAR)
um=cv2.GaussianBlur(np.clip((um-0.5)*3+0.5,0,1),(0,0),0.8)
# 3) place: centered where fake was, match brightness of shirt lighting
cx,cy=663,919; px,py=cx-tw//2,cy-th//2
reg=clean[py:py+th,px:px+tw].astype(np.float32)
light=cv2.GaussianBlur(reg,(0,0),8).mean(2,keepdims=True)/max(1,clean[880:960,560:600].mean())
upf=np.clip(up.astype(np.float32)*np.clip(light,0.85,1.1)*1.05,0,255)
# soft shadow under patch
sh=cv2.GaussianBlur(um,(0,0),2.5); M=np.float32([[1,0,1.5],[0,1,2.5]]); sh=cv2.warpAffine(sh,M,(tw,th))
reg=reg*(1-0.18*sh[...,None])
out=clean.copy().astype(np.float32)
out[py:py+th,px:px+tw]=upf*um[...,None]+reg*(1-um[...,None])
out=out.astype(np.uint8)
cv2.imwrite('kubota-headshot-v2.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,93])
z=out[cy-90:cy+90,cx-110:cx+110]; cv2.imwrite('patch-zoom-3x.png',cv2.resize(z,None,fx=3,fy=3,interpolation=cv2.INTER_LANCZOS4))
