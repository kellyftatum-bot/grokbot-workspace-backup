# Dry-run all photo push-ins of a spec (no ffmpeg): prints crop boxes (fractions of the cleaned photo) and forbidden-region hits.
import sys, importlib.util, math, random
sys.path.insert(0, '/workspace/tiktok/work_oct8_14/py'); import engine as E
from PIL import Image, ImageOps
sp = importlib.util.spec_from_file_location('spec', sys.argv[1]); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
b = E.Build(m.SPEC); b.plan()
for sg in b.segs:
    if sg.get('src') not in E.PHOTO: continue
    im = Image.open(E.PHOTO[sg['src']]); sc = 3200 / max(im.size); Wi, Hi = round(im.width * sc), round(im.height * sc)
    (x0, y0, h0), (x1, y1, h1) = sg['kb']; h0, h1 = min(h0, 1), min(h1, 1); n = sg['f1'] - sg['f0']
    forbid = E.PHOTO_FORBID.get(sg['src'], [])
    if sg.get('mirror'): forbid = [(1 - a2, y_, 1 - a, yy) for a, y_, a2, yy in forbid]
    lo = [9, 9]; hi = [-9, -9]; bad = 0
    for f in range(n):
        u = f / max(1, n - 1); e = u * u * (3 - 2 * u) * 0.6 + u * 0.4
        ch = (h0 + (h1 - h0) * e) * Hi; cw = ch * 9 / 16
        if cw > Wi: cw = Wi; ch = cw * 16 / 9
        cx = (x0 + (x1 - x0) * e) * Wi; cy = (y0 + (y1 - y0) * e) * Hi
        cx = min(max(cx, cw / 2), Wi - cw / 2); cy = min(max(cy, ch / 2), Hi - ch / 2)
        bx = ((cx - cw / 2) / Wi, (cy - ch / 2) / Hi, (cx + cw / 2) / Wi, (cy + ch / 2) / Hi)
        lo = [min(lo[0], bx[0]), min(lo[1], bx[1])]; hi = [max(hi[0], bx[2]), max(hi[1], bx[3])]
        for a, b_, c, d_ in forbid:
            if bx[0] < c and bx[2] > a and bx[1] < d_ and bx[3] > b_: bad += 1
    print(f"  {sg['src']:9s} {sg['f0']/25:6.2f}-{sg['f1']/25:6.2f} mirror={bool(sg.get('mirror'))} union x {lo[0]:.2f}-{hi[0]:.2f} y {lo[1]:.2f}-{hi[1]:.2f} forbidden-frames={bad}")
