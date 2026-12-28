import openpyxl
base=open('mk.py').read().split("H=['K-Fit Item'")[0]
def run(path):
    g={};exec(base.replace('/workspace/inventory/BEC_Inventory_Tracker.xlsx',path),g);return g
G0=run('/workspace/scratch/cmp/trk_before_k7968.xlsx'); G1=run('/workspace/inventory/BEC_Inventory_Tracker.xlsx')
f='/workspace/KFit_RIMSS_Tracker_Compare_2026-10-22.xlsx';wb=openpyxl.load_workbook(f);c=wb['Compare']
from openpyxl.styles import PatternFill
pink=PatternFill('solid',fgColor='FCE4E4');none=PatternFill(fill_type=None)
z=lambda v: None if v in (0,'n/a','N/A') else v
H=[c.cell(3,k).value for k in range(1,17)]
mid={x[0]:x for x in G0['out']}
def vals(x): return [x[0]]+[z(v) for v in (x[1:7]+x[8:16])]+[x[16]]
log=[]
for x in G1['out']:
    r=next(r for r in range(4,c.max_row+1) if c.cell(r,1).value==x[0])
    old=[c.cell(r,k).value for k in range(1,17)];m=vals(mid[x[0]]);new=vals(x)
    for k in range(2,17):
        if old[k-1]!=new[k-1] or old[k-1]!=m[k-1]:
            log.append((x[0],H[k-1],old[k-1],m[k-1],new[k-1]))
        c.cell(r,k).value=new[k-1]
    fill=pink if new[15]!='Agree' else none
    for k in range(1,17):
        if old[15]!=new[15]: c.cell(r,k).fill=fill
for l in log: print(l)
G=G1
del wb['Serial Detail'];wb.save(f)
wb=openpyxl.load_workbook(f);c=wb['Compare']
c.cell(2,8).value='BEC Tracker (10/22 3:59 PM MT upload, RIMSS models; tracker locations kept)'
n=wb['Notes & Gaps'];n.append(["10/22 4:10 PM MT rebuild from the 3:59 PM MT tracker. Rows that changed status vs the 1:44 PM version: "+(', '.join(sorted({l[0] for l in log if l[1]=='Disagreement'})) or 'none')+". The new SN-note / WGID-in-ID matching only links attachment rows (K7968 etc.), so it doesn't change any machine count here."])
n.cell(n.max_row,1).alignment=openpyxl.styles.Alignment(wrap_text=True,vertical='top');n.cell(n.max_row,1).font=openpyxl.styles.Font(name='Calibri',size=10)
wb.save(f)
