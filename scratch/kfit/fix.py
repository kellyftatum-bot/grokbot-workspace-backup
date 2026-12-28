import openpyxl
PATCH='''
for _x in EQ:
    if N(_x['Serial #'])=='KBUB6AHRPT1A68643' and _x['Location']=='St. George': _x['Model']='B2601HSD-1';_x['Model Family']='B2601'
'''
src=open('mk.py').read().split("H=['K-Fit Item'")[0].replace('/workspace/inventory/BEC_Inventory_Tracker.xlsx','/workspace/scratch/tracker_pre_modelovr.xlsx')
src=src.replace("rw=openpyxl.load_workbook",PATCH+"rw=openpyxl.load_workbook",1)
open('mk_fixed_src.py','w').write(src)
g={};exec(src,g)
f='/workspace/KFit_RIMSS_Tracker_Compare_2026-10-22.xlsx';wb=openpyxl.load_workbook(f);c=wb['Compare']
z=lambda v: None if v in (0,'n/a','N/A') else v
for x in g['out']:
    if x[0] not in ('B2301','B2601'): continue
    r=next(r for r in range(4,c.max_row+1) if c.cell(r,1).value==x[0])
    vals=x[:7]+x[8:17]
    print('old',[c.cell(r,k).value for k in range(1,17)]);
    for k,v in enumerate(vals,1):
        if k>1: c.cell(r,k).value=z(v) if k<16 else v
    print('new',[c.cell(r,k).value for k in range(1,17)])
del wb['Serial Detail'];wb.save(f)
