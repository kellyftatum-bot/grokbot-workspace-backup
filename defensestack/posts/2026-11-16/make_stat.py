#!/usr/bin/env python3
"""Reusable DefenseStack single-stat card.

Renders one verified statistic in house style (charcoal, red accent, Inter,
DefenseStack wordmark, source line, date-checked line, county-prices CTA).

Required arguments: --stat, --label, --source, --checked, plus --format
(or --format all). Never invent a figure; only pass facts from a checked source.

Examples:
  python3 make_stat.py \\
    --stat 36 \\
    --label "PUBLIC CONTRACT ENTRIES" \\
    --sub "33 of 36 verified against the county's own agenda, minutes or board document." \\
    --source "defensestackhq.com/county-prices, from county agendas, minutes and board documents" \\
    --checked "Nov 13, 2026, 9:06 AM MT" \\
    --format 1080x1350 \\
    --out sample-stat-1080x1350.png

  python3 make_stat.py --sample
      # renders the live-tracker sample (36 entries / 33 verified) in all three formats
"""
import argparse, os, sys
sys.path.insert(0, '/workspace/defensestack/campaign-2026-11')
from ds_lib import *

FORMATS = {
    "1080x1350": (1080, 1350),
    "1080x1080": (1080, 1080),
    "1200x627": (1200, 627),
}
DEFAULT_URL = "DEFENSESTACKHQ.COM/COUNTY-PRICES"
DEFAULT_BADGE = "FROM PUBLIC RECORDS"

# Sample from the live tracker, checked Fri Nov 13, 2026, 9:06 AM MT:
# https://www.defensestackhq.com/county-prices/ intro: "33 of 36 entries,
# covering 17 tools in 4 categories, are verified against the county's own
# agenda, minutes or board document"; table has 36 data rows, 33 "Verified
# (primary record)", 3 "Not primary-verified". Page header: "Data as of Oct 30, 2026".
SAMPLE = dict(
    stat="36",
    label="PUBLIC CONTRACT ENTRIES",
    sub="33 of 36 verified against the county's own agenda, minutes or board document.",
    source="defensestackhq.com/county-prices, from county agendas, minutes and board documents",
    checked="Nov 13, 2026, 9:06 AM MT",
)


def _shrink_text(d, text, size, weight, max_w, min_size=28):
    ft = f(size, weight)
    while d.textlength(text, font=ft) > max_w and size > min_size:
        size -= 2
        ft = f(size, weight)
    return ft, size


def _source_lines(d, source, checked, width, sz=24):
    sf = f(sz, 500)
    text = f"Source: {source} (checked {checked})."
    return wrap(d, text, sf, width), sf


def _footer(d, M, W, H, url, url_sz, source, checked, src_sz):
    fy = H - int(url_sz * 2.55)
    sl, sf = _source_lines(d, source, checked, W - 2 * M, src_sz)
    top = fy - 16 - len(sl) * int(sf.size * 1.3)
    y = top
    for ln in sl:
        assert d.textlength(ln, font=sf) <= W - 2 * M + 0.5, ln
        d.text((M, y), ln, font=sf, fill=SOFT)
        y += int(sf.size * 1.3)
    d.rectangle((M, fy, W - M, fy + 4), fill=RED)
    uf = f(url_sz, 850)
    while d.textlength(url, font=uf) > W - 2 * M and url_sz > 18:
        url_sz -= 1
        uf = f(url_sz, 850)
    d.text((M, fy + 18), url, font=uf, fill=WH)
    return top


def _draw_header(im, d, W, M, y0, lw, badge, wide=False):
    if wide:
        lg = logo.resize((lw, int(lw * 0.3)), Image.LANCZOS)
        im.paste(lg, (M - 18, y0))
        if badge:
            bf = f(20, 800)
            tw = d.textlength(badge, font=bf) + 32
            th = bf.size + 18
            tx, ty = W - M - tw, y0 + lg.size[1] // 2 - th // 2
            d.rounded_rectangle((tx, ty, tx + tw, ty + th), 8, outline=RED, width=3)
            d.text((tx + tw / 2, ty + th / 2), badge, font=bf, fill=WH, anchor="mm")
            # wordmark must not collide with the badge
            assert M - 18 + lg.size[0] < tx - 12, (lg.size[0], tx)
        return y0 + lg.size[1]
    return header(im, d, W, M, y0, lw, badge=badge)


