import cv2, numpy as np
t = cv2.imread('frames/f_0625.jpg')
med = np.load('donor_med.npy')
tf = t.astype(np.float32)
# blurred diff
tb = cv2.GaussianBlur(tf,(0,0),1.5); db = cv2.GaussianBlur(med.astype(np.float32),(0,0),1.5)
diff = np.abs(tb-db).mean(axis=2)
poly = np.array([[296,246],[318,244],[352,252],[356,284],[366,292],[392,318],[404,344],[424,372],[418,392],[396,384],[392,364],[384,352],[398,420],[412,470],[414,500],[404,520],[372,520],[364,500],[356,470],[352,430],[340,400],[318,392],[300,390],[282,384],[282,356],[290,320],[296,290]], np.int32)
pm = np.zeros(diff.shape, np.uint8); cv2.fillPoly(pm,[poly],1)
cand = ((diff>14) & (pm>0)).astype(np.uint8)
cand = cv2.morphologyEx(cand, cv2.MORPH_CLOSE, np.ones((9,9),np.uint8))
# fill holes
cnts,_ = cv2.findContours(cand, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
fill = np.zeros_like(cand); cv2.drawContours(fill, cnts, -1, 1, -1)
# keep components touching poly interior significantly
m = cv2.dilate(fill, cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11)))
m = m & pm
np.save('mask_raw.npy', m)
ov = t.copy(); ov[m>0] = (0.5*ov[m>0] + 0.5*np.array([0,0,255])).astype(np.uint8)
cv2.polylines(ov,[poly],True,(0,255,0),1)
cv2.imwrite('mask_ov.png', cv2.resize(ov[140:560,240:520], None, fx=2, fy=2, interpolation=cv2.INTER_NEAREST))
cv2.imwrite('diff_c.png', np.clip(diff*4,0,255).astype(np.uint8)[140:560,240:520])
