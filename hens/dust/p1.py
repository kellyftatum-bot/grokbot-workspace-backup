
import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy')
for x in range(1000,2160,10):
  col=np.where(m[1700:2100,x]>0)[0]
  if len(col):
    y=col.min()+1700; print(x,y,s[y+3,x].tolist(),end=' | ')
