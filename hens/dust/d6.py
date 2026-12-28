import cv2,numpy as np
exec(open('d1.py').read().split("g(ov,550")[0])
g(ov,2120,1830,2260,1960,5,10,'d_spike.png')
# color classes inside mask
hsv=cv2.cvtColor(s,cv2.COLOR_BGR2HSV).astype(int)
H,S,V=hsv[...,0],hsv[...,1],hsv[...,2]
inside=m>0
dark=inside&(V<70)
teal=inside&(H>80)&(H<110)&(S>40)
print('dark',dark.sum(),'teal',teal.sum())
vis=s.copy(); vis[dark]=(0,0,255); vis[teal]=(0,255,0)
g(vis,550,1800,2420,2900,0.8,50,'d_cls.png')
