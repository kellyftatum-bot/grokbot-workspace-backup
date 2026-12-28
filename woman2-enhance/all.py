import onnxruntime as o,numpy as np,cv2
from rembg import remove,new_session
from PIL import Image
from pymatting import estimate_foreground_ml
P=['CPUExecutionProvider']
src=cv2.imread('src.png')
img=src[...,::-1].astype(np.float32)/255
up=o.InferenceSession('/workspace/woman-enhance/real_esrgan_x4.onnx',providers=P).run(None,{'input':img.transpose(2,0,1)[None]})[0][0].transpose(1,2,0).clip(0,1)
up8=(up[...,::-1]*255).round().astype(np.uint8)
cx,cy,S=760,1000,1100;x0,y0=cx-S//2,cy-S//2
crop=up8[y0:y0+S,x0:x0+S]
c=cv2.resize(crop,(512,512),interpolation=cv2.INTER_AREA)[...,::-1].astype(np.float32)/255
c=((c-0.5)/0.5).transpose(2,0,1)[None]
r=o.InferenceSession('/workspace/woman-enhance/codeformer.onnx',providers=P).run(None,{'input':c.astype(np.float32),'weight':np.array(0.7,dtype=np.float64)})[0][0]
r=cv2.resize(((r.transpose(1,2,0)*0.5+0.5).clip(0,1)*255)[...,::-1],(S,S),interpolation=cv2.INTER_CUBIC)
m=np.zeros((S,S),np.float32);cv2.ellipse(m,(S//2,S//2),(int(S*0.28),int(S*0.36)),0,0,360,1,-1)
m=cv2.GaussianBlur(m,(0,0),S*0.05)[...,None]*0.75
e=up8.astype(np.float32);e[y0:y0+S,x0:x0+S]=r*m+e[y0:y0+S,x0:x0+S]*(1-m)
H,W=e.shape[:2]
l=cv2.resize(src,(W,H),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
e=e*0.8+l*0.2
n=cv2.GaussianBlur(np.random.default_rng(1).normal(0,1,(H,W)).astype(np.float32),(0,0),0.8)*3.2
e=(e+n[...,None]).clip(0,255).astype(np.uint8)
cv2.imwrite('enhanced.jpg',e,[cv2.IMWRITE_JPEG_QUALITY,95])
a=np.array(remove(Image.fromarray(e[...,::-1]),session=new_session('birefnet-portrait'),only_mask=True));cv2.imwrite('mask.png',a)
