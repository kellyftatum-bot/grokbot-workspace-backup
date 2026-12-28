import cv2, numpy as np
s=cv2.imread('src.jpg')
m=np.load('clean1.npy').copy()
hsv=cv2.cvtColor(s,cv2.COLOR_BGR2HSV).astype(int)
H,S,V=hsv[...,0],hsv[...,1],hsv[...,2]
Hs,Ws=m.shape
yy,xx=np.mgrid[0:Hs,0:Ws]
wood=(H>=5)&(H<=28)&(S>55)&(V>35)
blue=(H>=80)&(H<=118)&(S>35)
# left post: leaves on right edge and left edge. Post region
reg=(xx>=800)&(xx<=960)&(yy>=1540)&(yy<=2120)
m[reg & (~wood) & (~blue)]=0
# bottom-left corner leaves
reg=(xx>=600)&(xx<=720)&(yy>=2520)&(yy<=2660)
m[reg & (~wood) & (~blue)]=0
# back rim: fence bits above rim top. rim top line approx
rx=np.array([1040,1100,1200,1350,1500,1700,1900,2100,2280])
ry=np.array([1760,1775,1785,1790,1792,1795,1798,1800,1805])
rt=np.interp(np.arange(Ws),rx,ry)
reg=(xx>=1040)&(xx<=2280)&(yy<rt[xx]-1)&(yy>1660)
m[reg & (~wood) & (~blue)]=0
np.save('clean2.npy',m)
vis=s.copy(); vis[m==0]=(0.3*vis[m==0]+0.7*np.array([255,0,255])).astype(np.uint8)
cv2.imwrite('c2.png',cv2.resize(vis[900:2960,350:2500],None,fx=0.6,fy=0.6))
cv2.imwrite('c2_back.png',vis[1680:1840,1000:2300])
cv2.imwrite('c2_post.png',vis[1500:2150,650:1000])
cv2.imwrite('c2_bl.png',vis[2450:2720,600:900])
