import openpyxl, sys, re
from collections import defaultdict
A,B=sys.argv[1],sys.argv[2]
def n(x): return re.sub(r"\s+","",str(x or "")).upper()
def load(p,t):
    ws=openpyxl.load_workbook(p,read_only=True)[t]
    rows=list(ws.iter_rows(values_only=True)); h=list(rows[0])
    return h,[dict(zip(h,r)) for r in rows[1:] if any(v not in (None,"") for v in r)]
KEYS={'Equipment':('Location','Serial #'),'Attachments':('Location','Serial / ID (raw)'),'Used':('Model','Serial #'),'Sold - Still Listed':('Location','Serial')}
IGN={'Record ID','Source Row'}
ROWNUM={'Group Check','Part # Source','Detail','Flags'}
def same(c,a,b):
    if c in ROWNUM: return re.sub(r'\d+','#',str(a))==re.sub(r'\d+','#',str(b))
    return str(a)==str(b)
for t,(k1,k2) in KEYS.items():
    ha,ra=load(A,t); hb,rb=load(B,t)
    def key(r):
        s=n(r[k2])
        if s and s not in ('????','?','N/A','NA'): return (r[k1], s)
        return (r[k1],'NOSER', r.get('Source Tab'), r.get('Part #') or r.get('Model / Part #') or r.get('Model'), r.get('Description') or r.get('Model Family / Description') or r.get('Make'))
    da=defaultdict(list); db=defaultdict(list)
    for r in ra: da[key(r)].append(r)
    for r in rb: db[key(r)].append(r)
    print("=====",t,"report rows",len(ra),"live-rebuild rows",len(rb))
    for k in sorted(set(da)|set(db), key=str):
        a,b=da.get(k,[]),db.get(k,[])
        if len(a)!=len(b):
            print(" COUNT", k, len(a), "->", len(b), [ (x.get('Source Tab'),x.get('Source Row'),x.get('Model') or x.get('Part #') or x.get('Model / Part #'), x.get('Derived Status'), x.get('Qty Counted')) for x in a+b])
            continue
        for x,y in zip(a,b):
            diffs=[(c,x.get(c),y.get(c)) for c in hb if c in ha and c not in IGN and not same(c,x.get(c),y.get(c))]
            if diffs: print(" CHG",k,(x.get('Source Tab'),x.get('Source Row'),'->',y.get('Source Row')),diffs)
