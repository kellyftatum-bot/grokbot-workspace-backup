
import cv2,numpy as np
im=cv2.imread('../hens_final.png')
def g(x0,y0,x1,y1,f,step,name):
  c=cv2.resize(im[y0:y1,x0:x1],None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC)
  for x in range(x0,x1,step):
    X=int((x-x0)*f); cv2.line(c,(X,0),(X,c.shape[0]),(255,255,0) if x%(step*4) else (0,255,255),1)
    if x%(step*4)==0: cv2.putText(c,str(x),(X+2,14),0,0.45,(0,0,255),1)
  for y in range(y0,y1,step):
    Y=int((y-y0)*f); cv2.line(c,(0,Y),(c.shape[1],Y),(255,255,0) if y%(step*4) else (0,255,255),1)
    if y%(step*4)==0: cv2.putText(c,str(y),(2,Y+28),0,0.45,(0,0,255),1)
  cv2.imwrite(name,c)
g(1380,560,1760,860,2.2,10,'steps_g.png')
g(980,60,1240,240,3.0,10,'archfar_g.png')
