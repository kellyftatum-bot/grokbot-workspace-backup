import os
from PIL import Image, ImageDraw

# Verified live Dec 24, 2026 ~9:25 AM MT on https://defensestackhq.com/county-prices/ (data as of Dec 7, 2026).
# Header: 45 of 49 entries, covering 21 tools in 5 categories, verified against county agenda, minutes or board document; rest labeled Not primary-verified.
# Cumberland County, PA (JusticeText): Price not published; Board of Commissioners approved unanimously Aug 26, 2026 (item 23); minutes show approval only, no price. Not primary-verified.
# McLean County, IL (JusticeText): Software License Agreement approved Feb 6, 2024 (Justice Committee minutes, approval only; amount not shown in minutes). $3,600/yr (3 users) per casesearch.ai. Not primary-verified.
# Cumberland County, PA (JusticeText): $17,300, one-year PD contract, indigent defense grant, approved Jul 2025; source News report (GovTech / The Sentinel), not a county record. Not primary-verified.
# Blair County, PA (JusticeText): $8,000 per casesearch.ai (site-wide, Mar 2026 to Feb 2027); county record not located. Not primary-verified.
# Revised Dec 24, 2026 per Gerard: added the fourth Not primary-verified entry (Cumberland $17,300, news report only). Live page rechecked ~9:30 AM MT: still 45 of 49, same 4 entries.

os.makedirs("/workspace/defensestack/posts/2026-12-24", exist_ok=True)
os.chdir(os.path.dirname(os.path.abspath(__file__)))

src = open("/workspace/defensestack/county-campaign/make_campaign.py").read()
exec(src[:src.index("SRC_PAGE=")])

ROWS = [
    ("NO PRICE", "CUMBERLAND COUNTY, PA: JUSTICETEXT APPROVED UNANIMOUSLY AUG 26, 2026, ITEM 23. BOARD MINUTES SHOW APPROVAL ONLY."),
    ("NEWS ONLY", "CUMBERLAND COUNTY, PA: $17,300 FOR A ONE-YEAR JUSTICETEXT CONTRACT, APPROVED JUL 2025. SOURCE IS A NEWS REPORT, NOT A COUNTY RECORD."),
    ("NO AMOUNT", "MCLEAN COUNTY, IL: JUSTICETEXT LICENSE APPROVED FEB 6, 2024. MINUTES SHOW APPROVAL ONLY; AMOUNT NOT SHOWN."),
    ("NO RECORD", "BLAIR COUNTY, PA: JUSTICETEXT LISTED ON A SECONDARY SITE. COUNTY RECORD NOT LOCATED; MARKED NOT PRIMARY-VERIFIED."),
]
FOOT = [
    "45 OF 49 ENTRIES VERIFIED AGAINST COUNTY RECORDS.",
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
    y = headline(d, M, W, y, ["WHEN THE MINUTES", "DON'T SHOW THE PRICE."], 64 if sq else 82) + (10 if sq else 20)
    y = para(d, M, W, y, "45 of 49 entries are primary-verified. 4 are not:", 28 if sq else 32, 600, SOFT) + (18 if sq else 28)
    nf = f(30 if sq else 34, 900)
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
