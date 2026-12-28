import csv, openpyxl, datetime as dt, sys, os, warnings
warnings.filterwarnings("ignore")
O = sys.argv[1]
TPL = openpyxl.load_workbook("../cleanup_2026-12-02/copy_after_edit7.xlsx")
def s(v):
    if v is None: return ""
    if isinstance(v, bool): return "TRUE" if v else "FALSE"
    if isinstance(v, float) and v.is_integer(): return str(int(v))
    if isinstance(v, (dt.datetime, dt.date)): return v.strftime("%Y-%m-%d")
    return str(v)
def t(x): x = x[1:] if x.startswith("'") else x; return x.strip()
for tab in ["Sandy Equipment", "Springville Equipment", "St. George Equipment", "Sandy Loose Attachments", "Springville Loose Attachments", "St. George Loose Attachments", "All Inventory", "All Attachments", "Review", "Counts"]:
    rows = list(csv.reader(open(f"{O}/{tab}.tsv"), delimiter="\t", quoting=csv.QUOTE_NONE))
    ws = TPL[tab]; n = 0; ex = []
    tr = [[s(c) for c in r] for r in ws.iter_rows(values_only=True)]
    tr = [r for r in tr if any(r)]
    rows = [r for r in rows if any(x.strip() for x in r)]
    for i in range(max(len(rows), len(tr))):
        a = [t(x) for x in rows[i]] if i < len(rows) else []
        b = [x.strip() for x in tr[i]] if i < len(tr) else []
        L = max(len(a), len(b)); a += [""] * (L - len(a)); b += [""] * (L - len(b))
        for j in range(L):
            if a[j] != b[j]:
                n += 1
                if len(ex) < 6: ex.append((i + 1, j + 1, a[j][:60], b[j][:60]))
    print(tab, len(rows), len(tr), "diffs", n, ex)
