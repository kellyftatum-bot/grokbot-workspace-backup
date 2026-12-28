import json
O = "/workspace/inventory/cleanup_2026-12-02/out"
meta = json.load(open(O + "/meta.json")); d = json.load(open(O + "/stage1.json"))
def rgb(h): h = h.lstrip("#"); return {"red": round(int(h[0:2], 16) / 255, 3), "green": round(int(h[2:4], 16) / 255, 3), "blue": round(int(h[4:6], 16) / 255, 3)}
IDS = {"All Inventory": 910000001, "All Attachments": 910000002, "Counts": 910000003, "Review": 910000004, "Legend": 910000005,
       "Sandy Equipment": 910000011, "Springville Equipment": 910000012, "St. George Equipment": 910000013,
       "Sandy Loose Attachments": 910000021, "Springville Loose Attachments": 910000022, "St. George Loose Attachments": 910000023}
COLS = {"eq": d["EQ_COLS"], "la": d["LA_COLS"],
        "ai": ["Branch", "Location", "Machine Model", "Serial Number", "Status", "Status Group", "Wholegood Attachments", "Salesman", "Customer / Sales Order", "Notes", "Intake Date", "Out Date", "Last Inventory Check", "Model Group", "Source Tab", "Source Row"],
        "aa": ["Branch", "Location", "Fits (Machine Group)", "Attachment Part Number", "Description", "Serial / ID", "QTY", "Status", "Status Group", "Salesman", "Customer / Sales Order", "Notes", "Last Inventory Check", "Source Tab", "Source Row"],
        "rv": ["#", "Issue Type", "Tab", "Source Row", "Branch", "Model / Part", "Serial / ID", "Detail"]}
WIDTH = {"Branch": 95, "Location": 110, "Machine Model": 140, "Serial Number": 165, "Status": 200, "Status Group": 95, "Wholegood Attachments": 300,
         "Salesman": 100, "Customer / Sales Order": 190, "Notes": 220, "KEY": 70, "Intake Date": 95, "Out Date": 95, "PDI Done": 70,
         "Hours at Last Inventory": 80, "Last Inventory Check": 105, "Inventory Check History": 330, "Highlight in Source": 85, "Model Group": 110,
         "Row Type": 105, "Source Row": 70, "Original Status Text": 170, "Other Data (unlabeled columns)": 200, "Fits (Machine Group)": 170,
         "Attachment Part Number": 150, "Description": 250, "Serial / ID": 160, "QTY": 50, "QOO": 50, "Source Tab": 190, "#": 45,
         "Issue Type": 270, "Tab": 190, "Model / Part": 140, "Detail": 700}
DATECOLS = {"Intake Date", "Out Date", "Last Inventory Check"}
NUMCOLS = {"Source Row", "QTY", "QOO", "Hours at Last Inventory", "#"}
def rng(sid, r0, r1, c0, c1): return {"sheetId": sid, "startRowIndex": r0, "endRowIndex": r1, "startColumnIndex": c0, "endColumnIndex": c1}
def cf_formula(sid, nrows, ncols, formula, bg, bold=False, fg=None, c0=0, c1=None):
    fmt = {"backgroundColor": rgb(bg)}
    if bold or fg: fmt["textFormat"] = {"bold": bold, **({"foregroundColor": rgb(fg)} if fg else {})}
    return {"addConditionalFormatRule": {"index": 0, "rule": {"ranges": [rng(sid, 1, nrows + 1, c0, c1 if c1 is not None else ncols)],
            "booleanRule": {"condition": {"type": "CUSTOM_FORMULA", "values": [{"userEnteredValue": formula}]}, "format": fmt}}}}
def L(i):
    s = ""; i += 1
    while i: i, r = divmod(i - 1, 26); s = chr(65 + r) + s
    return s
