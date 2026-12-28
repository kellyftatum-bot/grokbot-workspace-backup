
import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy').astype(np.uint8)
v=s.copy(); cnt,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); cv2.drawContours(v,cnt,-1,(0,0,255),2)
def g(img,x0,y0,x1,y1,f,step,name):
  c=img[y0:y1,x0:x1].copy()
  for x in range(x0,x1,step):
    cv2.line(c,(x-x0,0),(x-x0,y1-y0),(255,255,0) if x%(step*5) else (0,255,255),1)
    if x%(step*5)==0: cv2.putText(c,str(x),(x-x0+2,12),0,0.4,(255,0,0),1)
  for y in range(y0,y1,step):
    cv2.line(c,(0,y-y0),(x1-x0,y-y0),(255,255,0) if y%(step*5) else (0,255,255),1)
    if y%(step*5)==0: cv2.putText(c,str(y),(2,y-y0+24),0,0.4,(255,0,0),1)
  cv2.imwrite(name,cv2.resize(c,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC))
g(v,820,2480,1100,2760,2.2,10,'zFL.png')
g(v,2200,2700,2390,2880,2.6,10,'zFR.png')
g(s,860,1840,1160,2100,2.2,10,'zBL.png')
g(s,2150,1860,2400,2040,2.4,10,'zBR.png')
