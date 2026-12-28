import csv,re,collections,json
def norm(s):
    s=str(s).strip()
    if re.fullmatch(r'\d+\.0',s): s=s[:-2]
    return re.sub(r'[^A-Z0-9]','',s.upper())
items=list(csv.DictReader(open('pdf_items.csv')))
files={
 'Sandy Equipment':'tab_Sandy_Equipment.csv','Springville Equipment':'tab_Springville_Equipment.csv','St. George Equipment':'tab_St__George_Equipment.csv',
 'Sandy Loose Attachments':'tab_Sandy_Loose_Attachments.csv','Springville Loose Attachments':'tab_Springville_Loose_Attachments.csv','St. George Loose Attachments':'tab_St__George_Loose_Attachments.csv',
 'Used Equipment':'tab_Used_Equipment.csv','Sold Sheet ':'tab_Sold_Sheet.csv','On Order':'tab_On_Order.csv'}
tabs={t:list(csv.reader(open(f))) for t,f in files.items()}
# token index: split cells on non-alnum
tok=collections.defaultdict(list)
sub=collections.defaultdict(list)
for t,rows in tabs.items():
    for r in rows[1:]:
        for ci,c in enumerate(r[1:],1):
            if not str(c).strip(): continue
            n=norm(c)
            tok[n].append((t,int(r[0]),ci,c))
            for piece in re.split(r'[^A-Za-z0-9.\-]+',str(c)):
                p=norm(piece)
                if p and p!=n: tok[p].append((t,int(r[0]),ci,c))
def lev1(a,b):
    if a==b: return 0
    if abs(len(a)-len(b))>1: return 9
    # cheap
    import difflib
    sm=difflib.SequenceMatcher(None,a,b)
    d=sum(max(i2-i1,j2-j1) for tag,i1,i2,j1,j2 in sm.get_opcodes() if tag!='equal')
    return d
out=[]
for it in items:
    keys=[]
    sci='E+' in it['serial']
    if not sci: keys.append(('serial',norm(it['serial'])))
    keys.append(('stock',norm(it['stock'])))
    hits=[]
    for kind,k in keys:
        if len(k)<3: continue
        for h in tok.get(k,[]):
            hits.append((kind,)+h)
    # near matches on serial for equipment serial col
    near=[]
    if not sci:
        s=norm(it['serial'])
        if len(s)>=5:
            for t in ['Sandy Equipment','Springville Equipment','St. George Equipment']:
                for r in tabs[t][1:]:
                    v=norm(r[6])
                    if v and v!=s and (lev1(v,s)<=1 or (len(s)>=6 and (v.endswith(s) or s.endswith(v)))):
                        near.append((t,int(r[0]),r[3],r[6]))
            for t in ['Sandy Loose Attachments','Springville Loose Attachments','St. George Loose Attachments']:
                for r in tabs[t][1:]:
                    v=norm(r[5])
                    if v and v!=s and (lev1(v,s)<=1):
                        near.append((t,int(r[0]),r[3],r[5]))
    out.append(dict(it=it,hits=hits,near=near))
json.dump(out,open('match_raw.json','w'),indent=1,default=str)
for o in out:
    it=o['it']
    hs=sorted(set((h[0],h[1],h[2],h[3],h[4][:40]) for h in o['hits']))
    print(f"{it['n']:>3} p{it['page']} {it['loc']:<11} {it['sales_status']:<11} {it['model']:<15} ser={it['serial']:<20} stk={it['stock']:<18}")
    for h in hs: print('      HIT',h)
    for h in o['near']: print('      NEAR',h)
