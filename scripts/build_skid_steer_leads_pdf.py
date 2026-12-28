import re
from collections import OrderedDict
from openpyxl import load_workbook
from reportlab.lib.pagesizes import letter, landscape
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer,
                                Table, TableStyle, PageBreak, KeepTogether)
from reportlab.pdfgen import canvas
from xml.sax.saxutils import escape

SRC = "/workspace/salt-lake-skid-steer-leads-2026-10-02.xlsx"
OUT = "/workspace/salt-lake-skid-steer-leads-2026-10-02.pdf"
TITLE = "Salt Lake Skid Steer / CTL Leads, Oct 2, 2026"

wb = load_workbook(SRC)
ws = wb["Call Sheet"]
hdr = [c.value for c in ws[1]]
idx = {h: i for i, h in enumerate(hdr)}
rows = [list(r) for r in ws.iter_rows(min_row=2, values_only=True)]
caveats = [r[0] for r in wb["Notes"].iter_rows(min_row=2, values_only=True) if r[0]]

URL_RE = re.compile(r'https?://\S+')
def v(r, k): return (r[idx[k]] or "").strip() if isinstance(r[idx[k]], str) else (r[idx[k]] or "")

# group by category -> project (preserve order); collect sources per project
cats = OrderedDict()
sources = OrderedDict()
for r in rows:
    cat, proj = v(r, "Category"), v(r, "Project")
    key = (proj, v(r, "Location"), v(r, "Key date / bid due"), v(r, "Skid-steer angle"))
    cats.setdefault(cat, OrderedDict()).setdefault(key, []).append(r)
    s = sources.setdefault(proj, [])
    urls = [v(r, "Source URL")] + URL_RE.findall(v(r, "Notes"))
    for u in urls:
        u = u.rstrip(" .;,")
        if u and u not in s: s.append(u)

def short_note(n):
    # strip URLs (moved to Sources page) and tidy leftover punctuation
    n = URL_RE.sub("", n)
    n = re.sub(r'\b(See also|Contact from|Website)\s*[.;:]?\s*', lambda m: "", n)
    n = re.sub(r'\(\s*\)', '', n)
    n = re.sub(r'\s*;\s*;', ';', n)
    n = re.sub(r'\s+([.;,])', r'\1', n)
    n = re.sub(r'^[\s.;,]+|[\s;,]+$', '', n)
    n = re.sub(r'\s{2,}', ' ', n)
    return n[:1].upper() + n[1:]

ss = getSampleStyleSheet()
base = ParagraphStyle("cell", parent=ss["Normal"], fontName="Helvetica", fontSize=9, leading=11)
cellb = ParagraphStyle("cellb", parent=base, fontName="Helvetica-Bold")
hdrst = ParagraphStyle("hdr", parent=base, fontName="Helvetica-Bold", textColor=colors.white)
projst = ParagraphStyle("proj", parent=base, fontName="Helvetica-Bold", fontSize=10, leading=12.5)
fitst = ParagraphStyle("fit", parent=base, fontSize=9, leading=11, textColor=colors.HexColor("#1F2F3F"))
title = ParagraphStyle("title", parent=ss["Title"], fontName="Helvetica-Bold", fontSize=18, leading=22, spaceAfter=4, alignment=0)
h1 = ParagraphStyle("h1", parent=ss["Heading1"], fontName="Helvetica-Bold", fontSize=14, leading=17, spaceBefore=4, spaceAfter=6)
h2 = ParagraphStyle("h2", parent=base, fontName="Helvetica-Bold", fontSize=10, leading=13, spaceBefore=6, spaceAfter=1)
src_st = ParagraphStyle("src", parent=base, fontSize=9, leading=11, leftIndent=12)
cav_st = ParagraphStyle("cav", parent=base, fontSize=9.5, leading=12, leftIndent=12, bulletIndent=2, spaceAfter=2)

PAGE = landscape(letter)
M = 0.5 * inch
W = PAGE[0] - 2 * M
cols = ["Company", "Role", "Status", "Contact person", "Phone", "Email", "Notes"]
widths = [112, 118, 70, 88, 72, 136, 124]
widths[-1] = W - sum(widths[:-1])

