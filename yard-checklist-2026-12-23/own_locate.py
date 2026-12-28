import csv, collections, re, json
BASE='/workspace/yard-checklist-2026-12-23/'
def norm(s): return re.sub(r'[^A-Z0-9]','',str(s or '').upper())
own=json.load(open(BASE+'own.json'))
def load(f): return [r+['']*40 for r in csv.reader(open(BASE+'snap2/'+f))]
def tokens(c): return set(norm(x) for x in re.split(r'[^A-Za-z0-9]+', c) if x)
store_tabs={'Sandy Equipment':load('Sandy_Equipment.csv'),'Springville Equipment':load('Springville_Equipment.csv'),'St. George Equipment':load('St__George_Equipment.csv'),'Sandy Loose Attachments':load('Sandy_Loose_Attachments.csv'),'Springville Loose Attachments':load('Springville_Loose_Attachments.csv'),'St. George Loose Attachments':load('St__George_Loose_Attachments.csv'),'Used Equipment':load('Used_Equipment.csv')}
sold=load('Sold_Sheet.csv')
def index(tabs):
    tok=collections.defaultdict(list); sub=[]
    for t,rows in tabs.items():
        for i,r in enumerate(rows,1):
            for c in r:
                if not c.strip(): continue
                for x in tokens(c): tok[x].append((t,i))
                n=norm(c)
                if len(n)>=6: sub.append((n,t,i,c.strip()[:60]))
    return tok,sub
st_tok,st_sub=index(store_tabs)
so_tok,so_sub=index({'Sold Sheet':sold})
BAD={'','TBD','NA'}
def keys(o):
    ks=set()
    for f in ('serial','stock'):
        v=re.sub(r'(?i)rental|retnal','',str(o[f] or ''))
        n=norm(v)
        if n not in BAD and len(n)>=4: ks.add(n)
    return ks
res=[]
for k,o in enumerate(own):
    ks=keys(o)
    hits=set(); soldhits=set()
    for n in ks:
        for h in st_tok.get(n,[]): hits.add(h)
        for h in so_tok.get(n,[]): soldhits.add(h)
    if not hits:
        for n in ks:
            if len(n)>=7:
                for m,t,i,c in st_sub:
                    if n in m: hits.add((t,i))
    if not soldhits:
        for n in ks:
            if len(n)>=7:
                for m,t,i,c in so_sub:
                    if n in m: soldhits.add((t,i))
    o['store_hits']=sorted(hits); o['sold_hits']=sorted(soldhits)
    res.append(o)
json.dump(res,open(BASE+'own_located.json','w'),indent=1,default=str)
notin=[o for o in res if not o['store_hits']]
print('own',len(res),'not on store tabs',len(notin),'of which on sold sheet',sum(1 for o in notin if o['sold_hits']),'nowhere',sum(1 for o in notin if not o['sold_hits']))
print('not in store, owed', sum(1 for o in notin if float(o['liab'])<0), round(sum(float(o['liab']) for o in notin if float(o['liab'])<0),2))
print(collections.Counter(o['loc'] for o in notin))
for o in notin[:400]:
    print(o['row'],o['loc'],'|',o['stock'],'|',o['serial'],'|',o['model'],'|',str(o['desc'])[:30],'|',o['liab'],'|',o['newused'],'| sold',o['sold_hits'][:3])