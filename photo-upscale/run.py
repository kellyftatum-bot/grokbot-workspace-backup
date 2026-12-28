import torch, numpy as np, cv2
from PIL import Image
from spandrel import ModelLoader
src = np.array(Image.open('source.png').convert('RGB'))
def esr(img):
    m = ModelLoader().load_from_file('models/RealESRGAN_x4plus.pth').model.eval()
    t = torch.from_numpy(img).float().permute(2,0,1)[None]/255
    with torch.no_grad(): o = m(t)
    return (o[0].permute(1,2,0).clamp(0,1).numpy()*255).round().astype(np.uint8)
x4 = esr(src); Image.fromarray(x4).save('esrgan_x4.png')
x16 = esr(x4); Image.fromarray(x16).save('esrgan_x16.png')
sr = cv2.dnn_superres.DnnSuperResImpl_create(); sr.readModel('models/EDSR_x4.pb'); sr.setModel('edsr',4)
e4 = cv2.cvtColor(sr.upsample(cv2.cvtColor(src,cv2.COLOR_RGB2BGR)),cv2.COLOR_BGR2RGB); Image.fromarray(e4).save('edsr_x4.png')
W,H = 47*16, 58*16
Image.fromarray(src).resize((W,H),Image.LANCZOS).save('lanczos_x16.png')
print(x4.shape, x16.shape, e4.shape)
