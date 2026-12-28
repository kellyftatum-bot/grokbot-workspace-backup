
import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy').astype(np.uint8)
bg=np.full_like(s,(200,40,200)); 
cut=np.where(m[...,None]>0,s,bg)
cv2.imwrite('v_cut.png',cv2.resize(cut[800:3000,500:2500],None,fx=0.45,fy=0.45))
v=s.copy(); cnt,_=cv2.findContours(m,cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE); cv2.drawContours(v,cnt,-1,(0,0,255),3)
cv2.imwrite('v_out.png',cv2.resize(v[800:3000,500:2500],None,fx=0.45,fy=0.45))
im=cv2.imread('../hens_final.png')
c=cv2.resize(im[0:600,250:1000],None,fx=1.5,fy=1.5,interpolation=cv2.INTER_CUBIC)
x0,y0=250,0
for x in range(x0,1000,10):
  X=int((x-x0)*1.5); cv2.line(c,(X,0),(X,c.shape[0]),(255,255,0) if x%50 else (0,255,255),1)
  if x%50==0: cv2.putText(c,str(x),(X+2,14),0,0.4,(0,0,255),1)
for y in range(y0,600,10):
  Y=int((y-y0)*1.5); cv2.line(c,(0,Y),(c.shape[1],Y),(255,255,0) if y%50 else (0,255,255),1)
  if y%50==0: cv2.putText(c,str(y),(2,Y+28),0,0.4,(0,0,255),1)
cv2.imwrite('v_area.png',c)
