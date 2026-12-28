#!/usr/bin/env python3
"""PatchWork snow-weekend post (Dec 5, 2026). Reuses winter #1 photo + paper/frost helpers."""
import sys, os
sys.path.insert(0, "/workspace/patchwork/made-here/new-cards-2026-11")
from make import *  # fonts, frost_paper, grade, logo, wrap, etc.
HERE = os.path.dirname(os.path.abspath(__file__))

HEAD = ["It's snowing.", "Pipes freeze tonight.", "Who picks up?"]
SUB1 = "Your website should answer when you can't."
DOM = "patchworkhelp.com"

def build(W, H, out):
    tall = H >= 1900
    im = frost_paper(W, H, seed=50 + W + H)
    d = ImageDraw.Draw(im)
    d.ellipse((W - 300, -180, W + 120, 230), fill=LIME)
    M = 72
    RIGHT = 150 if tall else 72          # keep right edge clear for TikTok UI on 9:16
    TW = W - M - RIGHT
    lh = 120 if tall else 96
    lg = logo(lh); top = 90 if tall else 40
    im.paste(lg, (M, top), lg)
    py0 = top + lh + (36 if tall else 22)
    ph = 880 if tall else 580
    src = Image.open(PHOTO)
    p = ImageOps.fit(grade(src), (TW, ph), Image.LANCZOS, centering=(0.45, 0.52))
    mask = Image.new("L", p.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *p.size), 24, fill=255)
    im.paste(p, (M, py0), mask)
    y = py0 + ph + (56 if tall else 34)
    hs = 110 if tall else 104
    hf = fb(hs, 760)
    while max(d.textlength(l, font=hf) for l in HEAD) > TW:
        hs -= 2; hf = fb(hs, 760)
    for i, ln in enumerate(HEAD):
        d.text((M, y), ln, font=hf, fill=PUR if i == 2 else INK)
        y += int(hs * 1.08)
    y += 30 if tall else 22
    sf = fo(40 if tall else 38, 500)
    assert d.textlength(SUB1, font=sf) <= TW, "sub overflows"
    d.text((M, y), SUB1, font=sf, fill=MUT)
    y += int(sf.size * 1.4)
    df = fo(52 if tall else 44, 700)
    d.text((M, y), DOM, font=df, fill=PUR)
    y_end = y + df.size
    limit = H - (260 if tall else 40)
    assert y_end < limit, f"content bottom {y_end} > {limit}"
    print(out, "content bottom", y_end, "limit", limit, "headline px", hs)
    im.save(os.path.join(HERE, out))

build(1080, 1350, "snow-weekend-4x5.png")
build(1080, 1920, "snow-weekend-9x16.png")
