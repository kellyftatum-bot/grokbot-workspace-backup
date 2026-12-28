import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy').astype(np.float32)
x0,x1,y0,y1=578,2395,965,2874
s=s[y0:y1,x0:x1]; m=m[y0:y1,x0:x1]
# soften mask edge slightly at source res
m=cv2.GaussianBlur(m,(0,0),2.5)
W=160; f=W/s.shape[1]; H=int(round(s.shape[0]*f*0.9))
sm=cv2.resize(s,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)
mm=cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA)
# match scene: mild desat, lower contrast, slight soften, warm low sun
hsv=cv2.cvtColor(sm.clip(0,255).astype(np.uint8),cv2.COLOR_BGR2HSV).astype(np.float32)
hsv[...,1]*=0.72
sm=cv2.cvtColor(hsv.clip(0,255).astype(np.uint8),cv2.COLOR_HSV2BGR).astype(np.float32)
sm=(sm-128)*0.85+128-14
sm=cv2.GaussianBlur(sm,(0,0),0.55)
rng=np.random.default_rng(1); sm+=rng.normal(0,2.0,sm.shape)
b=cv2.imread('/workspace/hens/hens_final.png').astype(np.float32)
cx,by=390,464   # center x, bottom y in full-res still
X=cx-W//2; Y=by-H
# contact shadow
sh=np.zeros(b.shape[:2],np.float32)
cv2.ellipse(sh,(cx+6,by-6),(int(W*0.55),14),0,0,360,1,-1)
sh=cv2.GaussianBlur(sh,(0,0),5)
b*= (1-0.5*sh)[...,None]
a=mm[...,None]
roi=b[Y:Y+H,X:X+W]
b[Y:Y+H,X:X+W]=roi*(1-a)+sm*a
out=b.clip(0,255).astype(np.uint8)
cv2.imwrite('/workspace/hens/hens_dustbath.png',out)
cv2.imwrite('/workspace/hens/hens_dustbath.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,92])
z=out[250:560,200:700]; cv2.imwrite('/workspace/hens/hens_dustbath_zoom.jpg',cv2.resize(z,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC),[cv2.IMWRITE_JPEG_QUALITY,92])
print(W,H,X,Y)
