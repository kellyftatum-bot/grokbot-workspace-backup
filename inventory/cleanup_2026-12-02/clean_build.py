#!/usr/bin/env python3
"""Build cleaned tab data (TSV + JSON meta) from an xlsx export of the BEC wholegoods copy."""
import openpyxl, datetime as dt, re, json, collections, warnings, os
warnings.filterwarnings("ignore")
BASE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(BASE, "copy_before.xlsx")
OUT = os.path.join(BASE, "out")
os.makedirs(OUT, exist_ok=True)
wb = openpyxl.load_workbook(SRC)
DARK = {"FF595959", "FF666666", "FF434343"}
HL = {"FFFF0000": "Red", "FFB6D7A8": "Green", "FFFFFF00": "Yellow"}
STORES = {"SANDY": "Sandy", "SPRINGVILLE": "Springville", "STG": "St. George", "STGEORGE": "St. George", "SPV": "Springville"}

def s(v):
    if v is None: return ""
    if isinstance(v, bool): return "TRUE" if v else "FALSE"
    if isinstance(v, float) and v.is_integer(): return str(int(v))
    if isinstance(v, (dt.datetime, dt.date)): return v.strftime("%Y-%m-%d")
    return re.sub(r"[\t\r\n]+", " ", str(v)).strip()

def store_of(v):
    k = re.sub(r"[^A-Z]", "", s(v).upper())
    return STORES.get(k)

def fillrgb(c):
    if c.fill and c.fill.fill_type and c.fill.fgColor.type == "rgb": return c.fill.fgColor.rgb
    return None

def chk(v):
    if v is True: return "Yes"
    if v is False: return "No"
    if v in (None, ""): return ""
    return s(v)

def col(letter):
    return openpyxl.utils.column_index_from_string(letter) - 1

EQ_STATUS = {  # raw (lower, trimmed) -> (Status, Status Group)
    "sold": ("Sold", "Sold"),
    "sold not delivered": ("Sold - Not Delivered", "Sold"),
    "sales order": ("Pending - Sales Order", "Pending"),
    "doc sent to customer": ("Pending - Docs Sent to Customer", "Pending"),
    "waiting cust docs": ("Pending - Waiting on Customer Docs", "Pending"),
    "waiting on customer docs": ("Pending - Waiting on Customer Docs", "Pending"),
    "final signature": ("Pending - Final Signature", "Pending"),
    "waiting items to complete sale": ("Pending - Waiting on Items to Complete Sale", "Pending"),
    "waiting on attachments": ("Pending - Waiting on Attachments", "Pending"),
    "submitted to ktc": ("Pending - Submitted to KTC", "Pending"),
    "quoted": ("Quoted", "On Hand"),
    "1 sold": ("Sold", "Sold"),
}
STATUS_MAP_USED = collections.Counter()

def map_status(raw, is_item, extra_text=""):
    r = s(raw)
    if not is_item: return ("", "", r)
    if r == "":
        if re.search(r"\bSOLD\b", extra_text, re.I):
            STATUS_MAP_USED[("(blank, but 'SOLD' written in Salesman/Customer)", "Needs Review", "Review")] += 1
            return ("Needs Review", "Review", r)
        STATUS_MAP_USED[("(blank)", "On Hand", "On Hand")] += 1
        return ("On Hand", "On Hand", r)
    k = re.sub(r"\s+", " ", r.lower()).strip()
    if k in EQ_STATUS:
        st, g = EQ_STATUS[k]
        STATUS_MAP_USED[(r, st, g)] += 1
        return (st, g, r)
    if isinstance(raw, (dt.datetime, dt.date)):
        STATUS_MAP_USED[("(a date)", "Unclear - Date in Status Column", "Review")] += 1
        return ("Unclear - Date in Status Column", "Review", r)
    STATUS_MAP_USED[(r, "Unclear - See Original Status", "Review")] += 1
    return ("Unclear - See Original Status", "Review", r)

REVIEW = []
def review(kind, tab, row, branch, model, serial, detail):
    REVIEW.append([kind, tab, row, branch, model, serial, detail])

# ---------------------------------------------------------------- equipment
EQ_COLS = ["Branch", "Location", "Machine Model", "Serial Number", "Status", "Status Group",
           "Wholegood Attachments", "Salesman", "Customer / Sales Order", "Notes", "KEY",
           "Intake Date", "Out Date", "PDI Done", "Hours at Last Inventory",
           "Last Inventory Check", "Inventory Check History", "Highlight in Source",
           "Model Group", "Row Type", "Source Row", "Original Status Text", "Other Data (unlabeled columns)"]
