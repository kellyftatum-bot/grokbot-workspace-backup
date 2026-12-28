
import cv2,numpy as np
im=cv2.imread('../hens_final.png')
lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB); L=lab[...,0]
cl=cv2.createCLAHE(3.0,(8,8)).apply(L)
e=cv2.cvtColor(cl,cv2.COLOR_GRAY2BGR)
def g(img,x0,y0,x1,y1,f,step,name):
  c=cv2.resize(img[y0:y1,x0:x1],None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC)
  for x in range(x0,x1,step):
    X=int((x-x0)*f); cv2.line(c,(X,0),(X,c.shape[0]),(255,255,0) if x%(step*5) else (0,255,255),1)
    if x%(step*5)==0: cv2.putText(c,str(x),(X+2,14),0,0.4,(0,0,255),1)
  for y in range(y0,y1,step):
    Y=int((y-y0)*f); cv2.line(c,(0,Y),(c.shape[1],Y),(255,255,0) if y%(step*5) else (0,255,255),1)
    if y%(step*5)==0: cv2.putText(c,str(y),(2,Y+28),0,0.4,(0,0,255),1)
  cv2.imwrite(name,c)
g(e,900,150,1250,420,2.0,10,'v_archE.png')
g(im,900,300,1150,480,2.5,10,'v_arch2.png')
g(e,350,500,800,850,1.6,10,'v_hensE.png')
