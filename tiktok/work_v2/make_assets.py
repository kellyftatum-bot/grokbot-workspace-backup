#!/usr/bin/env python3
"""Generate big TikTok-style ASS captions (from SRT) and hook-headline PNGs for the v2 re-edits."""
import re, sys, os
from PIL import Image, ImageDraw, ImageFont

V = '/workspace/tiktok/videos'
A = '/workspace/tiktok/work_v2/assets'
PF = '/usr/share/fonts/truetype/sand-box/google/Poppins/Poppins-Black.ttf'
EMOJI_FONT = '/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf'

# ---------------- captions ----------------
CAP_EM = 88            # visual em size in px (PlayResY=1920)
CAP_SIZE = round(CAP_EM * 1.675)  # libass Fontsize -> em scale for Poppins (measured: libass em = Fontsize/1.675)
CAP_X, CAP_Y = 520, 1250   # centre of caption (65% height); shifted slightly left of centre, away from TikTok's right rail
MAX_W = 800            # max text width in px (keeps x within ~120..920)
MAX_WORDS = 4
YELLOW = '&H0000E6FF&'   # ASS BGR -> #FFE600
STOP = set('''a an the and or but so if of to in on at by for with from as is are was were be been it its it's this that
these those there their they them then than i i'm me my you your you're we our us he she his her just not no do does
did have has had will would can could about into over like very really what when where who why how all any some more
most much here here's that's what's gets get got too one without every after before because still actually basically
honestly right now okay well even also only which while being going thing things like, genuinely deeply make sure'''.split())

capfont = ImageFont.truetype(PF, CAP_EM)
def tw(s):
    return capfont.getlength(s)

def ts(t):  # ASS timestamp
    t = max(0, t); cs = int(round(t * 100))
    h, cs = divmod(cs, 360000); m, cs = divmod(cs, 6000); s, cs = divmod(cs, 100)
    return f'{h}:{m:02d}:{s:02d}.{cs:02d}'

def parse_srt(p):
    out = []
    for blk in re.split(r'\n\s*\n', open(p, encoding='utf-8-sig').read().strip()):
        lines = blk.strip().splitlines()
        if len(lines) < 3: continue
        m = re.match(r'(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)', lines[1])
        if not m: continue
        g = list(map(int, m.groups()))
        a = g[0]*3600 + g[1]*60 + g[2] + g[3]/1000; b = g[4]*3600 + g[5]*60 + g[6] + g[7]/1000
        out.append((a, b, ' '.join(lines[2:]).strip()))
    return out

def words_timed(cues):
    """Per-word times: each cue's duration split proportionally by characters."""
    W = []
    for ci, (a, b, txt) in enumerate(cues):
        ws = txt.split()
        if not ws: continue
        weights = [len(w) + 1 for w in ws]; tot = sum(weights); t = a
        for w, k in zip(ws, weights):
            d = (b - a) * k / tot
            W.append(dict(w=w, s=t, e=t + d, cue=ci)); t += d
    return W

def chunk(W, cues):
    chunks, cur = [], []
    for i, wd in enumerate(W):
        if cur:
            prev = cur[-1]
            gap = wd['s'] - prev['e']
            cand = ' '.join(x['w'] for x in cur + [wd])
            brk = (len(cur) >= MAX_WORDS or tw(cand) > MAX_W or gap > 0.15
                   or re.search(r'[.!?]["”]?$', prev['w'])
                   or (re.search(r'[,;:]$', prev['w']) and (len(cur) >= 2 or len(prev['w']) > 4 or wd['cue'] != prev['cue'])))
            if brk:
                chunks.append(cur); cur = []
        cur.append(wd)
    if cur: chunks.append(cur)
    return chunks

def keyword(ws):
    best, bl = None, 0
    for i, w in enumerate(ws):
        core = re.sub(r"[^\w'’-]", '', w).lower()
        if core in STOP or len(core) < 5: continue
        if len(core) > bl: best, bl = i, len(core)
    return best

def esc(s):
    return s.replace('\\', '\\\\').replace('{', '(').replace('}', ')')

