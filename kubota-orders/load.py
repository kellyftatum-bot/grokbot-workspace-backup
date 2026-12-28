import openpyxl,datetime
from collections import Counter
def load(path):
    wb=openpyxl.load_workbook(path,data_only=True)
    ws=wb.worksheets[0]
    rows=list(ws.iter_rows(values_only=True))
    hdr=[str(h).strip() if h is not None else '' for h in rows[0]]
    out=[];cur={}
    for i,r in enumerate(rows[1:],2):
        d=dict(zip(hdr,r))
        if all(v in (None,'') for v in r): continue
        # fill down order-level fields
        if d.get('Order#') not in (None,''):
            cur={k:d.get(k) for k in ('Order#','Dealer PO#','Order Type','Order Reason','Ship to Dealer#')}
        else:
            for k,v in cur.items(): d[k]=v
        d['_row']=i
        out.append(d)
    return hdr,out
def fd(v):
    if isinstance(v,datetime.datetime): return v.strftime('%Y-%m-%d')
    return '' if v is None else str(v)
