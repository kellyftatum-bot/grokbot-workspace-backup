import cv2, numpy as np, sys
s=cv2.imread('src.jpg'); m=np.load(sys.argv[1])
vis=s.copy(); vis[m==0]=(0.3*vis[m==0]+0.7*np.array([255,0,255])).astype(np.uint8)
# args: name x0 y0 x1 y1 scale
name=sys.argv[2]; x0,y0,x1,y1=map(int,sys.argv[3:7]); sc=float(sys.argv[7])
c=vis[y0:y1,x0:x1].copy()
for x in range((x0//20+1)*20,x1,20):
    col=(0,255,255) if x%100==0 else (0,180,180)
    cv2.line(c,(x-x0,0),(x-x0,y1-y0),col,1)
    if x%100==0: cv2.putText(c,str(x),(x-x0+2,14),cv2.FONT_HERSHEY_PLAIN,0.9,(0,0,255),1)
for y in range((y0//20+1)*20,y1,20):
    col=(0,255,255) if y%100==0 else (0,180,180)
    cv2.line(c,(0,y-y0),(x1-x0,y-y0),col,1)
    if y%100==0: cv2.putText(c,str(y),(2,y-y0+14),cv2.FONT_HERSHEY_PLAIN,0.9,(0,0,255),1)
c=cv2.resize(c,None,fx=sc,fy=sc,interpolation=cv2.INTER_NEAREST)
cv2.imwrite(name+'.png',c)
