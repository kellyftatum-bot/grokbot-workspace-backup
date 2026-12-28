import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy').astype(np.uint8)
ys,xs=np.where(m>0)
print('bbox',xs.min(),xs.max(),ys.min(),ys.max())
for y in range(1000,2880,25):
  r=np.where(m[y]>0)[0]
  if len(r): print(y,r.min(),r.max())
print('---rows')
for x in range(600,2400,25):
  r=np.where(m[:,x]>0)[0]
  if len(r): print(x,r.min(),r.max())
