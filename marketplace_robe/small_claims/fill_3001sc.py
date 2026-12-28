#!/usr/bin/env python3
"""Fill Utah Courts Form 3001SC (current official title: Small Claims Affidavit)
for Kelly Ferguson's Marketplace robe dispute.
Official source: https://apps.utcourts.gov/aem-services/aem/forms/template/3001SC
Form page: https://www.utcourts.gov/en/forms/forms/court-forms/form-detail.detail.html?formNumber=3001SC
PDF generated Oct 17, 2026. Updated Dec 1, 2026. Kelly's address, phone, email, and signature are left blank for her. Do not invent those personal facts.
"""

from pathlib import Path

import pymupdf

SRC = Path("/workspace/marketplace_robe/small_claims/3001SC_OFFICIAL_BLANK.pdf")
OUT_DIR = Path("/workspace/marketplace_robe/small_claims")
OUT_PDF = OUT_DIR / "Utah_ODR_Small_Claims_3001SC_Filled.pdf"

SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
SERIF_B = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

INK = (0.08, 0.18, 0.38)

CLAIM_FACTS = (
    "Defendant posted a Pink Minky Bathrobe, size M/L, for $70 on August 15, 2026, "
    "in four Facebook groups. Plaintiff agreed to buy it, and Defendant agreed to sell "
    "it for $70. On November 19, 2026, Plaintiff confirmed she would pick it up that "
    "evening. Shortly after that confirmation, Defendant raised the price and stopped "
    "responding. On November 26, Defendant wrote that she was \"no longer selling this "
    "item\" to Plaintiff (repudiation, Utah Code § 70A-2-610). On November 27, Plaintiff "
    "bought a replacement in good faith from the maker, Minky Couture (order MC3362349; "
    "delivered November 30): $112.50 robe + $9.95 shipping + $8.61 tax = $131.06, minus "
    "the $70 contract price, for cover damages of $61.06 under § 70A-2-712 (the optional "
    "$2.98 return add-on is not claimed). As of December 1, 2026, Defendant still "
    "advertises the same robe at $70 in those four groups and at $80 on Marketplace. "
    "Plaintiff seeks $61.06, plus the $60 filing fee and actual service costs (§ 78A-8-107)."
)

FONTS = {}


def font_obj(path):
    if path not in FONTS:
        FONTS[path] = pymupdf.Font(fontfile=path)
    return FONTS[path]


def insert_text(page, text, x, baseline, fontsize=10, font=SERIF, color=INK, max_width=None):
    fo = font_obj(font)
    tw = fo.text_length(text, fontsize=fontsize)
    if max_width and tw > max_width:
        fontsize = fontsize * (max_width / tw)
        tw = max_width
    page.insert_font(fontname="fnt", fontfile=font)
    page.insert_text(
        (x, baseline),
        text,
        fontname="fnt",
        fontfile=font,
        fontsize=fontsize,
        color=color,
    )
    return tw, fontsize


