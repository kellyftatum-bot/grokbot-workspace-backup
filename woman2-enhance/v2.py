import onnxruntime as o,numpy as np,cv2
from pymatting import estimate_alpha_cf,estimate_foreground_ml
P=['CPUExecutionProvider']
src=cv2.imread('src.png')
up=o.InferenceSession('/workspace/woman-enhance/real_esrgan_x4.onnx',providers=P).run(None,{'input':(src[...,::-1].astype(np.float32)/255).transpose(2,0,1)[None]})[0][0].transpose(1,2,0).clip(0,1)
up8=(up[...,::-1]*255).round().astype(np.uint8)
cx,cy,S=760,1000,1100;x0,y0=cx-S//2,cy-S//2
c=cv2.resize(up8[y0:y0+S,x0:x0+S],(512,512),interpolation=cv2.INTER_AREA)[...,::-1].astype(np.float32)/255
r=o.InferenceSession('/workspace/woman-enhance/codeformer.onnx',providers=P).run(None,{'input':((c-0.5)/0.5).transpose(2,0,1)[None].astype(np.float32),'weight':np.array(0.9,dtype=np.float64)})[0][0]
r=cv2.resize(((r.transpose(1,2,0)*0.5+0.5).clip(0,1)*255)[...,::-1],(S,S),interpolation=cv2.INTER_CUBIC)
m=np.zeros((S,S),np.float32);cv2.ellipse(m,(S//2,S//2),(int(S*0.28),int(S*0.36)),0,0,360,1,-1)
m=cv2.GaussianBlur(m,(0,0),S*0.05)[...,None]*0.55
e=up8.astype(np.float32);e[y0:y0+S,x0:x0+S]=r*m+e[y0:y0+S,x0:x0+S]*(1-m)
H,W=e.shape[:2]
l=cv2.resize(src,(W,H),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
e=e*0.85+l*0.15
# eye sharpen (eyes approx src (145,228),(235,208))
for ex,ey in [(580,912),(940,832)]:
    R=110;roi=e[ey-R:ey+R,ex-R:ex+R];b=cv2.GaussianBlur(roi,(0,0),2)
    mm=np.zeros((2*R,2*R),np.float32);cv2.ellipse(mm,(R,R),(95,55),0,0,360,1,-1);mm=cv2.GaussianBlur(mm,(0,0),15)[...,None]
    e[ey-R:ey+R,ex-R:ex+R]=roi+0.6*(roi-b)*mm
# fine grain (luma, skin texture)
n=cv2.GaussianBlur(np.random.default_rng(2).normal(0,1,(H,W)).astype(np.float32),(0,0),0.7)*4.0
e=(e+n[...,None]).clip(0,255)
cv2.imwrite('enh_v2.png',e.astype(np.uint8))
I=(e[...,::-1]/255.0).astype(np.float64)
a0=cv2.imread('mask.png',0).astype(np.float64)/255
# trimap at half res
h2,w2=H//2,W//2
I2=cv2.resize(I,(w2,h2),interpolation=cv2.INTER_AREA);a2=cv2.resize(a0,(w2,h2))
fg=cv2.erode((a2>0.97).astype(np.uint8),np.ones((9,9)));bgm=cv2.erode((a2<0.03).astype(np.uint8),np.ones((15,15)))
tri=np.full((h2,w2),0.5);tri[fg>0]=1;tri[bgm>0]=0
cv2.imwrite('trimap.png',(tri*255).astype(np.uint8))
al=estimate_alpha_cf(I2,tri)
al=cv2.resize(al,(W,H),interpolation=cv2.INTER_CUBIC).clip(0,1)
# keep full-res detail: guided combine with birefnet
al=np.where(cv2.resize(tri,(W,H),interpolation=cv2.INTER_NEAREST)==0.5,al,a0)
al=np.clip((al-0.04)/0.94,0,1)
np.save('al.npy',al)
F=estimate_foreground_ml(I,al)
# recolor edge pixels toward local hair color (keep luminance)
solid=(al>0.95).astype(np.float64)
k=(0,0),25
loc=cv2.GaussianBlur(F*solid[...,None],*k)/(cv2.GaussianBlur(solid,*k)[...,None]+1e-6)
Y=lambda x:(x*[0.299,0.587,0.114]).sum(2,keepdims=True)
rec=loc*(Y(F)/(Y(loc)+1e-6))
hsvF=cv2.cvtColor((F.clip(0,1)*255).astype(np.uint8)[...,::-1],cv2.COLOR_BGR2HSV)
grayish=np.clip((80-hsvF[...,1].astype(np.float64))/50,0,1)
wgt=(np.clip((0.95-al)/0.5,0,1)*grayish)[...,None]
F=(F*(1-wgt)+rec*wgt).clip(0,1)
np.save('F.npy',F.astype(np.float32))
