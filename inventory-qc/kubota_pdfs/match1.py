import json,csv,re
from collections import Counter,defaultdict
d=json.load(open('ours.json'))
k=list(csv.DictReader(open('kubota_rows.csv')))
def norm(s):
    return re.sub(r'[^A-Z0-9]','',s.upper())
cells=[]  # (normtext, src)
def add(text,src):
    n=norm(text)
    if len(n)>=4: cells.append((n,src))
for r in d['eq']:
    for fld,name in [('serial','equip-serial'),('wg','equip-WG attach'),('notes','equip-notes'),('cust','equip-cust')]:
        add(r[fld],dict(kind=name,tab=r['tab'],row=r['row'],store=r['store'],status=r['status'],model=r['model'],serial=r['serial'],text=r[fld][:160]))
for r in d['lo']:
    for fld,name in [('serial','loose-serial'),('part','loose-part'),('desc','loose-desc'),('notes','loose-notes')]:
        add(r[fld],dict(kind=name,tab=r['tab'],row=r['row'],store=r['store'],status=r['status'],model=r['part'],serial=r['serial'],text=(r['desc']+' | '+r['notes'])[:160]))
for r in d['sold']:
    for j,v in enumerate(r['vals']):
        add(v,dict(kind=f'sold-col{j+1}',tab='Sold Sheet',row=r['row'],store=r['vals'][2],status=' | '.join(x for x in r['vals'][4:9] if x),model=r['vals'][0],serial=r['vals'][1],text=' | '.join(r['vals'][:10])[:220]))
for r in d['used']:
    for j,v in enumerate(r['vals']):
        add(v,dict(kind=f'used-col{j+1}',tab='Used Equipment',row=r['row'],store='',status='',model=r['vals'][1],serial=r['vals'][2],text=' | '.join(r['vals'])[:200]))
json.dump(cells,open('cells.json','w'))
res=[]
for r in k:
    s=norm(r['serial'])
    hits=[c[1] for c in cells if s in c[0]]
    res.append((r,hits))
cnt=Counter()
for r,hits in res:
    live=tuple(sorted(set(h['kind'] for h in hits if h['tab'] not in ('Sold Sheet','Used Equipment'))))
    sold=any(h['tab']=='Sold Sheet' for h in hits)
    cnt[(r['store'],live,'sold' if sold else '')]+=1
for kk,v in sorted(cnt.items()): print(kk,v)
print('---- unmatched on live tabs')
for r,hits in res:
    live=[h for h in hits if h['tab'] not in ('Sold Sheet','Used Equipment')]
    if not live:
        print(r['store'],'|',r['model'],'|',r['serial'],'| sold/used:',[(h['kind'],h['row'],h['text']) for h in hits])
