import cv2,numpy as np
al=np.load('al.npy');F=np.load('F.npy').astype(np.float64);H,W=al.shape
yy,xx=np.mgrid[0:H,0:W]/W
base=np.array([0.905,0.900,0.890])
bg=base+(0.035*(0.5-yy/1.55)+0.03*(1-np.hypot(xx-0.55,yy-0.45)*1.4))[...,None]+np.random.default_rng(0).normal(0,0.004,(H,W,1))
sh=cv2.warpAffine(cv2.GaussianBlur(al,(0,0),45),np.float32([[1,0,28],[0,1,18]]),(W,H));bg*=1-0.16*sh[...,None]
# light wrap: cool wall light on edges
edge=np.clip(cv2.GaussianBlur(1-al,(0,0),10)*al,0,1)[...,None]
cool=bg*np.array([0.97,1.0,1.04])
Fw=F+(cool-F)*0.35*edge*2
o=Fw*al[...,None]+bg*(1-al[...,None])
o=(o.clip(0,1)*255).round().astype(np.uint8)[...,::-1]
o=cv2.resize(o,(1024,1584),interpolation=cv2.INTER_AREA)
cv2.imwrite('plain-wall-v2.jpg',o,[cv2.IMWRITE_JPEG_QUALITY,95])
v1=cv2.imread('plain-wall.jpg')
def c(x,y,w,h,n): cv2.imwrite(n,np.hstack([v1[y:y+h,x:x+w],o[y:y+h,x:x+w]]))
c(220,330,520,520,'cmp_face.png');c(0,200,420,600,'cmp_L.png');c(620,250,404,620,'cmp_R.png')
cv2.imwrite('v2_full.png',cv2.resize(o,(640,990)))
