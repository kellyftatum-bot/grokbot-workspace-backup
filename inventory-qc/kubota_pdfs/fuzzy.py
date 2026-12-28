import json,csv,re
from collections import defaultdict
d=json.load(open('ours.json'))
k=list(csv.DictReader(open('kubota_rows.csv')))
cells=json.load(open('cells.json'))
def norm(s): return re.sub(r'[^A-Z0-9]','',s.upper())
# token-level list of our serial-ish tokens with source
toks=[]
def addtoks(text,src):
    for p in re.split(r'[\s,;]+',text.upper()):
        n=norm(p)
        if len(n)>=4: toks.append((n,src))
        # also split on dash
        for q in re.split(r'[-/]',p):
            nq=norm(q)
            if len(nq)>=4 and nq!=n: toks.append((nq,src))
for r in d['eq']:
    base=dict(tab=r['tab'],row=r['row'],store=r['store'],status=r['status'],model=r['model'],serial=r['serial'],rt=r['rt'])
    addtoks(r['serial'],dict(base,kind='equip-serial'))
    addtoks(r['wg'],dict(base,kind='equip-WG attach',text=r['wg'][:160]))
    addtoks(r['notes'],dict(base,kind='equip-notes',text=r['notes'][:160]))
for r in d['lo']:
    base=dict(tab=r['tab'],row=r['row'],store=r['store'],status=r['status'],model=r['part']+' '+r['desc'],serial=r['serial'],rt=r['rt'])
    addtoks(r['serial'],dict(base,kind='loose-serial'))
for r in d['sold']:
    v=r['vals']
    base=dict(tab='Sold Sheet',row=r['row'],store=v[2],status=' | '.join(x for x in v[4:9] if x),model=v[0],serial=v[1])
    for j,x in enumerate(v):
        addtoks(x,dict(base,kind=f'sold-col{j+1}'))
for r in d['used']:
    v=r['vals']
    for j,x in enumerate(v):
        addtoks(x,dict(tab='Used Equipment',row=r['row'],kind=f'used-col{j+1}',store=v[8],status=v[7],model=v[1],serial=v[2]))
def lev(a,b):
    if abs(len(a)-len(b))>2: return 9
    prev=list(range(len(b)+1))
    for i,ca in enumerate(a,1):
        cur=[i]
        for j,cb in enumerate(b,1):
            cur.append(min(prev[j]+1,cur[j-1]+1,prev[j-1]+(ca!=cb)))
        prev=cur
    return prev[-1]
def conf(a,b):
    # O/0 I/1 S/5 B/8 Z/2 G/6
    m=str.maketrans('OISBZG','015826')
    return a.translate(m)==b.translate(m)
out=[]
for r in k:
    s=norm(r['serial'])
    cands={}
    for t,src in toks:
        if t==s: continue
        key=(src['tab'],src['row'],src['kind'],t)
        reason=None
        if len(s)>=8 and len(t)>=8 and sum(1 for ch in set(s) if ch in t)>=min(len(set(s)),8)-2:
            L=lev(s,t)
            if L==1: reason='1 char off'
            elif L==2 and conf(s,t): reason='2 chars off (look-alike)'
            elif L==2: reason='2 chars off'
        # suffix: our token is tail of kubota serial (>=4) or vice versa
        if reason is None and len(t)>=4 and len(t)<len(s) and s.endswith(t) and len(t)>=len(s)-12:
            reason=f'our "{t}" is the end of Kubota serial'
        if reason is None and len(s)>=4 and len(s)<len(t) and t.endswith(s):
            reason=f'Kubota serial is the end of our "{t}"'
        if reason:
            cands[key]=(reason,src)
    if cands:
        out.append((r,cands))
for r,c in out:
    print(f"== KUBOTA {r['store']} {r['model']} {r['serial']}")
    for key,(reason,src) in c.items():
        print('    ',reason,'|',src['tab'],src['row'],src['kind'],'| model',src['model'],'| serial',src['serial'],'| status',src['status'])
