#!/usr/bin/env python3
"""PatchWork new cards, Nov 2026: SBS thank-you, Cyber Monday, winter series kit."""
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter
import os, math, numpy as np

ROOT = os.path.dirname(os.path.abspath(__file__))
G = "/usr/share/fonts/truetype/sand-box/google/"
BR = G + "Bricolage Grotesque/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf"
OU = G + "Outfit/Outfit-VariableFont_wght.ttf"
LOGO = Image.open("/workspace/patchwork/logo/patchwork-logo.png").convert("RGBA")
PHOTO = os.path.join(ROOT, "photos/pexels-6419128-karakaya.jpg")

PAPER = (246, 241, 232)
CARD = (255, 253, 248)
INK = (26, 18, 36)
MUT = (98, 88, 108)
LINE = (226, 216, 203)
PUR = (108, 43, 217)
PURD = (58, 21, 116)
PURS = (239, 230, 251)
LIME = (142, 224, 74)
LIMED = (47, 122, 24)
LIMES = (233, 248, 216)
URL = "patchworkhelp.com"


def fb(sz, w=720):
    f = ImageFont.truetype(BR, sz)
    try:
        f.set_variation_by_axes([min(96, max(12, sz)), w, 100])
    except Exception:
        pass
    return f


def fo(sz, w=500):
    f = ImageFont.truetype(OU, sz)
    try:
        f.set_variation_by_axes([w])
    except Exception:
        pass
    return f


def logo(h):
    return LOGO.resize((int(LOGO.width * h / LOGO.height), h), Image.LANCZOS)


def wrap(d, t, f, w):
    out, cur = [], ""
    for wd in t.split():
        tr = (cur + " " + wd).strip()
        if d.textlength(tr, font=f) <= w:
            cur = tr
        else:
            if cur:
                out.append(cur)
            cur = wd
    return out + [cur]


