#!/usr/bin/env python3
# DefenseStack webinar-tie card, due Mon Nov 16, 2026 (for Wed Nov 18 post).
# Headline: "Two webinars. Zero prices."
# Sizes: 1200x627 and 1080x1350. No third-party logos.
#
# Verified Fri Nov 13, 2026, 9:06 AM MT from official pages:
# NACo event page https://www.naco.org/event/transforming-public-defense-operations-digital-evidence-era
#   Title: Transforming Public Defense Operations for the Digital Evidence Era
#   Organizer: National Association of Counties (NACo)
#   When: Tuesday, November 17, 2026, 3:00 p.m. - 3:45 p.m. ET on the official
#     event page (1:00–1:45 p.m. MST). Registration also shows 3:00–4:00 p.m. ET
#     while calling it a 45-minute webinar.
#   Per Gerard: do not print clock times on the card; show only "Tue Nov 17".
#   Published description does not mention prices, costs, fees, or dollar amounts
#     for the tools discussed. Do not claim registration is free.
# FACDL event page https://facdl.org/events/EventDetails.aspx?id=2098881
#   Title (also on https://facdl.org/events/event_list.asp): AI-Powered Evidence Review with JusticeText
#   Organizer / contact: FACDL (Florida Association of Criminal Defense Lawyers)
#   When: Tuesday, November 17, 2026, 2:30pm - 3:30pm (Zoom, United States).
#     Official event page does not print a time zone. FACDL ICS (GMT-5) converts
#     to 12:30–1:30 p.m. MST. Per Gerard: do not print clock times on the card.
#   Published description does not mention prices, costs, fees, or dollar amounts.
#   Official event page spells the NACo speaker Deepak Budwani; this card does not name speakers.
# CTA: defensestackhq.com/county-prices
# "Zero prices" is backed on-card by: "Neither published description lists what the tools cost."
import sys, os
sys.path.insert(0, '/workspace/defensestack/campaign-2026-11')
from ds_lib import *

EVENTS = [
    # Date only, per Gerard: no clock times on the card.
    dict(
        org="FACDL",
        date="Tue Nov 17",
        title="AI-Powered Evidence Review with JusticeText",
    ),
    dict(
        org="NACo",
        date="Tue Nov 17",
        title="Transforming Public Defense Operations for the Digital Evidence Era",
    ),
]
SUB = "Neither published description lists what the tools cost."
CTA = "What counties actually paid."
URL = "DEFENSESTACKHQ.COM/COUNTY-PRICES"
SRC_TALL = "Titles and date from the official NACo and FACDL event pages (checked Nov 13, 2026, 9:06 AM MT)."


def measure_event(d, width, ev, org_sz, time_sz, title_sz, pad):
    of = f(org_sz, 900)
    nf = f(title_sz, 750)
    lines = wrap(d, ev["title"], nf, width - 2 * pad)
    h = pad + of.size + 10 + len(lines) * int(nf.size * 1.25) + pad
    return h, lines, of, nf


def event_block(d, box, ev, org_sz, time_sz, title_sz, pad):
    x0, y0, x1, y1 = box
    d.rounded_rectangle((x0, y0, x1, y1), 12, fill=CARD)
    of = f(org_sz, 900)
    tf = f(time_sz, 700)
    nf = f(title_sz, 750)
    d.text((x0 + pad, y0 + pad), ev["org"], font=of, fill=RED2)
    org_w = d.textlength(ev["org"], font=of)
    date_w = d.textlength(ev["date"], font=tf)
    while org_w + date_w + 24 > (x1 - x0) - 2 * pad and time_sz > 16:
        time_sz -= 1
        tf = f(time_sz, 700)
        date_w = d.textlength(ev["date"], font=tf)
    d.text((x1 - pad, y0 + pad + of.size * 0.55), ev["date"], font=tf, fill=MU, anchor="rm")
    typ = y0 + pad + of.size + 10
    max_w = (x1 - x0) - 2 * pad
    lines = wrap(d, ev["title"], nf, max_w)
    while typ + len(lines) * int(nf.size * 1.25) - 4 > y1 - pad and title_sz > 16:
        title_sz -= 1
        nf = f(title_sz, 750)
        lines = wrap(d, ev["title"], nf, max_w)
    for ln in lines:
        assert d.textlength(ln, font=nf) <= max_w + 0.5, (ln, d.textlength(ln, font=nf), max_w)
        d.text((x0 + pad, typ), ln, font=nf, fill=DK)
        typ += int(nf.size * 1.25)
    assert typ <= y1 - pad + 2, (ev["org"], typ, y1, pad)
    assert x0 + pad + org_w + 16 < x1 - pad - date_w, (ev["org"], ev["date"], org_w, date_w)


