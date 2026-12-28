import json, re, collections, os, openpyxl, warnings
warnings.filterwarnings("ignore")
O = os.environ["OUT"]
d = json.load(open(O + "/stage1.json"))
EQ_COLS, LA_COLS = d["EQ_COLS"], d["LA_COLS"]
REVIEW = d["REVIEW"]
def n(x): return re.sub(r"[^A-Z0-9]", "", str(x).upper())
def review(kind, tab, row, branch, model, serial, detail): REVIEW.append([kind, tab, row, branch, model, serial, detail])

# ---- duplicate / near-duplicate equipment serials
units = d["ALL_UNITS"]  # row + [tab]
I = {c: i for i, c in enumerate(EQ_COLS)}
by = collections.defaultdict(list)
for u in units:
    if u[I["Serial Number"]]: by[n(u[I["Serial Number"]])].append(u)
for k, lst in by.items():
    if len(lst) > 1:
        where = "; ".join(f"{u[-1]} row {u[I['Source Row']]} ({u[I['Branch']]}, {u[I['Location']]}, {u[I['Machine Model']]}, {u[I['Status']]})" for u in lst)
        branches = {u[I["Branch"]] for u in lst}
        kind = "Same serial at two stores" if len(branches) > 1 or len({u[-1] for u in lst}) > 1 else "Duplicate serial on same tab"
        for u in lst:
            review(kind, u[-1], u[I["Source Row"]], u[I["Branch"]], u[I["Machine Model"]], u[I["Serial Number"]], "Listed " + str(len(lst)) + " times: " + where)
keys = [k for k in by if len(k) >= 10]
for i, a in enumerate(keys):
    for b in keys[i + 1:]:
        if len(a) == len(b) and sum(x != y for x, y in zip(a, b)) == 1:
            ua, ub = by[a][0], by[b][0]
            det = f"Serials differ by one character: {ua[I['Serial Number']]} ({ua[-1]} row {ua[I['Source Row']]}, {ua[I['Machine Model']]}) vs {ub[I['Serial Number']]} ({ub[-1]} row {ub[I['Source Row']]}, {ub[I['Machine Model']]}) - possibly the same unit"
            for u in (ua, ub):
                review("Possible duplicate serial (one character different)", u[-1], u[I["Source Row"]], u[I["Branch"]], u[I["Machine Model"]], u[I["Serial Number"]], det)

# ---- Sold Sheet cross-check
wb = openpyxl.load_workbook(os.environ["SRC"])
ws = wb["Sold Sheet "]
sold_cells = collections.defaultdict(list); sold_rows = {}
def sv(v):
    if isinstance(v, float) and v.is_integer(): return str(int(v))
    return "" if v is None else str(v)
for r in range(4, ws.max_row + 1):
    vals = [sv(c.value).strip() for c in ws[r][:17] if c.value not in (None, "", False, True)]
    if not vals: continue
    sold_rows[r] = " | ".join(vals)
    for v in vals: sold_cells[n(v)].append(r)
sold_text = {r: n(t) for r, t in sold_rows.items()}
sold_tok = {}
for r, t in sold_rows.items():
    tt = re.sub(r"\s*-\s*", "-", t)
    sold_tok[r] = {n(x) for x in re.split(r"[,/|;\s]+", tt) if n(x)}
def sold_hits(ident, model_hint=None):
    k = n(ident)
    if not k: return []
    if len(k) >= 12:
        hits = [r for r, t in sold_text.items() if k in t]
    elif len(k) >= 6:
        hits = [r for r, toks in sold_tok.items() if k in toks]
    else:
        hits = [r for r in sold_cells.get(k, []) if not model_hint or n(model_hint)[:3] in sold_text[r]]
    return sorted(set(hits))
for u in units:
    ser = u[I["Serial Number"]]
    if not ser: continue
    hits = sold_hits(ser, u[I["Machine Model"]])
    if hits:
        review("Unit also on Sold Sheet", u[-1], u[I["Source Row"]], u[I["Branch"]], u[I["Machine Model"]], ser,
               f"Status here: {u[I['Status']]}. Sold Sheet row(s) " + "; ".join(f"{r}: {sold_rows[r][:140]}" for r in hits[:3]))
J = {c: i for i, c in enumerate(LA_COLS)}
att = d["ALL_ATT"]
for a in att:
    ser = a[J["Serial / ID"]]; part = a[J["Attachment Part Number"]]
    if not ser or "?" in ser or n(ser) == n(part): continue
    cands = []
    if re.search(r"[A-Za-z]", ser) and len(n(ser)) >= 6: cands.append(ser)
    elif part and re.fullmatch(r"\d{3,6}", ser): cands.append(part + "-" + ser)
    elif len(n(ser)) >= 7: cands.append(ser)
    hits = []
    for cnd in cands: hits += sold_hits(cnd)
    hits = sorted(set(hits))
    if hits and a[J["Status Group"]] not in ("Sold", "Not On Hand"):
        review("Attachment on Sold Sheet but listed on hand", a[-1], a[J["Source Row"]], a[J["Branch"]], part, ser,
               f"Status here: {a[J['Status']]} (QTY {a[J['QTY']] or 'blank'}). Sold Sheet row(s) " + "; ".join(f"{r}: {sold_rows[r][:140]}" for r in hits[:3]))
# duplicate attachment IDs
ab = collections.defaultdict(list)
for a in att:
    ser = a[J["Serial / ID"]]
    if ser and "?" not in ser and (re.search(r"[A-Za-z]", ser) or len(ser) >= 5):
        key = n(ser) if re.search(r"[A-Za-z]", ser) else n(a[J["Attachment Part Number"]] + "-" + ser)
        ab[key].append(a)
