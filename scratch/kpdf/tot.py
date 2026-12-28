import openpyxl
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate,Table,TableStyle,Paragraph,Spacer
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
c=openpyxl.load_workbook('/workspace/scratch/kfit/verify_1611.xlsx')['Compare']
z=lambda v:'' if v in(None,0,'N/A','NA') else str(v)
n=lambda v:v if isinstance(v,(int,float)) else 0
rows=[];pk=[]
for r in c.iter_rows(min_row=4,values_only=True):
    if not r[0]: continue
    rows.append([r[0],z(r[1]),z(r[2]),z(r[3]),z(r[7]),z(r[11])]); pk.append(len({n(r[1]),n(r[3]),n(r[7])})>1)
print(len(rows),sum(pk))
t=Table([['Model','K-Fit\nOn Hand','K-Fit\nOn Order','RIMSS\nOn Hand','Tracker\nOn Hand','Tracker\nOn Order']]+rows,colWidths=[1.6*inch]+[0.95*inch]*5,repeatRows=1)
s=[('FONT',(0,0),(-1,-1),'Helvetica',9),('FONT',(0,0),(-1,0),'Helvetica-Bold',9),('GRID',(0,0),(-1,-1),0.3,colors.grey),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#D9E1F2')),('ALIGN',(1,0),(-1,-1),'CENTER'),('VALIGN',(0,0),(-1,-1),'MIDDLE'),('TOPPADDING',(0,1),(-1,-1),1),('BOTTOMPADDING',(0,1),(-1,-1),1.5)]
s+=[('BACKGROUND',(0,i+1),(-1,i+1),colors.HexColor('#FCE4E4')) for i,p in enumerate(pk) if p]
t.setStyle(TableStyle(s))
T=ParagraphStyle('t',fontName='Helvetica-Bold',fontSize=11.5,leading=14);N=ParagraphStyle('n',fontName='Helvetica',fontSize=8.5,leading=10.5)
def foot(cv,d):
    cv.saveState();cv.setFont('Helvetica',7.5);cv.drawString(0.5*inch,0.3*inch,'Company totals, no store split. Pink = on-hand numbers (K-Fit / RIMSS / Tracker) disagree. Blank = zero / none.');cv.drawRightString(8*inch,0.3*inch,'Page %d'%d.page);cv.restoreState()
doc=SimpleDocTemplate('/workspace/KFit_Totals_2026-10-23.pdf',pagesize=letter,leftMargin=0.5*inch,rightMargin=0.5*inch,topMargin=0.4*inch,bottomMargin=0.5*inch,title='KFit Totals 2026-10-23')
doc.build([Paragraph('K-Fit Totals: K-Fit (10/21) vs RIMSS (10/21) vs BEC Tracker (10/22 3:59 PM MT)',T),Paragraph('From KFit_RIMSS_Tracker_Compare_2026-10-22 (4:11 PM MT version). Tracker On Order = Stock orders only.',N),Spacer(1,5),t],onFirstPage=foot,onLaterPages=foot)
