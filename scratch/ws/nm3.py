import openpyxl,json,copy,re
from openpyxl.styles import Font,PatternFill,Border,Side
LM={'Sandy K LLC/Sandy':'Sandy','Sandy K LLC/Springville':'Springville','Sandy K LLC/St George':'St. George'}
NM=dict(json.load(open('/tmp/nm.json')))
FX=json.load(open('/tmp/fixed.json'))
for f in FX:
    if f['rmod'] is None: f['told']=f['rmod']='K7130'; f['note']='on Sold - Still Listed'
    if f['store']=='Springville' and f['tser']=='KBCZ053CVS1L48918': f['told']='SVL75-3HFCC (duplicate row, removed)'
units=[r for r in openpyxl.load_workbook('/workspace/scratch/ws/pre_nm.xlsx')['Wrong Serials'].iter_rows(min_row=5,max_row=43,values_only=True)]
assert len(units)==39
order={'Sandy':0,'Springville':1,'St. George':2}
units.sort(key=lambda r:(order[r[4]],r[2],r[3]))
FX.sort(key=lambda f:(order[f['store']],str(f['told']),f['tser']))
H=['Store','Tracker Serial','Tracker Model','RIMSS Serial','RIMSS Model','RIMSS Location','WGID','Status','Checked']
G={s:[] for s in order}   # store -> list of groups (kind,rows)
for u in units:
    G[u[4]].append(('N',[[u[4] if i==0 else '',u[3] if i==0 else '',u[2] if i==0 else '',e['serial'],e['model'],LM.get(e['location'],e['location']),e['wgid'],'Needs check' if i==0 else '',''] for i,e in enumerate(NM[u[0]])]))
for f in FX:
    G[f['store']].append(('F',[[f['store'],f['tser'],f['told'],f['rser'],f['rmod'],f['rloc'],f['wgid'],'Fixed','']]))
nN=sum(len(r) for s in G for k,r in G[s] if k=='N');nF=len(FX)
print('needs-check rows',nN,'groups',len(units),'fixed',nF)
LEG='Legend: white rows = Needs check (near-match: tracker serial has no exact RIMSS match; every close RIMSS serial is listed, tracker serial shown on the first row of each group). Green rows = Fixed today from RIMSS: Tracker Model is the OLD model the tracker had, RIMSS Model is the corrected model now on the tracker (serial-spelling fixes show the old spelling under Tracker Serial).'
GREEN='E2EFDA'
p='/workspace/Wrong_Serials_2026-10-22.xlsx';wb=openpyxl.load_workbook(p)
ws=wb['Wrong Serials'];hdr=[copy.copy(ws.cell(3,c)._style) for c in range(1,11)];gf=copy.copy(ws['A4'].fill);gfo=copy.copy(ws['A4'].font)
# drop 1187506 from duplicates
for m in list(ws.merged_cells.ranges): ws.unmerge_cells(str(m))
for i in range(ws.max_row,4,-1):
    if str(ws.cell(i,4).value)=='1187506': ws.delete_rows(i)
nd=ws.max_row-4
ws['A4'].value=f'Duplicate serial across tracker rows ({nd})'
for r in (1,2,4): ws.merge_cells(f'A{r}:J{r}')
ws.auto_filter.ref=f'A3:J{ws.max_row}'
del wb['Near-Match'];n=wb.create_sheet('Near-Match',0)
n['A1'].value='Near-Match and Fixed Serials, BEC Tracker vs RIMSS, 10/22/2026';n['A1'].font=copy.copy(ws['A1'].font);n.merge_cells('A1:I1')
n['A2'].value=f'{len(units)} near-match tracker serials ({nN} RIMSS candidate rows, Needs check) and {nF} units fixed from RIMSS today (Fixed). Tracker build 10/22/2026 1:44 PM MT.';n.merge_cells('A2:I2')
n['A3'].value=LEG;n.merge_cells('A3:I3');n['A3'].alignment=openpyxl.styles.Alignment(wrap_text=True,vertical='top');n.row_dimensions[3].height=42
for c,h in enumerate(H,1): n.cell(4,c,h)._style=copy.copy(hdr[min(c-1,9)])
thin=Side(style='thin',color='8EA9DB');grid=Border(left=thin,right=thin,top=thin,bottom=thin)
top=Border(left=thin,right=thin,bottom=thin,top=Side(style='medium',color='8EA9DB'))
r=5
for s in order:
    k=G[s];nn=sum(1 for t,_ in k if t=='N');ff=sum(1 for t,_ in k if t=='F')
    n.cell(r,1,f'{s} - {nn} needs check, {ff} fixed');n.merge_cells(f'A{r}:I{r}')
    for c in range(1,10): n.cell(r,c).fill=copy.copy(gf)
    n.cell(r,1).font=copy.copy(gfo);r+=1
    for kind,rs in k:
        for i,row in enumerate(rs):
            for c,v in enumerate(row,1):
                x=n.cell(r,c,v if v!='' else None);x.border=top if (i==0 and kind=='N') else grid;x.font=Font(name='Calibri',size=10,bold=(c==2 and kind=='N'))
                if kind=='F': x.fill=PatternFill('solid',fgColor=GREEN)
            r+=1
