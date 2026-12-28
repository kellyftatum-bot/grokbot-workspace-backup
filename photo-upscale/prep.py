import cv2, numpy as np
img=cv2.imread('warped.png').astype(np.float32)
g=0.299*img[...,2]+0.587*img[...,1]+0.114*img[...,0]
H,W=g.shape
# FFT low-pass (smooth) to kill 5.45px screen grid
Fy=np.fft.fftfreq(H)[:,None]; Fx=np.fft.fftfreq(W)[None,:]
R=np.hypot(Fy,Fx)
fc=0.14; lp=1/(1+(R/fc)**16)
pad=np.pad(g,((0,0),(0,0)),mode='reflect')
G=np.fft.ifft2(np.fft.fft2(g)*lp).real
np.save('gray_lp.npy',G.astype(np.float32))
cv2.imwrite('gray_lp.png',np.clip(G,0,255).astype(np.uint8))
# ring stats
cx,cy,r=1474.5,1093.1,1090.3
yy,xx=np.mgrid[0:H,0:W]; rr=np.hypot(xx-cx,yy-cy); ang=np.arctan2(yy-cy,xx-cx)
Gb=cv2.GaussianBlur(G,(0,0),2)
prof=[]
for d in range(-40,41,2):
    m=(rr>r+d-1)&(rr<=r+d+1)&(np.abs(np.sin(ang))<0.5)
    prof.append((d, float(np.median(Gb[m]))))
print(prof)
pairs=[]
for a in np.linspace(-np.pi,np.pi,72,endpoint=False):
    ma=np.abs(np.angle(np.exp(1j*(ang-a))))<np.pi/72
    i=ma&(rr>r-40)&(rr<r-15); o=ma&(rr>r+15)&(rr<r+40)
    if i.sum()>200 and o.sum()>200:
        pairs.append((round(np.degrees(a)),round(float(np.median(Gb[i])),1),round(float(np.median(Gb[o])),1),round(float(Gb[i].std()),1),round(float(Gb[o].std()),1)))
for p in pairs: print(p)
