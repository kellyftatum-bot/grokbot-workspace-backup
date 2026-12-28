import cv2,numpy as np
s=cv2.imread('src.jpg').astype(np.float32);g=cv2.imread('gen.jpg').astype(np.float32)
M=np.load('M.npy');H,W=g.shape[:2]
ws=cv2.warpAffine(s,M,(W,H),flags=cv2.INTER_LANCZOS4)
m=np.zeros((1000,1000),np.float32);F=45
m[:]=1
for i in range(F):
    v=(i+1)/F
    m[i,:]=np.minimum(m[i,:],v); m[:,i]=np.minimum(m[:,i],v); m[:,999-i]=np.minimum(m[:,999-i],v)
    m[999-i,:]=np.minimum(m[999-i,:],v)
wm=cv2.warpAffine(m,M,(W,H))[...,None]
out=ws*wm+g*(1-wm)
cv2.imwrite('comp1.png',out.astype(np.uint8))
