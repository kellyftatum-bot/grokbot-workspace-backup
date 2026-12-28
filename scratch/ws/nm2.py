import openpyxl,json,copy
from openpyxl.styles import Font,PatternFill,Border,Side,Alignment
LM={'Sandy K LLC/Sandy':'Sandy','Sandy K LLC/Springville':'Springville','Sandy K LLC/St George':'St. George'}
NM=dict(json.load(open('/tmp/nm.json')))
p='/workspace/Wrong_Serials_2026-10-22.xlsx';wb=openpyxl.load_workbook(p);ws=wb['Wrong Serials']
units=[r for r in ws.iter_rows(min_row=5,max_row=43,values_only=True)]
assert len(units)==39 and set(u[0] for u in units)==set(NM)
order={'Sandy':0,'Springville':1,'St. George':2}
units.sort(key=lambda r:(order[r[4]],r[2],r[3]))
G=[]  # (store,[rows])
for u in units:
    rs=[[u[4] if i==0 else '',u[3] if i==0 else '',u[2] if i==0 else '',e['serial'],e['model'],LM.get(e['location'],e['location']),e['wgid'],''] for i,e in enumerate(NM[u[0]])]
    G.append((u[4],rs))
H=['Store','Tracker Serial','Tracker Model','RIMSS Serial (likely match)','RIMSS Model','RIMSS Location','WGID','Checked']
NR=sum(len(r) for s,r in G);print('pairs',NR)
# ---- xlsx: replace section with new sheet
hdr_style=[copy.copy(ws.cell(3,c)._style) for c in range(1,11)];grp_fill=copy.copy(ws['A4'].fill);grp_font=copy.copy(ws['A4'].font)
for m in list(ws.merged_cells.ranges): ws.unmerge_cells(str(m))
ws.delete_rows(4,40)
ws.merge_cells('A1:J1');ws.merge_cells('A2:J2');ws.merge_cells('A4:J4')
ws['A1'].value='Tracker units with duplicate serials vs RIMSS (Wholegood Count 10/20/2026) - tracker build 10/22/2026 1:44 PM MT'
ws['A2'].value=ws['A2'].value+' Near-match (likely typo) serials are on the Near-Match tab.'
ws.auto_filter.ref=f'A3:J{ws.max_row}'
n=wb.create_sheet('Near-Match',0)
n['A1'].value='Near-Match Serials, BEC Tracker vs RIMSS, 10/22/2026';n['A1'].font=copy.copy(ws['A1'].font);n.merge_cells('A1:H1')
n['A2'].value=f'39 tracker serials with no exact RIMSS match, {NR} RIMSS candidate rows (every near-match RIMSS serial not on any tracker row). Tracker build 10/22/2026 1:44 PM MT.';n.merge_cells('A2:H2')
for c,h in enumerate(H,1):
    x=n.cell(3,c,h);x._style=copy.copy(hdr_style[c-1])
thin=Side(style='thin',color='8EA9DB');grid=Border(left=thin,right=thin,top=thin,bottom=thin)
top=Border(left=thin,right=thin,bottom=thin,top=Side(style='medium',color='8EA9DB'))
r=4;cur=None
for s,rs in G:
    if s!=cur:
        cur=s;k=sum(1 for t,_ in G if t==s)
        n.cell(r,1,f'{s} ({k} tracker serials)');n.merge_cells(f'A{r}:H{r}')
        for c in range(1,9): n.cell(r,c).fill=copy.copy(grp_fill)
        n.cell(r,1).font=copy.copy(grp_font);r+=1
    for i,row in enumerate(rs):
        for c,v in enumerate(row,1):
            x=n.cell(r,c,v if v!='' else None);x.border=top if i==0 else grid;x.font=Font(name='Calibri',size=10,bold=(c==2))
        r+=1
