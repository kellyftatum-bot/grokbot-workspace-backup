import json,csv,re
from collections import defaultdict
d=json.load(open('ours.json'))
k=list(csv.DictReader(open('kubota_rows.csv')))
occ=json.load(open('occ.json'))
def norm(s): return re.sub(r'[^A-Z0-9]','',s.upper())
exact=defaultdict(list)
for t,src in occ: exact[t].append(src)
storemap={'sandy':'Sandy','springville':'Springville','stgeorge':'St. George'}
for r in k:
    s=norm(r['serial'])
    hits=[]
    seen=set()
    for t,src in occ:
        how=None
        if t==s: how='exact'
        elif len(t)>=5 and t.isdigit() and len(s)>len(t) and s.endswith(t): how='suffix'
        if how:
            key=(src['tab'],src['row'],src['kind'],how)
            if key in seen: continue
            seen.add(key); hits.append((how,src))
    parts=[]
    for how,src in hits:
        parts.append(f"{how}:{src['tab']} r{src['row']} [{src['kind']}] model={src['model']} ser={src['serial']} st={src['status'][:70]}" + (f" txt={src.get('text','')[:90]}" if src['kind'] not in ('Serial Number','Serial') else ''))
    print(f"K {storemap[r['store']]} | {r['model']} | {r['serial']} | inv {r['invoice']} {r['inv_date']} || "+' ;; '.join(parts))
