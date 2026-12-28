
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
g(s,820,1880,1300,2300,1.5,20,'v_BL2.png')
g(s,1150,1980,1450,2200,2.2,10,'v_iBL.png')
g(s,2050,1980,2320,2200,2.2,10,'v_iBR.png')
g(s,1100,2380,1350,2580,2.4,10,'v_iFL.png')
g(s,1950,2480,2200,2680,2.4,10,'v_iFR.png')
