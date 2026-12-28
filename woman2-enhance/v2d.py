import cv2,numpy as np
al=np.load('al.npy');F=np.load('F.npy').astype(np.float64);H,W=al.shape
e=cv2.imread('enh_v2.png')
hsv=cv2.cvtColor(e,cv2.COLOR_BGR2HSV).astype(np.float64)
h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
red=((h<14)|(h>160)).astype(np.float64)*np.clip((s-55)/40,0,1)
dark=np.clip((70-v)/30,0,1)  # dark strands
hairlike=np.clip(np.maximum(red,dark),0,1)
hairlike=cv2.GaussianBlur(hairlike,(0,0),1.2)
outer=np.clip((0.985-al)/0.2,0,1)
al2=al*(1-outer*(1-hairlike))
al2=np.clip((al2-0.05)/0.9,0,1)
yy,xx=np.mgrid[0:H,0:W]/W
base=np.array([0.905,0.900,0.890])
bg=base+(0.035*(0.5-yy/1.55)+0.03*(1-np.hypot(xx-0.55,yy-0.45)*1.4))[...,None]+np.random.default_rng(0).normal(0,0.004,(H,W,1))
sh=cv2.warpAffine(cv2.GaussianBlur(al2,(0,0),45),np.float32([[1,0,28],[0,1,18]]),(W,H));bg*=1-0.16*sh[...,None]
edge=np.clip(cv2.GaussianBlur(1-al2,(0,0),6)*al2,0,1)[...,None]
Fw=F+(bg*np.array([0.97,1.0,1.04])-F)*0.18*edge
o=(Fw*al2[...,None]+bg*(1-al2[...,None])).clip(0,1)
o=(o*255).round().astype(np.uint8)[...,::-1]
o=cv2.resize(o,(1024,1584),interpolation=cv2.INTER_AREA)
cv2.imwrite('plain-wall-v2.jpg',o,[cv2.IMWRITE_JPEG_QUALITY,95])
v1=cv2.imread('plain-wall.jpg')
def c(x,y,w,h,n): cv2.imwrite(n,np.hstack([v1[y:y+h,x:x+w],o[y:y+h,x:x+w]]))
c(220,330,520,520,'cmp_face.png');c(0,200,420,600,'cmp_L2.png');c(620,250,404,620,'cmp_R2.png');c(0,700,1024,500,'cmp_low.png')
cv2.imwrite('v2_full.png',cv2.resize(o,(640,990)))
