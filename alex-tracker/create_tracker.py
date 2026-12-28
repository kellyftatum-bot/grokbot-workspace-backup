#!/usr/bin/env python3
"""Alex's Weekly Behavior & Responsibility Tracker — printable PDF + DOCX."""

from reportlab.lib.pagesizes import letter, landscape
from reportlab.lib.units import inch
from reportlab.pdfgen import canvas
from reportlab.lib.colors import black, HexColor, white

from docx import Document
from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ROW_HEIGHT_RULE
from docx.oxml.ns import nsdecls
from docx.oxml import parse_xml

PDF_PATH = "/workspace/Alex_Weekly_Behavior_Responsibility_Tracker.pdf"
DOCX_PATH = "/workspace/Alex_Weekly_Behavior_Responsibility_Tracker.docx"

PAGE = landscape(letter)  # 792 x 612
W, H = PAGE

LIGHT = HexColor("#F2F2F2")
MED = HexColor("#D9D9D9")
LINE = HexColor("#333333")
GUIDE = HexColor("#B0B0B0")
ALT = HexColor("#F7F7F7")

DAILY_ROWS = [
    "Brush teeth every day",
    "Wash face every day",
    "Shower every night",
    "Daily chores completed",
    "Wash hands before eating",
    "Wash hands after using the bathroom",
    "Follow reasonable directions the first time; respond respectfully",
    "Pick up room before bed",
    "Bring home school materials / papers",
    "Out of bed when school alarm goes off (not only awake)",
    "TV off by 8:30 p.m. Sun–Thu / 10:30 p.m. Fri–Sat (N/A while grounded)",
    "Pick up after yourself — bathroom",
    "Pick up after yourself — living room",
    "On time to class (school days; — weekends)",
    "No detention (school days; — weekends)",
]

DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]


def wrap_label(c, text, x, y_center, max_width, font="Helvetica", size=7.2):
    """Draw up to 2 lines of text centered vertically in the row."""
    c.setFont(font, size)
    if c.stringWidth(text, font, size) <= max_width:
        c.drawString(x, y_center - 2.2, text)
        return
    # prefer split at punctuation / conjunction
    words = text.split(" ")
    line1, line2 = "", ""
    for w in words:
        trial = (line1 + " " + w).strip()
        if c.stringWidth(trial, font, size) <= max_width:
            line1 = trial
        else:
            line2 = (line2 + " " + w).strip()
    if not line2:
        # hard split
        approx = max(20, int(len(text) * max_width / c.stringWidth(text, font, size)))
        split = text.rfind(" ", 0, approx)
        if split < 12:
            split = approx
        line1, line2 = text[:split].rstrip(), text[split:].lstrip()
    # shrink if line2 still too long
    size2 = size
    while line2 and c.stringWidth(line2, font, size2) > max_width and size2 > 5.8:
        size2 -= 0.2
    c.setFont(font, size)
    c.drawString(x, y_center + 3.2, line1)
    c.setFont(font, size2)
    c.drawString(x, y_center - 6.2, line2)


def draw_header(c, y_top):
    c.setFillColor(black)
    c.setFont("Helvetica-Bold", 16)
    c.drawCentredString(W / 2, y_top, "Alex’s Weekly Behavior & Responsibility Tracker")
    c.setFont("Helvetica", 9)
    c.drawCentredString(
        W / 2,
        y_top - 15,
        "Blank weekly template — fill by hand. Mark each day. Review together at week’s end.",
    )
    left = 0.45 * inch
    c.setFont("Helvetica", 10)
    c.drawString(left, y_top - 32, "Week of: _______________  to  _______________")
    c.drawString(W - 3.55 * inch, y_top - 32, "Filled by: ________________")
    return y_top - 44


