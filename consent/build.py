from docx import Document
from docx.shared import Pt, RGBColor, Inches, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

ORANGE = RGBColor(0xE5, 0x5B, 0x13)   # Kubota-style orange
DARK = RGBColor(0x22, 0x2B, 0x33)
GREY = RGBColor(0x55, 0x5F, 0x68)
BOX = "\u2610"

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Inches(8.5), Inches(11)
for m in ("left_margin", "right_margin"): setattr(sec, m, Inches(0.8))
sec.top_margin, sec.bottom_margin = Inches(0.6), Inches(0.6)
sec.footer_distance = Inches(0.35)

st = doc.styles["Normal"]
st.font.name = "Arial"; st.font.size = Pt(9.5); st.font.color.rgb = DARK
st.element.rPr.rFonts.set(qn("w:eastAsia"), "Arial")
st.paragraph_format.space_after = Pt(3)
st.paragraph_format.line_spacing = 1.08

def shade(cell, hexcolor):
    tcPr = cell._tc.get_or_add_tcPr()
    s = OxmlElement("w:shd"); s.set(qn("w:val"), "clear"); s.set(qn("w:color"), "auto"); s.set(qn("w:fill"), hexcolor)
    tcPr.append(s)

def borders(table, color="B8C0C7", sz="4"):
    tblPr = table._tbl.tblPr
    b = OxmlElement("w:tblBorders")
    for e in ("top", "left", "bottom", "right", "insideH", "insideV"):
        el = OxmlElement(f"w:{e}"); el.set(qn("w:val"), "single"); el.set(qn("w:sz"), sz); el.set(qn("w:color"), color)
        b.append(el)
    tblPr.append(b)

def cell_margins(table, top=60, bottom=60, left=100, right=100):
    tblPr = table._tbl.tblPr
    m = OxmlElement("w:tblCellMar")
    for k, v in (("top", top), ("left", left), ("bottom", bottom), ("right", right)):
        el = OxmlElement(f"w:{k}"); el.set(qn("w:w"), str(v)); el.set(qn("w:type"), "dxa"); m.append(el)
    tblPr.append(m)

def keep_row(row):
    trPr = row._tr.get_or_add_trPr()
    c = OxmlElement("w:cantSplit"); trPr.append(c)

def para(text="", bold=False, size=None, color=None, italic=False, align=None, after=None, before=None, cell=None, keep=False):
    p = cell.add_paragraph() if cell is not None else doc.add_paragraph()
    if text:
        add_runs(p, text, bold, size, color, italic)
    if align is not None: p.alignment = align
    if after is not None: p.paragraph_format.space_after = Pt(after)
    if before is not None: p.paragraph_format.space_before = Pt(before)
    if keep: p.paragraph_format.keep_with_next = True
    return p

def add_runs(p, text, bold=False, size=None, color=None, italic=False):
    # supports **bold** segments and checkbox glyphs
    parts = text.split("**")
    for i, part in enumerate(parts):
        segs = part.split(BOX)
        for j, seg in enumerate(segs):
            if j > 0:
                r = p.add_run(BOX); r.font.name = "Segoe UI Symbol"
                r._element.rPr.rFonts.set(qn("w:hAnsi"), "Segoe UI Symbol")
                r.font.size = Pt((size or 9.5) + 2)
                if color: r.font.color.rgb = color
            if seg:
                r = p.add_run(seg); r.bold = bold or (i % 2 == 1); r.italic = italic
                if size: r.font.size = Pt(size)
                if color: r.font.color.rgb = color
    return p

