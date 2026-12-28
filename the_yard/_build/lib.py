from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
MARK = "DRAFT – for attorney review – not legal advice."

def _field(par, code):
    r = par.add_run(); f = OxmlElement('w:fldChar'); f.set(qn('w:fldCharType'),'begin'); r._r.append(f)
    r = par.add_run(); t = OxmlElement('w:instrText'); t.set(qn('xml:space'),'preserve'); t.text = code; r._r.append(t)
    r = par.add_run(); f = OxmlElement('w:fldChar'); f.set(qn('w:fldCharType'),'end'); r._r.append(f)

class Doc:
    def __init__(self):
        d = self.d = Document()
        st = d.styles['Normal']; st.font.name = 'Times New Roman'; st.font.size = Pt(11)
        st.element.rPr.rFonts.set(qn('w:eastAsia'), 'Times New Roman')
        st.paragraph_format.space_after = Pt(6); st.paragraph_format.line_spacing = 1.08
        s = d.sections[0]
        s.page_width, s.page_height = Inches(8.5), Inches(11)
        for m in ('left_margin','right_margin','top_margin','bottom_margin'): setattr(s, m, Inches(1))
        s.different_first_page_header_footer = False
        hp = s.header.paragraphs[0]; hp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = hp.add_run(MARK); r.bold = True; r.font.size = Pt(9); r.font.color.rgb = RGBColor(0xB0,0,0)
        fp = s.footer.paragraphs[0]; fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = fp.add_run(MARK + "   |   Page "); r.font.size = Pt(8)
        _field(fp, 'PAGE'); fp.add_run(" of ").font.size = Pt(8); _field(fp, 'NUMPAGES')
        for r in fp.runs: r.font.size = Pt(8)
    def title(self, t, sub=None):
        p = self.d.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(t); r.bold = True; r.font.size = Pt(14)
        if sub:
            p = self.d.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            r = p.add_run(sub); r.italic = True
    def h(self, t):
        p = self.d.add_paragraph(); p.paragraph_format.space_before = Pt(10)
        p.paragraph_format.keep_with_next = True
        r = p.add_run(t.upper()); r.bold = True
    def p(self, text, lead=None, indent=0, center=False, bold=False):
        p = self.d.add_paragraph()
        if indent: p.paragraph_format.left_indent = Inches(0.35*indent)
        if center: p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        else: p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        if lead:
            r = p.add_run(lead + " "); r.bold = True
        r = p.add_run(text); r.bold = bold
        return p
    def note(self, text):
        p = self.d.add_paragraph(); p.paragraph_format.left_indent = Inches(0.35)
        p.paragraph_format.right_indent = Inches(0.35)
        pPr = p._p.get_or_add_pPr(); sh = OxmlElement('w:shd')
        sh.set(qn('w:val'),'clear'); sh.set(qn('w:color'),'auto'); sh.set(qn('w:fill'),'EDEDED'); pPr.append(sh)
        r = p.add_run("[Drafting Note: "); r.bold = True; r.italic = True; r.font.size = Pt(10)
        r = p.add_run(text + "]"); r.italic = True; r.font.size = Pt(10)
    def pagebreak(self): self.d.add_page_break()
    def sig(self, bec=True, kelly=True, date=True):
        lines = []
        if bec: lines.append(["BONNEVILLE EQUIPMENT COMPANY","","By: _________________________________","Name: Scott Pruyt","Title: General Manager","Date: _______________"])
        if kelly: lines.append(["KELLY FERGUSON","","_____________________________________","Kelly Ferguson, individually","","Date: _______________"])
        t = self.d.add_table(rows=1, cols=len(lines))
        for i, blk in enumerate(lines):
            c = t.rows[0].cells[i]; c.paragraphs[0].text = ""
            for j, ln in enumerate(blk):
                par = c.paragraphs[0] if j == 0 else c.add_paragraph()
                par.paragraph_format.space_after = Pt(2); par.paragraph_format.keep_with_next = True
                r = par.add_run(ln); r.bold = (j == 0)
        tr = t.rows[0]._tr; trPr = tr.get_or_add_trPr(); cs = OxmlElement('w:cantSplit'); trPr.append(cs)
    def save(self, path): self.d.save(path)