def draw_key(c, y):
    left = 0.45 * inch
    right = W - 0.45 * inch
    box_h = 36
    c.setStrokeColor(LINE)
    c.setLineWidth(0.8)
    c.setFillColor(LIGHT)
    c.rect(left, y - box_h, right - left, box_h, fill=1, stroke=1)
    c.setFillColor(black)
    c.setFont("Helvetica-Bold", 8)
    c.drawString(left + 8, y - 11, "Marking key (use these only):")
    c.setFont("Helvetica", 7.4)
    c.drawString(
        left + 8,
        y - 22,
        "  ✓  = Met / completed as expected     "
        "P  = Partial / needed support     "
        "—  = Not applicable today     "
        "?  = Unknown / not observed",
    )
    c.drawString(
        left + 8,
        y - 32,
        "School-only items (class on time, detention, bring-home materials, school alarm): use — on weekends and non-school days.  "
        "TV row: use — while screen grounding is still in effect.",
    )
    return y - box_h - 7


def draw_grid(c, y_top):
    left = 0.4 * inch
    right = W - 0.4 * inch
    total_w = right - left
    label_w = 3.6 * inch
    day_w = (total_w - label_w) / 7
    n_rows = len(DAILY_ROWS)
    avail = y_top - 0.42 * inch
    header_h = 24
    row_h = min(23.5, (avail - header_h) / n_rows)
    table_h = header_h + n_rows * row_h
    y0 = y_top - table_h

    # Header
    c.setFillColor(MED)
    c.rect(left, y_top - header_h, total_w, header_h, fill=1, stroke=0)
    c.setFillColor(black)
    c.setFont("Helvetica-Bold", 8.5)
    c.drawString(left + 5, y_top - 15, "Expectation")
    for i, day in enumerate(DAYS):
        x = left + label_w + i * day_w
        c.setFont("Helvetica-Bold", 8.5)
        c.drawCentredString(x + day_w / 2, y_top - 10, day)
        c.setFont("Helvetica", 6.5)
        c.drawCentredString(x + day_w / 2, y_top - 20, "date ___/___")

    c.setStrokeColor(LINE)
    c.setLineWidth(0.85)
    c.rect(left, y0, total_w, table_h, fill=0, stroke=1)
    c.line(left + label_w, y0, left + label_w, y_top)
    for i in range(1, 7):
        x = left + label_w + i * day_w
        c.line(x, y0, x, y_top)
    c.line(left, y_top - header_h, right, y_top - header_h)

    for r, label in enumerate(DAILY_ROWS):
        y_top_row = y_top - header_h - r * row_h
        y_bot = y_top_row - row_h
        c.setStrokeColor(LINE)
        c.setLineWidth(0.65)
        c.line(left, y_bot, right, y_bot)
        if r % 2 == 1:
            c.setFillColor(ALT)
            c.rect(left + 0.4, y_bot + 0.4, label_w - 0.8, row_h - 0.8, fill=1, stroke=0)
        c.setFillColor(black)
        wrap_label(c, label, left + 5, y_bot + row_h / 2, label_w - 12, size=7.3)

        for i in range(7):
            x = left + label_w + i * day_w
            s = 10
            cx = x + day_w / 2 - s / 2
            cy = y_bot + row_h / 2 - s / 2
            c.setStrokeColor(GUIDE)
            c.setLineWidth(0.45)
            c.rect(cx, cy, s, s, fill=0, stroke=1)

    c.setFont("Helvetica-Oblique", 7)
    c.setFillColor(black)
    c.drawString(
        left,
        y0 - 12,
        "Tip: Mark each day the same evening when possible. Use — when the expectation does not apply that day. No automatic scores or pass/fail totals.",
    )
    return y0 - 18


def draw_page1(c):
    c.setTitle("Alex’s Weekly Behavior & Responsibility Tracker")
    c.setAuthor("Kelly Ferguson")
    y = H - 0.38 * inch
    y = draw_header(c, y)
    y = draw_key(c, y)
    draw_grid(c, y)
    c.setFont("Helvetica", 7)
    c.drawRightString(W - 0.4 * inch, 0.26 * inch, "Page 1 of 2 — Daily check-ins")
    c.showPage()