def url_pill(d, cx, cy, sz):
    f = fo(sz, 600)
    tw = d.textlength(URL, font=f)
    h = int(sz * 2.0)
    pw = tw + sz * 2
    x0 = cx - pw / 2
    d.rounded_rectangle((x0, cy - h / 2, x0 + pw, cy + h / 2), h // 2, fill=PUR)
    d.text((cx, cy), URL, font=f, fill=PAPER, anchor="mm")


def lime_circles(d, W, H):
    d.ellipse((W - 340, -220, W + 160, 280), fill=LIME)
    d.ellipse((-200, H - 260, 260, H + 200), fill=LIME)


def lime_soft_pill(d, cx, cy, text, sz):
    f = fo(sz, 600)
    tw = d.textlength(text, font=f)
    h = int(sz * 1.85)
    pw = tw + int(sz * 1.7)
    x0, x1 = cx - pw / 2, cx + pw / 2
    d.rounded_rectangle((x0, cy - h / 2, x1, cy + h / 2), h / 2, fill=LIMES)
    d.text((cx, cy), text, font=f, fill=LIMED, anchor="mm")
    return x0, cy - h / 2, x1, cy + h / 2


def lime_fill_pill(d, cx, cy, text, sz, max_w=None):
    """Lime fill, ink text. Never lime text on paper."""
    f = fo(sz, 700)
    t = text
    if max_w and d.textlength(t, font=f) + sz * 2.2 > max_w:
        # shrink until it fits
        while sz > 18 and d.textlength(t, font=f) + sz * 2.2 > max_w:
            sz -= 1
            f = fo(sz, 700)
    tw = d.textlength(t, font=f)
    h = int(sz * 2.05)
    pw = tw + sz * 2.2
    x0 = cx - pw / 2
    d.rounded_rectangle((x0, cy - h / 2, x0 + pw, cy + h / 2), h / 2, fill=LIME)
    d.text((cx, cy), t, font=f, fill=INK, anchor="mm")


def assert_fits(d, text, f, maxw, label):
    w = d.textlength(text, font=f)
    assert w <= maxw, f"{label} overflows: {w:.0f}>{maxw:.0f} '{text}'"


# ----- SBS thank-you -----
def sbs(W, H, out):
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    lime_circles(d, W, H)
    tall, sq = H >= 1900, H == W
    lh = 200 if tall else (150 if not sq else 130)
    lg = logo(lh)
    ly = int(H * (0.16 if tall else 0.10 if not sq else 0.08))
    im.paste(lg, ((W - lg.width) // 2, ly), lg)
    py = ly + lg.height + (44 if tall else 32)
    lime_soft_pill(d, W / 2, py, "SMALL BUSINESS SATURDAY", 28 if not sq else 24)
    # keep top-left 400x200 clear (no type, no pill)
    assert py + 30 > 200, "SBS pill rose into dramatization-style top-left zone"

    hf = fb(92 if tall else (76 if not sq else 64), 720)
    lines = wrap(d, "Thank you for shopping small.", hf, W - 160)
    # prefer a natural two-line break
    lines = ["Thank you for", "shopping small."]
    for ln in lines:
        assert_fits(d, ln, hf, W - 160, "sbs headline")
    y = py + (130 if tall else 90 if not sq else 70)
    for i, ln in enumerate(lines):
        d.text((W / 2, y), ln, font=hf, fill=PUR, anchor="ma")
        y += int(hf.size * 1.12)
    y += 16 if sq else 28
    sf = fo(40 if tall else 34, 500)
    d.text((W / 2, y), "Made here, every day.", font=sf, fill=MUT, anchor="ma")
    url_pill(d, W / 2, H - (230 if tall else 90 if not sq else 80), 40 if tall else 34)
    im.save(out)


# ----- Cyber Monday phone mock -----
def example_phone(im, x, y, w, h):
    """Fictional Example Plumbing mobile site, clearly labeled EXAMPLE. No real logos.
    Phone height follows content so tall canvases don't leave a blank screen."""
    d = ImageDraw.Draw(im)
    # Measure a content-sized phone and center it in the given slot.
    inset = 10
    pad = 18
    hero_h = 150 if h > 640 else 120
    row_h = 56 if h > 640 else 50
    # content stack: status 28 + badge 32 + wordmark ~70 + line 12 + hero + 14 + 3 rows + button 44 + home 22
    content_h = 28 + 32 + 70 + 12 + hero_h + 14 + 3 * (row_h + 8) + 44 + 22
    body_h = min(h, content_h + inset * 2 + 20)
    body_w = w
    x0 = x + (w - body_w) // 2
    y0 = y  # top-align so tall 9:16 does not float the phone
    r = 36
    d.rounded_rectangle((x0, y0, x0 + body_w, y0 + body_h), r, fill=INK)
    sx, sy, sx2, sy2 = x0 + inset, y0 + inset, x0 + body_w - inset, y0 + body_h - inset
    d.rounded_rectangle((sx, sy, sx2, sy2), r - 8, fill=CARD)
    d.rounded_rectangle((x0 + body_w / 2 - 28, y0 + 16, x0 + body_w / 2 + 28, y0 + 26), 5, fill=INK)
    st = fo(13, 500)
    d.text((sx + 16, sy + 16), "9:41", font=st, fill=MUT, anchor="lt")
    # simple signal dots (no carrier name)
    for i, fill in enumerate(((INK if i < 3 else LINE) for i in range(4))):
        bx = sx2 - 16 - (3 - i) * 7
        d.rounded_rectangle((bx, sy + 18, bx + 5, sy + 28), 1, fill=fill)

    cx = sx + pad
    cy = sy + 38
    bf = fo(13, 700)
    tt = "EXAMPLE"
    tw = d.textlength(tt, font=bf)
    d.rounded_rectangle((cx, cy, cx + tw + 16, cy + 22), 11, fill=LIMES)
    d.text((cx + 8, cy + 11), tt, font=bf, fill=LIMED, anchor="lm")
    cy += 30
    nf = fb(24, 720)
    d.text((cx, cy), "Example", font=nf, fill=INK)
    cy += int(nf.size * 0.95)
    d.text((cx, cy), "Plumbing", font=nf, fill=PUR)
    cy += int(nf.size * 1.10)
    d.line((cx, cy, sx2 - pad, cy), fill=LINE, width=1)
    cy += 12
    d.rounded_rectangle((cx, cy, sx2 - pad, cy + hero_h), 16, fill=PURS)
    hx = (cx + sx2 - pad) / 2
    hy = cy + hero_h / 2 - 6
    # Simple geometric faucet: body, spout, handle. Not a brand mark.
    d.rounded_rectangle((hx - 46, hy - 10, hx + 18, hy + 10), 6, fill=PUR)
    d.rounded_rectangle((hx + 10, hy - 10, hx + 26, hy + 28), 6, fill=PUR)
    d.ellipse((hx + 18, hy + 24, hx + 36, hy + 42), outline=PUR, width=5)
    d.rounded_rectangle((hx - 38, hy - 28, hx - 10, hy - 8), 5, fill=LIMED)
    cap = fo(13, 600)
    d.text((hx, cy + hero_h - 16), "EXAMPLE SITE", font=cap, fill=PURD, anchor="ms")
    cy += hero_h + 14
    rows = [("Drains", "Clogs and slow sinks"), ("Faucets", "Drips and swaps"), ("Heat", "Water heaters")]
    for title, sub in rows:
        d.rounded_rectangle((cx, cy, sx2 - pad, cy + row_h), 14, fill=PAPER, outline=LINE, width=1)
        d.ellipse((cx + 12, cy + row_h / 2 - 11, cx + 34, cy + row_h / 2 + 11), fill=LIMES)
        d.text((cx + 44, cy + row_h / 2 - 9), title, font=fo(16, 600), fill=INK, anchor="lm")
        d.text((cx + 44, cy + row_h / 2 + 12), sub, font=fo(13, 500), fill=MUT, anchor="lm")
        cy += row_h + 8
    bw = sx2 - pad - cx
    d.rounded_rectangle((cx, cy, cx + bw, cy + 40), 20, fill=PUR)
    d.text((cx + bw / 2, cy + 20), "Call", font=fo(16, 600), fill=PAPER, anchor="mm")
    # home indicator
    d.rounded_rectangle((x0 + body_w / 2 - 40, y0 + body_h - 22, x0 + body_w / 2 + 40, y0 + body_h - 16), 3, fill=LINE)


def cyber(W, H, out):
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    d.ellipse((W - 330, -210, W + 150, 270), fill=LIME)
    tall, sq = H >= 1900, H == W
    M = 72
    lh = 120 if tall else 100
    lg = logo(lh)
    top = 80 if tall else 40
    im.paste(lg, (M, top), lg)
    y = top + lh + (36 if tall else 18)
    hf = fb(72 if tall else (58 if not sq else 50), 720)
    lines = ["Your shop is open", "online too."]
    for i, ln in enumerate(lines):
        assert_fits(d, ln, hf, W - 2 * M, "cyber headline")
        d.text((M, y), ln, font=hf, fill=PUR if i == len(lines) - 1 else INK)
        y += int(hf.size * 1.08)
    y += 10 if sq else 18
    # lime message pill
    pill_y = y + (28 if not sq else 24)
    lime_fill_pill(d, W / 2, pill_y, "ON A PHONE, IT'S YOUR FRONT DOOR", 24 if tall else 20, max_w=W - 2 * M)
    y = pill_y + (50 if tall else 40)
    # phone + caption space, leave room for URL
    url_cy = H - (200 if tall else 88 if not sq else 78)
    phone_bottom = url_cy - (70 if tall else 48)
    ph = phone_bottom - y
    pw = int(ph * 0.52)
    pw = min(pw, 440 if tall else 380)
    # if 1:1, slightly narrower
    if sq:
        pw = min(pw, 340)
    px = (W - pw) // 2
    example_phone(im, px, y, pw, ph)
    url_pill(d, W / 2, url_cy, 34 if not sq else 30)
    im.save(out)


# ----- Winter series -----
def frost_paper(W, H, seed=20):
    rng = np.random.RandomState(seed)
    arr = np.full((H, W, 3), PAPER, dtype=np.int16)
    noise = rng.randint(-5, 6, (H, W), dtype=np.int16)
    arr += noise[:, :, None]
    xs = np.arange(W)[None, :]
    ys = np.arange(H)[:, None]
    edge = np.maximum(
        np.maximum(
            np.clip(1 - xs / (W * 0.16), 0, 1),
            np.clip(1 - (W - 1 - xs) / (W * 0.16), 0, 1),
        ),
        np.maximum(
            np.clip(1 - ys / (H * 0.10), 0, 1),
            np.clip(1 - (H - 1 - ys) / (H * 0.12), 0, 1),
        ),
    )
    # slightly cooler, brighter frost toward the edges
    frost_col = np.array([252, 252, 255], dtype=np.float32)
    e = edge[:, :, None] * 0.28
    arr = arr.astype(np.float32) * (1 - e) + frost_col * e
    # soft speckles / flakes
    flakes = rng.rand(H, W)
    arr[flakes > 0.993] = arr[flakes > 0.993] * 0.45 + 255 * 0.55
    arr[flakes > 0.998] = 255
    # a few larger soft flakes
    im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    flake_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    fd = ImageDraw.Draw(flake_layer)
    for _ in range(70):
        r = int(rng.randint(2, 7))
        fx, fy = int(rng.randint(0, W)), int(rng.randint(0, H))
        a = int(rng.randint(50, 140))
        fd.ellipse((fx - r, fy - r, fx + r, fy + r), fill=(255, 255, 255, a))
    im = Image.alpha_composite(im.convert("RGBA"), flake_layer).convert("RGB")
    return im


def grade(im):
    g = ImageOps.grayscale(im)
    return ImageOps.colorize(g, black=(36, 32, 48), white=PAPER, mid=(150, 145, 155)).convert("RGB")


def winter(W, H, out):
    im = frost_paper(W, H, seed=20 + W + H)
    d = ImageDraw.Draw(im)
    # keep lime circles but slightly smaller so frost stays visible
    d.ellipse((W - 300, -180, W + 120, 230), fill=LIME)
    tall = H >= 1900
    M = 72
    lh = 120 if tall else 100
    lg = logo(lh)
    top = 80 if tall else 44
    im.paste(lg, (M, top), lg)
    # photo card
    py0 = top + lh + (40 if tall else 24)
    ph = int(H * (0.48 if tall else 0.42))
    # crop toward the hand (right side of the landscape photo)
    src = Image.open(PHOTO)
    p = ImageOps.fit(grade(src), (W - 2 * M, ph), Image.LANCZOS, centering=(0.45, 0.52))
    mask = Image.new("L", p.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *p.size), 24, fill=255)
    # very light snow specks on the photo (not covering the hand heavily)
    spec = Image.new("RGBA", p.size, (0, 0, 0, 0))
    sd = ImageDraw.Draw(spec)
    rng = np.random.RandomState(7)
    for _ in range(40):
        r = int(rng.randint(1, 4))
        fx, fy = int(rng.randint(0, p.width)), int(rng.randint(0, p.height))
        sd.ellipse((fx - r, fy - r, fx + r, fy + r), fill=(255, 255, 255, int(rng.randint(60, 130))))
    p = Image.alpha_composite(p.convert("RGBA"), spec).convert("RGB")
    im.paste(p, (M, py0), mask)

    y = py0 + ph + (56 if tall else 32)
    hf = fb(72 if tall else 60, 720)
    # Title slot
    title = "Ready for the cold · Pt 1"
    lines = wrap(d, title, hf, W - 2 * M)
    for ln in lines:
        assert_fits(d, ln, hf, W - 2 * M, "winter title")
        d.text((M, y), ln, font=hf, fill=PUR)
        y += int(hf.size * 1.10)
    url_pill(d, W / 2, H - (210 if tall else 80), 34)
    im.save(out)


def contact_and_phone(files):
    th, labels = [], []
    for f in files:
        t = Image.open(f)
        h = 600
        t = t.resize((int(t.width * h / t.height), h), Image.LANCZOS)
        th.append(t)
        labels.append(os.path.basename(f))
    cols = 3
    rows = (len(th) + cols - 1) // cols
    cw = max(t.width for t in th) + 40
    cs = Image.new("RGB", (cw * cols + 40, (h + 80) * rows + 40), (230, 224, 214))
    cd = ImageDraw.Draw(cs)
    for i, (t, name) in enumerate(zip(th, labels)):
        x = 40 + (i % cols) * cw
        y = 40 + (i // cols) * (h + 80)
        cs.paste(t, (x, y))
        cd.text((x, y + h + 10), name, font=fo(22, 500), fill=INK)
    cs.save(os.path.join(ROOT, "contact-sheet.png"))
    pc = os.path.join(ROOT, "phone-check")
    os.makedirs(pc, exist_ok=True)
    for f in files:
        im = Image.open(f)
        im.resize((360, int(360 * im.height / im.width)), Image.LANCZOS).save(
            os.path.join(pc, os.path.basename(f))
        )


if __name__ == "__main__":
    os.chdir(ROOT)
    files = []
    for n, (W, H) in {"9x16": (1080, 1920), "4x5": (1080, 1350), "1x1": (1080, 1080)}.items():
        p = f"sbs-thankyou-{n}.png"
        sbs(W, H, p)
        files.append(p)
        p = f"cyber-monday-{n}.png"
        cyber(W, H, p)
        files.append(p)
    winter(1080, 1920, "winter-ready-9x16.png")
    winter(1080, 1350, "winter-ready-4x5.png")
    files += ["winter-ready-9x16.png", "winter-ready-4x5.png"]
    contact_and_phone(files)
    print("wrote", files)
