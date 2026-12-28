from openpyxl import load_workbook
from openpyxl.styles import Font,PatternFill,Border,Side,Alignment
f='KFit_RIMSS_Tracker_Compare_2026-10-22.xlsx';wb=load_workbook(f);ws=wb['Compare']
print(ws.merged_cells.ranges)
for m in list(ws.merged_cells.ranges): ws.unmerge_cells(str(m))
ws.delete_cols(8)
ws.merge_cells('A1:S1');ws.merge_cells('A2:C2');ws.merge_cells('D2:G2');ws.merge_cells('H2:O2')
ws['A1']="K-Fit vs RIMSS vs BEC Tracker - items on Kelly's K-Fit sheet dated 10/21/2026 (K-Fit is company-wide, no store split)"
s=Side(style='thin',color='D9D9D9');B=Border(left=s,right=s,top=s,bottom=s)
navy=PatternFill('solid',fgColor='1F4E78');sub=PatternFill('solid',fgColor='DDEBF7');pink=PatternFill('solid',fgColor='FCE4E4');none=PatternFill(fill_type=None)
W={'A':16,'P':34,'Q':30,'R':40,'S':26}
for c in 'BCDEFGHIJKLMNO': W[c]=11
for k,v in W.items(): ws.column_dimensions[k].width=v
ws['A1'].font=Font(name='Calibri',size=13,bold=True,color='1F4E78');ws.row_dimensions[1].height=22
for c in ws[2]: c.font=Font(name='Calibri',bold=True,color='1F4E78');c.fill=sub;c.alignment=Alignment(horizontal='center');c.border=B
for c in ws[3]: c.font=Font(name='Calibri',bold=True,color='FFFFFF');c.fill=navy;c.alignment=Alignment(horizontal='center',vertical='center',wrap_text=True);c.border=B
ws.row_dimensions[3].height=32
n=0
for r in range(4,ws.max_row+1):
  bad=bool(ws.cell(r,16).value); n+=bad
  for c in ws[r]:
    c.font=Font(name='Calibri',size=10,bold=(c.column==1));c.fill=pink if bad else none;c.border=B
    c.alignment=Alignment(horizontal='center' if 2<=c.column<=15 else 'left',vertical='top',wrap_text=c.column>=16)
ws.freeze_panes='B4';ws.auto_filter.ref=f'A3:S{ws.max_row}'
ng=wb['Notes & Gaps']
for row in ng.iter_rows():
  for c in row:
    if isinstance(c.value,str) and 'RIMSS On Order = n/a' in c.value: c.value='RIMSS Wholegood Count has no on-order data, so no RIMSS on-order column is shown. RIMSS used units excluded.'
    c.font=Font(name='Calibri',size=10);c.alignment=Alignment(wrap_text=True,vertical='top')
ng.column_dimensions['A'].width=110
wb.save(f);print('highlighted',n,ws.max_row-3)
