
import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy')
v=s.copy(); v[m==0]=(60,160,60)
def g(img,x0,y0,x1,y1,f,step,name):
  c=img[y0:y1,x0:x1].copy()
  for x in range(x0,x1,step):
    cv2.line(c,(x-x0,0),(x-x0,y1-y0),(255,255,0) if x%(step*5) else (0,255,255),1)
    if x%(step*5)==0: cv2.putText(c,str(x),(x-x0+2,12),0,0.4,(0,0,255),1)
  for y in range(y0,y1,step):
    cv2.line(c,(0,y-y0),(x1-x0,y-y0),(255,255,0) if y%(step*5) else (0,255,255),1)
    if y% (step*5)==0: cv2.putText(c,str(y),(2,y-y0+24),0,0.4,(0,0,255),1)
  cv2.imwrite(name,cv2.resize(c,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC))
g(v,800,1820,2220,1960,1.1,10,'back_z.png')
g(v,820,2620,2380,2900,1.0,20,'front_z.png')
im=cv2.imread('../hens_final.png')
g(im,380,470,720,680,2.0,10,'henshadow.png')
