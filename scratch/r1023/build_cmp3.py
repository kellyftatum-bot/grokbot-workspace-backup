import openpyxl,shutil,re
from openpyxl.styles import PatternFill,Alignment,Font
R='/workspace/scratch/r1023/RIMSS_Wholegood_Count_2026-10-23.xlsx'
F='/workspace/scratch/r1023/out/KFit_RIMSS_Tracker_Compare_2026-10-23.xlsx'
base=open('mk.py').read().split("H=['K-Fit Item'")[0].replace('/workspace/scratch/rimss/RIMSS_2026-10-21.xlsx',R).replace('/workspace/inventory/BEC_Inventory_Tracker.xlsx','/workspace/inventory/BEC_Inventory_Tracker.xlsx')
assert R in base
g={};exec(base,g)
shutil.copy('verify_1611.xlsx',F)
wb=openpyxl.load_workbook(F);c=wb['Compare']
pink=PatternFill('solid',fgColor='FCE4E4');none=PatternFill(fill_type=None)
z=lambda v: None if v in (0,'n/a','N/A') else v
def vals(x): return [x[0]]+[z(v) for v in (x[1:7]+x[8:16])]+[x[16]]
bad3=lambda x: len({x[1] or 0,x[3] or 0,x[8] or 0})>1
npink=0
for x in g['out']:
    r=next(r for r in range(4,c.max_row+1) if c.cell(r,1).value==x[0])
    for k,v in enumerate(vals(x),1): c.cell(r,k).value=v
    b=bad3(x);npink+=b
    for k in range(1,17): c.cell(r,k).fill=pink if b else none
c['D2']='RIMSS Wholegood Count (10/23)'
c['H2']='BEC Tracker (uploaded to OneDrive 10/23 3:33 PM MT: Wholegoods pulled 10/23 12:48 PM, RIMSS 10/23 models, Date-Out = not on hand, 94037 sold per Kelly)'
del wb['Serial Detail'];wb.save(F)
s=open('one_final.py').read().split('\n',3)[3]
s=s.replace("f='/workspace/KFit_RIMSS_Tracker_Compare_2026-10-22.xlsx'","f=%r"%F).replace('dt.date(2026,10,22)','dt.date(2026,10,23)')
s=s.replace("bad=row[15]!='Agree'","bad=len({row[1] or 0,row[3] or 0,row[7] or 0})>1")
s=s.replace("fill=pink if nt else None);nser+=1","fill=None);nser+=1")
assert "2026,10,23" in s and 'row[7] or 0' in s and 'fill=None);nser' in s
g2=dict(g);exec("import re,openpyxl,datetime as dt\n"+s,g2)
wb=openpyxl.load_workbook(F);n=wb['Notes & Gaps']
n.append(["10/23 12:43 PM MT rebuild: RIMSS columns and Serial Detail now come from Kelly's 'RIMSS WG 10.23.26' (1,423 records; the new export has no New/Used column, so Used status was carried from the 10/20 file by WGID - 12 units; anything new is treated as New). Tracker columns come from the tracker uploaded to OneDrive 10/23 3:33 PM MT (built 1:43 PM MT (BEC Wholegoods sheet re-pulled 10/23 12:48 PM MT, RIMSS 10/23 models/WGIDs, rule: any unit with Date-Out filled is sold/out; B2601 KBUB6BHRHT1D94037 marked sold per Kelly 10/23; RIMSS model changes approved by Kelly 10/23). Pink = K-Fit OH, RIMSS OH and Tracker OH don't all agree (on-order differences are listed but not pink)."])
n.cell(n.max_row,1).alignment=Alignment(wrap_text=True,vertical='top');n.cell(n.max_row,1).font=Font(name='Calibri',size=10)
wb.save(F);print('pink',npink,wb.sheetnames)
import json;json.dump(g['out'],open('/workspace/scratch/r1023/out/out3.json','w'),default=str)