def footer_bar(d, M, W, H, url_sz, src=None, src_sz=22):
    fy = H - int(url_sz * 2.55)
    top = fy
    if src:
        sf = f(src_sz, 500)
        sl = wrap(d, src, sf, W - 2 * M)
        top = fy - 16 - len(sl) * int(sf.size * 1.3)
        y = top
        for ln in sl:
            d.text((M, y), ln, font=sf, fill=SOFT)
            y += int(sf.size * 1.3)
    d.rectangle((M, fy, W - M, fy + 4), fill=RED)
    uf = f(url_sz, 850)
    while d.textlength(URL, font=uf) > W - 2 * M:
        url_sz -= 1
        uf = f(url_sz, 850)
    d.text((M, fy + 18), URL, font=uf, fill=WH)
    return top


def build_tall():
    W, H, M = 1080, 1350, 70
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    y = header(im, d, W, M, 40, 360, badge="TUE NOV 17") + 36
    y = headline(d, M, W, y, ["TWO WEBINARS.", "ZERO PRICES."], 100) + 22
    y = para(d, M, W, y, SUB, 34, 600, SOFT) + 32
    foot_top = footer_bar(d, M, W, H, 36, SRC_TALL, 24)
    cta_f = f(30, 600)
    # content-sized cards, then CTA just below them
    pad, org_sz, time_sz, title_sz, gap = 28, 36, 28, 32, 20
    widths = W - 2 * M
    hs = [measure_event(d, widths, ev, org_sz, time_sz, title_sz, pad)[0] for ev in EVENTS]
    total = sum(hs) + gap * (len(EVENTS) - 1) + 16 + cta_f.size
    # CTA sits with the source/URL footer so it is not stranded mid-frame
    cta_y = foot_top - 16 - cta_f.size
    assert y + sum(hs) + gap * (len(EVENTS) - 1) < cta_y - 8, (y, hs, cta_y)
    for ev, ch in zip(EVENTS, hs):
        event_block(d, (M, y, W - M, y + ch), ev, org_sz, time_sz, title_sz, pad)
        y += ch + gap
    d.text((M, cta_y), CTA, font=cta_f, fill=WH)
    save(im, "webinar-1080x1350.png")


def build_wide():
    W, H, M = 1200, 627, 56
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    lg = logo.resize((300, 90), Image.LANCZOS)
    im.paste(lg, (M - 18, 16))
    bf = f(22, 800)
    badge = "TUE NOV 17"
    tw = d.textlength(badge, font=bf) + 32
    th = bf.size + 18
    tx, ty = W - M - tw, 16 + 90 // 2 - th // 2
    d.rounded_rectangle((tx, ty, tx + tw, ty + th), 8, outline=RED, width=3)
    d.text((tx + tw / 2, ty + th / 2), badge, font=bf, fill=WH, anchor="mm")
    y = headline(d, M, W, 110, ["TWO WEBINARS.", "ZERO PRICES."], 56) + 8
    y = para(d, M, W, y, SUB, 24, 600, SOFT) + 14
    # CTA in soft just above the rule; URL on the bar
    cta_f = f(22, 600)
    foot_top = footer_bar(d, M, W, H, 30)
    # place CTA above the rule by drawing it after computing footer, overlapping the reserved band
    d.text((M, foot_top - cta_f.size - 10), CTA, font=cta_f, fill=SOFT)
    cards_limit = foot_top - cta_f.size - 18
    gap = 16
    cw = (W - 2 * M - gap) // 2
    pad, org_sz, time_sz, title_sz = 16, 26, 20, 22
    ch = max(measure_event(d, cw, ev, org_sz, time_sz, title_sz, pad)[0] for ev in EVENTS)
    assert y + ch < cards_limit, (y, ch, cards_limit)
    for i, ev in enumerate(EVENTS):
        x0 = M + i * (cw + gap)
        event_block(d, (x0, y, x0 + cw, y + ch), ev, org_sz, time_sz, title_sz, pad)
    save(im, "webinar-1200x627.png")

if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    build_tall()
    build_wide()
    print("wrote webinar-1080x1350.png and webinar-1200x627.png")