def heading(num, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(8); p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.keep_with_next = True
    r = p.add_run(f"{num}  " if num else ""); r.bold = True; r.font.color.rgb = ORANGE; r.font.size = Pt(11)
    r = p.add_run(text.upper()); r.bold = True; r.font.color.rgb = DARK; r.font.size = Pt(10.5)
    pPr = p._p.get_or_add_pPr(); bdr = OxmlElement("w:pBdr"); bt = OxmlElement("w:bottom")
    bt.set(qn("w:val"), "single"); bt.set(qn("w:sz"), "8"); bt.set(qn("w:color"), "E55B13"); bt.set(qn("w:space"), "1")
    bdr.append(bt); pPr.append(bdr)
    return p

def bullet(text):
    p = doc.add_paragraph(style="List Bullet")
    add_runs(p, text); p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.left_indent = Inches(0.25)
    return p

def set_width(table, widths):
    table.autofit = False
    grid = table._tbl.tblGrid
    for i, gc in enumerate(grid.findall(qn("w:gridCol"))):
        gc.set(qn("w:w"), str(int(widths[i].inches * 1440)))
    tblPr = table._tbl.tblPr
    tw = OxmlElement("w:tblW"); tw.set(qn("w:w"), str(int(sum(w.inches for w in widths) * 1440))); tw.set(qn("w:type"), "dxa")
    for old in tblPr.findall(qn("w:tblW")): tblPr.remove(old)
    tblPr.append(tw)
    lay = OxmlElement("w:tblLayout"); lay.set(qn("w:type"), "fixed"); tblPr.append(lay)
    for row in table.rows:
        for i, w in enumerate(widths):
            row.cells[i].width = w

# ---------- Header band ----------
t = doc.add_table(rows=1, cols=2); t.alignment = WD_TABLE_ALIGNMENT.CENTER
cell_margins(t, 90, 90, 140, 140)
c0, c1 = t.rows[0].cells
shade(c0, "E55B13"); shade(c1, "222B33")
c0.vertical_alignment = c1.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
p = c0.paragraphs[0]; add_runs(p, "BONNEVILLE EQUIPMENT", True, 14, RGBColor(255, 255, 255))
para("Kubota Dealer  |  Sandy  •  Springville  •  Washington, Utah", size=8.5, color=RGBColor(255, 255, 255), cell=c0, after=0)
p = c1.paragraphs[0]; p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
add_runs(p, "EMPLOYEE CONSENT FORM", True, 11, RGBColor(255, 255, 255))
para("Photo, Likeness & AI Use", size=9, color=RGBColor(0xF5, 0xB0, 0x8A), cell=c1, align=WD_ALIGN_PARAGRAPH.RIGHT, after=0)
set_width(t, [Inches(4.1), Inches(2.8)])

para("", after=2)
para("We love showing the people behind Bonneville Equipment. This form asks whether we may use your photo, image or "
     "likeness in company social media and marketing, and separately whether you are comfortable with those images being "
     "enhanced or altered using artificial intelligence (AI) tools. **Each choice is separate, and participation is completely "
     "voluntary.** Please read the whole form, mark one box for each question, sign, and return it to Human Resources (HR).",
     after=2)
para("Questions about this form: Kelly Ferguson, Sales Administrator  •  kelly@bec1.com", size=8.5, color=GREY, italic=True, after=2)

# ---------- 1 Employee info ----------
heading("1", "Employee Information")
t = doc.add_table(rows=3, cols=4); borders(t); cell_margins(t, 70, 70, 100, 100)
labels = [("Employee Name (print)", "", "Department", ""),
          ("Job Title (optional)", "", "Employee ID (optional)", "")]
for r, row in enumerate(labels):
    for i, txt in enumerate(row):
        c = t.rows[r].cells[i]
        if i % 2 == 0:
            shade(c, "F2F4F6"); add_runs(c.paragraphs[0], txt, True, 8.5)
row = t.rows[2]
a = row.cells[0]; shade(a, "F2F4F6"); add_runs(a.paragraphs[0], "Store Location", True, 8.5)
m = row.cells[1].merge(row.cells[3])
add_runs(m.paragraphs[0], f"{BOX} Sandy      {BOX} Springville      {BOX} Washington      {BOX} Other: ____________")
set_width(t, [Inches(1.45), Inches(2.0), Inches(1.45), Inches(2.0)])
for rw in t.rows: rw.height = Cm(0.75)

# ---------- 2 What this covers ----------
heading("2", "What This Form Covers")
para("**\"Likeness\"** means your photo, video, image, or other recognizable depiction of you (for example, your face, body or "
     "voice as captured in a photo or video). **\"Company channels\"** means Bonneville Equipment's Facebook, Instagram, "
     "YouTube, TikTok, company website, and other marketing and advertising materials, such as email newsletters, "
     "print ads, flyers, brochures, signage, and event or trade-show displays, whether online or in print.", after=2)

# ---------- 3 Choices ----------
heading("3", "Your Choices  (mark one box for each)")
choices = [
    ("A", "Photo & Likeness Use on Social Media and Marketing",
     "May Bonneville Equipment take and use photos or video that include my likeness on company channels?",
     f"{BOX} YES, I consent", f"{BOX} NO, I do not consent"),
    ("B", "Basic AI Enhancement",
     "May the company use AI-assisted editing tools to make basic improvements to images of me, such as lighting and color "
     "correction, sharpening, cropping, background cleanup or removal of distractions, and light retouching? Basic "
     "enhancement does not change who I am, how I look in any significant way, or what I am shown doing.",
     f"{BOX} YES, I consent", f"{BOX} NO, I do not consent"),
    ("C", "Significant AI Alteration or AI-Generated Content",
     "May the company use AI to make more significant changes or to create new content using my likeness? Examples: "
     "placing me in a different setting or scene, changing my clothing, pose or expression, combining my image with "
     "other images, or generating new images or video that depict me (including AI avatars).",
     f"{BOX} YES, I consent", f"{BOX} NO, I do not consent"),
]
t = doc.add_table(rows=0, cols=3); borders(t); cell_margins(t, 70, 70, 100, 100)
for key, title, desc, yes, no in choices:
    r = t.add_row(); keep_row(r)
    c0, c1, c2 = r.cells
    shade(c0, "E55B13"); c0.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
    p = c0.paragraphs[0]; p.alignment = WD_ALIGN_PARAGRAPH.CENTER; add_runs(p, key, True, 13, RGBColor(255, 255, 255))
    add_runs(c1.paragraphs[0], title, True, 9.5); c1.paragraphs[0].paragraph_format.space_after = Pt(1)
    para(desc, size=8.5, cell=c1, after=0)
    c2.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER; shade(c2, "FBF3EE")
    add_runs(c2.paragraphs[0], yes, True, 9); c2.paragraphs[0].paragraph_format.space_after = Pt(4)
    para(no, bold=True, size=9, cell=c2, after=4)
    para("Initials: ______", size=8, color=GREY, cell=c2, after=0)
set_width(t, [Inches(0.4), Inches(4.75), Inches(1.75)])

para("If you answer **NO** to Question A, we will not use your likeness, and Questions B and C do not apply. Consent to B "
     "does not mean consent to C. Under any choice, we will not use AI to make you appear to say or do something you did not "
     "say or do, to endorse a product or position you have not agreed to, or to depict you in a misleading, embarrassing or "
     "offensive way. We will not create an AI copy of your voice without separate written consent.",
     size=8.5, color=GREY, before=4, after=2)

# ---------- 4 Name & tagging ----------
heading("4", "Name & Tagging Preference  (mark one)")
para(f"{BOX}  You may use my **first and last name** and may **tag** my personal social media accounts.", after=1)
para(f"{BOX}  You may use my **first name only**. Please **do not tag** my personal accounts.", after=1)
para(f"{BOX}  Please **do not name or tag** me.", after=1)
para("Personal social media handle(s), if tagging is OK: ______________________________________________", size=8.5, color=GREY, before=2)

# ---------- 5 Terms ----------
heading("5", "Terms of This Consent")
terms = [
    "**Voluntary.** Participation is completely voluntary. Saying no, choosing only some options, or later revoking your "
     "consent will have **no effect on your employment**, including pay, hours, scheduling, evaluations, or opportunities for promotion.",
    "**No compensation.** You will not receive payment, royalties, or other compensation for the use of your likeness. "
     "Photos and videos created by or for the company are company property, subject to the choices you make on this form.",
    "**How long consent lasts.** Your consent begins on the date you sign and stays in effect until you revoke it in writing "
     "or your employment ends (see \"Leaving the company\" below). You may submit a new form at any time to change your choices.",
    "**How to revoke or change consent.** Give written notice to HR (a signed letter or an email to HR stating what you are "
     "revoking). Revocation applies to **future posts and materials only**. For content already published, the company will "
     "remove or stop using it **where reasonably possible**, such as deleting or archiving posts on company-controlled accounts. "
     "The company cannot recall printed materials already distributed or control copies shared or saved by others.",
    "**Leaving the company.** When your employment ends, the company will stop creating new content featuring you and will "
     "not use your likeness in new AI-altered or AI-generated content. Content published before your last day may remain on "
     "company channels unless you ask HR in writing to remove it, in which case the revocation terms above apply.",
    "**Respect and privacy.** The company will use images of you in a professional and respectful manner, will not publish "
     "your home address, personal phone number or other private information, and will not sell your likeness to third parties.",
    "**Employees under 18.** A parent or legal guardian must also sign below.",
]
for x in terms: bullet(x)

# ---------- 6 Signature ----------
heading("6", "Acknowledgment & Signature")
para("By signing, I confirm that I have read and understand this form, that I have made my choices voluntarily, and that "
     "I understand I may change or revoke my consent at any time by giving written notice to HR.", after=4, keep=True)
t = doc.add_table(rows=3, cols=4); borders(t); cell_margins(t, 70, 70, 100, 100)
rows = [("Employee Signature", "Date"), ("Printed Name", "Store Location"),
        ("Parent/Guardian Signature (if under 18)", "Date")]
for i, (l1, l2) in enumerate(rows):
    r = t.rows[i]; keep_row(r); r.height = Cm(0.95)
    shade(r.cells[0], "F2F4F6"); shade(r.cells[2], "F2F4F6")
    add_runs(r.cells[0].paragraphs[0], l1, True, 8.5); add_runs(r.cells[2].paragraphs[0], l2, True, 8.5)
    for c in r.cells: c.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
set_width(t, [Inches(1.65), Inches(2.9), Inches(0.95), Inches(1.4)])

# ---------- HR use only ----------
para("", after=0, before=4)
t = doc.add_table(rows=4, cols=4); borders(t, "222B33", "8"); cell_margins(t, 60, 60, 100, 100)
hdr = t.rows[0].cells[0].merge(t.rows[0].cells[3]); shade(hdr, "222B33")
add_runs(hdr.paragraphs[0], "FOR HR USE ONLY", True, 9, RGBColor(255, 255, 255))
hr = [("Received By (name)", "Date Received"), ("HR Signature", "Title")]
for i, (l1, l2) in enumerate(hr, start=1):
    r = t.rows[i]; r.height = Cm(0.85)
    shade(r.cells[0], "F2F4F6"); shade(r.cells[2], "F2F4F6")
    add_runs(r.cells[0].paragraphs[0], l1, True, 8.5); add_runs(r.cells[2].paragraphs[0], l2, True, 8.5)
    for c in r.cells: c.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
r = t.rows[3]; m = r.cells[0].merge(r.cells[3])
add_runs(m.paragraphs[0], f"{BOX} Filed in personnel file     {BOX} Copy given to employee     {BOX} Marketing notified of choices     "
         f"Revocation rec'd: ________", size=8)
for rw in t.rows: keep_row(rw)
set_width(t, [Inches(1.45), Inches(2.4), Inches(1.15), Inches(1.9)])

# ---------- Footer ----------
fp = sec.footer.paragraphs[0]; fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
add_runs(fp, "Draft template - recommended for review by HR and legal counsel before use. Publicity, privacy and AI laws vary "
             "and change; this form is not legal advice.", size=7, color=GREY, italic=True)
fp2 = sec.footer.add_paragraph(); fp2.alignment = WD_ALIGN_PARAGRAPH.CENTER
add_runs(fp2, "Bonneville Equipment  •  Employee Photo, Likeness & AI Use Consent  •  Rev. 10/2026  •  Page ", size=7, color=GREY)
def field(p, instr):
    r = p.add_run(); r.font.size = Pt(7); r.font.color.rgb = GREY
    f1 = OxmlElement("w:fldChar"); f1.set(qn("w:fldCharType"), "begin")
    it = OxmlElement("w:instrText"); it.set(qn("xml:space"), "preserve"); it.text = instr
    f2 = OxmlElement("w:fldChar"); f2.set(qn("w:fldCharType"), "end")
    sp = OxmlElement("w:fldChar"); sp.set(qn("w:fldCharType"), "separate")
    r._r.append(f1); r._r.append(it); r._r.append(sp)
    r2 = p.add_run("1"); r2.font.size = Pt(7); r2.font.color.rgb = GREY
    r3 = p.add_run(); r3.font.size = Pt(7); r3._r.append(f2)
field(fp2, "PAGE"); add_runs(fp2, " of ", size=7, color=GREY); field(fp2, "NUMPAGES")

doc.core_properties.title = "Employee Photo, Likeness & AI Use Consent Form"
doc.core_properties.author = "Kelly Ferguson, Bonneville Equipment"
out = "/workspace/consent/Bonneville Equipment - Employee Photo Likeness and AI Consent Form.docx"
doc.save(out); print(out)
