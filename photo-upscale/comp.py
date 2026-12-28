import cv2, numpy as np
from scipy.ndimage import median_filter, gaussian_filter1d
G=np.load('gray_lp.npy')
s=3
g=cv2.resize(G,(G.shape[1]//s,G.shape[0]//s),interpolation=cv2.INTER_AREA)
H,W=g.shape
cx,cy,r=1474.5/s,1093.1/s,1090.3/s
yy,xx=np.mgrid[0:H,0:W]; rr=np.hypot(xx-cx,yy-cy); ang=(np.degrees(np.arctan2(yy-cy,xx-cx))+360)%360
nb=180; b=(ang/(360/nb)).astype(int)%nb
gain=np.full(nb,np.nan)
inr=(rr>r-14)&(rr<r-5); outr=(rr>r+5)&(rr<r+14)
for k in range(nb):
    i=g[inr&(b==k)]; o=g[outr&(b==k)]
    if len(i)>15 and len(o)>15: gain[k]=np.median(i)/np.median(o)
print(np.round(gain,2))
# fill nan circularly
idx=np.arange(nb); ok=~np.isnan(gain)
gain=np.interp(idx,np.r_[idx[ok]-nb,idx[ok],idx[ok]+nb],np.r_[gain[ok],gain[ok],gain[ok]])
gain=median_filter(gain,size=9,mode='wrap'); gain=np.clip(gain,1.15,1.8)
gain=gaussian_filter1d(gain,3,mode='wrap')
print(np.round(gain,2))
np.save('gain.npy',gain)
# smooth per-pixel gain via angle interpolation
gp=np.interp(ang,np.arange(nb)*(360/nb)+(180/nb),gain,period=360)
t=np.clip((rr-r+0.5)/4.5,0,1); t=t*t*(3-2*t)
comp=g*(1+t*(gp-1))
np.save('comp_small.npy',comp.astype(np.float32))
cv2.imwrite('comp_small.png',np.clip(comp,0,255).astype(np.uint8))
cv2.imwrite('nocomp_small.png',np.clip(g,0,255).astype(np.uint8))
print(g.shape)
