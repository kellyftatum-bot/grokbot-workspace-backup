import json,csv,re
from collections import defaultdict,Counter
d=json.load(open('ours.json'))
k=list(csv.DictReader(open('kubota_rows.csv')))
occ=json.load(open('occ.json'))
def norm(s): return re.sub(r'[^A-Z0-9]','',str(s).upper())
storemap={'sandy':'Sandy','springville':'Springville','stgeorge':'St. George'}
eqidx={(r['tab'],r['row']):r for r in d['eq']}
loidx={(r['tab'],r['row']):r for r in d['lo']}
kser={norm(r['serial']):r for r in k}
def lev(a,b):
    prev=list(range(len(b)+1))
    for i,ca in enumerate(a,1):
        cur=[i]
        for j,cb in enumerate(b,1):
            cur.append(min(prev[j]+1,cur[j-1]+1,prev[j-1]+(ca!=cb)))
        prev=cur
    return prev[-1]
def find(s):
    s=norm(s); hits=[];seen=set()
    if not s: return hits
    for t,src in occ:
        how=None
        if t==s: how='exact'
        elif len(t)>=5 and t.isdigit() and len(s)>len(t) and s.endswith(t): how='short'
        elif len(s)>=5 and s.isdigit() and len(t)>len(s) and t.endswith(s): how='short'
        if how:
            key=(src['tab'],src['row'],src['kind'],how)
            if key in seen: continue
            seen.add(key); hits.append(dict(how=how,tok=t,**src))
    return hits
def near(s):
    s=norm(s); out=[]
    if len(s)<8: return out
    for t,src in occ:
        if len(t)<8 or t==s or abs(len(t)-len(s))>1: continue
        if lev(s,t)==1: out.append(dict(tok=t,**src))
    for kk,kr in kser.items():
        if kk!=s and len(kk)>=8 and abs(len(kk)-len(s))<=1 and lev(s,kk)==1:
            out.append(dict(tok=kk,tab='KUBOTA '+storemap[kr['store']],row='',kind='kubota',model=kr['model'],serial=kr['serial'],status=kr['status']))
    return out
res=[]
for r in k:
    hits=find(r['serial'])
    live=[h for h in hits if h['tab'] not in ('Sold Sheet','Used Equipment')]
    other=[h for h in hits if h['tab'] in ('Sold Sheet','Used Equipment')]
    nr=near(r['serial']) if not live else []
    res.append(dict(k=r,live=live,other=other,near=nr))
json.dump(res,open('fwd_res.json','w'),default=str)
c=Counter()
for x in res:
    st=storemap[x['k']['store']]
    cat='live' if x['live'] else ('sold/used only' if x['other'] else 'none')
    c[(st,x['k']['model']=='DCU6770',cat)]+=1
for kk,v in sorted(c.items()): print(kk,v)