for c,w in zip('ABCDEFGH',[12,24,14,26,14,14,9,10]): n.column_dimensions[c].width=w
n.freeze_panes='A4';n.print_title_rows='3:3';n.page_setup.orientation='landscape';n.page_setup.fitToWidth=1;n.page_setup.fitToHeight=0;n.sheet_properties.pageSetUpPr.fitToPage=True
c=wb['Counts']
for i in range(2,c.max_row+1):
    if str(c.cell(i,1).value).startswith('Likely typo'): c.cell(i,1).value='Likely typo (near-match RIMSS serial) - see Near-Match tab (%d candidate rows)'%NR
wb.save(p)
# ---- PDF
from reportlab.lib.pagesizes import letter,landscape
from reportlab.platypus import SimpleDocTemplate,Table,TableStyle,Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
P=ParagraphStyle('p',fontName='Helvetica',fontSize=7,leading=8)
HS=ParagraphStyle('h',parent=P,fontName='Helvetica-Bold',textColor=colors.white)
data=[[Paragraph(h,HS) for h in H]];st=[];cur=None
for s,rs in G:
    if s!=cur:
        cur=s;k=sum(1 for t,_ in G if t==s);data.append([f'{s} ({k} tracker serials)']+['']*7);g=len(data)-1
        st+=[('SPAN',(0,g),(-1,g)),('BACKGROUND',(0,g),(-1,g),colors.HexColor('#DDEBF7')),('FONT',(0,g),(-1,g),'Helvetica-Bold',7.5)]
    else: st.append(('LINEABOVE',(0,len(data)),(-1,len(data)),0.9,colors.HexColor('#8EA9DB')))
    for i,row in enumerate(rs):
        data.append(row)
        if i==0: st.append(('FONT',(1,len(data)-1),(1,len(data)-1),'Helvetica-Bold',7))
W=[0.75,1.75,1.05,1.85,1.05,0.95,0.6,0.65]
SPLIT=-(-len(data)//2)
def tbl(d,first):
    t=Table(d,colWidths=[w*72 for w in W],repeatRows=1)
    t.setStyle(TableStyle([('FONT',(0,1),(-1,-1),'Helvetica',7),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#1F3864')),
      ('INNERGRID',(0,0),(-1,-1),0.25,colors.HexColor('#C9D7EE')),('BOX',(0,0),(-1,-1),0.5,colors.HexColor('#8EA9DB')),
      ('TOPPADDING',(0,0),(-1,-1),0.6),('BOTTOMPADDING',(0,0),(-1,-1),0.6),('VALIGN',(0,0),(-1,-1),'MIDDLE')]+st))
    return t
T=ParagraphStyle('t',fontName='Helvetica-Bold',fontSize=13,leading=15)
S=ParagraphStyle('s',parent=P,fontSize=7.5,leading=9,spaceBefore=2,spaceAfter=3,textColor=colors.HexColor('#444444'))
def foot(c,d):
    c.setFont('Helvetica',7);c.drawRightString(10.6*72,0.22*72,f'Page {d.page}');c.drawString(0.4*72,0.22*72,'Tracker build 10/22/2026 1:44 PM MT; RIMSS Wholegood Count 10/20/2026')
doc=SimpleDocTemplate('/workspace/Near_Match_Serials_2026-10-22.pdf',pagesize=landscape(letter),leftMargin=29,rightMargin=29,topMargin=22,bottomMargin=30,title='Near-Match Serials, BEC Tracker vs RIMSS, 10/22/2026')
doc.build([Paragraph('Near-Match Serials, BEC Tracker vs RIMSS, 10/22/2026',T),Paragraph(f'39 tracker serials with no exact RIMSS match; {NR} rows, one per tracker serial / RIMSS candidate pair (every near-match RIMSS serial not on any tracker row). Tracker serial and model are shown on the first row of each group. Check the plate and tick Checked.',S),tbl(data,1)],onFirstPage=foot,onLaterPages=foot)
