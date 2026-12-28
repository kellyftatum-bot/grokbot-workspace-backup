import cv2,numpy as np
s=cv2.imread('src.jpg'); m=np.load('clean9.npy').astype(np.uint8)
ov=s.copy(); cnts,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
cv2.drawContours(ov,cnts,-1,(255,0,255),3)
def g(img,x0,y0,x1,y1,f,step,name):
  c=cv2.resize(img[y0:y1,x0:x1],None,fx=f,fy=f,interpolation=cv2.INTER_AREA if f<1 else cv2.INTER_CUBIC)
  for x in range(x0,x1,step):
    X=int((x-x0)*f); cv2.line(c,(X,0),(X,c.shape[0]),(255,255,0) if x%(step*5) else (0,255,255),1)
    if x%(step*5)==0: cv2.putText(c,str(x),(X+2,14),0,0.4,(0,0,255),1)
  for y in range(y0,y1,step):
    Y=int((y-y0)*f); cv2.line(c,(0,Y),(c.shape[1],Y),(255,255,0) if y%(step*5) else (0,255,255),1)
    if y%(step*5)==0: cv2.putText(c,str(y),(2,Y+28),0,0.4,(0,0,255),1)
  cv2.imwrite(name,c)
g(ov,550,950,2420,2900,0.6,100,'d_srcov.png')
g(ov,800,2450,2400,2900,0.9,50,'d_bot.png')
# magenta bg composite of cutout
cut=s.copy(); cut[m==0]=(255,0,255)
# check for holes inside mask