for k, lst in ab.items():
    if len(lst) > 1 and len(k) >= 5:
        where = "; ".join(f"{a[-1]} row {a[J['Source Row']]}" for a in lst)
        for a in lst:
            review("Same attachment ID listed more than once", a[-1], a[J["Source Row"]], a[J["Branch"]], a[J["Attachment Part Number"]], a[J["Serial / ID"]], "Listed at: " + where)

# ---- column / structure notes
notes = [
 ("Unlabeled column in source", "Sandy Equipment", "", "Sandy", "", "", "Column L had no header (2 cells used: L45 blank space, L203 'R-4, LA435 Loader sn F3393, B2372 60\" BU'); carried into KEY to match the other store tabs"),
 ("Out Date column", "Sandy Equipment", "", "Sandy", "", "", "Column O 'Date out' carried into Out Date (only O203 = 2026-08-20 used)"),
 ("Unlabeled column in source", "Sandy Equipment", "", "Sandy", "", "", "Columns Q-AH were unlabeled checkboxes, all unchecked except Q16; non-blank values kept in 'Other Data (unlabeled columns)'"),
 ("Unlabeled column in source", "Springville Equipment", "", "Springville", "", "", "Column H had no header and holds the lot spot (HILL, NORTH LOT, ALLEY...); carried into Location. Column G 'Location' holds the store; carried into Branch"),
 ("Unlabeled column in source", "St. George Equipment", "", "St. George", "", "", "Column H had no header and holds the lot spot (Yard...); carried into Location. Column G 'Location' holds the store; carried into Branch"),
 ("Header was a number", "St. George Equipment", 1, "St. George", "", "", "Column L header read '2522422' instead of a name; the column holds mounted attachments, carried into Wholegood Attachments"),
 ("Inventory columns were dates", "St. George Equipment", 1, "St. George", "", "", "Columns A-D headers were dates 2026-09-29, 2026-07-15, 2026-08-14, 2026-10-26 (out of order); combined into Inventory Check History + Last Inventory Check"),
 ("Unlabeled column in source", "Springville Loose Attachments", "", "Springville", "", "", "Columns L, S, Z on rows 192 and 204 repeat the machine-group name; kept in 'Other Data (unlabeled columns)'"),
 ("Unlabeled column in source", "St. George Loose Attachments", "", "St. George", "", "", "Column N (unlabeled) holds dates on rows 231-249 and M250 repeats a machine-group name; kept in 'Other Data (unlabeled columns)'"),
 ("Serial kept in Customer column", "Springville Loose Attachments", "", "Springville", "", "", "Many rows have an 'SN:1000SP'-style stock number in the Customer and Sale Order Number column; left in Customer / Sales Order as entered"),
 ("Dates in Sale Status column", "St. George Loose Attachments", "", "St. George", "", "", "The Sale Status column holds dates (and 'REC 9/4/2025') on many rows; status shown as 'Unclear - Date in Status Column' and the date kept in Original Status Text"),
 ("Description and serial in mixed positions", "St. George Loose Attachments", "", "St. George", "", "", "On some St. George attachment rows (e.g. rows 280-287) a description sits where the serial usually is, or a serial sits in the description line; values kept exactly as entered - check against the Source Row"),
 ("Year assumed for inventory headers", "Sandy Equipment / Sandy Loose Attachments", 1, "Sandy", "", "", "Headers like 'Inventoried 11/16' have no year; read as 2026"),
 ("Inventory header dated after today", "Sandy Equipment / Sandy Loose Attachments", 1, "Sandy", "", "", "Sandy Equipment column C 'Inventoried 12/4' and Sandy Loose Attachments column D 'Inventoried 12/3' are dated after 2026-12-02; read as 2026-12-04 and 2026-12-03 as written - confirm the dates"),
 ("Notes in Salesman / Customer columns", "Sandy Equipment", "", "Sandy", "", "", "Several Sandy rows have condition notes (e.g. 'NEEDS THUMB, COUPLER', 'DO NOT SELL') in the Salesman or Purchasing Customer columns; left in place as entered"),
]
for x in notes: review(*x)
for tab, st in {**d["EQ_STATS"], **d["LA_STATS"]}.items():
    if st["dropped_empty"]:
        rs = st["dropped_empty"]
        # compress ranges
        out = []; s0 = p = rs[0]
        for x in rs[1:] + [None]:
            if x is not None and x == p + 1: p = x; continue
            out.append(f"{s0}" if s0 == p else f"{s0}-{p}")
            if x is not None: s0 = p = x
        review("Empty rows not carried over", tab, "", "", "", "", f"{len(rs)} completely empty source rows (no values, no checkboxes) left out: rows " + ", ".join(out))

ORDER = ["Same serial at two stores", "Unit listed on another store's tab", "Possible duplicate serial (one character different)", "Duplicate serial on same tab",
         "Unit also on Sold Sheet", "Attachment on Sold Sheet but listed on hand", "Same attachment ID listed more than once", "Status unclear", "Transfer note on unit",
         "Hold / do-not-sell note", "Unit missing serial number", "Branch blank in source", "Spot entered in Branch column", "Unrecognized Branch value",
         "Row without model or serial", "Row without part number or serial", "Non-date value in date column", "Non-checkbox mark in inventory column"]
REVIEW.sort(key=lambda x: (ORDER.index(x[0]) if x[0] in ORDER else 99, str(x[1]), int(x[2]) if str(x[2]).isdigit() else 0))
json.dump(dict(REVIEW=REVIEW), open(O + "/stage2.json", "w"), indent=1)
print(collections.Counter(x[0] for x in REVIEW))
for x in REVIEW:
    if x[0] in ORDER[:7]: print(x)
