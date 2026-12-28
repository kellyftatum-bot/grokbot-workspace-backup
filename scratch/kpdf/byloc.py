import openpyxl,json,collections
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate,Table,TableStyle,Paragraph,Spacer,PageBreak
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
B=json.load(open('/workspace/product_locator/bon.json'))
SDw=openpyxl.load_workbook('/workspace/scratch/kfit/verify_1611.xlsx',data_only=True)['Serial Detail']
SD={str(x[2]).strip().upper():x for x in SDw.iter_rows(min_row=2,values_only=True) if x[2] and x[1]=='Serial'}
def nf(r):
    x=SD.get(r['serial']);m=[a for a,f in (('Tracker',bool(x and x[6]=='Yes')),('RIMSS',bool(x and x[3]=='Yes'))) if not f]
    return 'Both' if len(m)==2 else (m[0] if m else '')
LOCS=[('Sandy','Sandy'),('Springville','Springville'),('St. George','St. George (Washington)')]
H=ParagraphStyle('h',fontName='Helvetica-Bold',fontSize=13,spaceAfter=4);N=ParagraphStyle('n',fontName='Helvetica',fontSize=8.5)
st=[];tot=0;starts={}
class Mark(Spacer):
    def __init__(s,k): Spacer.__init__(s,1,0.1); s.k=k
    def draw(s): starts[s.k]=s.canv.getPageNumber()
for i,(k,lab) in enumerate(LOCS):
    rs=sorted([r for r in B if r['store']==k],key=lambda r:(r['model'],r['serial'])); tot+=len(rs)
    nc=collections.Counter(nf(r) for r in rs if nf(r))
    if i: st.append(PageBreak())
    st+=[Mark(k),Paragraph('Product Locator — Bonneville %s: %d units'%(lab,len(rs)),H),
         Paragraph('Sorted by model, then serial. Model = Product Locator PDF text. Not Found In: Tracker = not in 10/22 3:59 PM MT tracker, RIMSS = not in RIMSS 10/21, Both = neither. %s'%(', '.join('%s %d'%kv for kv in sorted(nc.items())) or 'None blank'),N),Spacer(1,4)]
    t=Table([['Model','Serial Number','Not Found In']]+[[r['model'],r['serial'],nf(r)] for r in rs],colWidths=[2.3*inch,2.3*inch,1.4*inch],repeatRows=1)
    t.setStyle(TableStyle([('FONT',(0,0),(-1,-1),'Helvetica',9),('FONT',(0,0),(-1,0),'Helvetica-Bold',9),('GRID',(0,0),(-1,-1),0.3,colors.grey),('TOPPADDING',(0,0),(-1,-1),1),('BOTTOMPADDING',(0,0),(-1,-1),1.5)]))
    st.append(t); print(k,len(rs),dict(nc))
def foot(cv,d):
    cv.setFont('Helvetica',7);cv.drawRightString(8*inch,0.35*inch,'Product_Locator_By_Location_2026-10-23 — page %d'%d.page)
out='/workspace/Product_Locator_By_Location_2026-10-23.pdf'
doc=SimpleDocTemplate(out,pagesize=letter,leftMargin=0.6*inch,rightMargin=0.6*inch,topMargin=0.5*inch,bottomMargin=0.55*inch)
doc.build(st,onFirstPage=foot,onLaterPages=foot); print('total',tot,starts)
