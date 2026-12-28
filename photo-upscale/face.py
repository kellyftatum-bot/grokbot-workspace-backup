import cv2, numpy as np, torch
from spandrel import ModelLoader
torch.manual_seed(0)
base=cv2.imread('v2_edsr.png',0); H,W=base.shape
bgr=cv2.cvtColor(base,cv2.COLOR_GRAY2BGR)
det=cv2.FaceDetectorYN.create('models/yunet.onnx','',(W,H),0.6)
_,faces=det.detect(bgr); print(faces[:,:15] if faces is not None else None)
f=faces[0]; lm=f[4:14].reshape(5,2)
tmpl=np.array([[192.98138,239.94708],[318.90277,240.1936],[256.63416,314.01935],[201.26117,371.41043],[313.08905,371.15118]],np.float32)
M,_=cv2.estimateAffinePartial2D(lm,tmpl,method=cv2.LMEDS)
crop=cv2.warpAffine(bgr,M,(512,512),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REFLECT)
cv2.imwrite('face_in.png',crop)
m=ModelLoader().load_from_file('models/GFPGANv1.4.pth').model.eval()
t=torch.from_numpy(cv2.cvtColor(crop,cv2.COLOR_BGR2RGB)).float().permute(2,0,1)[None]/255*2-1
with torch.no_grad(): o=m(t,return_rgb=False)[0]
o=((o[0].permute(1,2,0).clamp(-1,1).numpy()+1)/2*255).round().astype(np.uint8)
og=cv2.cvtColor(o,cv2.COLOR_RGB2GRAY); cv2.imwrite('face_out.png',og)
Mi=cv2.invertAffineTransform(M)
back=cv2.warpAffine(og,Mi,(W,H),flags=cv2.INTER_CUBIC)
mask=np.zeros((512,512),np.float32); cv2.ellipse(mask,(256,280),(170,215),0,0,360,1,-1)
mask=cv2.GaussianBlur(mask,(0,0),25)
mb=cv2.warpAffine(mask,Mi,(W,H))
np.save('gfp_back.npy',back); np.save('gfp_mask.npy',mb)
for w in (0.3,0.5,1.0):
    out=base*(1-w*mb)+back*(w*mb)
    cv2.imwrite(f'v2_gfp{w}.png',np.clip(out,0,255).astype(np.uint8))
x0,y0,x1,y1=int(f[0]),int(f[1]),int(f[0]+f[2]),int(f[1]+f[3])
print(x0,y0,x1,y1)
tiles=[cv2.imread(p,0)[max(0,y0-60):y1+40,max(0,x0-40):x1+40] for p in ('v2_edsr.png','v2_gfp0.3.png','v2_gfp0.5.png','v2_gfp1.0.png')]
cv2.imwrite('face_compare.png',np.hstack(tiles))
