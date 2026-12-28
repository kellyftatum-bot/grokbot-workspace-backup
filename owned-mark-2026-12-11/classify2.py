import csv,re,collections,json
def norm(s):
    s=str(s).strip()
    if re.fullmatch(r'\d+\.0',s): s=s[:-2]
    return re.sub(r'[^A-Z0-9]','',s.upper())
items=list(csv.DictReader(open('pdf_items.csv')))
files={
 'Sandy Equipment':'live/01.csv','Springville Equipment':'live/04.csv','St. George Equipment':'live/06.csv',
 'Sandy Loose Attachments':'live/02.csv','Springville Loose Attachments':'live/05.csv','St. George Loose Attachments':'live/07.csv',
 'Used Equipment':'live/03.csv','Sold Sheet ':'live/18.csv','On Order':'live/08.csv'}
tabs={t:list(csv.reader(open(f))) for t,f in files.items()}
EQ=['Sandy Equipment','Springville Equipment','St. George Equipment']
LOOSE=['Sandy Loose Attachments','Springville Loose Attachments','St. George Loose Attachments']
def tokens(c):
    out=set()
    n=norm(c)
    if n: out.add(n)
    for piece in re.split(r'[^A-Za-z0-9]+',str(c)):
        p=norm(piece)
        if p: out.add(p)
    # also sequences joined by hyphen
    for piece in re.split(r'[\s,;/()]+',str(c)):
        p=norm(piece)
        if p: out.add(p)
    return out
cellidx=collections.defaultdict(list)
for t,rows in tabs.items():
    for r in rows[1:]:
        for ci,c in enumerate(r[1:],1):
            for tk in tokens(c):
                cellidx[tk].append((t,int(r[0]),ci))
res=[]
for it in items:
    sci='E+' in it['serial']
    keys=[]
    if not sci: keys.append(norm(it['serial']))
    keys.append(norm(it['stock']))
    keys=[k for k in dict.fromkeys(keys) if len(k)>=4]
    hits=set()
    for k in keys:
        for h in cellidx.get(k,[]): hits.add(h)
    # substring search for keys length>=5 inside cells (catches concatenated)
    for k in keys:
        if len(k)>=6:
            for t,rows in tabs.items():
                for r in rows[1:]:
                    for ci,c in enumerate(r[1:],1):
                        if k in norm(c): hits.add((t,int(r[0]),ci))
    res.append((it,sorted(hits)))
json.dump([(a,b) for a,b in res],open('classified_hits.json','w'),indent=0)
for it,hits in res:
    print(f"{it['n']:>3}|{it['loc'][:3]}|{it['sales_status'][:3]}|{it['model']}|{it['serial']}|{it['stock']}|"+"; ".join(f"{t} r{r} c{c}" for t,r,c in hits))