def draw_page2(c):
    left = 0.45 * inch
    right = W - 0.45 * inch
    avail_w = right - left
    y = H - 0.4 * inch

    c.setFillColor(black)
    c.setFont("Helvetica-Bold", 14)
    c.drawCentredString(W / 2, y, "Alex’s Weekly Behavior & Responsibility Tracker — Week Review")
    y -= 16
    c.setFont("Helvetica", 9)
    c.drawCentredString(W / 2, y, "Week of: _______________  to  _______________")
    y -= 20

    # Weekly chores
    c.setFont("Helvetica-Bold", 10)
    c.drawString(left, y, "Weekly chores (separate from daily chores)")
    y -= 4
    box_h = 50
    c.setStrokeColor(LINE)
    c.setLineWidth(0.8)
    c.setFillColor(LIGHT)
    c.rect(left, y - box_h, avail_w, box_h, fill=1, stroke=1)
    c.setFillColor(black)
    c.setFont("Helvetica", 8)
    c.drawString(left + 8, y - 13, "List this week’s chores: ________________________________________________________________________________")
    c.drawString(left + 8, y - 28, "Completed?  [ ] Yes    [ ] Partial / needed support    [ ] Not yet     Notes: _______________________________")
    c.drawString(left + 8, y - 42, "Parent / helper initials: ________      Date checked: ________")
    y -= box_h + 14

    # Grades
    c.setFont("Helvetica-Bold", 10)
    c.drawString(left, y, "Bring up grades — weekly check (not a daily pass/fail)")
    y -= 11
    c.setFont("Helvetica", 7.4)
    c.drawString(
        left,
        y,
        "Compare prior week to current marks. Focus on effort, missing work brought home, and next small action. Leave subjects blank — reuse this sheet each week.",
    )
    y -= 7

    subjects = 6
    col_w = [1.9 * inch, 1.05 * inch, 1.05 * inch, 0]
    col_w[3] = avail_w - sum(col_w[:3])
    headers = ["Subject (blank)", "Prior grade", "Current grade", "Effort / support / next action"]
    row_h = 18
    header_h = 16
    table_h = header_h + subjects * row_h

    c.setFillColor(MED)
    c.rect(left, y - header_h, avail_w, header_h, fill=1, stroke=0)
    c.setFillColor(black)
    c.setFont("Helvetica-Bold", 8)
    x = left
    for i, htxt in enumerate(headers):
        c.drawString(x + 4, y - 11, htxt)
        x += col_w[i]

    c.setStrokeColor(LINE)
    c.setLineWidth(0.7)
    c.rect(left, y - table_h, avail_w, table_h, fill=0, stroke=1)
    x = left
    for i in range(len(col_w) - 1):
        x += col_w[i]
        c.line(x, y - table_h, x, y)
    c.line(left, y - header_h, right, y - header_h)
    for r in range(1, subjects + 1):
        yy = y - header_h - r * row_h
        c.line(left, yy, right, yy)
        if r % 2 == 0:
            c.setFillColor(ALT)
            c.rect(left + 0.4, yy + 0.4, avail_w - 0.8, row_h - 0.8, fill=1, stroke=0)
            c.setStrokeColor(LINE)
    y -= table_h + 12

    c.setFillColor(black)
    c.setFont("Helvetica", 8)
    c.drawString(
        left,
        y,
        "Overall this week (circle one):   Improving     Holding steady     Needs more support"
        "          What helped: _________________________________",
    )
    y -= 16

    # Notes — three clear writing blocks
    c.setFont("Helvetica-Bold", 10)
    c.drawString(left, y, "Notes, successes, and what helped")
    y -= 5

    blocks = [
        ("Wins this week:", 52),
        ("Hardest moments / where support helped:", 58),
        ("Plan for next week (1–2 small goals):", 52),
    ]
    for title, bh in blocks:
        c.setStrokeColor(LINE)
        c.setLineWidth(0.7)
        c.setFillColor(white)
        c.rect(left, y - bh, avail_w, bh, fill=1, stroke=1)
        c.setFillColor(black)
        c.setFont("Helvetica-Bold", 8)
        c.drawString(left + 6, y - 11, title)
        c.setStrokeColor(HexColor("#CCCCCC"))
        c.setLineWidth(0.4)
        ly = y - 24
        while ly > y - bh + 6:
            c.line(left + 6, ly, right - 6, ly)
            ly -= 14
        y -= bh + 6

    c.setFillColor(black)
    c.setFont("Helvetica", 7)
    c.drawString(
        left,
        0.4 * inch,
        "Reminder: This tracker is for home use. No automatic punishment totals. Screens return only when Mom says so, based on grades and responsibilities.",
    )
    c.drawRightString(W - 0.4 * inch, 0.26 * inch, "Page 2 of 2 — Weekly review")
    c.showPage()


