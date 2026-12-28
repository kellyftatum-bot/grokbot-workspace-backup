import cv2,numpy as np
K='/workspace/kelly-zoomout/'
src=cv2.imread(K+'src.jpg').astype(np.float64);m=cv2.imread(K+'mask_src.png',0)
hole=cv2.dilate((m>20).astype(np.uint8),np.ones((41,41)))>0
pl=src.copy()
for y in range(1000):
    xs=np.where(hole[y])[0]
    if len(xs)==0: continue
    x0,x1=xs.min(),xs.max()
    l=src[y,max(x0-12,0):max(x0-2,1)].mean(0) if x0>2 else None
    r=src[y,min(x1+2,999):min(x1+12,1000)].mean(0) if x1<997 else None
    if l is None: l=r
    if r is None: r=l
    t=np.linspace(0,1,x1-x0+1)[:,None]
    pl[y,x0:x1+1]=l*(1-t)+r*t
pl=cv2.resize(pl.astype(np.uint8),(1536,1536),interpolation=cv2.INTER_CUBIC)
pl=cv2.GaussianBlur(pl,(0,0),10).astype(np.float64)/255
cv2.imwrite('plate2.png',(pl*255).astype(np.uint8))
W2='/workspace/woman2-enhance/'
al=np.load(W2+'al.npy');F=np.load(W2+'F.npy').astype(np.float64)[...,::-1]
e=cv2.imread(W2+'enh_v2.png');hsv=cv2.cvtColor(e,cv2.COLOR_BGR2HSV).astype(np.float64)
h,sat,v=hsv[...,0],hsv[...,1],hsv[...,2]
hair=np.clip(np.maximum(((h<14)|(h>160))*np.clip((sat-55)/40,0,1),np.clip((70-v)/30,0,1)),0,1)
hair=cv2.GaussianBlur(hair,(0,0),1.2);outer=np.clip((0.985-al)/0.2,0,1)
al=np.clip((al*(1-outer*(1-hair))-0.05)/0.9,0,1)
k=0.70;tx=(1536-1536*k)/2;ty=130
M=np.float32([[k,0,tx],[0,k,ty]])
L=cv2.warpAffine(F,M,(1536,1536),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE)
A=cv2.warpAffine(al,M,(1536,1536),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE)
A[:int(ty)+2]=0
x0=int(tx)+3;x1=int(tx+1536*k)-4
for side,xb in (('L',x0),('R',x1)):
    col=A[:,xb];lum=L[:,xb].mean(1);redd=L[:,xb,2]-L[:,xb,0];ys=np.where((col>0.8)&(lum<0.3)&(redd<0.08))[0];ys=ys[ys>400];
    if len(ys)==0: continue
    ystart=ys.min()
    jc=np.median(L[min(ystart+250,1500):,xb],0)
    cc=np.repeat(jc[None,None,:],1536,0)
    for x in (range(0,xb) if side=='L' else range(xb+1,1536)):
        d=abs(x-xb)
        yy=ystart+d*0.45
        a=np.clip((np.arange(1536)-yy)/6,0,1)
        shade=1-0.25*(d/300)
        A[:,x]=np.maximum(A[:,x]*0,a); L[:,x]=cc[:,0]*shade
ext=np.zeros((1536,1536));ext[:,:x0]=1;ext[:,x1:]=1;ext=cv2.GaussianBlur(ext,(0,0),8)
A=A*(1-ext)+cv2.GaussianBlur(A,(0,0),10)*ext
# soften extension zone slightly (blur outside original footprint)
fp=np.zeros((1536,1536));x0=int(tx);x1=int(tx+1536*k);fp[:,x0:x1]=1
fp=cv2.GaussianBlur(fp,(0,0),12)[...,None]
L=L*fp+cv2.GaussianBlur(L,(0,0),14)*(1-fp)
L=cv2.GaussianBlur(L,(0,0),0.5)*np.array([0.97,1.0,1.03])
sh=cv2.warpAffine(cv2.GaussianBlur(A,(0,0),40),np.float32([[1,0,25],[0,1,15]]),(1536,1536))
bg=pl*(1-0.18*sh[...,None])
edge=np.clip(cv2.GaussianBlur(1-A,(0,0),6)*A,0,1)[...,None]
L=L+(cv2.GaussianBlur(bg,(0,0),15)-L)*0.2*edge
o=((L*A[...,None]+bg*(1-A[...,None])).clip(0,1)*255).round().astype(np.uint8)
cv2.imwrite('laura-kubota-wall.jpg',o,[cv2.IMWRITE_JPEG_QUALITY,95])
cv2.imwrite('kw2_chk.png',cv2.resize(o,(1000,1000),interpolation=cv2.INTER_AREA))
cv2.imwrite('kw2_L.png',o[150:750,200:700]);cv2.imwrite('kw2_R.png',o[150:750,840:1340])