def make_ass(name):
    cues = parse_srt(f'{V}/{name}.srt')
    W = words_timed(cues)
    ch = chunk(W, cues)
    ev = []
    for i, c in enumerate(ch):
        s, e = c[0]['s'], c[-1]['e']
        if i + 1 < len(ch):
            nxt = ch[i + 1][0]['s']
            if nxt - e < 0.40: e = nxt            # bridge tiny gaps -> less flicker
        e = max(e, s + 0.22)                       # every chunk visible >= ~5 frames
        if i + 1 < len(ch): e = min(e, ch[i + 1][0]['s'])
        ws = [x['w'] for x in c]
        k = keyword(ws) if len(ws) >= 2 else None
        def hl(w):
            m = re.match(r'^(\W*)(.*?)(\W*)$', w)
            return '%s{\\c%s}%s{\\c&H00FFFFFF&}%s' % (esc(m.group(1)), YELLOW, esc(m.group(2)), esc(m.group(3)))
        parts = [hl(w) if j == k else esc(w) for j, w in enumerate(ws)]
        txt = ' '.join(parts)
        width = tw(' '.join(ws))
        sc = 100 if width <= MAX_W else int(100 * MAX_W / width)
        pop = '\\fscx%d\\fscy%d\\t(0,80,\\fscx%d\\fscy%d)' % (sc * 1.1, 110, sc, 100)
        ev.append(f'Dialogue: 0,{ts(s)},{ts(e)},Cap,,0,0,0,,{{\\an5\\pos({CAP_X},{CAP_Y}){pop}}}{txt}')
    hdr = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.709

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Poppins Black,{CAP_SIZE},&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,0,0,0,0,100,100,0,0,1,8,4,5,40,40,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    p = f'{A}/{name}.ass'
    open(p, 'w', encoding='utf-8').write(hdr + '\n'.join(ev) + '\n')
    return p, len(ch)

# ---------------- hook headline PNG ----------------
def emoji_img(ch, h):
    f = ImageFont.truetype(EMOJI_FONT, 109)
    im = Image.new('RGBA', (160, 160), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((10, 10), ch, font=f, embedded_color=True)
    im = im.crop(im.getbbox())
    return im.resize((int(im.width * h / im.height), h), Image.LANCZOS)

def make_hook(name, lines, emoji, color, maxw=900, maxsize=86):
    size = maxsize
    padx, pady, gap_em = 36, 18, 14
    while True:
        f = ImageFont.truetype(PF, size)
        emh = int(size * 0.95)
        widths = [f.getlength(l) + (gap_em + emh if (j == len(lines) - 1 and emoji) else 0) for j, l in enumerate(lines)]
        if max(widths) + 2 * padx <= maxw or size <= 50: break
        size -= 2
    asc, desc = f.getmetrics()
    # tight cap/x-height box: use bbox of representative glyphs
    top = f.getbbox('ÅHgjy')[1]; bot = f.getbbox('Hgjy')[3]
    th = bot - top
    lh = th + 2 * pady
    overlap = 6
    H = len(lines) * lh - (len(lines) - 1) * overlap + 20
    img = Image.new('RGBA', (1080, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    y = 10
    boxes = []
    for j, l in enumerate(lines):
        w = widths[j]; bw = w + 2 * padx
        x0 = (1080 - bw) / 2
        boxes.append((x0, y, x0 + bw, y + lh, l, j))
        y += lh - overlap
    # shadow then boxes
    sh = Image.new('RGBA', img.size, (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
    for x0, y0, x1, y1, _, _ in boxes:
        sd.rounded_rectangle((x0 + 5, y0 + 7, x1 + 5, y1 + 7), radius=26, fill=(0, 0, 0, 110))
    img = Image.alpha_composite(img, sh); d = ImageDraw.Draw(img)
    for x0, y0, x1, y1, _, _ in boxes:
        d.rounded_rectangle((x0, y0, x1, y1), radius=26, fill=color)
    for x0, y0, x1, y1, l, j in boxes:
        tx = x0 + padx; ty = y0 + pady - top
        d.text((tx, ty), l, font=f, fill=(255, 255, 255, 255), stroke_width=2, stroke_fill=(0, 0, 0, 90))
        if emoji and j == len(lines) - 1:
            try:
                e = emoji_img(emoji, emh)
                ex = int(tx + f.getlength(l) + gap_em); ey = int(y0 + (lh - emh) / 2)
                img.alpha_composite(e, (ex, ey))
            except Exception as ex_:
                print('emoji failed', emoji, ex_, file=sys.stderr)
    p = f'{A}/hook_{name}.png'
    img.save(p)
    return p, size, img.size

HOOKS = {
    'video2_bees':       (["You’re mowing the", "bees’ breakfast"], '🐝', (230, 119, 0, 255)),
    'video3_food_waste': (["A THIRD of all food", "gets thrown out"], '🤯', (214, 40, 40, 255)),
    'video4_leaves':     (["STOP bagging", "your leaves"], '🍂', (46, 125, 50, 255)),
    'video5_pumpkins':   (["Your jack-o’-lantern", "is making methane"], '🎃', (106, 27, 154, 255)),
    'video6_dog_safety': (["This sweet drink", "kills dogs"], '🐾', (193, 18, 31, 255)),
}

if __name__ == '__main__':
    names = sys.argv[1:] or list(HOOKS)
    for n in names:
        p, nc = make_ass(n)
        hp, sz, dims = make_hook(n, *HOOKS[n])
        print(n, p, nc, 'chunks |', hp, 'font', sz, dims)
