import json,csv,re
from collections import defaultdict
d=json.load(open('ours.json'))
k=list(csv.DictReader(open('kubota_rows.csv')))
def norm(s): return re.sub(r'[^A-Z0-9]','',s.upper())
occ=[]  # occurrences of serial tokens in our workbook
def addtoks(text,src):
    for p in re.split(r'[\s,;]+',text.upper()):
        n=norm(p)
        if len(n)>=4: occ.append((n,src))
        for q in re.split(r'[-/]',p):
            nq=norm(q)
            if len(nq)>=4 and nq!=n: occ.append((nq,src))
for r in d['eq']:
    base=dict(tab=r['tab'],row=r['row'],store=r['store'],status=r['status'],model=r['model'],serial=r['serial'],rt=r['rt'])
    addtoks(r['serial'],dict(base,kind='Serial Number'))
    addtoks(r['wg'],dict(base,kind='Wholegood Attachments',text=r['wg'][:200]))
    addtoks(r['notes'],dict(base,kind='Notes',text=r['notes'][:200]))
    addtoks(r['cust'],dict(base,kind='Customer',text=r['cust'][:200]))
for r in d['lo']:
    base=dict(tab=r['tab'],row=r['row'],store=r['store'],status=r['status'],model=(r['part']+' '+r['desc']).strip(),serial=r['serial'],rt=r['rt'])
    addtoks(r['serial'],dict(base,kind='Serial'))
    addtoks(r['notes'],dict(base,kind='Notes',text=r['notes'][:200]))
for r in d['sold']:
    v=r['vals']
    base=dict(tab='Sold Sheet',row=r['row'],store=v[2],status=' | '.join(x for x in v[4:9] if x),model=v[0] if v[0] not in ('True','False') else v[2],serial=v[1] if v[1] not in ('True','False') else v[3])
    for j,x in enumerate(v):
        addtoks(x,dict(base,kind=f'col{j+1}',text=x[:200]))
for r in d['used']:
    v=r['vals']
    for j,x in enumerate(v):
        addtoks(x,dict(tab='Used Equipment',row=r['row'],kind=f'col{j+1}',store=v[8],status=v[7],model=v[1],serial=v[2],text=' | '.join(v)[:200]))
json.dump(occ,open('occ.json','w'))
exact=defaultdict(list)
for t,src in occ:
    exact[t].append(src)
def lev(a,b):
    prev=list(range(len(b)+1))
    for i,ca in enumerate(a,1):
        cur=[i]
        for j,cb in enumerate(b,1):
            cur.append(min(prev[j]+1,cur[j-1]+1,prev[j-1]+(ca!=cb)))
        prev=cur
    return prev[-1]
kexact=defaultdict(list)
for r in k: kexact[norm(r['serial'])].append(r)
for r in k:
    s=norm(r['serial'])
    ex=[o for o in exact.get(s,[])]
    live=[o for o in ex if o['tab'] not in ('Sold Sheet','Used Equipment')]
    if live: continue
    # suffix exact: our token endswith? find tokens that are suffix of s (>=4 digits)
    suf=[(t,o) for t,o in occ if len(t)>=4 and len(t)<len(s) and s.endswith(t) and t.isdigit()]
    near=[]
    if len(s)>=8:
        for t,o in occ:
            if t==s or len(t)<8: continue
            if abs(len(t)-len(s))>1: continue
            L=lev(s,t)
            if L==1:
                # is this our token a kubota serial itself (exact elsewhere)?
                near.append((t,o,t in kexact))
    print(f"== KUBOTA {r['store']} | {r['model']} | {r['serial']} | inv {r['invoice']} {r['inv_date']}")
    for o in ex: print('    EXACT(sold/used):',o['tab'],o['row'],o['kind'],'|',o['model'],'|',o['serial'],'|',o['status'][:80])
    for t,o in suf:
        if o['tab'] in ('Sold Sheet','Used Equipment') or True:
            print('    SUFFIX our',t,':',o['tab'],o['row'],o['kind'],'|',o['model'],'|',o['serial'],'|',o['status'][:60])
    seen=set()
    for t,o,isk in near:
        key=(o['tab'],o['row'],t)
        if key in seen: continue
        seen.add(key)
        print('    NEAR',t,'kubota-listed' if isk else '',':',o['tab'],o['row'],o['kind'],'|',o['model'],'|',o['serial'],'|',o['status'][:60])
