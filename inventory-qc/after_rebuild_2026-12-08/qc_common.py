import openpyxl, json, re, datetime as dt, warnings
warnings.filterwarnings('ignore')
TR='/workspace/tracker-rebuild-2026-12-08/BEC_Inventory_Tracker_2026-12-08.xlsx'
SH='/workspace/tracker-rebuild-2026-12-08/sheet_items_final.json'
def sv(v):
    if isinstance(v,(dt.datetime,dt.date)): return v.strftime('%Y-%m-%d')
    if isinstance(v,float) and v.is_integer(): return str(int(v))
    return '' if v is None else str(v).strip()
_wb=None
def tab(n):
    global _wb
    if _wb is None: _wb=openpyxl.load_workbook(TR,data_only=True)
    ws=_wb[n]; rows=list(ws.iter_rows(values_only=True)); h=rows[0]
    return [{h[i]:sv(v) for i,v in enumerate(r) if h[i]} for r in rows[1:] if any(v not in (None,'') for v in r)]
def nk(x): return re.sub(r'[^A-Z0-9]','',str(x).upper())
S=json.load(open(SH))