def P(t, st=base): return Paragraph(escape(str(t)) if t else "", st)
def email_p(t):
    # allow wrapping at @ and . for long emails
    return Paragraph(escape(t) if t else "", base)

def section_table(projects):
    data = [[Paragraph(c, hdrst) for c in cols]]
    style = [
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#2F4F6F")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4), ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 3), ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
        ("LINEBELOW", (0, 0), (-1, -1), 0.25, colors.HexColor("#BBBBBB")),
        ("BOX", (0, 0), (-1, -1), 0.5, colors.HexColor("#888888")),
    ]
    for (proj, loc, date, fit), rs in projects.items():
        i = len(data)
        txt = f"{escape(proj)}  |  {escape(loc)}  |  {escape(date)}"
        hdr_cell = [Paragraph(txt, projst)]
        if fit: hdr_cell.append(Paragraph(f"<b>Skid-steer angle:</b> {escape(fit)}", fitst))
        data.append([hdr_cell] + [""] * (len(cols) - 1))
        style += [("SPAN", (0, i), (-1, i)),
                  ("BACKGROUND", (0, i), (-1, i), colors.HexColor("#D6E2EE")),
                  ("LINEABOVE", (0, i), (-1, i), 0.75, colors.HexColor("#2F4F6F")),
                  ("NOSPLIT", (0, i), (-1, i + 1))]
        for j, r in enumerate(rs):
            k = len(data)
            data.append([P(v(r, "Company"), cellb), P(v(r, "Role")), P(v(r, "Status")),
                         P(v(r, "Contact person")), P(v(r, "Phone")), email_p(v(r, "Email")),
                         P(short_note(v(r, "Notes")))])
            if j % 2 == 1:
                style.append(("BACKGROUND", (0, k), (-1, k), colors.HexColor("#F3F5F8")))
    t = Table(data, colWidths=widths, repeatRows=1, splitByRow=1)
    t.setStyle(TableStyle(style))
    return t

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *a, **k):
        super().__init__(*a, **k); self._saved = []
    def showPage(self):
        self._saved.append(dict(self.__dict__)); self._startPage()
    def save(self):
        n = len(self._saved)
        for st in self._saved:
            self.__dict__.update(st)
            self.setFont("Helvetica", 8); self.setFillColor(colors.HexColor("#555555"))
            self.drawRightString(PAGE[0] - M, 0.3 * inch, f"Page {self._pageNumber} of {n}")
            self.drawString(M, 0.3 * inch, TITLE)
            super().showPage()
        super().save()

doc = BaseDocTemplate(OUT, pagesize=PAGE, leftMargin=M, rightMargin=M, topMargin=M, bottomMargin=0.55 * inch,
                      title=TITLE, author="Kelly Ferguson")
frame = Frame(M, 0.55 * inch, W, PAGE[1] - M - 0.55 * inch, id="f", leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
doc.addPageTemplates([PageTemplate(id="p", frames=[frame])])

story = [Paragraph(TITLE, title),
         Paragraph("Data pulled Oct 2, 2026. Sales = multi-month work where a contractor may buy or add fleet; Rentals = short-fuse, just-awarded or peak-need work. Source links and caveats are on the final pages.", base),
         Spacer(1, 8)]
first = True
for cat, projects in cats.items():
    if not first: story.append(PageBreak())
    first = False
    n = sum(len(x) for x in projects.values())
    story.append(Paragraph(f"{cat} ({n} contacts)", h1))
    story.append(section_table(projects))

story.append(PageBreak())
story.append(Paragraph("Sources", h1))
for proj, urls in sources.items():
    block = [Paragraph(escape(proj), h2)] + [Paragraph(escape(u), src_st) for u in urls]
    story.append(KeepTogether(block))
story.append(Spacer(1, 10))
cav_block = [Paragraph("Caveats", h1)] + [Paragraph(escape(c), cav_st, bulletText="\u2022") for c in caveats]
story.append(KeepTogether(cav_block))

doc.build(story, canvasmaker=NumberedCanvas)
print(OUT)