def wrap_text(text, font, fontsize, max_width):
    fo = font_obj(font)
    words = text.split()
    lines, cur = [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        tw = fo.text_length(trial, fontsize=fontsize)
        if tw <= max_width:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def mark_checkbox(page, x0, y0, x1, y1):
    """Draw a tight X inside a printed checkbox rectangle."""
    pad = 1.3
    shape = page.new_shape()
    shape.draw_line((x0 + pad, y0 + pad), (x1 - pad, y1 - pad))
    shape.draw_line((x0 + pad, y1 - pad), (x1 - pad, y0 + pad))
    shape.finish(color=INK, width=1.05)
    shape.commit()


def fill():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    doc = pymupdf.open(SRC)
    assert doc.page_count == 2

    # ----------------- PAGE 1 -----------------
    p = doc[0]
    # Contact block: labels sit just under the write-in lines.
    insert_text(p, "Kelly Ferguson", 57.6, 116.5, 11, SERIF)
    insert_text(p, "[Your address]", 57.6, 147.8, 10, SERIF)
    insert_text(p, "[Your city, state, ZIP]", 57.6, 179.0, 10, SERIF)
    insert_text(p, "[Your phone]", 57.6, 213.3, 10, SERIF)
    insert_text(p, "[Your email]", 57.6, 244.6, 10, SERIF)

    # I am [x] Plaintiff or employee of plaintiff
    # box Rect(101.25, 261.3, 110.25, 273.3)
    mark_checkbox(p, 101.25, 261.3, 110.25, 273.3)

    # In the ________ Justice Court of Utah  (blank is between those phrases)
    # line y=318.1 x=140.4-382.8; surrounding text baseline ~314
    insert_text(p, "Lindon City", 148.0, 315.5, 10, SERIF, max_width=230)

    # Fourth Judicial District / Utah County
    # district blank line y=342.9 x=99.0-175.8; county x=288.0-471.6
    insert_text(p, "Fourth", 108.0, 340.0, 11, SERIF, max_width=62)
    insert_text(p, "Utah", 300.0, 340.0, 11, SERIF, max_width=160)

    # Court Address line y=366.2 x=181.2-518.4
    insert_text(
        p,
        "Lindon City Justice Court — 100 N State St, Lindon, UT 84042",
        185.0,
        364.0,
        8.5,
        SERIF,
        max_width=328,
    )

    # Caption: names on the underscore lines above the role labels
    insert_text(p, "Kelly Ferguson", 65.0, 411.5, 11, SERIF, max_width=225)
    insert_text(
        p,
        "Devrie Wootton-Kodel",
        65.0,
        472.2,
        11,
        SERIF,
        max_width=226,
    )

    # Amounts: after the $ on each underline
    # claim line y=636.3; filing y=678.4; service y=709.2; $ ends at 447.2
    insert_text(p, "61.06", 452.0, 634.3, 10, SERIF_B, max_width=98)
    insert_text(p, "60.00", 452.0, 676.4, 9, SERIF, max_width=98)
    # Service fee left blank for the actual cost after service

    # ----------------- PAGE 2 -----------------
    p = doc[1]
    # Total line y=130.8
    insert_text(p, "121.06 +", 452.0, 128.8, 10, SERIF_B, max_width=98)

    # Events date on the underline: y=200.7 x=239.9-440.5
    insert_text(p, "November 19, 2026", 250.0, 198.5, 10, SERIF, max_width=185)

    # Facts inside the box (top y=228.5, bottom y=373.2, x=99.0-554.4)
    fact_size = 8.2
    fact_width = 544.0 - 106.0
    lines = wrap_text(CLAIM_FACTS, SERIF, fact_size, fact_width)
    leading = 12.4
    y = 244.0
    p.insert_font(fontname="facts", fontfile=SERIF)
    for line in lines:
        if y > 368.0:
            break
        p.insert_text(
            (106.0, y),
            line,
            fontname="facts",
            fontfile=SERIF,
            fontsize=fact_size,
            color=INK,
        )
        y += leading

    # Item 3: defendant resides (seller lives in Utah County)
    # Rect(101.25, 414.17, 110.25, 426.17)
    mark_checkbox(p, 101.25, 414.17, 110.25, 426.17)
    # Item 4
    mark_checkbox(p, 101.25, 456.24, 110.25, 468.24)
    # Item 5
    mark_checkbox(p, 101.25, 498.30, 110.25, 510.30)
    # Item 6 (Cache County) left unchecked

    # Signed at / Date / Signature left blank
    # Printed Name line y=686.5 x=361.2-554.4
    insert_text(p, "Kelly Ferguson", 368.0, 684.5, 10, SERIF, max_width=180)

    doc.save(OUT_PDF, deflate=True, garbage=3)
    doc.close()
    print(f"Wrote {OUT_PDF}")


if __name__ == "__main__":
    fill()
