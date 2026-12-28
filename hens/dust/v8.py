
import cv2,numpy as np
im=cv2.imread('../hens_final.png').astype(np.float32)
L=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
def probe(cx,cy,r,name,x0,y0,x1,y1):
  # local background: median in ring
  yy,xx=np.mgrid[y0:y1,x0:x1]
  d=np.sqrt((xx-cx)**2+(yy-cy)**2)
  reg=L[y0:y1,x0:x1]
  bg=np.median(reg[(d>r*1.8)&(d<r*2.6)])
  print(name,'bg',bg)
  # darkness map relative to bg, blurred
  dark=cv2.GaussianBlur(bg-reg,(0,0),2)
  # print coarse grid of darkness
  step=8
  for y in range(y0,y1,step):
    row=[]
    for x in range(x0,x1,step):
      row.append(int(dark[y-y0,x-x0]))
    print(y, ' '.join(f'{v:3d}' for v in row))
  print('cols', list(range(x0,x1,step)))
probe(975,395,30,'feeder',880,320,1080,480)
