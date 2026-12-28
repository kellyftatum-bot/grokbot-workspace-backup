
import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy').astype(np.uint8)
v=s.copy(); cnt,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); cv2.drawContours(v,cnt,-1,(0,0,255),2)
def g(img,x0,y0,x1,y1,f,step,name):
  c=img[y0:y1,x0:x1].copy()
  for x in range(x0,x1,step):
    cv2.line(c,(x-x0,0),(x-x0,y1-y0),(255,255,0) if x%(step*5) else (0,255,255),1)
    if x%(step*5)==0: cv2.putText(c,str(x),(x-x0+2,12),0,0.35,(255,0,0),1)
  for y in range(y0,y1,step):
    cv2.line(c,(0,y-y0),(x1-x0,y-y0),(255,255,0) if y%(step*5) else (0,255,255),1)
    if y%(step*5)==0: cv2.putText(c,str(y),(2,y-y0+24),0,0.35,(255,0,0),1)
  cv2.imwrite(name,cv2.resize(c,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC))
g(v,1040,1840,1260,2020,3.0,10,'qBL.png')
g(v,2240,1860,2410,2000,3.4,10,'qBR.png')
