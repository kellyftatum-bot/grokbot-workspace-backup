import openpyxl, datetime as dt
def sv(v):
    if isinstance(v,(dt.datetime,dt.date)): return v.strftime('%Y-%m-%d')
    if isinstance(v,float) and v.is_integer(): return str(int(v))
    return '' if v is None else str(v).strip()
def load(path, tab):
    wb=openpyxl.load_workbook(path,data_only=True)
    ws=wb[tab]; hdr=[c.value for c in ws[1]]; ix={h:i for i,h in enumerate(hdr) if h}
    out=[]
    for i,row in enumerate(ws.iter_rows(min_row=2,values_only=True),2):
        if not any(v not in (None,'') for v in row): continue
        d={h:sv(row[j]) for h,j in ix.items() if j<len(row)}
        d['_row']=i
        out.append(d)
    return out