EQ_CFG = {
    "Sandy Equipment": dict(store="Sandy", new="Sandy Equipment", checks={"A": "2026-11-05", "B": "2026-11-16", "C": "2026-11-20"},
        model="D", serial="E", branch="F", loc="G", sales="H", cust="I", status="J", att="K", key="L", notes="M",
        intake="N", out="O", pdi="P", hours=None, last="AH", unl=["Q","R","S","T","U","V","W","X","Y","Z","AA","AB","AC","AD","AE","AF","AG","AH"]),
    "Springville Equipment": dict(store="Springville", new="Springville Equipment", checks={"A": "2026-11-10", "B": "2026-11-19", "C": "2026-10-16"},
        model="E", serial="F", branch="G", loc="H", sales="I", cust="J", status="K", att="L", key="M", notes="N",
        intake="O", out="P", pdi="Q", hours="D", last="AG", unl=[]),
    "St George  Equipment": dict(store="St. George", new="St. George Equipment", checks={"A": "2026-09-29", "B": "2026-07-15", "C": "2026-08-14", "D": "2026-10-26"},
        model="E", serial="F", branch="G", loc="H", sales="I", cust="J", status="K", att="L", key="M", notes="N",
        intake="O", out="P", pdi="Q", hours=None, last="AG", unl=[]),
}
def datecell(v, tab, row, colname, ctx):
    if v in (None, ""): return ""
    if isinstance(v, (dt.datetime, dt.date)): return v.strftime("%Y-%m-%d")
    review("Non-date value in date column", tab, row, *ctx, f"{colname} holds '{s(v)}' (kept as entered)")
    return "'" + s(v)

