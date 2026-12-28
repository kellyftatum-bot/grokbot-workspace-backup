import openpyxl,datetime
from reportlab.lib.pagesizes import letter,landscape
from reportlab.platypus import SimpleDocTemplate,Table,TableStyle,Paragraph,PageBreak,Spacer
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
b=openpyxl.load_workbook('/workspace/scratch/r1023/out/KFit_RIMSS_Tracker_Compare_2026-10-23.xlsx')
FS=8
st=ParagraphStyle('c',fontName='Helvetica',fontSize=FS,leading=FS+1.5)
hs=ParagraphStyle('h',parent=st,fontName='Helvetica-Bold')
ts=ParagraphStyle('t',fontName='Helvetica-Bold',fontSize=11,leading=13)
ns=ParagraphStyle('n',parent=st,fontSize=8.5)
def fmt(v):
    if v is None or v==0 or (isinstance(v,str) and v.strip().upper() in('N/A','NA','0')): return ''
    if isinstance(v,datetime.datetime): return v.strftime('%m/%d/%y')
    if isinstance(v,float) and v.is_integer(): v=int(v)
    return str(v).replace('&','&amp;').replace('<','&lt;')
def pink(w,r,nc): return any(str(w.cell(r,c).fill.fgColor.rgb or '')[-6:].upper()=='FCE4E4' for c in range(1,nc+1))
def sheet(name,hdr_rows,start,widths,bold_rows=()):
    w=b[name];nc=w.max_column;data=[];pk=[]
    for r in range(start,w.max_row+1):
        vals=[w.cell(r,c).value for c in range(1,nc+1)]
        if name=='Serial Detail':
            vals[1]={'Model Summary':'Summary','Tracker On Order':'On Order'}.get(vals[1],vals[1]); a,z=vals[15],vals[16]; vals=[{'St. George':'St. G','Springville':'Spvl'}.get(v,v) for v in vals[:15]]+['; '.join(str(x) for x in (a,z) if x)]
        if all(v is None for v in vals): continue
        data.append([Paragraph(fmt(v),st) for v in vals]);pk.append(pink(w,r,nc))
    t=Table(hdr_rows+data,colWidths=widths,repeatRows=len(hdr_rows))
    s=[('GRID',(0,0),(-1,-1),0.3,colors.grey),('VALIGN',(0,0),(-1,-1),'TOP'),('BACKGROUND',(0,0),(-1,len(hdr_rows)-1),colors.HexColor('#D9E1F2')),
       ('LEFTPADDING',(0,0),(-1,-1),2),('RIGHTPADDING',(0,0),(-1,-1),2),('TOPPADDING',(0,0),(-1,-1),1),('BOTTOMPADDING',(0,0),(-1,-1),1)]
    s+=extra.get(name,[])
    for i,p in enumerate(pk):
        if p: s.append(('BACKGROUND',(0,i+len(hdr_rows)),(-1,i+len(hdr_rows)),colors.HexColor('#FCE4E4')))
    t.setStyle(TableStyle(s));return t,w
W=10.5*inch
c=b['Compare']
H=lambda x:Paragraph(fmt(x),hs)
h2=[H('K-Fit'),'','',H('RIMSS Wholegood Count (10/23)'),'','','',H(c.cell(2,8).value),'','','','','','','','']
h3=[H(c.cell(3,k).value) for k in range(1,17)]
cw=[0.95]+[0.5]*14+[2.55]; cw=[x*inch for x in cw]; cw[-1]=W-sum(cw[:-1])
extra={'Compare':[('SPAN',(0,0),(2,0)),('SPAN',(3,0),(6,0)),('SPAN',(7,0),(15,0))]}
t1,_=sheet('Compare',[h2,h3],4,cw)
sd=b['Serial Detail'];hd=[H(x) for x in ['Model','Row Type','Serial','In RIMSS','RIMSS Loc','WGID','In Trkr','Trkr Loc','Date In','Days Had','OO Store','OO Qty','Order / SO #','Dealer PO #','Exp. Delivery','OO Status / Summary / Note']]
sw=[0.72,0.6,1.36,0.36,0.55,0.4,0.36,0.55,0.52,0.34,0.5,0.28,0.74,0.62,0.52];sw=[x*inch for x in sw];sw.append(W-sum(sw))
t2,_=sheet('Serial Detail',[hd],2,sw)
def foot(cv,d):
    cv.saveState();cv.setFont('Helvetica',7.5)
    cv.drawString(0.25*inch,0.22*inch,'KFit_RIMSS_Tracker_Compare_2026-10-23 (RIMSS 10/23). Pink = K-Fit OH, RIMSS OH and Tracker OH disagree. Blank = zero / none. Serial Detail: St. G = St. George, Spvl = Springville.')
    cv.drawRightString(10.75*inch,0.22*inch,'Page %d'%d.page);cv.restoreState()
doc=SimpleDocTemplate('/workspace/scratch/r1023/out/KFit_RIMSS_Tracker_Compare_2026-10-23.pdf',pagesize=landscape(letter),leftMargin=0.25*inch,rightMargin=0.25*inch,topMargin=0.3*inch,bottomMargin=0.4*inch,title='KFit RIMSS Tracker Compare 2026-10-23')
doc.build([Paragraph(fmt(c['A1'].value),ts),Spacer(1,4),t1,PageBreak(),Paragraph('Serial Detail',ts),Spacer(1,4),t2],onFirstPage=foot,onLaterPages=foot)
