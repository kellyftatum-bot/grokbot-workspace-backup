import pickle,datetime as dt,collections
from reportlab.lib.pagesizes import letter,landscape
from reportlab.platypus import BaseDocTemplate,Frame,PageTemplate,Table,TableStyle,Paragraph,Spacer,CondPageBreak
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
R=pickle.load(open('/tmp/rows_k7968.pkl','rb'))
# reapply Kelly-confirmed relabels (as in workbook)
for x in R['Attachments']:
    if str(x[1])=='1187506' and x[10]=='Tracker only': x[10]='Match'
    if str(x[0])=='AP-HD80LC' and str(x[1])=='2381049' and str(x[10]).startswith('RIMSS only'): x[10]='Match'
    if x[0]=='K7402' and str(x[1]) in ('K7426-5001','K7426-5002','K7426-5003') and x[10]=='RIMSS only': x[10]='Match'
S={'RIMSS only':[],'Tracker only':[],'RIMSS only (sold on tracker)':[]}
for tab,L in R.items():
    for x in L:
        k='RIMSS only (sold on tracker)' if x[10]=='RIMSS only (sold on tracker)' else x[10].split(' (')[0]
        if k not in S: continue
        store=x[3] if x[2]=='Yes' else x[6]
        d=x[8]; days=x[9] or ''
        S[k].append([store,'Equip' if tab=='Equipment' else 'Attach',str(x[0] or ''),str(x[1] or ''),d.strftime('%m/%d/%Y') if d else '',days,str(x[4] or '') if x[2]=='Yes' else '', x[10][len(k):].strip(' ()') if k=='RIMSS only' else ''])
SO={'Sandy':0,'Springville':1,'St. George':2}
for k in S: S[k].sort(key=lambda r:(SO.get(r[0],9),r[0],r[2],r[3]))
print({k:len(v) for k,v in S.items()},{k:collections.Counter(r[1] for r in v) for k,v in S.items()})
pickle.dump(S,open('/tmp/only.pkl','wb'))
PW,PH=landscape(letter);M=22;G=14;fw=(PW-2*M-G)/2
st=ParagraphStyle('h',fontName='Helvetica-Bold',fontSize=9.5,textColor=colors.HexColor('#1F4E78'),spaceBefore=2,spaceAfter=2)
nt=ParagraphStyle('n',fontName='Helvetica',fontSize=6.5,leading=8)
H=['Store','Type','Model','Serial','Date In','Days','WGID']
W=[0.62,0.42,0.95,1.38,0.6,0.35,0.48]; W=[w*72 for w in W]; sc=fw/sum(W); W=[w*sc for w in W]
FILL={'RIMSS only':'#FCE4D6','Tracker only':'#FFF2CC','RIMSS only (sold on tracker)':'#FCE4D6'}
story=[Paragraph('RIMSS vs BEC Tracker - only-in-one lists, 10/22/2026',ParagraphStyle('t',fontName='Helvetica-Bold',fontSize=12,textColor=colors.HexColor('#1F4E78'))),
 Paragraph('From RIMSS_vs_Tracker_2026-10-21.xlsx (rebuilt 10/22: tracker as uploaded 10/22 3:59 PM MT, RIMSS Wholegood Count 10/20). Equipment + Attachments. Store = RIMSS location for RIMSS rows, tracker location for tracker rows. Model on RIMSS rows is the RIMSS model; WGID is RIMSS. Days held as of 10/22/2026, blank if no date or 0. * = RIMSS record our tracker row lists but does not count (qty lower than serials listed). Kelly-confirmed K7426-5001/2/3, 1187506 and AP-HD80LC 2381049 (on the Sandy SVL97) excluded.',nt),Spacer(1,3)]
for k,L in S.items():
    story.append(CondPageBreak(40));story.append(Paragraph(f'{k} - {len(L)} rows',st))
    data=[H]+[[r[0],r[1],r[2],r[3]+(' *' if r[7] else ''),r[4],r[5],r[6]] for r in L]
    t=Table(data,colWidths=W,repeatRows=1,rowHeights=8.2)
    sty=[('FONT',(0,0),(-1,-1),'Helvetica',6.3),('FONT',(0,0),(-1,0),'Helvetica-Bold',6.3),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#1F4E78')),('TEXTCOLOR',(0,0),(-1,0),colors.white),
     ('GRID',(0,0),(-1,-1),0.25,colors.HexColor('#BFBFBF')),('TOPPADDING',(0,0),(-1,-1),0),('BOTTOMPADDING',(0,0),(-1,-1),1.2),('LEFTPADDING',(0,0),(-1,-1),2),('RIGHTPADDING',(0,0),(-1,-1),2),('VALIGN',(0,0),(-1,-1),'MIDDLE'),('ALIGN',(4,0),(-1,-1),'CENTER')]
    for i in range(1,len(data)):
        if i%2==0: sty.append(('BACKGROUND',(0,i),(-1,i),colors.HexColor('#F5F5F5')))
        if i>1 and data[i][0]!=data[i-1][0]: sty.append(('LINEABOVE',(0,i),(-1,i),1,colors.HexColor('#1F4E78')))
    t.setStyle(TableStyle(sty));story.append(t);story.append(Spacer(1,6))
def foot(c,d):
    c.setFont('Helvetica',7);c.drawRightString(PW-M,12,f'Page {d.page}');c.drawString(M,12,'RIMSS vs BEC Tracker only-in-one lists - 10/22/2026')
doc=BaseDocTemplate('/workspace/RIMSS_vs_Tracker_Only_Lists_2026-10-22.pdf',pagesize=landscape(letter),leftMargin=M,rightMargin=M,topMargin=M,bottomMargin=24,title='RIMSS vs Tracker Only Lists 10/22/2026')
fr=[Frame(M,24,fw,PH-M-24,id='a',leftPadding=0,rightPadding=0,topPadding=0,bottomPadding=0),Frame(M+fw+G,24,fw,PH-M-24,id='b',leftPadding=0,rightPadding=0,topPadding=0,bottomPadding=0)]
doc.addPageTemplates([PageTemplate(frames=fr,onPage=foot)]);doc.build(story)
