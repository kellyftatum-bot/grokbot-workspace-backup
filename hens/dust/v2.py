
import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy').astype(np.uint8)
bg=np.full_like(s,(200,40,200)); 
cut=np.where(m[...,None]>0,s,bg)
def g(img,x0,y0,x1,y1,f,step,name):
  c=img[y0:y1,x0:x1].copy()
  for x in range(x0,x1,step):
    cv2.line(c,(x-x0,0),(x-x0,y1-y0),(255,255,0) if x%(step*5) else (0,255,255),1)
    if x%(step*5)==0: cv2.putText(c,str(x),(x-x0+2,12),0,0.35,(0,255,255),1)
  for y in range(y0,y1,step):
    cv2.line(c,(0,y-y0),(x1-x0,y-y0),(255,255,0) if y%(step*5) else (0,255,255),1)
    if y%(step*5)==0: cv2.putText(c,str(y),(2,y-y0+24),0,0.35,(0,255,255),1)
  cv2.imwrite(name,cv2.resize(c,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC))
g(cut,1100,1750,2300,2000,1.0,25,'v_back.png')
g(cut,850,2700,2300,2980,1.0,25,'v_bot.png')
g(cut,800,1900,1250,2700,0.9,25,'v_left.png')
g(cut,2150,1900,2450,2800,1.0,25,'v_right.png')
