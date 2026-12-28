import cv2,numpy as np,sys
S=4000/1024
cfg={
 'a':dict(screens=[[(0,106),(647,153),(641,487),(0,522)],[(649,156),(1024,106),(1024,522),(647,489)]],
          keep=[(172,332,314,410),(205,438,335,492)]),
 'b':dict(screens=[[(116,264),(541,266),(541,516),(122,546)],[(543,267),(986,261),(986,542),(543,513)]],
          keep=[(216,380,278,423),(258,462,300,490)]),
}
for k,c in cfg.items():
  im=cv2.imread(f'{k}_o.png'); g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
  scr=np.zeros(g.shape,np.uint8)
  for p in c['screens']: cv2.fillPoly(scr,[(np.array(p)*S).astype(np.int32)],255)
  for x0,y0,x1,y1 in c['keep']: scr[int(y0*S):int(y1*S),int(x0*S):int(x1*S)]=0
  ks=cv2.getStructuringElement(cv2.MORPH_RECT,(17,17))
  bh=cv2.morphologyEx(g,cv2.MORPH_BLACKHAT,ks); th=cv2.morphologyEx(g,cv2.MORPH_TOPHAT,ks)
  t=((bh>16)|(th>20)).astype(np.uint8)*255
  t&=scr
  t=cv2.morphologyEx(t,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_RECT,(25,7)))
  n,l,st,_=cv2.connectedComponentsWithStats(t)
  m=np.zeros_like(t)
  for i in range(1,n):
    x,y,w,h,a=st[i]
    if a<40 or h>140: continue
    cv2.rectangle(m,(x-4,y-4),(x+w+4,y+h+4),255,-1)
  m&=scr
  out=im.copy(); out[m>0]=(0,0,0)
  cv2.imwrite(f'{k}_redacted.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,92])
  cv2.imwrite(f'{k}_prev.jpg',cv2.resize(out,(1024,768),interpolation=cv2.INTER_AREA))
