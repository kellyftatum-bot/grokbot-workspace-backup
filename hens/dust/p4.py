
import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy')
v=s.copy(); v[m==0]=(60,160,60)
x0,y0,x1,y1=800,1600,2220,2120
c=v[y0:y1,x0:x1].copy()
for x in range(x0,x1,20):
  cv2.line(c,(x-x0,0),(x-x0,y1-y0),(255,255,0) if x%100 else (0,255,255),1)
  if x%100==0: cv2.putText(c,str(x),(x-x0+2,12),0,0.4,(0,0,255),1)
for y in range(y0,y1,20):
  cv2.line(c,(0,y-y0),(x1-x0,y-y0),(255,255,0) if y%100 else (0,255,255),1)
  if y%100==0: cv2.putText(c,str(y),(2,y-y0+24),0,0.4,(0,0,255),1)
cv2.imwrite('backall.png',c)
