import cv2,numpy as np
from pymatting import estimate_foreground_ml
I=cv2.imread('enhanced.jpg')[...,::-1].astype(np.float64)/255
a=cv2.imread('mask.png',0).astype(np.float64)/255
a=np.clip((a-0.06)/0.94,0,1)
hsv=cv2.cvtColor(cv2.imread('enhanced.jpg'),cv2.COLOR_BGR2HSV).astype(np.float64)
gray=np.clip((75-hsv[...,1])/35,0,1)*np.clip((hsv[...,2]-60)/40,0,1)
gray=cv2.GaussianBlur(gray,(0,0),2)
soft=np.clip((0.999-a)/0.05,0,1)
soft=np.maximum(soft,cv2.dilate((a<0.5).astype(np.uint8),np.ones((25,25))).astype(np.float64))
a=a*(1-0.95*gray*soft)
a=np.clip((a-0.08)/0.92,0,1)
F=estimate_foreground_ml(I,a)
H,W=a.shape
yy,xx=np.mgrid[0:H,0:W]/W
base=np.array([0.905,0.900,0.890])
grad=0.035*(0.5-yy/1.55)+0.03*(1-np.hypot(xx-0.55,yy-0.45)*1.4)
bg=base[None,None,:]+grad[...,None]+np.random.default_rng(0).normal(0,0.004,(H,W,1))
sh=cv2.warpAffine(cv2.GaussianBlur(a,(0,0),45),np.float32([[1,0,28],[0,1,18]]),(W,H));bg*=1-0.16*sh[...,None]
o=((F*a[...,None]+bg*(1-a[...,None])).clip(0,1)*255).round().astype(np.uint8)[...,::-1]
o=cv2.resize(o,(1024,1584),interpolation=cv2.INTER_AREA)
cv2.imwrite('plain-wall.jpg',o,[cv2.IMWRITE_JPEG_QUALITY,95])
cv2.imwrite('c_L.png',o[150:750,0:450]);cv2.imwrite('c_R.png',o[200:900,600:1024]);cv2.imwrite('c_full.png',cv2.resize(o,(640,990)))
