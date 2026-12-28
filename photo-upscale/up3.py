import cv2, numpy as np, torch
from spandrel import ModelLoader
torch.set_num_threads(8)
f=np.load('fixed_small.npy')[3:717,174:800]
p=48; fp=np.pad(f,p,mode='reflect'); Hh,Ww=fp.shape
R=np.hypot(np.fft.fftfreq(Hh)[:,None],np.fft.fftfreq(Ww)[None,:])
fp=np.fft.ifft2(np.fft.fft2(fp)/(1+(R/0.24)**10)).real; f=fp[p:-p,p:-p]
lo,hi=np.percentile(f,[0.3,99.7]); print('levels',lo,hi)
f=np.clip((f-lo)/(hi-lo)*250+2,0,255)
u8=f.round().astype(np.uint8)
cv2.imwrite('crop_clean.png',u8)
# mild denoise
dn=cv2.fastNlMeansDenoising(u8,None,h=4,templateWindowSize=7,searchWindowSize=21)
cv2.imwrite('crop_dn.png',dn)
rgb=np.repeat(dn[...,None],3,2)
def run(m,img):
    t=torch.from_numpy(img).float().permute(2,0,1)[None]/255
    with torch.no_grad(): o=m(t)
    return (o[0].permute(1,2,0).clamp(0,1).numpy()*255).round().astype(np.uint8)
def dni(s):
    a=torch.load('models/realesr-general-x4v3.pth',map_location='cpu'); b=torch.load('models/realesr-general-wdn-x4v3.pth',map_location='cpu')
    pa=a.get('params',a); pb=b.get('params',b)
    return ModelLoader().load_from_state_dict({k:s*pa[k]+(1-s)*pb[k] for k in pa}).model.eval()
W2,H2=626*2,714*2
def down(x): return cv2.resize(cv2.cvtColor(x,cv2.COLOR_RGB2GRAY),(W2,H2),interpolation=cv2.INTER_AREA)
x=run(dni(0.5),rgb); cv2.imwrite('v3_general.png',down(x))
sr=cv2.dnn_superres.DnnSuperResImpl_create(); sr.readModel('models/EDSR_x4.pb'); sr.setModel('edsr',4)
x=sr.upsample(cv2.cvtColor(dn,cv2.COLOR_GRAY2BGR)); cv2.imwrite('v3_edsr.png',cv2.resize(cv2.cvtColor(x,cv2.COLOR_BGR2GRAY),(W2,H2),interpolation=cv2.INTER_AREA))
cv2.imwrite('v3_lanczos.png',cv2.resize(dn,(W2,H2),interpolation=cv2.INTER_LANCZOS4))
