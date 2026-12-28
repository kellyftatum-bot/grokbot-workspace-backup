import csv, openpyxl, datetime as dt, sys, warnings
warnings.filterwarnings("ignore")
X, D = sys.argv[1], sys.argv[2]
wb = openpyxl.load_workbook(X)
def s(v):
    if v is None: return ""
    if isinstance(v, bool): return "TRUE" if v else "FALSE"
    if isinstance(v, float) and v.is_integer(): return str(int(v))
    if isinstance(v, (dt.datetime, dt.date)): return v.strftime("%Y-%m-%d")
    return str(v)
for t in ["Sandy Equipment", "Springville Equipment", "St. George Equipment", "Sandy Loose Attachments", "Springville Loose Attachments", "St. George Loose Attachments", "All Inventory", "All Attachments", "Review", "Counts", "Legend"]:
    rows = list(csv.reader(open(f"{D}/{t}.tsv"), delimiter="\t", quoting=csv.QUOTE_NONE))
    ws = wb[t]; n = 0; ex = []
    for i in range(1, ws.max_row + 1):
        a = rows[i - 1] if i - 1 < len(rows) else []
        for j in range(1, max(ws.max_column, len(a)) + 1):
            x = a[j - 1] if j - 1 < len(a) else ""
            x = x[1:] if x.startswith("'") else x
            y = s(ws.cell(i, j).value)
            if x.strip() != y.strip():
                n += 1
                if len(ex) < 5: ex.append((ws.cell(i, j).coordinate, x[:40], y[:40]))
    print(t, ws.max_row, len(rows), "mismatch", n, ex)
