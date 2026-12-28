import os
from PIL import Image, ImageDraw

# Verified live Dec 28, 2026 ~9:30 AM MT on https://defensestackhq.com/county-prices/ (data as of Dec 7, 2026).
# 49 entries; Seats column reads "Not stated" on 31 of 49 (page: "Unknown dates and seat counts are shown as Not stated").
# Cortland County, NY: Axon Justice Premier Plus, 8 users, Jan 2026 to Dec 2030, Legislature Res. 41-26. Verified (primary record).
# Napa County, CA: Axon Justice Premier Plus, 28 users, Aug 2026 to Jul 2036, File 26-1479. Verified (primary record).
# Ingham County, MI: Lexis+ with Protege, 35 users, Sep 1, 2026 to Aug 31, 2031, Res. 26-334. Verified (primary record).
# Santa Barbara County, CA: Box Enterprise Advanced (via CompuWave), 165 managed user licenses, Oct 31, 2026 to Oct 30, 2031, file 26-00879. Verified (primary record).

os.makedirs("/workspace/defensestack/posts/2026-12-28", exist_ok=True)
os.chdir(os.path.dirname(os.path.abspath(__file__)))

src = open("/workspace/defensestack/county-campaign/make_campaign.py").read()
exec(src[:src.index("SRC_PAGE=")])

ROWS = [
    ("8", "USERS. CORTLAND COUNTY, NY: AXON JUSTICE PREMIER PLUS, JAN 2026 TO DEC 2030. RES. 41-26."),
    ("28", "USERS. NAPA COUNTY, CA: AXON JUSTICE PREMIER PLUS, AUG 2026 TO JUL 2036. FILE 26-1479."),
    ("35", "USERS. INGHAM COUNTY, MI: LEXIS+ WITH PROTÉGÉ, SEP 2026 TO AUG 2031. RES. 26-334."),
    ("165", "USER LICENSES. SANTA BARBARA COUNTY, CA: BOX ENTERPRISE ADVANCED, OCT 2026 TO OCT 2031."),
]
FOOT = [
    "SEAT COUNTS AS STATED IN EACH COUNTY RECORD.",
    "PUBLIC-RECORD DATA. NOT LEGAL ADVICE.",
]

def build(H, out):
    W = 1080
    M = 70
    sq = H < 1200
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    lw = 300 if sq else 400
    lg = logo.resize((lw, int(lw * 0.3)), Image.LANCZOS)
    im.paste(lg, (M - 22, 26 if sq else 44))
    y = (26 if sq else 44) + lg.size[1] + (10 if sq else 28)
    y = headline(d, M, W, y, ["MOST RECORDS DON'T", "SAY HOW MANY SEATS."], 64 if sq else 82) + (10 if sq else 20)
    y = para(d, M, W, y, "31 of 49 county contracts list seats as Not stated. Where the record names a count:", 28 if sq else 32, 600, SOFT) + (18 if sq else 28)
    nf = f(46 if sq else 54, 900)
    lf = f(26 if sq else 30, 750)
    pad = 16 if sq else 20
    gap = 10 if sq else 14
    tx = M + 26 + max(d.textlength(r[0], font=nf) for r in ROWS) + 28
    for n, l in ROWS:
        lines = wrap(d, l, lf, W - M - 26 - tx)
        th = len(lines) * (lf.size + 6) - 6
        h = max(nf.size, th) + 2 * pad
        d.rounded_rectangle((M, y, W - M, y + h), 12, fill=CARD)
        d.text((M + 26, y + h / 2), n, font=nf, fill=RED2, anchor="lm")
        ly = y + (h - th) / 2
        for ln in lines:
            d.text((tx, ly), ln, font=lf, fill=DK)
            ly += lf.size + 6
        y += h + gap
    ff = f(23 if sq else 26, 700)
    assert all(d.textlength(l, font=ff) < W - 2 * M for l in FOOT), "foot"
    fy = H - (84 if sq else 104)
    ly = fy - (14 if sq else 18) - len(FOOT) * int(ff.size * 1.35)
    assert y < ly - 4, (out, y, ly)
    for l in FOOT:
        d.text((M, ly), l, font=ff, fill=SOFT)
        ly += int(ff.size * 1.35)
    d.rectangle((M, fy, W - M, fy + 4), fill=RED)
    d.text((M, fy + (18 if sq else 22)), "DEFENSESTACKHQ.COM/COUNTY-PRICES", font=f(32 if sq else 36, 850), fill=WH)
    im.save(out)
    im.resize((390, int(390 * H / W)), Image.LANCZOS).save("phone_" + out)

build(1350, "post-4x5.png")
build(1080, "post-square.png")
print("OK")
