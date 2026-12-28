
import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy').astype(np.uint8)
def g(img,x0,y0,x1,y1,f,step,name):
  c=img[y0:y1,x0:x1].copy()
  for x in range(x0,x1,step):
    cv2.line(c,(x-x0,0),(x-x0,y1-y0),(255,255,0) if x%(step*5) else (0,255,255),1)
    if x%(step*5)==0: cv2.putText(c,str(x),(x-x0+2,12),0,0.35,(0,0,255),1)
  for y in range(y0,y1,step):
    cv2.line(c,(0,y-y0),(x1-x0,y-y0),(255,255,0) if y%(step*5) else (0,255,255),1)
    if y%(step*5)==0: cv2.putText(c,str(y),(2,y-y0+24),0,0.35,(0,0,255),1)
  cv2.imwrite(name,cv2.resize(c,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC))
v=s.copy(); cnt,_=cv2.findContours(m,cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE); cv2.drawContours(v,cnt,-1,(0,0,255),2)
g(v,1100,1700,2300,1960,1.0,25,'v_backsrc.png')
bg=np.full_like(s,(200,40,200)); cut=np.where(m[...,None]>0,s,bg)
g(cut,850,2650,1400,2960,1.8,10,'v_botL.png')
g(cut,1400,2760,2300,2960,1.3,10,'v_botR.png')
# holes inside mask
inv=(m==0).astype(np.uint8)
n,lab,st,cen=cv2.connectedComponentsWithStats(inv,4)
H,W=m.shape
for i in range(1,n):
  x,y,w,h,a=st[i]
  if x>0 and y>0 and x+w<W and y+h<H and a>20: print('hole',x,y,w,h,a)
n,lab,st,cen=cv2.connectedComponentsWithStats(m,8)
for i in range(1,n):
  print('comp',st[i].tolist())
