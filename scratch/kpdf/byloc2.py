import json,collections,openpyxl,os
exec(open('loc2.py').read().split('t=Table(')[0])   # gives B, MAP, rows (Sheet1: model,KFit,Loc,RIMSS,Tracker,..)
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate,Table,TableStyle,Paragraph,Spacer,PageBreak
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics; from reportlab.pdfbase.ttfonts import TTFont
HB='Helvetica-Bold'
for f in ['/usr/share/fonts/truetype/msttcorefonts/Arial_Bold.ttf','/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf']:
    if os.path.exists(f): pdfmetrics.registerFont(TTFont('ArialB',f)); HB='ArialB'; break
print('header font',HB)
SDw=openpyxl.load_workbook('/workspace/scratch/kfit/verify_1611.xlsx',data_only=True)['Serial Detail']
SD={str(x[2]).strip().upper():x for x in SDw.iter_rows(min_row=2,values_only=True) if x[2] and x[1]=='Serial'}
def nf(r):
    x=SD.get(r['serial']);m=[a for a,f in (('Tracker',bool(x and x[6]=='Yes')),('RIMSS',bool(x and x[3]=='Yes'))) if not f]
    return 'Both' if len(m)==2 else (m[0] if m else '')
iv=lambda v:int(v) if str(v).strip().isdigit() else 0
blank=[]
for r in rows:
    k,loc=r[0],iv(r[2]); tgt=max(iv(r[1]),loc,iv(r[3]),iv(r[4]))
    blank+= [k]*(tgt-loc)
LOCS=[('Sandy','Sandy'),('Springville','Springville'),('St. George','St. George (Washington)')]
H=ParagraphStyle('h',fontName='Helvetica-Bold',fontSize=13,spaceAfter=4);N=ParagraphStyle('n',fontName='Helvetica',fontSize=8.5)
def sty(): return TableStyle([('FONT',(0,0),(-1,-1),'Helvetica',9),('FONT',(0,0),(-1,0),HB,9),('ALIGN',(-1,0),(-1,0),'CENTER'),('GRID',(0,0),(-1,-1),0.3,colors.grey),('TOPPADDING',(0,0),(-1,-1),1),('BOTTOMPADDING',(0,0),(-1,-1),1.5)])
st=[];tot=0;starts={}
class Mark(Spacer):
    def __init__(s,k): Spacer.__init__(s,1,0.1); s.k=k
    def draw(s): starts[s.k]=s.canv.getPageNumber()
for i,(k,lab) in enumerate(LOCS):
    rs=sorted([r for r in B if r['store']==k],key=lambda r:(r['model'],r['serial'])); tot+=len(rs)
    nc=collections.Counter(nf(r) for r in rs if nf(r))
    if i: st.append(PageBreak())
    st+=[Mark(k),Paragraph('Product Locator — Bonneville %s: %d units'%(lab,len(rs)),H),
      Paragraph('Sorted by model, then serial. Model = Product Locator PDF text. Not Found In: Tracker = not in 10/22 3:59 PM MT tracker, RIMSS = not in RIMSS 10/21, Both = neither. %s'%', '.join('%s %d'%kv for kv in sorted(nc.items())),N),Spacer(1,4)]
    t=Table([['Model','Serial Number','Y/N']]+[[r['model'],r['serial'],''] for r in rs],colWidths=[2.3*inch,2.3*inch,1.4*inch],repeatRows=1); t.setStyle(sty()); st.append(t)
blank.sort()
st+=[PageBreak(),Mark('blank'),Paragraph('Additional units — serial &amp; location to fill in: %d rows'%len(blank),H),
  Paragraph('One row per unit above the Product Locator count: target = highest of K-Fit OH, Product Locator, RIMSS OH, Tracker OH (company totals, KFit_Locator_Compare Sheet 1). Model = K-Fit model name. Sorted by model.',N),Spacer(1,4)]
t=Table([['Model','Serial Number','Location','Y/N']]+[[m,'','',''] for m in blank],colWidths=[1.9*inch,2.1*inch,1.4*inch,0.9*inch],repeatRows=1);t.setStyle(sty());st.append(t)
def foot(cv,d): cv.setFont('Helvetica',7);cv.drawRightString(8*inch,0.35*inch,'Product_Locator_By_Location_2026-10-23_v2 — page %d'%d.page)
out='/workspace/Product_Locator_By_Location_2026-10-23_v2.pdf'
SimpleDocTemplate(out,pagesize=letter,leftMargin=0.6*inch,rightMargin=0.6*inch,topMargin=0.5*inch,bottomMargin=0.55*inch).build(st,onFirstPage=foot,onLaterPages=foot)
print('total',tot,'blank',len(blank),starts,collections.Counter(blank).most_common(8))
print('KX040-5R3A row',[r for r in rows if r[0]=='KX040-5R3A'])
