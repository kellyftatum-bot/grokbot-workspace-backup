import openpyxl,re,os
from reportlab.lib.pagesizes import letter,landscape
from reportlab.platypus import SimpleDocTemplate,Table,TableStyle,Paragraph,Spacer
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
ws=openpyxl.load_workbook('/workspace/Wrong_Serials_2026-10-22.xlsx')['Wrong Serials']
rows=[r for r in ws.iter_rows(min_row=5,max_row=43,values_only=True)]
assert len(rows)==39 and all(r[5].startswith('Likely typo') for r in rows)
def compact(ser,n):
    xs=[x.strip() for x in ser.replace('...','').split(' / ') if x.strip()]
    out=[];prev=None
    for x in xs:
        m=re.match(r'^(.*[-\s])(\w+)$',x)
        if prev and m and m.group(1)==prev: out.append(m.group(2))
        else: out.append(x); prev=m.group(1) if m else None
    s=' / '.join(out)
    if n>len(xs): s+=f' (+{n-len(xs)} more)'
    return s
order={'Sandy':0,'Springville':1,'St. George':2}
rows.sort(key=lambda r:(order[r[4]],r[2],r[3]))
P=ParagraphStyle('p',fontName='Helvetica',fontSize=7.5,leading=8.5)
H=ParagraphStyle('h',parent=P,fontName='Helvetica-Bold',textColor=colors.white)
data=[[Paragraph(h,H) for h in ['Store','Model','Serial on Tracker','Likely Correct Serial (RIMSS)','RIMSS Loc.','WGID','Record ID','Checked']]]
grp=[];cur=None
for r in rows:
    if r[4]!=cur:
        cur=r[4];n=sum(1 for x in rows if x[4]==cur)
        data.append([Paragraph(f'<b>{cur} ({n})</b>',P)]+['']*7);grp.append(len(data)-1)
    m=re.search(r'(\d+) near-match',r[5]);n=int(m.group(1)) if m else 1
    wg=r[9] or ''; nw=len(wg.split(' / '))
    if n>nw: wg+=f' (+{n-nw})'
    data.append([r[4],r[2],r[3],Paragraph(compact(r[6],n),P),r[7] or '',Paragraph(wg,P),r[0],''])
W=[0.7,0.85,1.5,2.75,0.8,2.05,0.7,0.65]
t=Table(data,colWidths=[w*72 for w in W],repeatRows=1)
st=[('FONT',(0,1),(-1,-1),'Helvetica',7.5),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#1F3864')),
    ('GRID',(0,0),(-1,-1),0.4,colors.HexColor('#8EA9DB')),('VALIGN',(0,0),(-1,-1),'MIDDLE'),
    ('TOPPADDING',(0,0),(-1,-1),1.5),('BOTTOMPADDING',(0,0),(-1,-1),1.5)]
for g in grp: st+= [('SPAN',(0,g),(-1,g)),('BACKGROUND',(0,g),(-1,g),colors.HexColor('#DDEBF7'))]
t.setStyle(TableStyle(st))
T=ParagraphStyle('t',fontName='Helvetica-Bold',fontSize=13,leading=15)
S=ParagraphStyle('s',parent=P,spaceBefore=2,spaceAfter=3,textColor=colors.HexColor('#444444'))
def foot(c,d):
    c.setFont('Helvetica',7);c.drawRightString(10.6*72,0.22*72,f'Page {d.page}');c.drawString(0.4*72,0.22*72,'Tracker build 10/22/2026 1:44 PM MT; RIMSS Wholegood Count 10/20/2026')
doc=SimpleDocTemplate('/workspace/Near_Match_Serials_2026-10-22.pdf',pagesize=landscape(letter),leftMargin=29,rightMargin=29,topMargin=22,bottomMargin=30,title='Near-Match Serials, BEC Tracker vs RIMSS, 10/22/2026')
doc.build([Paragraph('Near-Match Serials, BEC Tracker vs RIMSS, 10/22/2026',T),Paragraph('39 tracker serials with no exact RIMSS match but a close RIMSS serial not on any tracker row. Check the plate and tick Checked. "(+N more)" = additional near matches not listed.',S),t],onFirstPage=foot,onLaterPages=foot)
