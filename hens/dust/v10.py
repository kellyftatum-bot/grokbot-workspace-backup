
import cv2,numpy as np
im=cv2.imread('../hens_final.png')
def g(img,x0,y0,x1,y1,f,step,name):
  c=cv2.resize(img[y0:y1,x0:x1],None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC)
  for x in range(x0,x1,step):
    X=int((x-x0)*f); cv2.line(c,(X,0),(X,c.shape[0]),(255,255,0) if x%(step*5) else (0,255,255),1)
    if x%(step*5)==0: cv2.putText(c,str(x),(X+2,14),0,0.4,(0,0,255),1)
  for y in range(y0,y1,step):
    Y=int((y-y0)*f); cv2.line(c,(0,Y),(c.shape[1],Y),(255,255,0) if y%(step*5) else (0,255,255),1)
    if y%(step*5)==0: cv2.putText(c,str(y),(2,Y+28),0,0.4,(0,0,255),1)
  cv2.imwrite(name,c)
g(im,540,320,760,480,3.0,10,'v_bin2.png')
lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB)
l=lab[...,0].astype(np.float32)
lo=cv2.GaussianBlur(l,(0,0),30)
d=l-lo
dn=np.clip(128+d*4,0,255).astype(np.uint8)
g(cv2.cvtColor(dn,cv2.COLOR_GRAY2BGR),540,320,760,480,3.0,10,'v_binD.png')
g(im,860,340,1060,470,3.0,10,'v_feed.png')
g(cv2.cvtColor(dn,cv2.COLOR_GRAY2BGR),860,340,1060,470,3.0,10,'v_feedD.png')
