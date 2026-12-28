import openpyxl, re, sys, warnings
from collections import defaultdict
warnings.filterwarnings("ignore")
SHEET, REP = sys.argv[1], sys.argv[2]
def s(v):
    if v is None or isinstance(v,bool): return ""
    if isinstance(v,float) and v.is_integer(): return str(int(v))
    return str(v).strip()
def n(x): return re.sub(r"\s+","",s(x)).upper()
def load(p,t):
    ws=openpyxl.load_workbook(p,read_only=True)[t]
    rows=list(ws.iter_rows(values_only=True)); h=list(rows[0])
    return [dict(zip(h,r)) for r in rows[1:] if any(v not in (None,"") for v in r)]
rep={}
for t in ('Equipment','Sold - Still Listed'):
    for r in load(REP,t): rep[(r['Source Tab'].strip(), r['Source Row'])]=t
iss=load(REP,'Issues')
issrefs=" ".join(str(i['Source']) for i in iss)
wb=openpyxl.load_workbook(SHEET)
COLS={'Sandy Equipment':('D','E','F'),'Springville Equipment':('E','F','G'),'St George  Equipment':('E','F','G')}
for t,(cm,cs,cl) in COLS.items():
    ws=wb[t]; tt=t.strip()
    miss=[]
    for r in range(2, ws.max_row+1):
        m,se,lo=s(ws[f'{cm}{r}'].value),s(ws[f'{cs}{r}'].value),s(ws[f'{cl}{r}'].value)
        if not se and not lo: continue
        if (tt,r) not in rep:
            ref=f"{tt}!R{r}"
            miss.append((r,m,se,lo, 'issue-ref' if (ref+';' in issrefs or ref+' ' in issrefs or issrefs.endswith(ref)) else 'NO ISSUE'))
    print("==",t,"rows with serial/location not in Equipment/Sold-Still-Listed:",len(miss))
    for x in miss: print("  ",x)
