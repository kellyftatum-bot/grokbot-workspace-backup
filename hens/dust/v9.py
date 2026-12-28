
import cv2,numpy as np
im=cv2.imread('../hens_final.png').astype(np.float32)
L=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
def show_map(x0,y0,x1,y1,step,name):
  reg=L[y0:y1,x0:x1]
  bg=cv2.medianBlur(reg.astype(np.uint8),31).astype(np.float32)
  # better: large gaussian background
  bg=cv2.GaussianBlur(reg,(0,0),25)
  d=cv2.GaussianBlur(reg-bg,(0,0),1.5)
  print(name)
  print('    '+' '.join(f'{x:4d}' for x in range(x0,x1,step)))
  for y in range(y0,y1,step):
    print(f'{y:4d}'+' '.join(f'{int(d[y-y0,x-x0]):4d}' for x in range(x0,x1,step)))
show_map(560,340,720,470,6,'bin')
