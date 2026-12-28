import glob, json, re
from rapidocr_onnxruntime import RapidOCR
eng = RapidOCR()
out = {}
for f in sorted(glob.glob("ocr-*.png")):
    res, _ = eng(f)
    # group boxes into lines by y center
    items = [(sum(p[1] for p in b) / 4, min(p[0] for p in b), t, c) for b, t, c in res]
    items.sort()
    lines, cur, cy = [], [], None
    for y, x, t, c in items:
        if cy is None or abs(y - cy) < 14: cur.append((x, t, c)); cy = y if cy is None else (cy + y) / 2
        else: lines.append(sorted(cur)); cur = [(x, t, c)]; cy = y
    if cur: lines.append(sorted(cur))
    out[f] = [[(round(x), t, round(float(c), 2)) for x, t, c in l] for l in lines]
json.dump(out, open("ocr.json", "w"), indent=0)
for f, ls in out.items(): print(f, len(ls))
