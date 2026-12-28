#!/usr/bin/env python3
"""Fill Utah Courts Form 1025XX (Affidavit and Summons (Small Claims))
for Kelly Ferguson's Marketplace robe dispute (updated Dec 1, 2026).
Official source: https://legacy.utcourts.gov/howto/smallclaims/docs/01_Affidavit_and_Summons.pdf
Revised May 13, 2024. Kelly's address, phone, email, and signature are left blank for her to complete. Do not invent those personal facts.
"""

from pathlib import Path

import pymupdf

SRC = Path("/workspace/marketplace_robe/small_claims/01_Affidavit_and_Summons_OFFICIAL_BLANK.pdf")
OUT_DIR = Path("/workspace/marketplace_robe/small_claims")
OUT_PDF = OUT_DIR / "Utah_Small_Claims_Affidavit_and_Summons_Filled.pdf"

SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
SERIF_B = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
SANS_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

# Dark navy so filled-in sample text is distinct from the printed form
INK = (0.08, 0.18, 0.38)
INK_NOTE = (0.35, 0.20, 0.08)  # muted brown for instructional notes
WATERMARK = (0.82, 0.15, 0.15)  # light red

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
    """Insert a single line. If max_width is set and text is too wide, shrink font slightly."""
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


def mark_checkbox(page, bracket_x0, bracket_y0, bracket_x1, bracket_y1):
    """Draw a bold X inside a printed '[ ]' box."""
    cy = (bracket_y0 + bracket_y1) / 2
    # Tight X inside the printed "[ ]" brackets
    x0, x1 = bracket_x0 + 3.0, bracket_x1 - 2.0
    y0, y1 = cy - 3.2, cy + 3.2
    shape = page.new_shape()
    shape.draw_line((x0, y0), (x1, y1))
    shape.draw_line((x0, y1), (x1, y0))
    shape.finish(color=INK, width=1.05)
    shape.commit()


def add_watermark(page):
    # Light diagonal watermark, under the filled text visually but
    # drawn on top at low opacity so the original form stays official.
    rect = page.rect
    # Use a text watermark via insert_textbox on a rotated overlay.
    # pymupdf: insert_text with morph / overlay
    cx, cy = rect.width / 2, rect.height / 2
    text = "SAMPLE  –  FOR REFERENCE"
    fontsize = 30
    # Measure and center, then rotate 35 degrees about center
    tw = pymupdf.get_text_length(text, fontname="hebo", fontsize=fontsize)
    # Use a transparent-ish color by drawing with fill opacity via Optional Content
    # Simpler: insert as a text writer with color + morph matrix
    point = pymupdf.Point(cx, cy)
    mat = pymupdf.Matrix(1, 0, 0, 1, 0, 0)
    # Rotate around center
    rot = pymupdf.Matrix(32)
    # We'll use a stamp annotation-like approach: write to a temporary display list
    # Easier: page.insert_text with morph=(center, rotation matrix)
    page.insert_font(fontname="wm", fontfile=SANS_B)
    # Position so rotated text is centered: start left of center
    start = pymupdf.Point(cx - tw / 2, cy + fontsize / 3)
    page.insert_text(
        start,
        text,
        fontname="wm",
        fontfile=SANS_B,
        fontsize=fontsize,
        color=WATERMARK,
        fill_opacity=0.16,
        morph=(pymupdf.Point(cx, cy), rot),
    )


