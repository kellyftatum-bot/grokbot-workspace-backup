import cv2,numpy as np
im=cv2.imread('../hens_final.png')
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
g(im,520,250,760,480,3,10,'c_buck.png',1.6)
g(im,400,250,800,560,2,10,'c_area.png',1.3)
g(im,0,0,1920,1080,0.5,100,'c_full.png')
