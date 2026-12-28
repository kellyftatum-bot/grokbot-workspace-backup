import cv2, numpy as np
t = cv2.imread('frames/f_0625.jpg').astype(np.float32)
med = np.load('donor_med.npy').astype(np.float32)
m = np.load('mask_raw.npy').astype(np.float32)
# color match donor to target using ring around mask within local area, excluding mask
dil = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(61,61)))
ring = (dil>0) & (cv2.dilate(m, np.ones((15,15)))==0)
print('ring px', ring.sum())
donor = med.copy()
for c in range(3):
    a = med[...,c][ring]; b = t[...,c][ring]
    # robust linear fit
    A = np.vstack([a, np.ones_like(a)]).T
    sol, *_ = np.linalg.lstsq(A, b, rcond=None)
    print(c, sol, 'median diff', np.median(b-a))
    donor[...,c] = med[...,c] + np.median(b-a)
alpha = cv2.GaussianBlur(m,(0,0),1.2)[...,None]
out = t*(1-alpha) + donor*alpha
out = np.clip(out,0,255).astype(np.uint8)
cv2.imwrite('comp1.png', out)
cv2.imwrite('comp1_crop.png', cv2.resize(out[140:560,240:520], None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC))
