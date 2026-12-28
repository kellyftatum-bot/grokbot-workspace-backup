import re,glob
from docx import Document
from docx.shared import Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
d=Document()
d.add_picture('art/cover-art.jpg',width=Inches(4.5))
t=d.add_paragraph();t.alignment=WD_ALIGN_PARAGRAPH.CENTER;r=t.add_run('Blame It On Cody: Alex Meets Luna');r.bold=True
p=d.add_paragraph('by Kelly Ferguson');p.alignment=WD_ALIGN_PARAGRAPH.CENTER
d.add_page_break()
from docx.shared import Pt
for _ in range(8): d.add_paragraph()
for txt in ["For Alex, as you start figuring out crushes, nerves, and what to say next. You don't have to be anyone but you. Be kind, be honest, and own your mistakes, and the right people will like you for exactly who you are.","Love, Mom"]:
    q=d.add_paragraph();q.alignment=WD_ALIGN_PARAGRAPH.CENTER;q.paragraph_format.space_after=Pt(16);r=q.add_run(txt);r.italic=True;r.font.size=Pt(11.5)
d.add_page_break()
def runs(p,s):
    for i,part in enumerate(re.split(r'(\*[^*]+\*)',s)):
        if part.startswith('*') and part.endswith('*') and len(part)>2: p.add_run(part[1:-1]).italic=True
        elif part: p.add_run(part)
for n,f in enumerate(sorted(glob.glob('ch[0-9][0-9].md')),1):
    L=open(f).read().strip().split('\n')
    d.add_heading(L[0].lstrip('# ').strip(),level=1)
    d.add_picture(f'art/ch{n:02d}.jpg',width=Inches(5))
    for para in '\n'.join(L[1:]).split('\n\n'):
        para=para.strip()
        if not para: continue
        if para in('***','* * *','---','✦'): q=d.add_paragraph('✦');q.alignment=WD_ALIGN_PARAGRAPH.CENTER;continue
        runs(d.add_paragraph(),para.replace('\n',' '))
    if n<10: d.add_page_break()
d.save('Blame-it-on-Cody-Alex-Meets-Luna-DRAFT.docx')