def table_requests(tab):
    m = meta[tab]; sid = IDS[tab]; cols = COLS[m["kind"]]; nr = m["rows"]; nc = len(cols)
    R = []
    R.append({"repeatCell": {"range": rng(sid, 0, nr + 1, 0, nc), "cell": {"userEnteredFormat": {"numberFormat": {"type": "TEXT"}, "verticalAlignment": "MIDDLE", "wrapStrategy": "CLIP", "textFormat": {"fontFamily": "Arial", "fontSize": 10}}}, "fields": "userEnteredFormat(numberFormat,verticalAlignment,wrapStrategy,textFormat)"}})
    for i, c in enumerate(cols):
        if c in DATECOLS:
            R.append({"repeatCell": {"range": rng(sid, 1, nr + 1, i, i + 1), "cell": {"userEnteredFormat": {"numberFormat": {"type": "DATE", "pattern": "yyyy-mm-dd"}, "horizontalAlignment": "CENTER"}}, "fields": "userEnteredFormat(numberFormat,horizontalAlignment)"}})
        elif c in NUMCOLS:
            R.append({"repeatCell": {"range": rng(sid, 1, nr + 1, i, i + 1), "cell": {"userEnteredFormat": {"numberFormat": {"type": "NUMBER", "pattern": "0.0" if c == "Hours at Last Inventory" else "0"}, "horizontalAlignment": "CENTER"}}, "fields": "userEnteredFormat(numberFormat,horizontalAlignment)"}})
        elif c in ("Branch", "Status Group", "PDI Done", "KEY", "Highlight in Source", "Row Type"):
            R.append({"repeatCell": {"range": rng(sid, 1, nr + 1, i, i + 1), "cell": {"userEnteredFormat": {"horizontalAlignment": "CENTER"}}, "fields": "userEnteredFormat.horizontalAlignment"}})
    R.append({"pasteData": {"coordinate": {"sheetId": sid, "rowIndex": 0, "columnIndex": 0}, "data": f"$file:{O}/{tab}.tsv", "type": "PASTE_VALUES", "delimiter": "\t"}})
    R.append({"repeatCell": {"range": rng(sid, 0, 1, 0, nc), "cell": {"userEnteredFormat": {"backgroundColor": rgb("#1F3864"), "horizontalAlignment": "CENTER", "verticalAlignment": "MIDDLE", "wrapStrategy": "WRAP", "textFormat": {"bold": True, "foregroundColor": rgb("#FFFFFF"), "fontFamily": "Arial", "fontSize": 10}}}, "fields": "userEnteredFormat(backgroundColor,horizontalAlignment,verticalAlignment,wrapStrategy,textFormat)"}})
    R.append({"updateDimensionProperties": {"range": {"sheetId": sid, "dimension": "ROWS", "startIndex": 0, "endIndex": 1}, "properties": {"pixelSize": 42}, "fields": "pixelSize"}})
    for i, c in enumerate(cols):
        R.append({"updateDimensionProperties": {"range": {"sheetId": sid, "dimension": "COLUMNS", "startIndex": i, "endIndex": i + 1}, "properties": {"pixelSize": WIDTH.get(c, 120)}, "fields": "pixelSize"}})
    R.append({"setBasicFilter": {"filter": {"range": rng(sid, 0, nr + 1, 0, nc)}}})
    R.append({"updateBorders": {"range": rng(sid, 0, nr + 1, 0, nc), "innerHorizontal": {"style": "SOLID", "color": rgb("#D9D9D9")}, "innerVertical": {"style": "SOLID", "color": rgb("#D9D9D9")}, "top": {"style": "SOLID", "color": rgb("#7F7F7F")}, "bottom": {"style": "SOLID", "color": rgb("#7F7F7F")}, "left": {"style": "SOLID", "color": rgb("#7F7F7F")}, "right": {"style": "SOLID", "color": rgb("#7F7F7F")}}})
    # conditional formats (added at index 0, so add lowest priority first)
    if "Status Group" in cols:
        gi = cols.index("Status Group"); si = cols.index("Status"); G = L(gi)
        for val, col in [("On Hand", "#D9EAD3"), ("Not On Hand", "#EFEFEF"), ("Pending", "#FFF2CC"), ("Review", "#FCE5CD"), ("Sold", "#F4CCCC")]:
            R.append(cf_formula(sid, nr, nc, f'=${G}2="{val}"', col, c0=si if m["kind"] in ("eq", "la") else si, c1=gi + 1))
    if "Highlight in Source" in cols:
        hi = cols.index("Highlight in Source"); H = L(hi)
        for val, col in [("Red", "#F4CCCC"), ("Green", "#D9EAD3"), ("Yellow", "#FFF2CC")]:
            R.append(cf_formula(sid, nr, nc, f'=ISNUMBER(SEARCH("{val}",${H}2))', col, c0=hi, c1=hi + 1))
    if "Row Type" in cols:
        ti = cols.index("Row Type"); T = L(ti)
        R.append(cf_formula(sid, nr, nc, f'=${T}2="Incomplete Row"', "#FFF2CC"))
        R.append(cf_formula(sid, nr, nc, f'=${T}2="Repeated Header"', "#D9D9D9"))
        if m["kind"] == "la":
            R.append(cf_formula(sid, nr, nc, f'=${T}2="Part"', "#EDEDED", bold=True))
            R.append(cf_formula(sid, nr, nc, f'=${T}2="Fits Group"', "#595959", bold=True, fg="#FFFFFF"))
        else:
            R.append(cf_formula(sid, nr, nc, f'=${T}2="Category"', "#1F3864", bold=True, fg="#FFFFFF"))
            R.append(cf_formula(sid, nr, nc, f'=${T}2="Model Group"', "#595959", bold=True, fg="#FFFFFF"))
    if m["kind"] == "rv":
        R.append({"repeatCell": {"range": rng(sid, 1, nr + 1, 7, 8), "cell": {"userEnteredFormat": {"wrapStrategy": "WRAP"}}, "fields": "userEnteredFormat.wrapStrategy"}})
    return R
