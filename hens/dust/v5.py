
import cv2,numpy as np
s=cv2.imread('src.jpg')
def g(img,x0,y0,x1,y1,f,step,name):
  c=cv2.resize(img[y0:y1,x0:x1],None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC)
  for x in range(x0,x1,step):
    X=int((x-x0)*f); cv2.line(c,(X,0),(X,c.shape[0]),(255,255,0) if x%(step*5) else (0,255,255),1)
    if x%(step*5)==0: cv2.putText(c,str(x),(X+2,14),0,0.4,(0,0,255),1)
  for y in range(y0,y1,step):
    Y=int((y-y0)*f); cv2.line(c,(0,Y),(c.shape[1],Y),(255,255,0) if y%(step*5) else (0,255,255),1)
    if y%(step*5)==0: cv2.putText(c,str(y),(2,Y+28),0,0.4,(0,0,255),1)
  cv2.imwrite(name,c)
g(s,800,1850,2400,2900,0.6,50,'v_base.png')
g(s,850,2550,1250,2900,1.6,25,'v_FL.png')
g(s,2050,2620,2400,2900,1.6,25,'v_FR.png')
im=cv2.imread('../hens_final.png')
g(im,540,330,720,460,4.0,5,'v_bin.png')
