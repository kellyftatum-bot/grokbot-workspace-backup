import cv2,numpy as np
s=cv2.imread('src.jpg')
def g(img,x0,y0,x1,y1,f,step,name,bright=1.0):
  c=img[y0:y1,x0:x1].astype(np.float32)*bright
  c=np.clip(c,0,255).astype(np.uint8)
  c=cv2.resize(c,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC)
  for x in range(x0,x1,step):
    X=int((x-x0)*f); cv2.line(c,(X,0),(X,c.shape[0]),(255,255,0) if x%(step*5) else (0,255,255),1)
    if x%(step*5)==0: cv2.putText(c,str(x),(X+2,14),0,0.4,(0,0,255),1)
  for y in range(y0,y1,step):
    Y=int((y-y0)*f); cv2.line(c,(0,Y),(c.shape[1],Y),(255,255,0) if y%(step*5) else (0,255,255),1)
    if y%(step*5)==0: cv2.putText(c,str(y),(2,Y+28),0,0.4,(0,0,255),1)
  cv2.imwrite(name,c)
g(s,900,1830,1300,2000,2,20,'c_bL.png')
g(s,2150,1850,2450,2050,2,20,'c_bR.png')
g(s,780,2500,1050,2720,2,20,'c_fL.png')
g(s,2200,2700,2450,2900,2.5,20,'c_fR.png')
