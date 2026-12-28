import openpyxl
base=open('mk.py').read().split("H=['K-Fit Item'")[0]
def run(path):
    g={};exec(base.replace('/workspace/inventory/BEC_Inventory_Tracker.xlsx',path),g);return g
G0=run('/workspace/scratch/live_tracker.xlsx'); G1=run('/workspace/inventory/BEC_Inventory_Tracker.xlsx')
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
