
import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy').astype(np.uint8)
ys,xs=np.where(m>0); print('bbox',xs.min(),xs.max(),ys.min(),ys.max())
# bottom-most row per column
for x in range(xs.min(),xs.max()+1,25):
  col=np.where(m[:,x]>0)[0]
  print(x, col.min() if len(col) else -1, col.max() if len(col) else -1, end=' | ')
print()
# leftmost/rightmost per row
for y in range(ys.min(),ys.max()+1,25):
  row=np.where(m[y]>0)[0]
  print(y, row.min() if len(row) else -1, row.max() if len(row) else -1, end=' | ')
print()
