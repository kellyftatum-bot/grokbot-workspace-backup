import openpyxl, re, collections, sys
sys.path.insert(0,'/workspace/inventory')
from scott_masters import N, strip_vendor
def part_base(p):
    t=str(p or '').split(); pn=t[0].upper() if t else ''
    m=re.match(r"^(K\d{4})[A-Z]?$", pn); return m.group(1) if m else pn
# Scott catalog
sw=openpyxl.load_workbook('scott_tracker_source.xlsx')['BUCKET MASTER']
bands=sorted((mr.min_row,mr.max_row,str(sw.cell(mr.min_row,1).value)) for mr in sw.merged_cells.ranges if mr.min_col==1 and mr.max_col==1 and mr.max_row>mr.min_row)
cat=collections.defaultdict(lambda: collections.defaultdict(list)); prev=''
for r in range(3,258):
    b=next((x[2] for x in bands if x[0]<=r<=x[1]),'') or prev; prev=b
    p=sw.cell(r,5).value
    if p:
        v={'WERK-BRAU':'Werk-Brau','LAND PRIDE':'Land Pride','KUBOTA':'Kubota'}[b.strip().upper()]
        cat[part_base(strip_vendor(str(p)))][v].append((str(p).strip(),[sw.cell(r,c).value for c in range(7,13)]))
wb=openpyxl.load_workbook('BEC_Inventory_Tracker.xlsx',read_only=True)
rows=list(wb['Attachments'].iter_rows(values_only=True)); H=rows[0]
att=[dict(zip(H,r)) for r in rows[1:] if r and any(r)]
print('att qty',sum(a['Qty Counted'] or 0 for a in att))
multi={b for b,v in cat.items() if len(v)>1}
print('multi-vendor bases',len(multi))
by=collections.defaultdict(list)
for a in att:
    if a['Qty Counted'] and part_base(N(str(a['Part #'] or '').split()[0] if a['Part #'] else '')) in multi:
        by[(part_base(N(str(a['Part #']).split()[0])),a['Location'])].append(a)
L={'Sandy':0,'Springville':2,'St. George':4}
for (b,loc),rs in sorted(by.items()):
    sc={v:[x[1][L[loc]] for x in lst] for v,lst in cat[b].items()}
    print(f"{b} {loc}: ours={sum(a['Qty Counted'] for a in rs)} scott_OH={ {v:[p for p in x] for v,x in sc.items()} }")
    for a in rs:
        print('    ',a['Part #'],'|',a['Serial / ID (raw)'],'|',(a['Notes'] or '')[:30],'|',(a['Part Notes (header row)'] or '')[:40],'|',(a['Description'] or '')[:30],'| q',a['Qty Counted'])
