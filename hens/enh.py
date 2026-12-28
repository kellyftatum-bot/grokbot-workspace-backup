import cv2, numpy as np
o = cv2.imread('comp1.png')
def enhance(img, denoise=3, sharp=0.45, clahe=1.2, sat=1.06, gamma=0.95):
    x = cv2.fastNlMeansDenoisingColored(img, None, denoise, denoise, 7, 21) if denoise else img
    lab = cv2.cvtColor(x, cv2.COLOR_BGR2LAB)
    L = lab[...,0]
    if clahe:
        L = cv2.createCLAHE(clahe, (8,8)).apply(L)
    # gamma
    Lf = (L/255.0)**gamma*255.0
    lab[...,0] = np.clip(Lf,0,255).astype(np.uint8)
    x = cv2.cvtColor(lab, cv2.COLOR_LAB2BGR)
    # saturation
    hsv = cv2.cvtColor(x, cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[...,1] = np.clip(hsv[...,1]*sat,0,255)
    x = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
    # unsharp on luminance only
    lab = cv2.cvtColor(x, cv2.COLOR_BGR2LAB).astype(np.float32)
    L = lab[...,0]
    blur = cv2.GaussianBlur(L,(0,0),1.0)
    lab[...,0] = np.clip(L + sharp*(L-blur),0,255)
    return cv2.cvtColor(lab.astype(np.uint8), cv2.COLOR_LAB2BGR)
for name, kw in {'A': dict(), 'B': dict(denoise=2, sharp=0.6, clahe=1.0, sat=1.04, gamma=0.97), 'C': dict(denoise=0, sharp=0.35, clahe=0, sat=1.03, gamma=0.97)}.items():
    e = enhance(o, **kw)
    cv2.imwrite(f'enh_{name}.png', e)
    cv2.imwrite(f'enh_{name}_hens.png', cv2.resize(e[440:900,300:820], None, fx=1.5, fy=1.5, interpolation=cv2.INTER_CUBIC))
cv2.imwrite('comp_hens.png', cv2.resize(o[440:900,300:820], None, fx=1.5, fy=1.5, interpolation=cv2.INTER_CUBIC))
