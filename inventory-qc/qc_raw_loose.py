import openpyxl, re, sys, warnings
from openpyxl.utils import column_index_from_string as CI
warnings.filterwarnings("ignore")
SHEET, REP = sys.argv[1], sys.argv[2]
def s(v):
    if v is None or isinstance(v,bool): return ""
    if isinstance(v,float) and v.is_integer(): return str(int(v))
    return str(v).strip()
def load(p,t):
    ws=openpyxl.load_workbook(p,read_only=True)[t]
    rows=list(ws.iter_rows(values_only=True)); h=list(rows[0])
    return [dict(zip(h,r)) for r in rows[1:] if any(v not in (None,"") for v in r)]
rep={}
for t in ('Attachments','Sold - Still Listed'):
    for r in load(REP,t): rep[(str(r['Source Tab']).strip(), r['Source Row'])]=(t, r.get('Qty Counted') if 'Qty Counted' in r else r.get('Qty Counted on Tab'))
wb=openpyxl.load_workbook(SHEET)
for t in wb.sheetnames:
    if 'loose' not in t.lower(): continue
    ws=wb[t]; tt=t.strip()
    # header row
    hr=next(r for r in range(1,8) if any(s(c.value).lower()=='attachments' for c in ws[r]))
    H={s(c.value).lower():c.column for c in ws[hr] if s(c.value)}
    cp,cd,cq=H['attachments'],H.get('description'),H.get('qty')
    invcols=[c.column for c in ws[hr][1:cp-1] if c.value not in (None,'') and s(c.value)]
    miss=[]
    for r in range(hr+1, ws.max_row+1):
        part=s(ws.cell(r,cp).value); desc=ws.cell(r,cd).value; qty=ws.cell(r,cq).value if cq else None
        ticked=any(ws.cell(r,c).value is True for c in invcols)
        qn=qty if isinstance(qty,(int,float)) and not isinstance(qty,bool) else None
        serialish=isinstance(desc,(int,float)) and not isinstance(desc,bool) or bool(re.search(r"\d{4,}",s(desc)) and ' ' not in s(desc))
        if (ticked or (qn and qn>0) or serialish) and (tt,r) not in rep:
            miss.append((r,part,s(desc)[:40],qty,'ticked' if ticked else ''))
    print("==",tt,"hdr row",hr,"counted/serial rows not in Attachments/Sold-Still-Listed:",len(miss))
    for x in miss[:60]: print("  ",x)
