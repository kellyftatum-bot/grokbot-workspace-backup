
import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy')
v=s.copy(); cnt,_=cv2.findContours(m,cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE); cv2.drawContours(v,cnt,-1,(0,0,255),2)
def g(x0,y0,x1,y1,f,name):
  c=v[y0:y1,x0:x1].copy()
  for x in range(x0,x1,10):
    cv2.line(c,(x-x0,0),(x-x0,y1-y0),(255,255,0) if x%50 else (0,255,255),1)
    if x%50==0: cv2.putText(c,str(x),(x-x0+2,12),0,0.4,(255,0,0),1)
  for y in range(y0,y1,10):
    cv2.line(c,(0,y-y0),(x1-x0,y-y0),(255,255,0) if y%50 else (0,255,255),1)
    if y%50==0: cv2.putText(c,str(y),(2,y-y0+24),0,0.4,(255,0,0),1)
  cv2.imwrite(name,cv2.resize(c,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC))
g(800,2550,1000,2900,2.2,'c_FL.png')
g(2200,2700,2400,2880,2.6,'c_FR.png')
g(1200,1860,1320,2120,2.6,'c_BL.png')
g(2120,1880,2380,2020,2.4,'c_BR.png')