EQ_ROWS = {}; EQ_STATS = {}; ALL_UNITS = []
for tab, c in EQ_CFG.items():
    ws = wb[tab]; rows = []; dropped = []; group = ""; types = collections.Counter()
    maxc = col(c["last"]) + 1
    for r in range(2, ws.max_row + 1):
        cells = [ws.cell(r, i + 1) for i in range(max(maxc, ws.max_column))]
        g = lambda L: cells[col(L)].value if L else None
        vals = [x.value for x in cells]
        if all(v in (None, "") or (isinstance(v, str) and not v.strip()) for v in vals):
            dropped.append(r); continue
        model, serial = s(g(c["model"])), s(g(c["serial"]))
        fills = {fillrgb(x) for x in cells[:col(c["pdi"]) + 1]} - {None}
        mfill = fillrgb(cells[col(c["model"])])
        hl = ", ".join(sorted({HL[f] for f in fills if f in HL}))
        is_dark = bool((fills & DARK)) and not serial
        if model.lower() in ("model", "machine model"):
            rtype = "Repeated Header"
        elif is_dark and model:
            rtype = "Model Group"; group = model
        elif model == "" and serial == "" and not any(s(g(c[k])) for k in ("branch", "loc", "att", "notes", "cust", "sales", "status")) and tab == "Springville Equipment" and s(g("A")) and not isinstance(g("A"), bool):
            rtype = "Category"
        elif model or serial:
            rtype = "Unit"
        else:
            rtype = "Incomplete Row"
        types[rtype] += 1
        braw = s(g(c["branch"])); loc = s(g(c["loc"]))
        branch = store_of(braw) or ""
        ctx = (c["store"], model, serial)
        if rtype == "Unit":
            if not braw:
                branch = c["store"]
                review("Branch blank in source", c["new"], r, branch, model, serial, f"Branch was blank; set to {c['store']} because the unit is on the {c['store']} tab")
            elif not store_of(braw):
                if not loc:
                    review("Spot entered in Branch column", c["new"], r, c["store"], model, serial, f"Branch column held '{braw}' (a lot spot); moved to Location and Branch set to {c['store']} (tab store)")
                    loc = braw; branch = c["store"]
                else:
                    review("Unrecognized Branch value", c["new"], r, c["store"], model, serial, f"Branch column held '{braw}'; kept in Location as '{braw} / {loc}'")
                    loc = f"{braw} / {loc}"; branch = c["store"]
            elif branch != c["store"]:
                review("Unit listed on another store's tab", c["new"], r, branch, model, serial, f"Row is on the {c['store']} tab but Branch says {branch} (Location '{loc}')")
        elif braw:
            if not branch: loc = (braw + (" / " + loc if loc else ""))
        sales, cust = s(g(c["sales"])), s(g(c["cust"]))
        st, sg, sraw = map_status(g(c["status"]), rtype == "Unit", sales + " " + cust)
        if st == "Needs Review":
            review("Status unclear", c["new"], r, branch, model, serial, f"Status blank but Salesman/Customer says '{(sales + ' ' + cust).strip()}'")
        elif sg == "Review":
            review("Status unclear", c["new"], r, branch, model, serial, f"Status '{sraw}' has no clear On Hand / Pending / Sold meaning")
        if rtype == "Unit" and re.search(r"transf|xfer", sales + " " + cust + " " + sraw + " " + s(g(c['att'])), re.I):
            review("Transfer note on unit", c["new"], r, branch, model, serial, f"Transfer wording found: '{(sales + ' ' + cust + ' ' + s(g(c['att']))).strip()}' - confirm which store has it")
        if rtype == "Unit" and re.search(r"do\s*n.?o?t\s*sell|dont sell", " ".join(s(v) for v in vals), re.I):
            review("Hold / do-not-sell note", c["new"], r, branch, model, serial, "Row text says DO NOT SELL / DONT SELL")
        hist = []; last = ""
        for L, d in sorted(c["checks"].items(), key=lambda kv: kv[1]):
            v = g(L)
            if v in (None, ""): continue
            hist.append(f"{d}: {chk(v)}")
            if v is True: last = max(last, d)
            elif not isinstance(v, bool):
                review("Non-checkbox mark in inventory column", c["new"], r, branch, model, serial, f"Inventory {d} column has '{s(v)}' instead of a checkbox (not counted as checked)")
        other = []
        for L in c["unl"]:
            v = g(L)
            if v not in (None, "", False): other.append(f"{L}: {s(v)}")
        pdi = chk(g(c["pdi"]))
        if rtype == "Unit" and not serial:
            review("Unit missing serial number", c["new"], r, branch, model, serial, "Machine Model present but Serial Number blank")
        if rtype == "Incomplete Row":
            review("Row without model or serial", c["new"], r, "", "", "", "Kept: row has some data (" + "; ".join(f"{openpyxl.utils.get_column_letter(i+1)}={s(v)}" for i, v in enumerate(vals) if v not in (None, "") and s(v)) + ")")
        if rtype == "Model Group":
            branch_out = ""
        else:
            branch_out = branch
        row = [branch_out, loc, model, serial, st, sg, s(g(c["att"])), sales, cust, s(g(c["notes"])), s(g(c["key"])),
               datecell(g(c["intake"]), c["new"], r, "Intake Date", ctx), datecell(g(c["out"]), c["new"], r, "Out Date", ctx),
               pdi, s(g(c["hours"])) if c["hours"] else "", last, "; ".join(hist), hl,
               group if rtype in ("Unit", "Model Group") else "", rtype, r, sraw, "; ".join(other)]
        if rtype == "Category": row[2] = s(g("A"))
        rows.append(row)
        if rtype == "Unit": ALL_UNITS.append(row + [c["new"]])
    EQ_ROWS[c["new"]] = rows
    EQ_STATS[c["new"]] = dict(source_tab=tab, source_rows_excl_header=ws.max_row - 1, kept=len(rows), dropped_empty=dropped, types=dict(types))

# ---------------------------------------------------------------- loose attachments
LA_COLS = ["Branch", "Location", "Fits (Machine Group)", "Attachment Part Number", "Description", "Serial / ID",
           "QTY", "QOO", "Status", "Status Group", "Salesman", "Customer / Sales Order", "Notes",
           "Last Inventory Check", "Inventory Check History", "Highlight in Source", "Row Type", "Source Row",
           "Original Status Text", "Other Data (unlabeled columns)"]
