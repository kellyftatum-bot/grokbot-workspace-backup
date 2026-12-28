from load import *
import csv, re, json
items=list(csv.DictReader(open('pdf_items.csv')))
data={t:load(t) for t in TABS}
# tokens per cell
def tokens(c):
    return [norm(x) for x in re.split(r'[^A-Za-z0-9]+', c) if x]
res=[]
for it in items:
    s=norm(it['serial'])
    hits=[]
    for t,rows in data.items():
        for ri,r in enumerate(rows,1):
            for ci,c in enumerate(r):
                if not c.strip(): continue
                tk=tokens(c)
                kind=None
                if s in tk: kind='exact'
                elif len(s)>=8 and s in norm(c): kind='exact-substr'
                elif len(s)<=7:
                    # short serial: token equality already covered; also check suffix inside token e.g. MODEL-SERIAL
                    if any(x.endswith(s) and len(x)>len(s) for x in tk): kind='suffix-in-token'
                if kind: hits.append((t,ri,ci,kind,c.strip()[:120]))
    it['hits']=hits
    res.append(it)
json.dump(res,open('hits.json','w'),indent=1)
for it in res:
    print(it['line'],it['model'],it['serial'],'->',len(it['hits']))
    for h in it['hits']: print('     ',h)
