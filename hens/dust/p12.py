
import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy').astype(np.uint8)
ys,xs=np.where(m>0); print('bbox',xs.min(),xs.max(),ys.min(),ys.max())
v=s.copy(); cnt,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); cv2.drawContours(v,cnt,-1,(0,0,255),3)
def g(img,x0,y0,x1,y1,f,step,name):
  c=img[y0:y1,x0:x1].copy()
  for x in range(x0,x1,step):
    cv2.line(c,(x-x0,0),(x-x0,y1-y0),(255,255,0) if x%(step*5) else (0,255,255),1)
    if x%(step*5)==0: cv2.putText(c,str(x),(x-x0+2,12),0,0.4,(255,0,0),1)
  for y in range(y0,y1,step):
    cv2.line(c,(0,y-y0),(x1-x0,y-y0),(255,255,0) if y%(step*5) else (0,255,255),1)
    if y%(step*5)==0: cv2.putText(c,str(y),(2,y-y0+24),0,0.4,(255,0,0),1)
  cv2.imwrite(name,cv2.resize(c,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC))
g(v,850,1850,2380,2880,0.75,50,'baseall.png')
# topmost per column
for x in range(900,2360,40):
  col=np.where(m[:,x]>0)[0]
# bottom edge lowest per column between x 1000 and 2300
print('bottom:')
for x in range(900,2380,30):
  col=np.where(m[:,x]>0)[0]
  if len(col): print(x,col.max(),end=' | ')
print()
print('leftmost per row:')
for y in range(1900,2860,30):
  row=np.where(m[y]>0)[0]
  if len(row): print(y,row.min(),end=' | ')
print()
print('rightmost per row:')
for y in range(1900,2860,30):
  row=np.where(m[y]>0)[0]
  if len(row): print(y,row.max(),end=' | ')