LA_CFG = {
    "Sandy Loose Attachments": dict(store="Sandy", new="Sandy Loose Attachments", hdr=1, grp="A", loc=None, checks={"B": "2026-11-13", "C": "2026-11-18"},
        part="D", desc="E", qoo="F", qty="G", sales="H", cust="I", status="J", notes="K", unl=["L"]),
    "Springville Loose Attachments": dict(store="Springville", new="Springville Loose Attachments", hdr=2, grp="A", loc="A", checks={"B": "2026-09-17", "C": "2026-10-05", "D": "2026-11-11"},
        part="E", desc="F", qoo=None, qty="G", sales="H", cust="I", status="J", notes="K", unl=[openpyxl.utils.get_column_letter(i) for i in range(12, 33)]),
    "St. George  Loose Attachments": dict(store="St. George", new="St. George Loose Attachments", hdr=1, grp="A", loc=None, checks={"B": "2026-07-15", "C": "2026-08-27", "D": "2026-11-11"},
        part="E", desc="F", qoo="G", qty="H", sales="I", cust="J", status="K", notes="L", unl=[openpyxl.utils.get_column_letter(i) for i in range(13, 28)]),
}
LA_ROWS = {}; LA_STATS = {}; ALL_ATT = []
for tab, c in LA_CFG.items():
    ws = wb[tab]; rows = []; dropped = []; types = collections.Counter()
    grp = ""; part = ""; pdesc = ""; ploc = ""
    for r in range(1, ws.max_row + 1):
        cells = [ws.cell(r, i + 1) for i in range(max(33, ws.max_column))]
        g = lambda L: cells[col(L)].value if L else None
        vals = [x.value for x in cells]
        if r <= c["hdr"]:
            if r < c["hdr"] and any(s(v) for v in vals):
                review("Extra header line", c["new"], r, "", "", "", "Row above the header has text: " + "; ".join(s(v) for v in vals if s(v)))
            continue
        if all(v in (None, "") or (isinstance(v, str) and not v.strip()) for v in vals):
            dropped.append(r); continue
        a = s(g("A")); p = s(g(c["part"])); d = s(g(c["desc"]))
        fills = {fillrgb(x) for x in cells[:12]} - {None}
        hl = ", ".join(sorted({HL[f] for f in fills if f in HL}))
        others_main = [s(g(L)) for L in [c["part"], c["desc"], c["qty"], c["qoo"], c["sales"], c["cust"], c["status"], c["notes"]] if L] + [chk(g(L)) for L in c["checks"]]
        loc = ""
        if tab == "Springville Loose Attachments":
            if a and a.upper() not in ("TENT",) and not p and not d:
                rtype = "Fits Group"; grp = a; part = ""; pdesc = ""; ploc = ""
            elif p and re.match(re.escape(p) + r"[-\s]", d, re.I) and p.upper() == part.upper():
                rtype = "Unit"; loc = a or ploc
            elif p:
                rtype = "Part"; part = p; pdesc = d; ploc = a; loc = a
            elif any(others_main) or a:
                rtype = "Unit"; loc = a or ploc
            else:
                rtype = "Incomplete Row"
        else:
            if a and not any(others_main):
                rtype = "Fits Group"; grp = a; part = ""; pdesc = ""
            elif p and re.match(re.escape(p) + r"[-\s]", d, re.I) and p.upper() == part.upper():
                rtype = "Unit"
            elif p:
                rtype = "Part"; part = p; pdesc = d
            elif any(x for x in others_main if x not in ("No",)) :
                rtype = "Unit"
            else:
                rtype = "Incomplete Row"
            if a and rtype != "Fits Group": loc = a
        if s(g(c["status"])).strip().lower() == "sale status":
            rtype = "Repeated Header"
        types[rtype] += 1
        sales, cust = s(g(c["sales"])), s(g(c["cust"]))
        is_item = rtype == "Unit"
        if is_item and not d and not s(g(c["status"])):
            rtype = "Count Line"; types["Unit"] -= 1; types["Count Line"] += 1; is_item = False
        st, sg, sraw = map_status(g(c["status"]), is_item, sales + " " + cust)
        qv = g(c["qty"])
        if rtype in ("Unit", "Count Line") and isinstance(qv, (int, float)) and not isinstance(qv, bool) and qv == 0 and sg in ("On Hand", ""):
            st, sg = "QTY 0 - Not On Hand", "Not On Hand"
            if rtype == "Unit": STATUS_MAP_USED[("(blank) with QTY 0", st, sg)] += 1; STATUS_MAP_USED[("(blank)", "On Hand", "On Hand")] -= 1
        elif rtype == "Count Line" and s(qv) and sg == "":
            st, sg = "On Hand", "On Hand"
        if rtype == "Part" and s(g(c["status"])):
            st, sg, sraw = map_status(g(c["status"]), True, sales + " " + cust)
        serial = d if rtype in ("Unit", "Incomplete Row") else ""
        desc = pdesc if rtype in ("Unit", "Count Line") else (d if rtype != "Incomplete Row" else "")
        if rtype in ("Unit",) and (st == "Needs Review" or sg == "Review"):
            review("Status unclear", c["new"], r, c["store"], part, serial, f"Status '{sraw or '(blank)'}' with Salesman/Customer '{(sales + ' ' + cust).strip()}'")
        hist = []; last = ""
        for L, dd in sorted(c["checks"].items(), key=lambda kv: kv[1]):
            v = g(L)
            if v in (None, ""): continue
            hist.append(f"{dd}: {chk(v)}")
            if v is True: last = max(last, dd)
            elif not isinstance(v, bool):
                review("Non-checkbox mark in inventory column", c["new"], r, c["store"], part, serial, f"Inventory {dd} column has '{s(v)}' (not counted as checked)")
        other = [f"{L}: {s(g(L))}" for L in c["unl"] if g(L) not in (None, "", False) and s(g(L))]
        qty = s(g(c["qty"])); qoo = s(g(c["qoo"])) if c["qoo"] else ""
        if rtype == "Incomplete Row":
            review("Row without part number or serial", c["new"], r, c["store"], "", "", "Kept: " + "; ".join(f"{openpyxl.utils.get_column_letter(i+1)}={s(v)}" for i, v in enumerate(vals) if s(v)))
        row = [c["store"] if rtype in ("Unit", "Part", "Count Line") else "", loc, grp, part if rtype in ("Unit", "Part", "Count Line") else "", desc if rtype != "Fits Group" else "",
               serial, qty, qoo, st, sg, sales, cust, s(g(c["notes"])), last, "; ".join(hist), hl,
               rtype, r, sraw, "; ".join(other)]
        if rtype == "Fits Group": row[2] = a
        if rtype == "Repeated Header": row[4] = d
        rows.append(row)
    # part lines that stand alone (no serial/count lines under them) but carry stock data are the item itself
    for i, row in enumerate(rows):
        if row[16] != "Part": continue
        nxt = rows[i + 1][16] if i + 1 < len(rows) else ""
        if nxt in ("Unit", "Count Line", "Incomplete Row"): continue
        if not (row[6] or row[14] or row[10] or row[11] or row[18]): continue
        row[16] = "Single-Line Item"; types["Part"] -= 1; types["Single-Line Item"] += 1
        if not row[8]:
            st, sg, sraw = map_status(row[18] or None, True, row[10] + " " + row[11])
            row[8], row[9] = st, sg
        if row[6] == "0" and row[9] in ("On Hand", ""):
            row[8], row[9] = "QTY 0 - Not On Hand", "Not On Hand"
            STATUS_MAP_USED[("(blank) with QTY 0", row[8], row[9])] += 1; STATUS_MAP_USED[("(blank)", "On Hand", "On Hand")] -= 1
        if (row[9] == "Review" or row[8] == "Needs Review") and row[8] != "Unclear - Date in Status Column":
            review("Status unclear", c["new"], row[17], c["store"], row[3], "", f"Status '{row[18] or '(blank)'}' with Salesman/Customer '{(row[10] + ' ' + row[11]).strip()}'")
    for row in rows:
        if row[16] in ("Unit", "Count Line", "Single-Line Item"): ALL_ATT.append(row + [c["new"]])
    LA_ROWS[c["new"]] = rows
    LA_STATS[c["new"]] = dict(source_tab=tab, source_rows_excl_header=ws.max_row - c["hdr"], kept=len(rows), dropped_empty=dropped, types=dict(types))

json.dump(dict(EQ_COLS=EQ_COLS, LA_COLS=LA_COLS, EQ_ROWS=EQ_ROWS, LA_ROWS=LA_ROWS, EQ_STATS=EQ_STATS, LA_STATS=LA_STATS,
               ALL_UNITS=ALL_UNITS, ALL_ATT=ALL_ATT, REVIEW=REVIEW,
               STATUS_MAP=[list(k) + [v] for k, v in STATUS_MAP_USED.items()]), open(os.path.join(OUT, "stage1.json"), "w"), indent=1, default=str)
for k, v in {**EQ_STATS, **LA_STATS}.items():
    print(k, {kk: (vv if kk != "dropped_empty" else len(vv)) for kk, vv in v.items()})
print(collections.Counter(x[0] for x in REVIEW))
for k in STATUS_MAP_USED: print(k, STATUS_MAP_USED[k])
