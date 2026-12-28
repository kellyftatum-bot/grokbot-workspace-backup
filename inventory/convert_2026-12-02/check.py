import csv, json, re, sys, openpyxl, warnings
warnings.filterwarnings("ignore")
O = sys.argv[1]
TPL = openpyxl.load_workbook("../cleanup_2026-12-02/copy_after_edit7.xlsx")
dl = TPL["Dropdown Lists"]
LISTS = {dl.cell(1, j).value: {str(dl.cell(i, j).value) for i in range(2, 1001) if dl.cell(i, j).value not in (None, "")} for j in range(1, 9)}
DD = {"eq": ["Branch", "Location", "Machine Model", "Status", "Status Group", "Salesman", "PDI Done", "Model Group"], "la": ["Branch", "Location", "Status", "Status Group", "Salesman"],
      "ai": ["Branch", "Location", "Machine Model", "Status", "Status Group", "Salesman", "Model Group"]}
DT = {"eq": ["Intake Date", "Out Date", "Last Inventory Check"], "la": ["Last Inventory Check"], "ai": ["Intake Date", "Out Date", "Last Inventory Check"]}
res = {"invalid": [], "red": []}
for tab, kind in [("Sandy Equipment", "eq"), ("Springville Equipment", "eq"), ("St. George Equipment", "eq"), ("Sandy Loose Attachments", "la"), ("Springville Loose Attachments", "la"), ("St. George Loose Attachments", "la"), ("All Inventory", "ai")]:
    rows = list(csv.reader(open(f"{O}/{tab}.tsv"), delimiter="\t", quoting=csv.QUOTE_NONE)); h = rows[0]; ix = {c: i for i, c in enumerate(h)}
    for n, r in enumerate(rows[1:], start=2):
        r = r + [""] * (len(h) - len(r)); g = lambda c: r[ix[c]].strip()
        for c in DD[kind]:
            if g(c) and g(c) not in LISTS[c]: res["invalid"].append((tab, n, c, g(c)))
        for c in DT[kind]:
            v = g(c)
            if v and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", v): res["invalid"].append((tab, n, c, v))
        L = lambda i: r[i].strip() if i < len(r) else ""
        if kind == "eq":
            t = g("Row Type"); req = t == "Unit" or (not t and (L(2) or L(3)))
            cols = [0, 1, 2, 3, 5]
        elif kind == "la":
            t = g("Row Type"); req = t in ("Unit", "Single-Line Item", "Count Line") or (not t and (L(3) or L(5)))
            cols = [0, 3, 9]
        else:
            req = bool(L(2) or L(3)); cols = [0, 1, 2, 3, 5]
        if req:
            for i in cols:
                if not L(i): res["red"].append((tab, n, h[i], r[ix.get("Source Row", 0)] if "Source Row" in ix else ""))
json.dump(res, open(f"{O}/check.json", "w"))
print("invalid", len(res["invalid"])); [print(" ", x) for x in res["invalid"]]
print("red", len(res["red"])); [print(" ", x) for x in res["red"]]
