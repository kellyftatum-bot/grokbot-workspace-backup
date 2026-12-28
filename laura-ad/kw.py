import cv2,numpy as np
K='/workspace/kelly-zoomout/'
src=cv2.imread(K+'src.jpg');m=cv2.imread(K+'mask_src.png',0)
hole=cv2.dilate((m>20).astype(np.uint8)*255,np.ones((31,31)))
# inpaint at low res for smooth fill
s=4;sm=cv2.resize(src,(250,250),interpolation=cv2.INTER_AREA);hm=cv2.resize(hole,(250,250))
inp=cv2.inpaint(sm,(hm>0).astype(np.uint8)*255,12,cv2.INPAINT_TELEA)
inpU=cv2.resize(inp,(1000,1000),interpolation=cv2.INTER_CUBIC)
hb=cv2.GaussianBlur(hole.astype(np.float32)/255,(0,0),12)[...,None]
plate=src*(1-hb)+inpU*hb
plate=cv2.resize(plate.astype(np.uint8),(1536,1536),interpolation=cv2.INTER_CUBIC)
plate=cv2.GaussianBlur(plate,(0,0),9).astype(np.float64)/255
cv2.imwrite('plate.png',(plate*255).astype(np.uint8))
W2='/workspace/woman2-enhance/'
al=np.load(W2+'al.npy');F=np.load(W2+'F.npy').astype(np.float64)
# reapply v2 alpha cleanup
e=cv2.imread(W2+'enh_v2.png');hsv=cv2.cvtColor(e,cv2.COLOR_BGR2HSV).astype(np.float64)
h,sat,v=hsv[...,0],hsv[...,1],hsv[...,2]
hair=np.clip(np.maximum(((h<14)|(h>160))*np.clip((sat-55)/40,0,1),np.clip((70-v)/30,0,1)),0,1)
hair=cv2.GaussianBlur(hair,(0,0),1.2);outer=np.clip((0.985-al)/0.2,0,1)
al=np.clip((al*(1-outer*(1-hair))-0.05)/0.9,0,1)
F=F[...,::-1]  # to BGR
off=110
L=np.zeros((1536,1536,3));A=np.zeros((1536,1536))
L[off:]=F[:1536-off];A[off:]=al[:1536-off]
# match: slight warmth, slight blur
L=cv2.GaussianBlur(L,(0,0),0.6)*np.array([0.97,1.0,1.03])
# shadow
sh=cv2.warpAffine(cv2.GaussianBlur(A,(0,0),40),np.float32([[1,0,25],[0,1,15]]),(1536,1536))
bg=plate*(1-0.18*sh[...,None])
edge=np.clip(cv2.GaussianBlur(1-A,(0,0),6)*A,0,1)[...,None]
L=L+(cv2.GaussianBlur(bg,(0,0),15)-L)*0.2*edge
o=(L*A[...,None]+bg*(1-A[...,None])).clip(0,1)
o=(o*255).round().astype(np.uint8)
cv2.imwrite('laura-kubota-wall.jpg',o,[cv2.IMWRITE_JPEG_QUALITY,95])
cv2.imwrite('kw_chk.png',cv2.resize(o,(1000,1000),interpolation=cv2.INTER_AREA))
cv2.imwrite('kw_L.png',o[250:850,0:600]);cv2.imwrite('kw_R.png',o[250:850,936:1536])