for c,w in zip('ABCDEFGHI',[12,24,30,24,34,14,9,12,10]): n.column_dimensions[c].width=w
n.freeze_panes='A5';n.print_title_rows='4:4';n.page_setup.orientation='landscape';n.page_setup.fitToWidth=1;n.page_setup.fitToHeight=0;n.sheet_properties.pageSetUpPr.fitToPage=True
c=wb['Counts']
for i in range(c.max_row,1,-1): c.delete_rows(i)
for row in [('Likely typo (near-match RIMSS serial) - Needs check, see Near-Match tab (%d candidate rows)'%nN,len(units)),
            ('Duplicate serial across tracker rows (1187506 removed: Kelly confirmed one unit at each store)',nd),
            ('Total needing check',len(units)+nd),
            ('Fixed from RIMSS today (green on Near-Match tab)',nF),
            ('Excluded: part-count rows with no serial',263)]: c.append(row)
wb.save(p)
# PDF
from reportlab.lib.pagesizes import letter,landscape
from reportlab.platypus import SimpleDocTemplate,Table,TableStyle,Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
P=ParagraphStyle('p',fontName='Helvetica',fontSize=6.8,leading=7.6)
HS=ParagraphStyle('h',parent=P,fontName='Helvetica-Bold',textColor=colors.white)
data=[[Paragraph(h,HS) for h in H]];st=[]
for s in order:
    k=G[s];nn=sum(1 for t,_ in k if t=='N');ff=len(k)-nn
    data.append([f'{s} - {nn} needs check, {ff} fixed']+['']*8);g=len(data)-1
    st+=[('SPAN',(0,g),(-1,g)),('BACKGROUND',(0,g),(-1,g),colors.HexColor('#DDEBF7')),('FONT',(0,g),(-1,g),'Helvetica-Bold',7.5)]
    first=True
    for kind,rs in k:
        if not first and kind=='N': st.append(('LINEABOVE',(0,len(data)),(-1,len(data)),0.9,colors.HexColor('#8EA9DB')))
        first=False
        for i,row in enumerate(rs):
            data.append(row);q=len(data)-1
            if kind=='F': st.append(('BACKGROUND',(0,q),(-1,q),colors.HexColor('#'+GREEN)))
            elif i==0: st.append(('FONT',(1,q),(1,q),'Helvetica-Bold',6.4))
W=[0.7,1.4,1.6,1.4,2.05,0.85,0.5,0.7,0.6]
t=Table(data,colWidths=[w*72 for w in W],repeatRows=1)
t.setStyle(TableStyle([('FONT',(0,1),(-1,-1),'Helvetica',6.4),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#1F3864')),
  ('INNERGRID',(0,0),(-1,-1),0.25,colors.HexColor('#C9D7EE')),('BOX',(0,0),(-1,-1),0.5,colors.HexColor('#8EA9DB')),
  ('TOPPADDING',(0,0),(-1,-1),0.2),('BOTTOMPADDING',(0,0),(-1,-1),0.3),('VALIGN',(0,0),(-1,-1),'MIDDLE')]+st))
T=ParagraphStyle('t',fontName='Helvetica-Bold',fontSize=13,leading=15)
S=ParagraphStyle('s',parent=P,fontSize=7.3,leading=8.6,spaceBefore=1,spaceAfter=3,textColor=colors.HexColor('#333333'))
def foot(c,d):
    c.setFont('Helvetica',7);c.drawRightString(10.6*72,0.22*72,f'Page {d.page}');c.drawString(0.4*72,0.22*72,'Tracker build 10/22/2026 1:44 PM MT; RIMSS Wholegood Count 10/20/2026')
doc=SimpleDocTemplate('/workspace/Near_Match_Serials_2026-10-22.pdf',pagesize=landscape(letter),leftMargin=29,rightMargin=29,topMargin=20,bottomMargin=28,title='Near-Match Serials, BEC Tracker vs RIMSS, 10/22/2026')
doc.build([Paragraph('Near-Match Serials, BEC Tracker vs RIMSS, 10/22/2026',T),Paragraph(f'{len(units)} near-match tracker serials ({nN} rows) plus {nF} units fixed from RIMSS today. '+LEG,S),t],onFirstPage=foot,onLaterPages=foot)
