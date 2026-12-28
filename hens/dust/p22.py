
import cv2,numpy as np
s=cv2.imread('src.jpg')
c=s[2540:2880,1400:1900].copy()
x0,y0=1400,2540
for x in range(x0,1900,10):
  cv2.line(c,(x-x0,0),(x-x0,340),(255,255,0) if x%50 else (0,255,255),1)
  if x%50==0: cv2.putText(c,str(x),(x-x0+2,12),0,0.35,(255,0,0),1)
for y in range(y0,2880,10):
  cv2.line(c,(0,y-y0),(500,y-y0),(255,255,0) if y%50 else (0,255,255),1)
  if y%50==0: cv2.putText(c,str(y),(2,y-y0+24),0,0.35,(255,0,0),1)
cv2.imwrite('frontface.png',cv2.resize(c,None,fx=1.8,fy=1.8,interpolation=cv2.INTER_CUBIC))
