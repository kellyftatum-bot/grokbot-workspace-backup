import onnxruntime as o,numpy as np,cv2
P=['CPUExecutionProvider']
img=cv2.imread('src.png')[...,::-1].astype(np.float32)/255
s=o.InferenceSession('real_esrgan_x4.onnx',providers=P)
x=img.transpose(2,0,1)[None]
up=s.run(None,{'input':x})[0][0].transpose(1,2,0).clip(0,1)
up8=(up[...,::-1]*255).round().astype(np.uint8);cv2.imwrite('esr.png',up8)
# face restore on approx-aligned crop
cx,cy,S=840,690,900
x0,y0=cx-S//2,cy-S//2
crop=up8[y0:y0+S,x0:x0+S]
c=cv2.resize(crop,(512,512),interpolation=cv2.INTER_AREA)[...,::-1].astype(np.float32)/255
c=((c-0.5)/0.5).transpose(2,0,1)[None]
cf=o.InferenceSession('codeformer.onnx',providers=P)
r=cf.run(None,{'input':c.astype(np.float32),'weight':np.array(0.7,dtype=np.float64)})[0][0]
r=((r.transpose(1,2,0)*0.5+0.5).clip(0,1)*255)[...,::-1]
r=cv2.resize(r,(S,S),interpolation=cv2.INTER_CUBIC)
# elliptical feathered mask on face area, blend 70% restored to keep texture
m=np.zeros((S,S),np.float32);cv2.ellipse(m,(S//2,S//2-10),(int(S*0.30),int(S*0.40)),0,0,360,1,-1)
m=cv2.GaussianBlur(m,(0,0),S*0.05)[...,None]*0.75
out=up8.astype(np.float32);reg=out[y0:y0+S,x0:x0+S];out[y0:y0+S,x0:x0+S]=r*m+reg*(1-m)
out=out.clip(0,255).astype(np.uint8)
cv2.imwrite('enhanced.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,95])
o2=cv2.resize(cv2.imread('src.png'),(1536,1536),interpolation=cv2.INTER_LANCZOS4)
cv2.imwrite('compare.jpg',np.hstack([o2,out]),[cv2.IMWRITE_JPEG_QUALITY,90])
cv2.imwrite('cmp_face.png',np.hstack([o2[300:1100,450:1250],out[300:1100,450:1250]]))
print(out.shape)
