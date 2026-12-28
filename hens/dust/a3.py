
import cv2,numpy as np
im=cv2.imread('../hens_final.png')
exec(open('a2.py').read().split('g(im,450')[0].split('im=cv2.imread')[0])
def g(img,x0,y0,x1,y1,f,step,name):
  c=cv2.resize(img[y0:y1,x0:x1],None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC)
  for x in range(x0,x1,step):
    X=int((x-x0)*f); cv2.line(c,(X,0),(X,c.shape[0]),(255,255,0) if x%(step*5) else (0,255,255),1)
    if x%(step*5)==0: cv2.putText(c,str(x),(X+2,14),0,0.4,(0,0,255),1)
  for y in range(y0,y1,step):
    Y=int((y-y0)*f); cv2.line(c,(0,Y),(c.shape[1],Y),(255,255,0) if y%(step*5) else (0,255,255),1)
    if y%(step*5)==0: cv2.putText(c,str(y),(2,Y+28),0,0.4,(0,0,255),1)
  cv2.imwrite(name,c)
lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB); l=lab[...,0]
cl=cv2.createCLAHE(3.0,(8,8)).apply(l)
e=cv2.cvtColor(cl,cv2.COLOR_GRAY2BGR)
g(e,480,120,900,420,1.8,10,'a_coopE.png')
g(im,480,280,800,520,2.5,10,'a_left.png')
