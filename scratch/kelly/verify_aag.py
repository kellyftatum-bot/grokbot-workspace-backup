import openpyxl, re, sys
sys.path.insert(0,'/workspace/inventory'); import scott_masters as sm
wb=openpyxl.load_workbook('/workspace/inventory/BEC_Inventory_Tracker.xlsx')
print(wb.sheetnames[:5])
ws=wb['At-A-Glance']
last=max(r for r in range(2,ws.max_row+1) if ws.cell(r,1).value and not str(ws.cell(r,1).value).startswith(('TOTALS','Attachments on','Other','All','Machines','Live')) and r<140)
print('data rows 2..',last)
for r in range(last+1, ws.max_row+1):
    v=[ws.cell(r,c).value for c in range(1,9)]
    if any(v): print(r, [str(x)[:70] if x is not None else None for x in v])
# compare per-part vs Bucket Master Y rows (same part #)
bm=wb['Bucket Master']; bmv={}
for r in range(3,bm.max_row):
    p=bm.cell(r,5).value
    if p and bm.cell(r,13).value in ('Y','-'):
        oh=sum(bm.cell(r,c).value or 0 for c in (7,9,11) if isinstance(bm.cell(r,c).value,(int,float)))
        oo=sum(bm.cell(r,c).value or 0 for c in (8,10,12) if isinstance(bm.cell(r,c).value,(int,float)))
        bmv.setdefault(sm.N(p),[]).append((oh,oo,bm.cell(r,2).value))
mism=[]
for r in range(2,last+1):
    p=sm.N(ws.cell(r,1).value); oh=ws.cell(r,3).value or 0; oo=ws.cell(r,4).value or 0
    cands=bmv.get(p) or bmv.get('AP'+p) or []
    if not cands: 
        if oh or oo: mism.append((ws.cell(r,1).value,'no BM row with same #',oh,oo))
        continue
    if (oh,oo) not in [(a,b) for a,b,_ in cands]: mism.append((ws.cell(r,1).value,(oh,oo),[(a,b) for a,b,_ in cands]))
print('per-part mismatches vs Bucket Master:',mism)
