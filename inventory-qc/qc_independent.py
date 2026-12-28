import openpyxl, re, sys, datetime as dt, warnings
from collections import defaultdict, Counter
warnings.filterwarnings("ignore")
REP=sys.argv[1]; SHEET=sys.argv[2]
def s(v):
    if v is None: return ""
    if isinstance(v,float) and v.is_integer(): return str(int(v))
    if isinstance(v,(dt.datetime,dt.date)): return v.strftime("%Y-%m-%d")
    return str(v).strip()
def n(x): return re.sub(r"\s+","",s(x)).upper()
def load(p,t):
    ws=openpyxl.load_workbook(p,read_only=True)[t]
    rows=list(ws.iter_rows(values_only=True)); h=list(rows[0])
    return [dict(zip(h,r)) for r in rows[1:] if any(v not in (None,"") for v in r)]
EQ=load(REP,'Equipment'); AT=load(REP,'Attachments'); SL=load(REP,'Sold - Still Listed'); ISS=load(REP,'Issues')
wb=openpyxl.load_workbook(SHEET)
print("== 1. totals from rows")
c=Counter(e['Location'] for e in EQ); print("machines by loc", dict(c), sum(c.values()))
q=defaultdict(float)
for a in AT: q[a['Location']]+=float(a['Qty Counted'] or 0)
print("attachment units by loc", dict(q))
qa=defaultdict(float)
for a in AT: qa[a['Location']]+=float(a['Available Qty'] or 0)
print("attachment available by loc", dict(qa))
fam=Counter((e['Model Family'],e['Location']) for e in EQ)
# compare to Summary section 2
ws=openpyxl.load_workbook(REP,read_only=True)['Summary']
rows=list(ws.iter_rows(values_only=True))
start=[i for i,r in enumerate(rows) if r[0]=='Model Family'][0]
bad=0
for r in rows[start+1:]:
    if r[0] in (None,'TOTAL'): break
    for loc,ix in (('Sandy',2),('Springville',4),('St. George',6)):
        v=r[ix] or 0
        if v!=fam.get((r[0],loc),0): print(" family mismatch",r[0],loc,v,fam.get((r[0],loc),0)); bad+=1
fams_rows={f for f,_ in fam}; fams_sum={r[0] for r in rows[start+1:] if r[0] not in (None,'TOTAL')}
print(" family check mismatches:",bad," families in rows not in summary:",fams_rows-fams_sum)
cat=Counter((e['Category'],e['Location']) for e in EQ); print(" by category:",sorted(cat.items()))
print("== 2. sold sheet independent token match")
ss=wb['Sold Sheet ']
sold_tok=defaultdict(list)
for row in ss.iter_rows(min_row=1):
    for c in row:
        if c.value in (None,"") or isinstance(c.value,bool): continue
        for t in re.split(r"[\s,;/()|]+", s(c.value).upper()):
            t=t.strip(".:#")
            if len(t)>=5: sold_tok[t].append(c.row)
for e in EQ:
    k=n(e['Serial #'])
    if len(k)>=5 and k in sold_tok:
        print(" EQ on Sold Sheet:",e['Location'],e['Model'],e['Serial #'],'rows',sorted(set(sold_tok[k]))[:5],e['Source Tab'],e['Source Row'],e['Derived Status'])
for a in AT:
    k=n(a['Serial (parsed)'] or '')
    if len(k)>=6 and k in sold_tok and float(a['Qty Counted'] or 0)>0:
        print(" AT on Sold Sheet:",a['Location'],a['Part #'],a['Serial (parsed)'],'rows',sorted(set(sold_tok[k]))[:5],a['Source Tab'],a['Source Row'],'qty',a['Qty Counted'])
print("== 3. duplicates")
m=defaultdict(list)
for e in EQ:
    if n(e['Serial #']): m[n(e['Serial #'])].append(e)
for k,v in m.items():
    if len(v)>1: print(" DUP EQ serial",k,[(x['Location'],x['Model'],x['Source Tab'],x['Source Row']) for x in v])
keys=list(m)
for i in range(len(keys)):
    for j in range(i+1,len(keys)):
        a,b=keys[i],keys[j]
        if len(a)==len(b)>=10 and sum(x!=y for x,y in zip(a,b))==1:
            print(" NEAR-DUP serial", a, m[a][0]['Location'], m[a][0]['Model'], m[a][0]['Source Row'], '|', b, m[b][0]['Location'], m[b][0]['Model'], m[b][0]['Source Row'])
am=defaultdict(list)
for a in AT:
    k=n(a['Serial (parsed)'] or '')
    if k and float(a['Qty Counted'] or 0)>0: am[(n(a['Part #'])[:5],k)].append(a)
for k,v in am.items():
    if len(v)>1: print(" DUP AT", k, [(x['Location'],x['Part #'],x['Serial / ID (raw)'],x['Source Tab'],x['Source Row'],x['Qty Counted']) for x in v])
print(" EQ blank serial:",[(e['Location'],e['Model'],e['Source Row']) for e in EQ if not n(e['Serial #'])])
print(" EQ blank model:",[(e['Location'],e['Serial #'],e['Source Row']) for e in EQ if not n(e['Model'])])
print(" EQ malformed serial (not 11-20 alnum):",[(e['Location'],e['Model'],e['Serial #'],e['Source Row']) for e in EQ if n(e['Serial #']) and not re.fullmatch(r"[A-Z0-9]{11,20}",n(e['Serial #']))])
print(" EQ missing Date-In:",Counter(e['Location'] for e in EQ if not e['Date-In']))
