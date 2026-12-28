import cv2, numpy as np
o = cv2.imread('comp2.png')
x = cv2.bilateralFilter(o, 5, 12, 5)
lab = cv2.cvtColor(x, cv2.COLOR_BGR2LAB).astype(np.float32)
L = lab[...,0]
# gentle midtone lift via gamma 0.93
L = (L/255.0)**0.94*255.0
# gentle large-radius local contrast
base = cv2.GaussianBlur(L,(0,0),25)
L = L + 0.18*np.clip(L-base, -30, 30)
# mild fine sharpen, luminance only
fine = cv2.GaussianBlur(L,(0,0),1.1)
L = L + 0.55*(L-fine)
lab[...,0] = np.clip(L,0,255)
y = cv2.cvtColor(lab.astype(np.uint8), cv2.COLOR_LAB2BGR)
hsv = cv2.cvtColor(y, cv2.COLOR_BGR2HSV).astype(np.float32)
hsv[...,1] = np.clip(hsv[...,1]*1.05,0,255)
y = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
cv2.imwrite('enh_D.png', y)
for n,im in [('D',y),('o',o)]:
    cv2.imwrite(f'h_{n}.png', im[440:900,300:820])
    cv2.imwrite(f'f_{n}.png', cv2.resize(im,(1280,720),interpolation=cv2.INTER_AREA))
