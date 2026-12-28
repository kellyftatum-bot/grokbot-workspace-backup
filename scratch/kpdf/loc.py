import openpyxl,json,collections
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate,Table,TableStyle,Paragraph,Spacer,PageBreak
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
B=json.load(open('/workspace/product_locator/bon.json'))
RULE={'KX033-4R3A':'KX033 Cab','KX040-5R3A':'KX040-5R3A','L4802HST':'L4802HST','SCL1000':'SCL1000','SSV65PHRC':'SSV65 Cab','SSV75PHFRC':'SSV75 Cab','SSV75PHRC':'SSV75 Cab','SVL65-2SHFCC':'SVL65 Cab','SVL97-3HTCC':'SVL97 Cab'}
LOC={'Sandy':'Sandy','Springville':'Springville','St. George':'St. George (Washington)'}
for r in B: r['k']=r['kfit'] or RULE[r['model']]
pl=collections.Counter(r['k'] for r in B)
c=openpyxl.load_workbook('/workspace/scratch/kfit/verify_1611.xlsx')['Compare']
z=lambda v:'' if v in(None,0,'N/A','NA') else str(v)
n=lambda v:v if isinstance(v,(int,float)) else 0
rows=[];pk=[];names=[]
for r in c.iter_rows(min_row=4,values_only=True):
    if not r[0]: continue
    p=pl.get(r[0],0); names.append(r[0])
    rows.append([r[0],z(r[1]),z(p),z(r[3]),z(r[7]),z(r[2]),z(r[11])]); pk.append(len({n(r[1]),p,n(r[3]),n(r[7])})>1)
off=sorted(set(pl)-set(names))
print(len(rows),sum(pk),off,sum(pl.values()))
H=[['Model','K-Fit\nOH','Product\nLocator OH','RIMSS\nOH','Tracker\nOH','K-Fit\nOO','Tracker\nOO']]
t=Table(H+rows,colWidths=[1.6*inch]+[0.9*inch]*6,repeatRows=1)
base=[('FONT',(0,0),(-1,-1),'Helvetica',8.5),('FONT',(0,0),(-1,0),'Helvetica-Bold',8.5),('GRID',(0,0),(-1,-1),0.3,colors.grey),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#D9E1F2')),('ALIGN',(1,0),(-1,-1),'CENTER'),('VALIGN',(0,0),(-1,-1),'MIDDLE'),('TOPPADDING',(0,1),(-1,-1),1),('BOTTOMPADDING',(0,1),(-1,-1),1.5)]
t.setStyle(TableStyle(base+[('BACKGROUND',(0,i+1),(-1,i+1),colors.HexColor('#FCE4E4')) for i,p in enumerate(pk) if p]))
B.sort(key=lambda r:(r['model'],r['serial']))
def nf(r):
    m=[x for x,f in (('Tracker',r['inT']),('RIMSS',r['inR'])) if not f]
    return 'Both' if len(m)==2 else (m[0] if m else '')
srows=[[r['model'],r['serial'],LOC[r['store']],nf(r)] for r in B]
t2=Table([['Model','Serial Number','Location','Not Found In']]+srows,colWidths=[1.9*inch,1.9*inch,1.9*inch,1.3*inch],repeatRows=1)
t2.setStyle(TableStyle(base+[('ALIGN',(1,0),(-1,-1),'LEFT'),('ALIGN',(3,0),(3,-1),'CENTER')]+[('BACKGROUND',(0,i+1),(-1,i+1),colors.HexColor('#FCE4E4')) for i,s in enumerate(srows) if s[3]]))
T=ParagraphStyle('t',fontName='Helvetica-Bold',fontSize=11.5,leading=14);N=ParagraphStyle('n',fontName='Helvetica',fontSize=8.5,leading=10.5)
cnt=collections.Counter(r['store'] for r in B); nfc=collections.Counter(s[3] for s in srows if s[3])
state={'s':1}
def foot(cv,d):
    cv.saveState();cv.setFont('Helvetica',7.5)
    cv.drawString(0.5*inch,0.3*inch,'Sheet 1: company totals; pink = on-hand (K-Fit / Locator / RIMSS / Tracker) disagree; blank = zero.' if d.page<=PG1[0] else 'Sheet 2: pink = serial not found in Tracker and/or RIMSS.')
    cv.drawRightString(8*inch,0.3*inch,'Page %d'%d.page);cv.restoreState()
PG1=[99]
def story():
    return [Paragraph('Sheet 1 - K-Fit vs Product Locator vs RIMSS vs Tracker (company totals)',T),
      Paragraph('K-Fit 10/21, RIMSS 10/21, Tracker 10/22 3:59 PM MT (from the 4:11 PM compare). Product Locator = Bonneville units (Sandy, Springville, St. George) in the 24 Kubota Product Locator PDFs. Tracker OO = Stock orders. %d of %d rows pink.'%(sum(pk),len(rows)),N),Spacer(1,4),t,
      Spacer(1,4),Paragraph('<b>Locator models not on the K-Fit list:</b> none - all %d locator units map to a K-Fit row.'%len(B),N),
      PageBreak(),
      Paragraph('Sheet 2 - Product Locator: Bonneville units (%d)'%len(B),T),
      Paragraph('Sorted by model, then serial. Sandy %d, Springville %d, St. George (city shown as Washington) %d. Not Found In: Tracker = not in current BEC Tracker, RIMSS = not in RIMSS 10/21, Both = neither. Counts: %s.'%(cnt['Sandy'],cnt['Springville'],cnt['St. George'],', '.join('%s %d'%kv for kv in sorted(nfc.items()))),N),Spacer(1,4),t2]
from reportlab.platypus.flowables import Flowable
doc=SimpleDocTemplate('/workspace/KFit_Locator_Compare_2026-10-23.pdf',pagesize=letter,leftMargin=0.5*inch,rightMargin=0.5*inch,topMargin=0.4*inch,bottomMargin=0.5*inch,title='KFit Locator Compare 2026-10-23')
# first pass to find sheet1 page count
import io
d0=SimpleDocTemplate(io.BytesIO(),pagesize=letter,leftMargin=0.5*inch,rightMargin=0.5*inch,topMargin=0.4*inch,bottomMargin=0.5*inch)
s=story(); i=s.index(next(x for x in s if isinstance(x,PageBreak))); d0.build(s[:i]); PG1[0]=d0.page
doc.build(story(),onFirstPage=foot,onLaterPages=foot)
print('sheet1 pages',PG1[0]); print(cnt,nfc)
for r in pk and [x for x,p in zip(rows,pk) if p]: pass
print([x for x,p in zip(rows,pk) if p])
json.dump(dict(nf=[s for s in srows if s[3]]),open('/workspace/product_locator/nf.json','w'),indent=0)
