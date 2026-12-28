import cv2
import numpy as np
rng = np.random.default_rng(7)
src = cv2.imread("source.jpg")
H, W = src.shape[:2]
srcf = src.astype(np.float32)

# ---------- keep mask ----------
dog = cv2.imread("keep_mask2.png", 0)  # previous union (dog + old rug); we rebuild rug part
isn = cv2.imread("isnet_filled.png", 0)
rug_poly = np.array([
    [2420,1180],[330,1725],[328,1938],[0,2172],
    [0,2999],[3999,2999],[3999,2105],[3780,1985],[3520,1835],
    [3250,1660],[2950,1470],[2680,1310],[2475,1215]], np.int32)
rug = np.zeros((H,W),np.uint8)
cv2.fillPoly(rug,[rug_poly],255)
# dog portion = keep_mask2 outside old rug poly region above rug  -> just use keep_mask2 minus old rug, plus isnet for boxes
old_rug_poly = np.array([[2475,1215],[2050,1325],[1600,1445],[1100,1585],[600,1730],[250,1835],[0,1915],
  [0,2999],[3999,2999],[3999,2105],[3780,1985],[3520,1835],[3250,1660],[2950,1470],[2680,1310]],np.int32)
old_rug = np.zeros((H,W),np.uint8); cv2.fillPoly(old_rug,[old_rug_poly],255)
dog_only = cv2.bitwise_and(dog, cv2.bitwise_not(old_rug))   # parts of dog above the old rug line
# dog pixels within the old rug region come from isnet (dog/tail over the rug)
dog_low = cv2.bitwise_and(isn, old_rug)
# exclude left-box region from dog_low (boxes are inside new rug poly / own mask)
fg = cv2.bitwise_or(dog_only, dog_low)
# erode fg slightly on edges that face the new background (removes couch/skin halo)
fg_er = cv2.erode(fg, np.ones((5,5),np.uint8))
keep = cv2.bitwise_or(rug, fg_er)
# far-left wedge: above the left box only isnet (box) counts
wedge = np.zeros((H,W),np.uint8)
cv2.fillPoly(wedge,[np.array([[0,1700],[340,1700],[340,1960],[0,2320]],np.int32)],255)
box_dil = cv2.dilate(isn, np.ones((5,5),np.uint8))
keep[wedge>0] = box_dil[wedge>0]
# fill tiny holes
cnts,_ = cv2.findContours((keep>127).astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
keep_bin = (keep>127).astype(np.uint8)
inv = 1-keep_bin
n, lab, stats, _ = cv2.connectedComponentsWithStats(inv, 8)
for i in range(1,n):
    if stats[i, cv2.CC_STAT_AREA] < 4000:
        keep_bin[lab==i]=1
cv2.imwrite("keep_mask3.png", keep_bin*255)

# ---------- background plate ----------
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
bb_top, bb_bot = 1062, 1104
wall_col = np.array([68.2,70.4,69.9],np.float32)
bb_col = np.array([80.0,84.0,85.0],np.float32)
floor_col = np.array([96.0,95.0,95.5],np.float32)
bg = np.zeros((H,W,3),np.float32)
# wall: soft vignette + slight light from left (window light)
wall_shade = 1.0 + 0.10*(1-xx/W) - 0.10*((yy/bb_top)**2)*0 
r = np.sqrt(((xx-W*0.55)/(W*0.75))**2 + ((yy-bb_top*0.7)/(H*0.6))**2)
wall_shade = wall_shade*(1.04 - 0.10*r)
for c in range(3):
    bg[...,c] = wall_col[c]*wall_shade
# baseboard with top highlight and bottom shadow
bbm = (yy>=bb_top)&(yy<bb_bot)
for c in range(3):
    bg[...,c][bbm] = bb_col[c]*(1.0+0.05*(1-xx[bbm]/W))
bg[(yy>=bb_top)&(yy<bb_top+4)] *= 1.12
# floor gradient: darker near wall, lighter toward camera, slight left light
fy = np.clip((yy-bb_bot)/(H-bb_bot),0,1)
floor_shade = (0.90 + 0.18*fy) * (1.0 + 0.06*(1-xx/W))
fm = yy>=bb_bot
for c in range(3):
    bg[...,c][fm] = (floor_col[c]*floor_shade)[fm]
# contact shadow under baseboard
sh = np.exp(-np.clip(yy-bb_bot,0,None)/18.0)*fm
bg *= (1-0.25*sh)[...,None]

# subtle wood-plank structure on floor, planks run roughly along depth; keep very faint
plank = np.zeros((H,W),np.float32)
# perspective: lines converging to vanishing point far above
vpx, vpy = W*0.45, -2500.0
ang = np.arctan2(xx-vpx, yy-vpy)
pk = np.sin(ang*170.0)
plank = (np.abs(pk) > 0.985).astype(np.float32)
plank = cv2.GaussianBlur(plank,(0,0),1.2)
pid = np.floor(ang*170.0/np.pi).astype(np.int64)
tones = rng.normal(0,1,4000).astype(np.float32)
ptone = tones[(pid - pid.min()) % 4000]
along = cv2.resize(rng.normal(0,1,(8,600)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
fl_tex = (-5.0*plank + 2.2*ptone + 0.8*along)*fm
bg += fl_tex[...,None]
# wall low-frequency texture
wn = cv2.resize(rng.normal(0,1,(30,40)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
bg += (1.2*wn*(yy<bb_top))[...,None]

# grain matched to source sensor noise
src_noise = srcf[200:800,0:200] - cv2.GaussianBlur(srcf[200:800,0:200],(0,0),3)
ns = float(src_noise.std())
grain = rng.normal(0, ns, (H,W)).astype(np.float32)
grain = cv2.GaussianBlur(grain,(0,0),0.7)*1.6
bg += grain[...,None]
bg = np.clip(bg,0,255)

# soft shadow of dog + boxes cast onto floor/rug? dog sits on rug -> rug pixels are original, skip.
# ---------- composite ----------
alpha = keep_bin.astype(np.float32)
alpha = cv2.GaussianBlur(alpha,(0,0),1.6)
out = srcf*alpha[...,None] + bg*(1-alpha[...,None])
out = np.clip(out,0,255).astype(np.uint8)
cv2.imwrite("comp_v3_raw.png", out)
print("noise std", ns)
