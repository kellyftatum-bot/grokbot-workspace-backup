import torch, numpy as np, cv2
from PIL import Image, ImageFilter
from spandrel import ModelLoader
torch.set_num_threads(8)
e4 = np.array(Image.open('edsr_x4.png').convert('RGB'))
sr = cv2.dnn_superres.DnnSuperResImpl_create(); sr.readModel('models/EDSR_x4.pb'); sr.setModel('edsr',4)
A = cv2.cvtColor(sr.upsample(cv2.cvtColor(e4,cv2.COLOR_RGB2BGR)),cv2.COLOR_BGR2RGB); Image.fromarray(A).save('cand_A_edsr16.png')
def load_dni(s):
    a = torch.load('models/realesr-general-x4v3.pth', map_location='cpu'); b = torch.load('models/realesr-general-wdn-x4v3.pth', map_location='cpu')
    ka = 'params' if 'params' in a else None
    pa = a[ka] if ka else a; pb = b['params'] if 'params' in b else b
    mix = {k: s*pa[k] + (1-s)*pb[k] for k in pa}
    return ModelLoader().load_from_state_dict(mix).model.eval()
def run(m, img):
    t = torch.from_numpy(img).float().permute(2,0,1)[None]/255
    with torch.no_grad(): o = m(t)
    return (o[0].permute(1,2,0).clamp(0,1).numpy()*255).round().astype(np.uint8)
for s in (0.3, 0.6):
    Image.fromarray(run(load_dni(s), e4)).save(f'cand_B_general_dni{s}.png')
C = Image.fromarray(e4).resize((752,928), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=3, percent=60, threshold=2))
C.save('cand_C_lanczos.png')