def _bbox(d, text, ft):
    b = d.textbbox((0, 0), text, font=ft)
    return b[2] - b[0], b[3] - b[1]


def render(stat, label, source, checked, fmt, out, sub="", url=DEFAULT_URL, badge=DEFAULT_BADGE):
    if fmt not in FORMATS:
        raise SystemExit(f"Unknown format {fmt}. Choose from: {', '.join(FORMATS)}")
    W, H = FORMATS[fmt]
    wide = fmt == "1200x627"
    square = fmt == "1080x1080"
    M = 56 if wide else 70
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)

    if wide:
        y = _draw_header(im, d, W, M, 16, 300, badge, wide=True) + 16
        url_sz, src_sz, pad = 30, 20, 24
        num_start, lab_sz, sub_sz = 180, 30, 22
    elif square:
        y = _draw_header(im, d, W, M, 28, 320, badge) + 24
        url_sz, src_sz, pad = 34, 22, 32
        num_start, lab_sz, sub_sz = 320, 34, 28
    else:
        y = _draw_header(im, d, W, M, 40, 360, badge) + 36
        url_sz, src_sz, pad = 36, 24, 36
        num_start, lab_sz, sub_sz = 400, 36, 30

    foot_top = _footer(d, M, W, H, url, url_sz, source, checked, src_sz)
    area_bottom = foot_top - (12 if wide else 18)
    assert area_bottom > y + 80, (y, area_bottom, fmt)
    inner_w = W - 2 * M - 2 * pad

    if wide:
        # Content-sized card: number on the left, label + sub on the right.
        nf, nsz = _shrink_text(d, stat, num_start, 850, int(inner_w * 0.38), min_size=56)
        num_w, num_h = _bbox(d, stat, nf)
        copy_w = inner_w - num_w - 28
        assert copy_w >= 260, (copy_w, fmt, nsz)
        lf, _ = _shrink_text(d, label, lab_sz, 850, copy_w, min_size=18)
        lab_lines = wrap(d, label, lf, copy_w)
        sf = f(sub_sz, 500)
        sub_lines = wrap(d, sub, sf, copy_w) if sub else []
        copy_h = (
            len(lab_lines) * int(lf.size * 1.2)
            + (8 + len(sub_lines) * int(sf.size * 1.3) if sub_lines else 0)
        )
        content_h = max(num_h, copy_h)
        ch = content_h + 2 * pad
        assert y + ch <= area_bottom, (y, ch, area_bottom, fmt)
        # Vertically center the card in the open area under the header.
        cy0 = y + max(0, (area_bottom - y - ch) / 2)
        cy1 = cy0 + ch
        d.rounded_rectangle((M, cy0, W - M, cy1), 12, fill=CARD)
        num_x = M + pad
        # Optical vertical center using the glyph bbox, not the em box.
        dummy_y = 0
        b = d.textbbox((num_x, dummy_y), stat, font=nf)
        # shift so bbox is centered
        num_y = cy0 + (ch - num_h) / 2 - b[1]
        d.text((num_x, num_y), stat, font=nf, fill=RED2)
        copy_x = num_x + num_w + 28
        ty = cy0 + (ch - copy_h) / 2
        for ln in lab_lines:
            assert d.textlength(ln, font=lf) <= copy_w + 0.5, ln
            d.text((copy_x, ty), ln, font=lf, fill=MU)
            ty += int(lf.size * 1.2)
        if sub_lines:
            ty += 8
            for ln in sub_lines:
                assert d.textlength(ln, font=sf) <= copy_w + 0.5, ln
                d.text((copy_x, ty), ln, font=sf, fill=DK)
                ty += int(sf.size * 1.3)
        assert ty <= cy1 - pad + 4, (ty, cy1, fmt)
        assert num_x + num_w < copy_x - 8
    else:
        # Stacked: muted label, huge number, optional sub. Card fills the area;
        # the number is sized to dominate it.
        lf, _ = _shrink_text(d, label, lab_sz, 800, inner_w, min_size=20)
        lab_lines = wrap(d, label, lf, inner_w)
        sf = f(sub_sz, 500)
        sub_lines = wrap(d, sub, sf, inner_w) if sub else []
        label_h = len(lab_lines) * int(lf.size * 1.25)
        sub_h = (16 + len(sub_lines) * int(sf.size * 1.3)) if sub_lines else 0
        card_h = area_bottom - y
        num_budget_h = card_h - 2 * pad - label_h - 16 - sub_h
        nsz = min(num_start, int(num_budget_h))
        # Width cap first, then shrink until the glyph height fits the budget.
        nf, nsz = _shrink_text(d, stat, nsz, 850, inner_w, min_size=48)
        num_w, num_h = _bbox(d, stat, nf)
        while num_h > num_budget_h and nsz > 48:
            nsz -= 4
            nf = f(nsz, 850)
            num_w, num_h = _bbox(d, stat, nf)
        d.rounded_rectangle((M, y, W - M, area_bottom), 12, fill=CARD)
        stack_h = label_h + 16 + num_h + sub_h
        # Center the stack in the card.
        ty = y + pad + max(0, (card_h - 2 * pad - stack_h) / 2)
        for ln in lab_lines:
            assert d.textlength(ln, font=lf) <= inner_w + 0.5, ln
            d.text((M + pad, ty), ln, font=lf, fill=MU)
            ty += int(lf.size * 1.25)
        ty += 16
        b = d.textbbox((M + pad, 0), stat, font=nf)
        d.text((M + pad, ty - b[1]), stat, font=nf, fill=RED2)
        assert num_w <= inner_w + 0.5, (stat, num_w, inner_w)
        ty += num_h
        if sub_lines:
            ty += 16
            for ln in sub_lines:
                assert d.textlength(ln, font=sf) <= inner_w + 0.5, ln
                d.text((M + pad, ty), ln, font=sf, fill=DK)
                ty += int(sf.size * 1.3)
        assert ty <= area_bottom - pad + 4, (ty, area_bottom, fmt)

    dest = out
    im.save(dest)
    phone = os.path.join(os.path.dirname(os.path.abspath(dest)) or ".", "phone_" + os.path.basename(dest))
    im.resize((360, int(360 * H / W)), Image.LANCZOS).save(phone)
    return dest


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    os.chdir(here)
    ap = argparse.ArgumentParser(description="DefenseStack single-stat card")
    ap.add_argument("--stat", help="The big number or stat, e.g. 36 or $372,680")
    ap.add_argument("--label", help="Short label under or beside the stat")
    ap.add_argument("--source", help="Source line, without the 'Source:' prefix")
    ap.add_argument("--checked", help="Date-checked line, e.g. 'Nov 13, 2026, 9:06 AM MT'")
    ap.add_argument("--sub", default="", help="Optional supporting line under the stat")
    ap.add_argument("--format", dest="fmt", help="1080x1350, 1080x1080, 1200x627, or all")
    ap.add_argument("--out", help="Output PNG path (single format only)")
    ap.add_argument("--url", default=DEFAULT_URL, help="Footer URL, default county-prices")
    ap.add_argument("--badge", default=DEFAULT_BADGE, help="Header badge text")
    ap.add_argument("--sample", action="store_true", help="Render the live-tracker sample in all formats")
    args = ap.parse_args()

    if args.sample:
        kw = dict(SAMPLE)
        kw.update(url=args.url, badge=args.badge)
        outs = []
        for fmt in FORMATS:
            out = os.path.join(here, f"sample-stat-{fmt}.png")
            outs.append(render(fmt=fmt, out=out, **kw))
        print("wrote", ", ".join(outs))
        return

    missing = [k for k in ("stat", "label", "source", "checked", "fmt") if not getattr(args, k if k != "fmt" else "fmt")]
    # argparse dest for format is fmt
    if not args.stat or not args.label or not args.source or not args.checked or not args.fmt:
        ap.print_help()
        raise SystemExit("\nNeed --stat, --label, --source, --checked, and --format (or pass --sample).")

    if args.fmt == "all":
        if args.out:
            raise SystemExit("--out cannot be used with --format all; omit it or pick one format.")
        outs = []
        for fmt in FORMATS:
            out = os.path.join(here, f"stat-{fmt}.png")
            outs.append(render(args.stat, args.label, args.source, args.checked, fmt, out, args.sub, args.url, args.badge))
        print("wrote", ", ".join(outs))
        return

    out = args.out or os.path.join(here, f"stat-{args.fmt}.png")
    print("wrote", render(args.stat, args.label, args.source, args.checked, args.fmt, out, args.sub, args.url, args.badge))


if __name__ == "__main__":
    main()
