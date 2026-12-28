
import csv, collections, re, json, openpyxl, warnings
warnings.filterwarnings('ignore')
BASE='/workspace/yard-checklist-2026-12-23/'
def norm(s): return re.sub(r'[^A-Z0-9]','',str(s or '').upper())

wb=openpyxl.load_workbook(BASE+'ownership_2026-12-23.xlsx')
ws=wb.worksheets[0]
rows=list(ws.iter_rows(values_only=True))
hdr=rows[0]
own=[]
for i,r in enumerate(rows[1:],2):
    if r[0] is None: 
        print('skip row',i,r[12],r[13]); continue
    own.append(dict(row=i,id=r[0],loc=r[1],inactive=r[2],stock=str(r[3] or ''),fleet=r[4],desc=r[7],make=r[8],model=str(r[9] or ''),serial=str(r[11] or ''),cost=r[12],liab=r[13],newused=r[14]))
print('own items',len(own))
json.dump(own,open(BASE+'own.json','w'),default=str)

# rental indicators
rent=[o for o in own if re.search(r'rent',' '.join(str(x) for x in o.values()),re.I)]
print('rental-ish',len(rent))
for o in rent: print('  ',o['row'],o['loc'],o['stock'],'|',o['serial'],'|',o['model'],'|',o['desc'],o['liab'],o['newused'])

# placeholder serials
ph=collections.Counter(norm(o['serial']) for o in own if len(norm(o['serial']))<4 or norm(o['serial']) in ('TBD','NA'))
print('placeholders',ph)
for o in own:
    if norm(o['serial']) in ('TBD',) : print('  TBD',o['row'],o['stock'],o['model'],o['desc'],o['liab'])
# stock != serial
diff=[o for o in own if norm(o['stock'])!=norm(o['serial'])]
print('stock!=serial',len(diff))
for o in diff[:40]: print('  ',o['row'],o['stock'],'|',o['serial'],'|',o['model'])
