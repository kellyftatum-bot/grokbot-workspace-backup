import re
from reportlab.lib.pagesizes import letter
from reportlab.platypus import *
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
import docx
from docx.shared import Pt, Inches
covers={"Book 1":"/workspace/blame-it-on-cody/jpeg/Front-Cover.jpg","Book 2":"/workspace/cody-book-2/jpeg/Front-Cover-Puberty-Monster.jpg","Book 3":"/workspace/cody-book-3/jpeg/Front-Cover-Cody-Meets-Patricia.jpg"}
lines=[l for l in open('text.md').read().split('\n') if l.strip()]
def rl(s): s=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',s); return re.sub(r'\*(.+?)\*',r'<i>\1</i>',s)
F='Helvetica'
body=ParagraphStyle('b',fontName=F,fontSize=13.5,leading=16.5,spaceAfter=4)
bul=ParagraphStyle('u',parent=body,leftIndent=16,bulletIndent=2,spaceAfter=3)
h1=ParagraphStyle('h1',fontName=F+'-Bold',fontSize=22,leading=26,textColor=colors.HexColor('#2e6b2e'),spaceAfter=8)
h2=ParagraphStyle('h2',fontName=F+'-Bold',fontSize=16,leading=19,textColor=colors.HexColor('#5a3d8a'),spaceBefore=6,spaceAfter=4)
story=[];sec=None
def flush():
    global sec
    if not sec: return
    title,paras,img=sec
    if img:
        im=Image(img,width=1.05*inch,height=1.58*inch)
        t=Table([[paras[0],im]],colWidths=[5.95*inch,1.25*inch],hAlign='LEFT');t.setStyle([('VALIGN',(0,0),(-1,-1),'TOP')])
        story.append(KeepTogether([title,t]));story.extend(paras[1:])
    else: story.append(title);story.extend(paras)
    sec=None
d=docx.Document()
st=d.styles['Normal'];st.font.name='Arial';st.font.size=Pt(14)
for l in lines:
    if l.startswith('# '):
        story.append(Paragraph(rl(l[2:]),h1)); d.add_heading(l[2:].replace('*',''),0)
    elif l.startswith('## '):
        flush(); t=l[3:]; key=t.split(':')[0]
        sec=[Paragraph(rl(t),h2),[],covers.get(key)]
        d.add_heading(t,1)
        if key in covers: d.add_picture(covers[key],width=Inches(1.1))
    else:
        isb=l.startswith('- ');txt=l[2:] if isb else l
        p=Paragraph(rl(txt),bul,bulletText='•') if isb else Paragraph(rl(txt),body)
        (sec[1] if sec else story).append(p)
        dp=d.add_paragraph(style='List Bullet' if isb else None)
        for part in re.split(r'(\*\*.+?\*\*|\*.+?\*)',txt):
            if part.startswith('**'): dp.add_run(part[2:-2]).bold=True
            elif part.startswith('*') and len(part)>1: dp.add_run(part[1:-1]).italic=True
            else: dp.add_run(part)
flush()
SimpleDocTemplate('Alex-Blame-it-on-Cody-Briefing.pdf',pagesize=letter,leftMargin=.65*inch,rightMargin=.65*inch,topMargin=.5*inch,bottomMargin=.45*inch,title='Blame it on Cody - Alex').build(story)
d.save('Alex-Blame-it-on-Cody-Briefing.docx')
