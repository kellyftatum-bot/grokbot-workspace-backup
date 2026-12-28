import cv2,numpy as np
from pymatting import estimate_foreground_ml
I=cv2.imread('enhanced.jpg')[...,::-1].astype(np.float64)/255
a=cv2.imread('m_bf.png',0).astype(np.float64)/255
# tighten: kill weak alpha, slight gamma to remove couch haze
a=np.clip((a-0.06)/0.94,0,1)
F=estimate_foreground_ml(I,a)
H,W=a.shape
yy,xx=np.mgrid[0:H,0:W]/H
bg=np.zeros((H,W,3))
base=np.array([0.905,0.900,0.890])  # warm off-white/light gray
grad=0.035*(0.5-yy)+0.03*(1-np.hypot(xx-0.55,yy-0.35)*1.4)
bg=base[None,None,:]+grad[...,None]
bg+=np.random.default_rng(0).normal(0,0.004,(H,W,1))
# soft shadow
sh=cv2.GaussianBlur(a,(0,0),45);M=np.float32([[1,0,28],[0,1,18]]);sh=cv2.warpAffine(sh,M,(W,H))
bg*=1-0.16*sh[...,None]
out=F*a[...,None]+bg*(1-a[...,None])
o=(out.clip(0,1)*255).round().astype(np.uint8)[...,::-1]
cv2.imwrite('plain-wall.jpg',o,[cv2.IMWRITE_JPEG_QUALITY,95])
cv2.imwrite('pw_full.png',cv2.resize(o,(1000,1000),interpolation=cv2.INTER_AREA))
cv2.imwrite('pw_hairL.png',o[700:1300,150:750]);cv2.imwrite('pw_hairR.png',o[650:1250,900:1500]);cv2.imwrite('pw_top.png',o[80:500,450:1150])