def simple_requests(tab):
    m = meta[tab]; sid = IDS[tab]; nr = m["rows"] + 1; nc = m["cols"]
    R = [{"repeatCell": {"range": rng(sid, 0, nr, 0, nc), "cell": {"userEnteredFormat": {"numberFormat": {"type": "TEXT"} if tab == "Legend" else {"type": "NUMBER", "pattern": "0"}, "verticalAlignment": "MIDDLE", "wrapStrategy": "WRAP" if tab == "Legend" else "CLIP", "textFormat": {"fontFamily": "Arial", "fontSize": 10}}}, "fields": "userEnteredFormat(numberFormat,verticalAlignment,wrapStrategy,textFormat)"}},
         {"pasteData": {"coordinate": {"sheetId": sid, "rowIndex": 0, "columnIndex": 0}, "data": f"$file:{O}/{tab}.tsv", "type": "PASTE_VALUES", "delimiter": "\t"}}]
    for r in m["section_rows"]:
        R.append({"repeatCell": {"range": rng(sid, r, r + 1, 0, nc), "cell": {"userEnteredFormat": {"textFormat": {"bold": True, "fontSize": 11, "foregroundColor": rgb("#1F3864")}}}, "fields": "userEnteredFormat.textFormat"}})
    for r in m["header_rows"]:
        R.append({"repeatCell": {"range": rng(sid, r, r + 1, 0, nc), "cell": {"userEnteredFormat": {"backgroundColor": rgb("#1F3864"), "horizontalAlignment": "CENTER", "textFormat": {"bold": True, "foregroundColor": rgb("#FFFFFF")}}}, "fields": "userEnteredFormat(backgroundColor,horizontalAlignment,textFormat)"}})
    widths = [300, 110, 110, 110, 110, 140, 90] if tab == "Counts" else [300, 520, 420]
    for i, w in enumerate(widths[:nc]):
        R.append({"updateDimensionProperties": {"range": {"sheetId": sid, "dimension": "COLUMNS", "startIndex": i, "endIndex": i + 1}, "properties": {"pixelSize": w}, "fields": "pixelSize"}})
    if tab == "Counts":
        R.append({"repeatCell": {"range": rng(sid, 0, nr, 1, nc), "cell": {"userEnteredFormat": {"horizontalAlignment": "CENTER"}}, "fields": "userEnteredFormat.horizontalAlignment"}})
    return R
out = {}
for tab in IDS:
    out[tab] = simple_requests(tab) if tab in ("Counts", "Legend") else table_requests(tab)
json.dump(out, open(O + "/requests.json", "w"))
for k, v in out.items(): print(k, len(v), len(json.dumps(v)))
