import openpyxl,json,collections
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate,Table,TableStyle,Paragraph,Spacer,PageBreak
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
B=json.load(open('/workspace/product_locator/bon.json'))
RULE={'KX033-4R3A':'KX033 Cab','KX040-5R3A':'KX040-5R3A','L4802HST':'L4802HST','SCL1000':'SCL1000','SSV65PHRC':'SSV65 Cab','SSV75PHFRC':'SSV75 Cab','SSV75PHRC':'SSV75 Cab','SVL65-2SHFCC':'SVL65 Cab','SVL97-3HTCC':'SVL97 Cab'}
LOC={'Sandy':'Sandy','Springville':'Springville','St. George':'St. George (Washington)'}
import re
MAP={'B2301HSD-1':'B2301','BX23SLSB-R-1':'BX23S','BX2680V-1':'BX2680','K008-5':'K008','KX030-4R1':'KX030-4R1','KX033-4R3A':'KX033 Cab','KX040-5R1A':'KX040-5R1A','KX040-5R3A':'KX040-5R3A','KX080-5R3A':'KX080-5R3A','L4802HST':'L4802HST','L6070PRMC':'L6070 Cab','L6070PRMC-CWP':'L6070 Cab CWP','LX2620HSDC':'LX2620 Cab','LX3520HSD':'LX3520','LX4020HSDC':'LX4020 Cab','MX6000HST':'MX6000','MX6000HSTC':'MX6000 Cab','RTV520-H':'RTV520','RTVX2C-PDLHS-1':'RTV-X2C','RTVX2C-PKLH-1':'RTV-X2C','RTVX2C-SKLH-1':'RTV-X2C','RTVX2L-SKLH-1':'RTV-XL','RTVX4-SKLH-1':'RTV-X4','RTVXG850RLA24':'RTV-XG850','RTVXG850SLAS23':'RTV-XG850','SCL1000':'SCL1000','SSV65':'SSV65','SSV65PHFRC':'SSV65 Cab','SSV65PHRC':'SSV65 Cab','SSV75HRC':'SSV75 Cab','SSV75PHFRC':'SSV75 Cab','SSV75PHRC':'SSV75 Cab','SVL65-2HC':'SVL65','SVL65-2SHCC':'SVL65 Cab','SVL65-2SHFCC':'SVL65 Cab','SVL65-2SHWCC':'SVL65 Cab','SVL75-3HCC':'SVL75 Cab','SVL75-3HFCC':'SVL75 Cab','SVL75-3HWCC':'SVL75 Cab','SVL97-3HCC':'SVL97 Cab','SVL97-3HFCC':'SVL97 Cab','SVL97-3HFTCC':'SVL97 Cab','SVL97-3HTCC':'SVL97 Cab','U17-5':'U17-5','U35-4R3A':'U35 Cab','U48-5R3A':'U48 Cab','U55-5R3A':'U55 Cab'}
for r in B: r['k']=MAP.get(r['model'])
# tracker/RIMSS flags from 4:11 compare Serial Detail (3:59 PM tracker, RIMSS 10/21)
SDw=openpyxl.load_workbook('/workspace/scratch/kfit/verify_1611.xlsx',data_only=True)['Serial Detail']
SD={str(x[2]).strip().upper():x for x in SDw.iter_rows(min_row=2,values_only=True) if x[2] and x[1]=='Serial'}
for r in B:
    x=SD.get(r['serial']); r['inT']=bool(x and x[6]=='Yes'); r['inR']=bool(x and x[3]=='Yes')
pl=collections.Counter(r['k'] for r in B if r['k'])
c=openpyxl.load_workbook('/workspace/scratch/kfit/verify_1611.xlsx')['Compare']
z=lambda v:'' if v in(None,0,'N/A','NA') else str(v)
n=lambda v:v if isinstance(v,(int,float)) else 0
rows=[];pk=[];names=[]
for r in c.iter_rows(min_row=4,values_only=True):
    if not r[0]: continue
    p=pl.get(r[0],0); names.append(r[0])
    rows.append([r[0],z(r[1]),z(p),z(r[3]),z(r[7]),z(r[2]),z(r[11])]); pk.append(len({n(r[1]),n(r[3]),n(r[7])})>1)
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
t2.setStyle(TableStyle(base+[('ALIGN',(1,0),(-1,-1),'LEFT'),('ALIGN',(3,0),(3,-1),'CENTER')]))
T=ParagraphStyle('t',fontName='Helvetica-Bold',fontSize=11.5,leading=14);N=ParagraphStyle('n',fontName='Helvetica',fontSize=8.5,leading=10.5)
cnt=collections.Counter(r['store'] for r in B); nfc=collections.Counter(s[3] for s in srows if s[3])
state={'s':1}
def foot(cv,d):
    cv.saveState();cv.setFont('Helvetica',7.5)
    cv.drawString(0.5*inch,0.3*inch,'Sheet 1: pink = K-Fit OH / RIMSS OH / Tracker OH disagree (Locator not used for color); blank = zero.' if d.page<=PG1[0] else 'Tracker OH/OO and Not Found In use the 10/22 3:59 PM MT tracker, same as KFit_Totals_2026-10-23.')
    cv.drawString(0.5*inch,0.18*inch,'Tracker data: 10/22 3:59 PM MT build, same as KFit_Totals_2026-10-23.pdf.') if d.page<=PG1[0] else None;cv.drawRightString(8*inch,0.3*inch,'Page %d'%d.page);cv.restoreState()
PG1=[99]
def story():
    return [Paragraph('Sheet 1 - K-Fit vs Product Locator vs RIMSS vs Tracker (company totals)',T),
      Paragraph('K-Fit 10/21, RIMSS 10/21, Tracker 10/22 3:59 PM MT (from the 4:11 PM compare). Product Locator = Bonneville units (Sandy, Springville, St. George) in the 24 Kubota Product Locator PDFs. Locator OH = Bonneville units per model as the PDF lists it; reference only, does not affect color; blank = no locator PDF for that model. Tracker OO = Stock orders. %d of %d rows pink.'%(sum(pk),len(rows)),N),Spacer(1,4),t,
      Spacer(1,4),Paragraph('<b>Locator models not on the K-Fit list:</b> %s'%(', '.join(sorted({r['model'] for r in B if not r['k']})) or 'none - every locator model maps to a K-Fit row.'),N),
      PageBreak(),
      Paragraph('Sheet 2 - Product Locator: Bonneville units (%d)'%len(B),T),
      Paragraph('Sorted by model, then serial. Sandy %d, Springville %d, St. George (city shown as Washington) %d. Not Found In: Tracker = not in 10/22 3:59 PM tracker, RIMSS = not in RIMSS 10/21, Both = neither. Counts: %s.'%(cnt['Sandy'],cnt['Springville'],cnt['St. George'],', '.join('%s %d'%kv for kv in sorted(nfc.items()))),N),Spacer(1,4),t2]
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

vt=sum(pl[k] for k in names); vb=sum(1 for r in B if r['k'] in names)
print('PL',{k:pl[k] for k in names if pl.get(k)}); print('B2301',pl.get('B2301'),'B2601',pl.get('B2601'),'tot',vt,vb,len(B))
