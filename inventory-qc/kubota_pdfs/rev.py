import json,csv,re
from collections import defaultdict
d=json.load(open('ours.json'))
k=list(csv.DictReader(open('kubota_rows.csv')))
def norm(s): return re.sub(r'[^A-Z0-9]','',s.upper())
ks={norm(r['serial']):r for r in k}
klist=list(ks.items())
def lev(a,b):
    prev=list(range(len(b)+1))
    for i,ca in enumerate(a,1):
        cur=[i]
        for j,cb in enumerate(b,1):
            cur.append(min(prev[j]+1,cur[j-1]+1,prev[j-1]+(ca!=cb)))
        prev=cur
    return prev[-1]
for r in d['eq']:
    s=norm(r['serial'])
    found=[]
    for kk,kr in klist:
        if not s: break
        if s==kk: found.append(('exact',kr)); continue
        if len(s)>=4 and s.isdigit() and kk.endswith(s): found.append(('suffix',kr)); continue
        if len(s)>=8 and len(kk)>=8 and abs(len(s)-len(kk))<=1 and lev(s,kk)==1: found.append(('near1',kr))
    tag=' ; '.join(f"{f}@{kr['store']}:{kr['model']}:{kr['serial']}" for f,kr in found)
    print(f"{r['tab']} r{r['row']} | RT={r['rt']} | {r['status']} | {r['model']} | {r['serial']} | branch={r['branch']} || {tag}")