def build_pdf():
    c = canvas.Canvas(PDF_PATH, pagesize=PAGE)
    draw_page1(c)
    draw_page2(c)
    c.save()
    print("Wrote", PDF_PATH)


def set_cell_shading(cell, hex_color):
    tc = cell._tc.get_or_add_tcPr()
    tc.append(parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>'))


def set_cell_borders(cell):
    tc = cell._tc.get_or_add_tcPr()
    tc.append(
        parse_xml(
            f'<w:tcBorders {nsdecls("w")}>'
            '<w:top w:val="single" w:sz="4" w:color="333333"/>'
            '<w:left w:val="single" w:sz="4" w:color="333333"/>'
            '<w:bottom w:val="single" w:sz="4" w:color="333333"/>'
            '<w:right w:val="single" w:sz="4" w:color="333333"/>'
            "</w:tcBorders>"
        )
    )


def clear_cell_para(cell):
    p = cell.paragraphs[0]
    p.clear()
    return p


def add_run(p, text, bold=False, size=9):
    r = p.add_run(text)
    r.bold = bold
    r.font.size = Pt(size)
    r.font.name = "Calibri"
    return r


def build_docx():
    doc = Document()
    section = doc.sections[0]
    section.page_width = Inches(11)
    section.page_height = Inches(8.5)
    section.left_margin = Inches(0.45)
    section.right_margin = Inches(0.45)
    section.top_margin = Inches(0.4)
    section.bottom_margin = Inches(0.35)

    title = doc.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    add_run(title, "Alex’s Weekly Behavior & Responsibility Tracker", bold=True, size=16)
    title.paragraph_format.space_after = Pt(2)

    sub = doc.add_paragraph()
    sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    add_run(
        sub,
        "Blank weekly template — fill by hand. Mark each day. Review together at week’s end.",
        size=9,
    )
    sub.paragraph_format.space_after = Pt(4)

    meta = doc.add_paragraph()
    add_run(meta, "Week of: _______________  to  _______________          Filled by: ________________", size=10)
    meta.paragraph_format.space_after = Pt(6)

    key = doc.add_paragraph()
    add_run(key, "Marking key: ", bold=True, size=8)
    add_run(
        key,
        "✓ = Met / completed as expected   |   P = Partial / needed support   |   — = Not applicable today   |   ? = Unknown / not observed.  "
        "School-only items: use — on weekends and non-school days.  TV row: use — while screen grounding is still in effect.",
        size=8,
    )
    key.paragraph_format.space_after = Pt(6)

    table = doc.add_table(rows=1 + len(DAILY_ROWS), cols=8)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False

    headers = ["Expectation"] + DAYS
    for i, h in enumerate(headers):
        cell = table.rows[0].cells[i]
        p = clear_cell_para(cell)
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER if i > 0 else WD_ALIGN_PARAGRAPH.LEFT
        if i == 0:
            add_run(p, h, bold=True, size=8)
        else:
            add_run(p, h + "\ndate ___/___", bold=True, size=8)
        set_cell_shading(cell, "D9D9D9")
        set_cell_borders(cell)

    for r, label in enumerate(DAILY_ROWS):
        row = table.rows[r + 1]
        row.height = Inches(0.34)
        row.height_rule = WD_ROW_HEIGHT_RULE.AT_LEAST
        cell0 = row.cells[0]
        p = clear_cell_para(cell0)
        add_run(p, label, size=8)
        set_cell_borders(cell0)
        if r % 2 == 1:
            set_cell_shading(cell0, "F7F7F7")
        for i in range(1, 8):
            cell = row.cells[i]
            p = clear_cell_para(cell)
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            add_run(p, "☐", size=12)
            set_cell_borders(cell)

    widths = [Inches(3.5)] + [Inches(0.93)] * 7
    for row in table.rows:
        for i, cell in enumerate(row.cells):
            cell.width = widths[i]

    tip = doc.add_paragraph()
    add_run(
        tip,
        "Tip: Mark each day the same evening when possible. Use — when the expectation does not apply that day. No automatic scores or pass/fail totals.",
        size=8,
    )
    tip.paragraph_format.space_before = Pt(4)
    tip.paragraph_format.space_after = Pt(8)

    doc.add_page_break()

    t2 = doc.add_paragraph()
    t2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    add_run(t2, "Alex’s Weekly Behavior & Responsibility Tracker — Week Review", bold=True, size=14)

    meta2 = doc.add_paragraph()
    meta2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    add_run(meta2, "Week of: _______________  to  _______________", size=9)

    h = doc.add_paragraph()
    add_run(h, "Weekly chores (separate from daily chores)", bold=True, size=11)
    h.paragraph_format.space_after = Pt(2)

    chores = doc.add_paragraph()
    add_run(
        chores,
        "List this week’s chores: _______________________________________________________________________________\n"
        "Completed?  [ ] Yes   [ ] Partial / needed support   [ ] Not yet   Notes: _________________________________\n"
        "Parent / helper initials: ________     Date checked: ________",
        size=9,
    )

    gh = doc.add_paragraph()
    add_run(gh, "Bring up grades — weekly check (not a daily pass/fail)", bold=True, size=11)
    gh.paragraph_format.space_before = Pt(8)
    note = doc.add_paragraph()
    add_run(
        note,
        "Compare prior week to current marks. Focus on effort, missing work brought home, and next small action. Leave subjects blank — reuse each week.",
        size=8,
    )

    gtable = doc.add_table(rows=7, cols=4)
    gheaders = ["Subject (blank)", "Prior grade", "Current grade", "Effort / support / next action"]
    gw = [Inches(2.0), Inches(1.15), Inches(1.15), Inches(5.5)]
    for i, htxt in enumerate(gheaders):
        cell = gtable.rows[0].cells[i]
        p = clear_cell_para(cell)
        add_run(p, htxt, bold=True, size=8)
        set_cell_shading(cell, "D9D9D9")
        set_cell_borders(cell)
        cell.width = gw[i]
    for r in range(1, 7):
        for i in range(4):
            cell = gtable.rows[r].cells[i]
            p = clear_cell_para(cell)
            add_run(p, " ", size=10)
            set_cell_borders(cell)
            cell.width = gw[i]
            gtable.rows[r].height = Inches(0.32)

    overall = doc.add_paragraph()
    add_run(
        overall,
        "Overall this week (circle one):  Improving   Holding steady   Needs more support     What helped: _______________________________",
        size=9,
    )
    overall.paragraph_format.space_before = Pt(8)

    nh = doc.add_paragraph()
    add_run(nh, "Notes, successes, and what helped", bold=True, size=11)
    for prompt in [
        "Wins this week:",
        "Hardest moments / where support helped:",
        "Plan for next week (1–2 small goals):",
    ]:
        p = doc.add_paragraph()
        add_run(p, prompt, bold=True, size=9)
        blank = doc.add_paragraph()
        add_run(
            blank,
            "_______________________________________________________________________________\n"
            "_______________________________________________________________________________",
            size=9,
        )

    rem = doc.add_paragraph()
    add_run(
        rem,
        "Reminder: This tracker is for home use. No automatic punishment totals. Screens return only when Mom says so, based on grades and responsibilities.",
        size=8,
    )
    rem.paragraph_format.space_before = Pt(8)

    doc.save(DOCX_PATH)
    print("Wrote", DOCX_PATH)


if __name__ == "__main__":
    build_pdf()
    build_docx()
