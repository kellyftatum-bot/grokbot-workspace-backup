import cv2, numpy as np, torch
from spandrel import ModelLoader
m=cv2.imread('blend.png',0)
mask=np.zeros_like(m); cv2.line(mask,(34,266),(26,275),255,5)
m=cv2.inpaint(m,mask,4,cv2.INPAINT_TELEA).astype(np.float32)
bl=cv2.GaussianBlur(m,(0,0),1.6); sharp=np.clip(m+0.6*(m-bl),0,255)
bl2=cv2.GaussianBlur(sharp,(0,0),5); sharp=np.clip(sharp+0.15*(sharp-bl2),0,255)   # tiny local contrast
final=sharp.round().astype(np.uint8)
cv2.imwrite('senior-photo-v2.png',final)
# GFPGAN alt (0.3 blend)
H,W=final.shape; bgr=cv2.cvtColor(final,cv2.COLOR_GRAY2BGR)
det=cv2.FaceDetectorYN.create('models/yunet.onnx','',(W,H),0.6); _,faces=det.detect(bgr)
lm=faces[0][4:14].reshape(5,2)
tmpl=np.array([[192.98138,239.94708],[318.90277,240.1936],[256.63416,314.01935],[201.26117,371.41043],[313.08905,371.15118]],np.float32)
M,_=cv2.estimateAffinePartial2D(lm,tmpl,method=cv2.LMEDS)
crop=cv2.warpAffine(bgr,M,(512,512),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REFLECT)
net=ModelLoader().load_from_file('models/GFPGANv1.4.pth').model.eval()
t=torch.from_numpy(cv2.cvtColor(crop,cv2.COLOR_BGR2RGB)).float().permute(2,0,1)[None]/255*2-1
torch.manual_seed(0)
with torch.no_grad(): o=net(t,return_rgb=False,randomize_noise=False)[0]
o=cv2.cvtColor(((o[0].permute(1,2,0).clamp(-1,1).numpy()+1)/2*255).round().astype(np.uint8),cv2.COLOR_RGB2GRAY)
Mi=cv2.invertAffineTransform(M); back=cv2.warpAffine(o,Mi,(W,H),flags=cv2.INTER_CUBIC).astype(np.float32)
mk=np.zeros((512,512),np.float32); cv2.ellipse(mk,(256,280),(170,215),0,0,360,1,-1); mk=cv2.GaussianBlur(mk,(0,0),25)
mb=cv2.warpAffine(mk,Mi,(W,H)); w=0.3
alt=final*(1-w*mb)+back*(w*mb)
cv2.imwrite('senior-photo-v2-facerestore30.png',np.clip(alt,0,255).round().astype(np.uint8))
cv2.imwrite('fc_final.png',np.hstack([final[330:720,400:810],np.clip(alt,0,255).astype(np.uint8)[330:720,400:810]]))
print(final.shape)