def fill():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    doc = pymupdf.open(SRC)
    assert doc.page_count == 4

    # ----------------- PAGE 1 -----------------
    p = doc[0]
    # Contact block: labels sit just under the write-in lines.
    # Write on the line, starting at the left margin, baseline ~3 pts above the rule.
    insert_text(p, "Kelly Ferguson", 72, 123.2, 11, SERIF)
    insert_text(p, "[Your address]", 72, 150.9, 10, SERIF)
    insert_text(p, "[Your city, state, ZIP]", 72, 178.6, 10, SERIF)
    insert_text(p, "[Your phone]", 72, 206.2, 10, SERIF)
    insert_text(p, "[Your email]", 72, 233.9, 10, SERIF)

    # I am the [x] Plaintiff
    # [ ] Plaintiff is at x=126.0-137.0 (brackets), y=251.5-265.1
    mark_checkbox(p, 126.0, 251.5, 137.0, 265.1)

    # Judicial District / County
    insert_text(p, "Fourth", 172.0, 332.0, 11, SERIF, max_width=56)
    insert_text(p, "Utah", 340.0, 332.0, 11, SERIF, max_width=80)

    # Court Address
    insert_text(
        p,
        "Lindon City Justice Court — 100 N State St, Lindon, UT 84042",
        168.0,
        357.5,
        9,
        SERIF,
        max_width=355,
    )

    # Caption: names sit on the underscore lines above the role labels
    insert_text(p, "Kelly Ferguson", 74, 401.0, 11, SERIF, max_width=240)
    insert_text(
        p,
        "Devrie Wootton-Kodel",
        74,
        452.0,
        11,
        SERIF,
        max_width=242,
    )
    # Second defendant line left blank (one defendant)

    # Amounts: write after the $ on each underline (lines at 571.3, 593.4, 615.5, 639.0, 661.1)
    # $ glyph ends at x=264.1; start a little to the right
    insert_text(p, "61.06", 270, 569.5, 10, SERIF_B, max_width=85)
    insert_text(p, "60.00", 270, 591.5, 9, SERIF, max_width=85)
    # Service fee left blank for the actual cost after service
    # Attorney fees: leave blank (not claimed on this sample)
    insert_text(p, "121.06 +", 270, 659.2, 10, SERIF_B, max_width=85)


    # ----------------- PAGE 2 -----------------
    p = doc[1]
    # Events date on the underline: x=244.2-411.0, text y=106.8-123.2
    insert_text(p, "November 19, 2026", 252, 120.5, 10, SERIF, max_width=150)

    # Facts on the 8 ruled lines
    fact_baselines = [143.0, 161.5, 180.0, 198.4, 217.0, 235.5, 254.0, 272.5]
    fact_width = 545.4 - 74
    fact_size = 7.6
    lines = wrap_text(CLAIM_FACTS, SERIF, fact_size, fact_width)
    # If it doesn't fit, shrink slightly
    if len(lines) > len(fact_baselines):
        fact_size = 7.15
        lines = wrap_text(CLAIM_FACTS, SERIF, fact_size, fact_width)
    p.insert_font(fontname="facts", fontfile=SERIF)
    for i, line in enumerate(lines):
        if i >= len(fact_baselines):
            break
        p.insert_text(
            (74, fact_baselines[i]),
            line,
            fontname="facts",
            fontfile=SERIF,
            fontsize=fact_size,
            color=INK,
        )

    # Item 3: seller lives in Utah County; file in that city's (or county) justice court.
    # 3 first option: [ ] at x=108.0-124.7, y=288.4-304.7
    mark_checkbox(p, 108.0, 288.4, 124.7, 304.7)
    venue_note = (
        "SAMPLE: Check the box that applies after you confirm venue — "
        "where the seller lives, or where the deal was made."
    )
    vn_lines = wrap_text(venue_note, SANS, 6.3, 390)
    p.insert_font(fontname="vnote", fontfile=SANS)
    vy = 319.8  # just after the two item-3 options, before item 4 (328)
    # There's only a tight gap (~9-10 pts) between item 3 second line (318.5) and item 4 (328).
    # Put the note to the right of item 3? Item 3 text ends around x=444. Better: skip
    # a squeezed note and rely on the report. Or place a one-line note in the right margin.
    # I'll put a short note at the end of the facts block if there's leftover line space,
    # otherwise a tiny note under item 3 is too tight. Skip cramped note on the form.

    # Items 4 and 5: these are true for this dispute (private seller; her own claim)
    # 4: [ ] at x=108.0-124.7, y=328.0-344.3
    mark_checkbox(p, 108.0, 328.0, 124.7, 344.3)
    # 5: [ ] at x=108.0-124.7, y=367.6-383.9
    mark_checkbox(p, 108.0, 367.6, 124.7, 383.9)
    # Item 6 (Cache County district court) left unchecked

    # Signed at / Date / Signature: left blank for her to complete
    # Printed Name
    insert_text(p, "Kelly Ferguson", 332, 567.5, 10, SERIF, max_width=200)


    # ----------------- PAGE 3 (Summons) -----------------
    p = doc[2]
    # Defendant name/address: write ABOVE the first rule (line at y=179.9)
    # Space between "To:" (y=163.3) and the rule is tight; use 8.5-9pt
    insert_text(
        p,
        "Devrie Wootton-Kodel",
        72,
        176.5,
        11,
        SERIF,
        max_width=430,
    )
    # Address in the first defendant block, below the rule / beside the label
    # First rule 179.9, second rule 216.4; label occupies left side 179.4-193
    insert_text(
        p,
        "162 N 500 E, Lindon, UT 84042",
        90,
        204.0,
        8.5,
        SERIF,
        max_width=400,
    )

    # Courthouse address on the long underscore (y=395.8-409.4)
    insert_text(
        p,
        "Lindon City Justice Court — 100 N State St, Lindon, UT 84042",
        72,
        407.0,
        9,
        SERIF,
        max_width=450,
    )
    # Date, time, room, judge left blank (the court fills the hearing info)


    # ----------------- PAGE 4 (instructions + clerk signature) -----------------
    p = doc[3]
    # Nothing for Kelly to fill; clerk date/signature stay blank

    # Save
    doc.save(OUT_PDF, deflate=True, garbage=3)
    doc.close()
    print(f"Wrote {OUT_PDF}")


if __name__ == "__main__":
    fill()
