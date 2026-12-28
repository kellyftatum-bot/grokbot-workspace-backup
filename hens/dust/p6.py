
import cv2,numpy as np
s=cv2.imread('src.jpg')
def g(x0,y0,x1,y1,f,name):
  c=s[y0:y1,x0:x1].copy()
  for x in range(x0,x1,10):
    cv2.line(c,(x-x0,0),(x-x0,y1-y0),(255,255,0) if x%50 else (0,255,255),1)
    if x%50==0: cv2.putText(c,str(x),(x-x0+2,12),0,0.4,(0,0,255),1)
  for y in range(y0,y1,10):
    cv2.line(c,(0,y-y0),(x1-x0,y-y0),(255,255,0) if y%50 else (0,255,255),1)
    if y%50==0: cv2.putText(c,str(y),(2,y-y0+24),0,0.4,(0,0,255),1)
  cv2.imwrite(name,cv2.resize(c,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC))
g(1180,1860,1420,1940,3.2,'rb_a.png')
g(1540,1860,1900,1940,2.4,'rb_b.png')
g(1980,1860,2300,1950,2.4,'rb_c.png')
