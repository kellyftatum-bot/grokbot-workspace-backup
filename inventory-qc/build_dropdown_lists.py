#!/usr/bin/env python3
"""Part 1: helpers and sheet/tracker extractors."""
from __future__ import annotations
import datetime as dt, re, warnings
from collections import Counter, defaultdict
from pathlib import Path
import openpyxl
warnings.filterwarnings("ignore")

OUT_DIR = Path("/workspace/inventory-qc")
TRACKER = OUT_DIR / "report_drive_2026-11-30.xlsx"
SHEET = OUT_DIR / "sheet_live_2026-12-01.xlsx"

BRANCHES = ["Sandy", "Springville", "St. George"]
BRANCH_ALIASES = {
    "SANDY": "Sandy", "SPRINGVILLE": "Springville", "SPRINGVILE": "Springville",
    "SPV": "Springville", "SV": "Springville",
    "STGEORGE": "St. George", "ST.GEORGE": "St. George", "ST GEORGE": "St. George",
    "ST. GEORGE": "St. George", "STG": "St. George",
}
LOT_CANON = {
    "FRONTLOT": "Front Lot", "OVERFLOW": "Overflow", "YARD": "Yard", "YD": "Yard",
    "SHOWROOM": "Showroom", "DONELINE": "Done Line", "HILL": "Hill",
    "NORTHLOT": "North Lot", "ALLEY": "Alley", "ALLEYWAY": "Alley", "CRATE": "Crate",
    "FRONTDISPLAY": "Front Display", "LOBBY": "Lobby", "REPAIRAREA": "Repair area",
    "REPAIR": "Repair area", "DISPLAYPAD": "Display pad", "YARDCRATED": "Yard-Crated",
    "ASSEMBLY": "Assembly", "ASSEMBLEY": "Assembly", "BACKLOT": "Back lot", "SHOP": "Shop",
}
STATUS_CORES = [
    (r"SALE COMPLETE", "Sale complete"),
    (r"SOLD\s+NOT\s+DELIVERED", "Sold not delivered"),
    (r"SOLD\s+AND\s+DELIVERED", "Sold and delivered"),
    (r"ON\s+SOLD\s+MACHINE", "On sold machine"),
    (r"\bDELIVERED\b", "Delivered"),
    (r"\bSHIPPED\b", "Shipped"),
    (r"FINAL SIGNATURE", "Final signature"),
    (r"DOC(?:UMENT)?S?\s+SENT\s+TO\s+CUSTOMER", "Documents sent to customer"),
    (r"DOC(?:UMENT)?S?\s+SENT", "Documents sent to customer"),
    (r"WAITING\s+(?:ON\s+)?CUST(?:OMER)?\s+DOCS", "Waiting on customer documents"),
    (r"WAITING\s+ITEMS\s+TO\s+COMPLETE\s+SALE", "Waiting items to complete sale"),
    (r"WAITING\s+ON\s+ATTACHMENTS", "Waiting on attachments"),
    (r"SUBMITTED\s+TO\s+KTC", "Submitted to KTC"),
    (r"DEALER\s+TRANSFER\s*-?\s*OUT", "Dealer transfer - out"),
    (r"DEALER\s+TRANSFER", "Dealer transfer"),
    (r"SPRINGVILLE\s+TRANSFER", "Springville transfer"),
    (r"TRANS(?:FERRED?|FERED)?\s+FROM\s+SANDY(?:\s+TO\s+STG)?", "Transferred from Sandy"),
    (r"TRANS\s+FROM\s+SANDY", "Transferred from Sandy"),
    (r"TRANSFER(?:RED)?\s+TO\s+SANDY", "Transfer to Sandy"),
    (r"\bQUOTED\b", "Quoted"),
    (r"PENDING\s+SALE", "Pending sale"),
    (r"SALE\s+PENDING", "Sale pending"),
    (r"SALES\s+ORDER", "Sales order"),
    (r"DEALER\s+RENTAL\s+FLEET", "Dealer rental fleet"),
    (r"RENTAL\s+FLEET", "Rental fleet"),
    (r"CONVERTED\s+TO\s+RENTAL", "Converted to rental"),
    (r"OUT\s+ON\s+RENT", "Out on rent"),
    (r"\bRENTAL\b", "Rental"),
    (r"HOLD\s*-\s*DO\s+NOT\s+SELL", "Hold - do not sell"),
    (r"DO\s+NOT\s+SELL", "Do not sell"),
    (r"PARTS\s+MISSING", "Parts missing"),
    (r"COMMITTED\s+IN\s+INVENTORY", "Committed in inventory"),
    (r"\bSOLD\b", "Sold"),
    (r"HOLD\b", "Hold"),
]
MACHINE_MODEL_RX = re.compile(
    r"^(?:K008|KX\d{2,3}|U\d{2,}|SVL\d|SSV\d|SCL\d|RTV|BX\d|B\d{2,4}|L\d{2,4}|LX\d|MX\d|M\d|M-|F\d{3,4}|ZD?\d|R\d{2,3}|WHF|Z\d{3})",
    re.I,
)
CATS = [
    (r"^(KX|K008|K0\d|U\d)", "Compact Excavator"), (r"^R\d", "Wheel Loader"),
    (r"^SSV", "Skid Steer"), (r"^SVL", "Compact Track Loader"),
    (r"^SCL", "Compact Loader (SCL)"), (r"^RTV", "Utility Vehicle"),
    (r"^BX", "Sub-Compact Tractor"), (r"^(B\d|LX|L\d|MX|M\d|M-)", "Tractor"),
    (r"^F\d", "Front Mower"), (r"^(Z|ZD)\d", "Zero-Turn Mower"),
]
NOT_SALESMEN = {
    "DO NOT SELL", "PARTS MISSING", "STG", "SV", "REP", "*LISTED", "LISTED",
    "OUT ON RENT", "SOLD", "HOLD", "KEY", "N/A", "NA", "NONE",
}

def s(v):
    if v is None or isinstance(v, bool):
        return ""
    if isinstance(v, float) and v.is_integer():
        return str(int(v))
    if isinstance(v, (dt.datetime, dt.date)):
        return v.strftime("%Y-%m-%d")
    return str(v).replace("\t", " ").strip()

def alnum(t):
    return re.sub(r"[^A-Z0-9]", "", s(t).upper())

def tight(t):
    return re.sub(r"\s+", " ", s(t)).strip()

def fold_key(t):
    return re.sub(r"[\s\-_./]+", "", s(t).upper())

def category_of(model, family=""):
    t = fold_key(model) or fold_key(family)
    for rx, c in CATS:
        if re.match(rx, t):
            return c
    return ""

def family_of(model):
    # Same idea as build_tracker.fam_of_token: take the letter+number stem from the
    # hyphenated token, then drop hyphens (KX040-4R1A -> KX040, BX23S -> BX23S, KX008 -> K008).
    t = tight(model).upper()
    m = re.match(r"^([A-Z]+-?[A-Z]*\d+(?:S(?=$|-))?)", t)
    f = (m.group(1) if m else "").replace("-", "")
    return "K008" if f == "KX008" else f

def branch_of(text):
    t = re.sub(r"\s+", " ", s(text).upper()).replace(".", "").strip()
    if not t:
        return None
    if t in BRANCH_ALIASES:
        return BRANCH_ALIASES[t]
    if "SPRINGVILLE" in t:
        return "Springville"
    if "ST GEORGE" in t or t.endswith("STG") or "/STG" in t or t.startswith("STG"):
        return "St. George"
    if t.startswith("SANDY") or t == "SANDY":
        return "Sandy"
    return None

def branch_label(text):
    """Only treat a cell as a branch name when the whole value is a branch (plus light punctuation / Transfer)."""
    t = re.sub(r"\s+", " ", s(text).upper()).replace(".", "").strip()
    t = re.sub(r"\s*\(?\s*TRANSFER\s*\)?$", "", t).strip()
    t = re.sub(r"^(TRANS(?:FER(?:RED|ED)?)?\s+(TO|FROM)\s+)", "", t).strip()
    if t in BRANCH_ALIASES:
        return BRANCH_ALIASES[t]
    if alnum(t) in {alnum(b) for b in BRANCHES} | {"STG", "STGEORGE", "SV", "SPV", "SPRINGVILE"}:
        return branch_of(t)
    return None

def lot_of(text):
    raw = tight(text)
    if not raw:
        return None
    if branch_of(raw) and alnum(raw) in {alnum(b) for b in BRANCHES} | {"STG", "STGEORGE", "SV", "SPV"}:
        return None
    k = alnum(raw)
    return LOT_CANON.get(k)

def looks_like_date(text):
    t = tight(text)
    return bool(re.fullmatch(r"\d{4}-\d{2}-\d{2}", t) or re.fullmatch(r"\d{1,2}/\d{1,2}(?:/\d{2,4})?", t))

def looks_like_part(text):
    t = fold_key(text)
    if re.match(r"^(K008|KX\d|U\d{2}|SVL|SSV|SCL|RTV|BX\d)", t):
        return False
    if re.match(r"^(AP|K\d{4}|ST\d|HK\d|S\d{4}|QH\d|BB\d|BH\d|BT\d|LA\d|PFL|RB\d|RCR|RTA|BR\d|BS\d|CA\d|AD\d|AG\d|AV\d|AMXR)", t):
        return True
    return False

def looks_like_sentence(text):
    t = tight(text)
    if len(t) > 40 or t.count(" ") >= 4:
        return True
    if re.search(r"\b(PLEASE|REMEMBER|PRICING|FINANCING|COUNTS ARE|FOLLOW|LAYOUT|SPECIAL)\b", t, re.I):
        return True
    return False

def looks_like_machine_model(text, used=False):
    t = tight(text)
    if not t or looks_like_date(t) or t.isdigit() or looks_like_sentence(t):
        return False
    first = t.split()[0]
    f = fold_key(first)
    if looks_like_part(first):
        return False
    if MACHINE_MODEL_RX.match(f) or MACHINE_MODEL_RX.match(fold_key(t)):
        return True
    # Used-equipment / trade-ins may be non-Kubota (Bobcat S770, etc.)
    if used and re.search(r"[A-Za-z]", t) and re.search(r"\d", t) and len(t) <= 24 and t.count(" ") <= 2:
        return True
    return False

def title_person(text):
    t = tight(text)
    if not t:
        return t
    parts = []
    for w in t.split():
        parts.append(w.title() if (w.isupper() or w.islower()) else w)
    return " ".join(parts)

def looks_like_salesman(text):
    t = tight(text)
    if not t or looks_like_date(t) or t.isdigit():
        return False
    if fold_key(t) in {fold_key(x) for x in NOT_SALESMEN}:
        return False
    if branch_of(t) and len(t) < 16:
        return False
    if lot_of(t):
        return False
    if re.search(r"\b(SOLD|SHIPPED|DELIVERED|TRANSFER|PENDING|QUOTED|RENTAL|HOLD|MISSING|ORDER)\b", t, re.I):
        return False
    if re.search(r"\d", t) and not re.search(r"\b[A-Z]\b", t):
        return False
    if len(t.split()) > 4 or not re.search(r"[A-Za-z]{2,}", t):
        return False
    return True

def core_status(text):
    t = tight(text)
    if not t or looks_like_date(t) or re.fullmatch(r"\d+", t):
        return None
    u = t.upper()
    if u.startswith("*NOT LISTED"):
        return "Not listed"
    if u.startswith("*LISTED") or re.fullmatch(r"N\s*X", u):
        return None
    for rx, label in STATUS_CORES:
        if re.search(rx, u):
            return label
    # Do not invent dropdown values from free-text Sold Sheet notes (dates, phone numbers, customer names).
    return None

def pick_canonical(counter, preferred=None):
    if preferred:
        for p in preferred if isinstance(preferred, (list, tuple)) else [preferred]:
            if p and any(fold_key(k) == fold_key(p) for k in counter):
                return p
    if not counter:
        return ""
    return sorted(counter.items(), key=lambda kv: (-kv[1], len(kv[0]), kv[0]))[0][0]

def variants_text(counter, canonical):
    items = []
    for raw, n in sorted(counter.items(), key=lambda kv: (-kv[1], kv[0].lower())):
        if tight(raw) != tight(canonical):
            items.append(f"{raw} ({n})" if n else raw)
    return "; ".join(items)

def load_sheet_dicts(path, tab, header_row=1):
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    ws = wb[tab]
    rows = list(ws.iter_rows(values_only=True))
    h = [s(x) for x in rows[header_row - 1]]
    out = []
    for i, r in enumerate(rows[header_row:], start=header_row + 1):
        if not any(v not in (None, "", False) for v in r):
            continue
        d = {h[j]: r[j] if j < len(r) else None for j in range(len(h)) if h[j]}
        d["_row"] = i
        d["_tab"] = tab
        out.append(d)
    wb.close()
    return out

def iter_sheet_equipment():
    wb = openpyxl.load_workbook(SHEET, data_only=True)
    specs = [
        ("Sandy Equipment", 1, {"model": "Machine Model", "serial": "Serial Number", "branch": "Branch",
            "lot": "Location", "salesman": "Salesman", "status": "Status", "mounted": "Wholegood Attachments"}),
        ("Springville Equipment", 1, {"model": "Model", "serial": "Serial #", "branch": "Location",
            "lot": None, "salesman": "Salesman", "status": "Sale Status", "mounted": "Mounted Attachments"}),
        ("St George  Equipment", 1, {"model": "Model", "serial": "Serial #", "branch": "Location",
            "lot": None, "salesman": "Salesman", "status": "Sale Status", "mounted": None}),
    ]
    tab_branch = {"Sandy Equipment": "Sandy", "Springville Equipment": "Springville", "St George  Equipment": "St. George"}
    for tab, hr, fmap in specs:
        ws = wb[tab]
        headers = {s(c.value).lower(): c.column for c in ws[hr] if s(c.value)}
        def col(*names):
            for n in names:
                if n and n.lower() in headers:
                    return headers[n.lower()]
            return None
        c_model, c_ser = col(fmap["model"]), col(fmap["serial"])
        c_branch, c_sales = col(fmap["branch"]), col(fmap["salesman"])
        c_stat = col(fmap["status"])
        c_mnt = col(fmap["mounted"]) if fmap["mounted"] else None
        c_lot = col(fmap["lot"]) if fmap["lot"] else (c_branch + 1 if c_branch else None)
        if tab.startswith("St George") and c_mnt is None:
            c_mnt = 12
        for r in range(hr + 1, ws.max_row + 1):
            model = s(ws.cell(r, c_model).value) if c_model else ""
            ser = s(ws.cell(r, c_ser).value) if c_ser else ""
            ser_ok = bool(ser) and bool(re.search(r"\d", ser)) and len(ser) >= 4
            if not ser_ok:
                continue
            raw_branch = s(ws.cell(r, c_branch).value) if c_branch else ""
            raw_lot = s(ws.cell(r, c_lot).value) if c_lot else ""
            br = branch_of(raw_branch)
            lot = lot_of(raw_lot)
            if br is None and lot_of(raw_branch):
                lot = lot or lot_of(raw_branch)
                raw_lot = raw_lot or raw_branch
            if br is None:
                br = tab_branch[tab]
            yield {
                "src": "Current sheet – equipment", "tab": tab, "row": r,
                "model": model, "serial": ser, "raw_branch": raw_branch, "branch": br,
                "raw_lot": raw_lot,
                "lot": lot or (tight(raw_lot) if raw_lot and not branch_of(raw_lot) else ""),
                "salesman": s(ws.cell(r, c_sales).value) if c_sales else "",
                "status": s(ws.cell(r, c_stat).value) if c_stat else "",
                "mounted": s(ws.cell(r, c_mnt).value) if c_mnt else "",
            }
    wb.close()

def iter_sheet_loose():
    wb = openpyxl.load_workbook(SHEET, data_only=True)
    specs = [
        ("Sandy Loose Attachments", 1, "Sandy"),
        ("Springville Loose Attachments", 2, "Springville"),
        ("St. George  Loose Attachments", 1, "St. George"),
    ]
    for tab, hr, branch in specs:
        ws = wb[tab]
        headers = {s(c.value).lower(): c.column for c in ws[hr] if s(c.value)}
        def col(*names):
            for n in names:
                if n.lower() in headers:
                    return headers[n.lower()]
            return None
        c_part, c_desc = col("Attachments"), col("Description")
        c_sales, c_stat, c_qty = col("Salesman"), col("Sale Status"), col("QTY")
        cur_part, cur_desc, family = "", "", ""
        for r in range(hr + 1, ws.max_row + 1):
            part = s(ws.cell(r, c_part).value) if c_part else ""
            desc = s(ws.cell(r, c_desc).value) if c_desc else ""
            bin_ = s(ws.cell(r, 1).value)
            sales = s(ws.cell(r, c_sales).value) if c_sales else ""
            stat = s(ws.cell(r, c_stat).value) if c_stat else ""
            qty = ws.cell(r, c_qty).value if c_qty else None
            if bin_ and not part and not desc and not sales:
                family = bin_
                continue
            if part and not re.search(r"\d", desc or "") and qty in (None, "") and not sales:
                cur_part, cur_desc = part, desc
                continue
            use_part = part or cur_part
            if not use_part and not desc and not sales and not stat:
                continue
            is_header_bin = bin_ and (bin_ == family or re.search(r"[/,]", bin_) or re.search(r"tractor", bin_, re.I))
            yield {
                "src": "Current sheet – loose attachments", "tab": tab, "row": r, "branch": branch,
                "part": use_part, "desc": desc or cur_desc, "family": family,
                "salesman": sales, "status": stat, "qty": qty,
                "bin": "" if is_header_bin else bin_,
            }
    wb.close()

def iter_sold_sheet():
    wb = openpyxl.load_workbook(SHEET, data_only=True)
    ws = wb["Sold Sheet "]
    for r in range(4, ws.max_row + 1):
        vals = [s(ws.cell(r, c).value) for c in range(1, 10)]
        if not any(vals):
            continue
        yield {"src": "Current sheet – Sold Sheet", "tab": "Sold Sheet", "row": r,
               "A": vals[0], "B": vals[1], "C": vals[2], "D": vals[3], "E": vals[4],
               "F": vals[5], "G": vals[6], "H": vals[7], "I": vals[8]}
    wb.close()

def iter_used():
    wb = openpyxl.load_workbook(SHEET, data_only=True)
    ws = wb["Used Equipment"]
    section = ""
    for r in range(1, min(ws.max_row, 40) + 1):
        a = s(ws.cell(r, 1).value)
        b = s(ws.cell(r, 2).value)
        if a and a.isupper() and not b and a not in {"MAKE"}:
            section = "Trade-Ins" if a == "TRADE-INS" else a.title()
            continue
        if a.upper() == "MAKE":
            continue
        if not (a or b):
            continue
        yield {
            "src": "Current sheet – Used Equipment", "tab": "Used Equipment", "row": r,
            "section": section, "make": a, "model": b, "serial": s(ws.cell(r, 3).value),
            "status": s(ws.cell(r, 8).value), "rep": s(ws.cell(r, 9).value),
            "notes": s(ws.cell(r, 10).value),
        }
    wb.close()

def iter_we_owe():
    wb = openpyxl.load_workbook(SHEET, data_only=True)
    ws = wb["We Owe "]
    for r in range(3, ws.max_row + 1):
        part, desc = s(ws.cell(r, 1).value), s(ws.cell(r, 2).value)
        sales, stat = s(ws.cell(r, 5).value), s(ws.cell(r, 9).value)
        if not (part or sales or stat):
            continue
        yield {"src": "Current sheet – We Owe", "tab": "We Owe", "row": r,
               "part": part, "desc": desc, "salesman": sales, "status": stat}
    wb.close()

def load_tracker_tab(name):
    return load_sheet_dicts(TRACKER, name, 1)

def parse_mounted_parts(text):
    parts = []
    t = s(text)
    if not t:
        return parts
    for m in re.finditer(
        r"\b([A-Z]{1,3}-?[A-Z]*\d{2,5}[A-Z]{0,3})(?:\s*[-:]\s*|\s+)[A-Z0-9]|\b([A-Z]{1,3}-?[A-Z]*\d{2,5}[A-Z]{0,3})\b",
        t, re.I,
    ):
        tok = (m.group(1) or m.group(2) or "").upper().replace(" ", "")
        if looks_like_part(tok) or re.match(r"^(K\d{4}|AP-|S\d{4}|LA\d|BB\d|BT\d|BH\d|QH\d|PFL|DCU)", tok):
            parts.append(re.sub(r"-(WB|08)$", "", tok))
    return list(dict.fromkeys(parts))

def build_models(eq_rows, sold_rows, used_rows, tracker_eq, on_order_rows):
    groups = defaultdict(lambda: {"variants": Counter(), "family": Counter(), "category": Counter(),
        "seen_on": set(), "n_sheet": 0, "n_tracker": 0, "n_sold": 0, "n_used": 0, "n_order": 0, "notes": []})
    def add(model, family="", category="", where="", kind="", used=False, require_known=False):
        model = tight(model)
        if not model:
            return
        if require_known:
            if looks_like_part(model) or looks_like_sentence(model):
                return
            if " " in model and re.search(r"\b(CAB|LONG|BED|PLEASE|PRICING|SPECIAL|MODLES)\b", model, re.I):
                return
            if not looks_like_machine_model(model) and fold_key(model) not in groups and fold_key(model.split()[0]) not in groups:
                return
        elif not looks_like_machine_model(model, used=used):
            return
        key = fold_key(model)
        g = groups[key]
        g["variants"][model] += 1
        if family:
            g["family"][tight(family)] += 1
        if category:
            g["category"][tight(category)] += 1
        if where:
            g["seen_on"].add(where)
        if kind == "sheet": g["n_sheet"] += 1
        elif kind == "tracker": g["n_tracker"] += 1
        elif kind == "sold": g["n_sold"] += 1
        elif kind == "used": g["n_used"] += 1
        elif kind == "order": g["n_order"] += 1
    for r in eq_rows:
        add(r["model"], "", "", r["tab"], "sheet")
    for r in tracker_eq:
        add(s(r.get("Model")), s(r.get("Family") or r.get("Group") or r.get("Model family")),
            s(r.get("Category")), "Tracker Equipment", "tracker")
    for r in used_rows:
        add(r["model"], "", "", "Used Equipment", "used", used=True)
    for r in sold_rows:
        add(r["A"], "", "", "Sold Sheet", "sold", require_known=True)
    for r in on_order_rows:
        add(s(r.get("Model")), s(r.get("Family") or r.get("Group")), s(r.get("Category")),
            "Tracker on-order", "order")
    rows = []
    for key, g in groups.items():
        canon = pick_canonical(g["variants"])
        fam = pick_canonical(g["family"]) or family_of(canon)
        cat = pick_canonical(g["category"]) or category_of(canon, fam)
        rows.append({
            "Suggested model": canon,
            "Model family/group": fam,
            "Category": cat,
            "Seen on": "; ".join(sorted(g["seen_on"])),
            "Current sheet units": g["n_sheet"],
            "Tracker Equipment count": g["n_tracker"],
            "Sold Sheet rows": g["n_sold"],
            "Used Equipment rows": g["n_used"],
            "On-order machine lines": g["n_order"],
            "Raw variants seen": variants_text(g["variants"], canon),
            "Notes": "; ".join(g["notes"]),
        })
    for r in rows:
        if not r["Category"] and "Used Equipment" in (r["Seen on"] or ""):
            r["Category"] = "Used / other make"
            r["Notes"] = (r["Notes"] + " " if r["Notes"] else "") + "Non-Kubota or trade-in model; not in the tracker machine-family list."
        if (r["Current sheet units"] or 0) == 0 and (r["Tracker Equipment count"] or 0) == 0 and (r["Sold Sheet rows"] or 0) > 0 and (r["On-order machine lines"] or 0) == 0 and "Equipment Master" not in (r["Seen on"] or ""):
            r["Notes"] = (r["Notes"] + " " if r["Notes"] else "") + "Seen only on the Sold Sheet (historical); not currently on hand in the sheet or tracker Equipment tab."
    rows.sort(key=lambda r: ((r["Category"] or "zzz"), (r["Model family/group"] or "zzz"), r["Suggested model"]))
    return rows

def build_locations(eq_rows, loose_rows, sold_rows, tracker_eq, tracker_att):
    groups = defaultdict(lambda: {"type": "", "at": set(), "variants": Counter(), "n": 0, "notes": []})
    for b in BRANCHES:
        k = "branch:" + fold_key(b)
        groups[k]["type"] = "Branch"
        groups[k]["variants"][b] += 0
        groups[k]["at"].add(b)
    def add_branch(raw, store=""):
        raw = tight(raw)
        if not raw:
            return
        br = branch_label(raw)
        if not br:
            return
        g = groups["branch:" + fold_key(br)]
        g["type"] = "Branch"
        g["variants"][raw] += 1
        g["n"] += 1
        g["at"].add(br)
        if store and branch_label(store):
            g["at"].add(branch_label(store))
    def canon_bin(raw, typ):
        if typ != "Attachment storage or bin":
            return raw
        # Letter+number bins (I8, SC20, PR1, H6) as uppercase; word bins title-cased.
        if re.fullmatch(r"[A-Za-z]{1,3}\d{0,3}(?:/[A-Za-z]{0,3}\d{0,3})?", raw):
            return raw.upper() if re.search(r"\d", raw) else raw
        if raw.upper() == "TENT":
            return "TENT"
        if "/" in raw:
            return "/".join(w.capitalize() if w.lower()!=w.upper() else w for w in raw.split("/"))
        return raw.title()
    def add_lot(raw, branch, typ="Lot or spot"):
        raw = tight(raw)
        if not raw or (branch_label(raw) and lot_of(raw) is None):
            return
        if raw in {"215", "215 "} or re.fullmatch(r"\d{2,5}", raw):
            return
        mapped = lot_of(raw)
        canon = mapped or canon_bin(raw, typ)
        key = typ + ":" + (fold_key(mapped) if mapped else fold_key(canon))
        g = groups[key]
        g["type"] = typ
        g["_pref"] = mapped or canon
        g["variants"][raw] += 1
        g["n"] += 1
        if branch:
            g["at"].add(branch)
    for r in eq_rows:
        add_branch(r["raw_branch"], r["tab"])
        add_branch(r["branch"], r["tab"])
        if r["raw_lot"]:
            add_lot(r["raw_lot"], r["branch"])
    for r in loose_rows:
        if r.get("bin"):
            add_lot(r["bin"], r["branch"], typ="Attachment storage or bin")
    for r in sold_rows:
        add_branch(r["C"]); add_branch(r["D"])
        if lot_of(r["C"]): add_lot(r["C"], branch_label(r["D"]) or branch_label(r["C"]) or "")
        if lot_of(r["D"]): add_lot(r["D"], branch_label(r["C"]) or branch_label(r["D"]) or "")
    for r in tracker_eq:
        add_branch(s(r.get("Location") or r.get("Store") or r.get("Branch")))
        add_lot(s(r.get("Lot") or r.get("Spot") or r.get("Yard location") or r.get("Physical location")),
                branch_of(s(r.get("Location") or r.get("Store") or r.get("Branch"))) or "")
    for r in tracker_att:
        add_branch(s(r.get("Location") or r.get("Store") or r.get("Branch")))
        bin_ = s(r.get("Bin") or r.get("Storage") or r.get("Location detail"))
        if bin_:
            add_lot(bin_, branch_of(s(r.get("Location") or r.get("Store") or r.get("Branch"))) or "", typ="Attachment storage or bin")
    rows = []
    for k, g in groups.items():
        typ = g["type"]
        pref = g.get("_pref")
        if typ == "Branch":
            pref = next((b for b in BRANCHES if fold_key(b) == k.split(":",1)[1]), None)
        elif typ == "Lot or spot":
            pref = pref or next((v for v in LOT_CANON.values() if fold_key(v) == k.split(":",1)[1]), None)
            # Prefer the canonical LOT_CANON spelling even when the typo doesn't fold to the same key (Assembley / Assembly)
            stem = k.split(":",1)[1]
            for typo, good in LOT_CANON.items():
                if typo == stem or fold_key(good) == stem:
                    pref = good
                    break
        canon = pref or pick_canonical(g["variants"], pref)
        notes = []
        if typ == "Branch":
            notes.append("Use this spelling as the branch dropdown value.")
        at = [b for b in BRANCHES if b in g["at"]] + sorted(g["at"] - set(BRANCHES))
        if typ != "Branch" and not at:
            notes.append("Seen without a branch label (often on the Sold Sheet).")
        rows.append({
            "Suggested name": canon,
            "Type": typ,
            "Used at (branch)": "; ".join(at),
            "Times seen": g["n"],
            "Raw variants seen": variants_text(g["variants"], canon),
            "Notes": " ".join(notes + g["notes"]),
        })
    order = {"Branch": 0, "Lot or spot": 1, "Attachment storage or bin": 2}
    rows.sort(key=lambda r: (order.get(r["Type"], 9), r["Suggested name"].lower()))
    return rows

def build_salesmen(eq_rows, loose_rows, used_rows, we_owe_rows, tracker_eq):
    groups = defaultdict(lambda: {"variants": Counter(), "stores": set(), "where": set(), "n": 0, "notes": []})
    def add(raw, store="", where=""):
        raw = tight(raw)
        if not raw:
            return
        folded = fold_key(raw)
        if folded in {fold_key(x) for x in NOT_SALESMEN} or not looks_like_salesman(raw):
            if folded in {fold_key(x) for x in NOT_SALESMEN} or raw.upper() in {"DO NOT SELL", "PARTS MISSING", "STG"}:
                key = "flag:" + folded
                g = groups[key]
                g["variants"][raw] += 1
                g["n"] += 1
                if store: g["stores"].add(store)
                if where: g["where"].add(where)
                g["notes"].append("Not a salesman name — this text appeared in a salesman column. Leave it out of a people dropdown.")
            return
        canon = title_person(raw)
        if canon.endswith("?"):
            canon = canon.rstrip("?").strip()
        key = fold_key(canon)
        if key == "KADEN":
            canon = "Kaden"
        g = groups[key]
        g["variants"][raw] += 1
        g["n"] += 1
        if store: g["stores"].add(store)
        if where: g["where"].add(where)
    for r in eq_rows:
        add(r["salesman"], r["branch"], r["tab"])
    for r in loose_rows:
        add(r["salesman"], r["branch"], r["tab"])
    for r in used_rows:
        add(r["rep"], "", r["tab"])
    for r in we_owe_rows:
        add(r["salesman"], "", r["tab"])
    for r in tracker_eq:
        add(s(r.get("Salesman") or r.get("Rep") or r.get("Sales person")),
            branch_of(s(r.get("Location") or r.get("Store") or r.get("Branch"))) or "",
            "Tracker Equipment")
    rows = []
    for k, g in groups.items():
        pref = title_person(pick_canonical(g["variants"]))
        if fold_key(pref) == "KADEN":
            pref = "Kaden"
        stores = [b for b in BRANCHES if b in g["stores"]] + sorted(g["stores"] - set(BRANCHES))
        notes = []
        if any("Not a salesman" in n for n in g["notes"]):
            notes.append("Not a salesman name — this text appeared in a salesman column. Leave it out of a people dropdown.")
        if pref in {"Dave", "David"}:
            notes.append("Dave and David appear as separate spellings. Confirm whether they are the same person before combining.")
        if any("?" in v for v in g["variants"]):
            notes.append("At least one entry had a question mark after the name (uncertain spelling or assignment).")
        rows.append({
            "Suggested name": pref,
            "Store(s)": "; ".join(stores),
            "Times seen": g["n"],
            "Where seen": "; ".join(sorted(g["where"])),
            "Raw variants seen": variants_text(g["variants"], pref),
            "Notes": " ".join(notes),
        })
    rows.sort(key=lambda r: (1 if r["Notes"].startswith("Not a salesman") else 0, r["Suggested name"].lower()))
    return rows

def build_statuses(eq_rows, loose_rows, sold_rows, used_rows, we_owe_rows, tracker_eq, tracker_sold, tracker_att=None):
    groups = defaultdict(lambda: {"variants": Counter(), "kind": Counter(), "where": set(), "n": 0, "notes": []})
    def kind_of(label, where):
        u = (label or "").upper()
        w = (where or "").upper()
        if any(x in u for x in ["TRANSFER", "TRANS FROM", "TRANSFERRED"]):
            return "Dealer transfer"
        if any(x in u for x in ["RENTAL", "OUT ON RENT"]):
            return "Rental / fleet"
        if "AVAILABLE" in u or "CUSTOMER ASSIGNED" in u or "SALE IN PROGRESS" in u or "MOUNTED / INSTALLED" in u or "MISSING (PER" in u or "PENDING / COMMITTED" in u:
            return "Tracker-derived status"
        if "NOT LISTED" in u or "USED" in w:
            return "Used equipment status"
        if "LOOSE" in w or (("ATTACHMENT" in w or "WE OWE" in w) and "SALE" not in u):
            return "Attachment / We Owe status"
        if any(x in u for x in ["SHIPPED", "DELIVERED", "SOLD", "SIGNATURE", "DOC", "QUOTED", "PENDING", "WAITING", "KTC", "HOLD", "COMPLETE", "SALES ORDER", "COMMITTED"]):
            if "SOLD SHEET" in w and u in {"SOLD", "DELIVERED", "SHIPPED", "HOLD", "SALE COMPLETE", "SOLD AND DELIVERED", "SOLD NOT DELIVERED"}:
                return "Sold Sheet status"
            return "Sale status"
        if "SOLD SHEET" in w:
            return "Sold Sheet status"
        return "Other / operational"
    def add(raw, where="", forced=None, note=""):
        raw = tight(raw)
        if not raw or looks_like_date(raw):
            return
        label = forced or core_status(raw)
        if not label:
            # Accept short tracker-derived statuses that are not typed sale statuses
            if str(where).startswith("Tracker") and not status_is_datey(raw) and 2 <= len(raw) <= 60 and not re.search(r"\d{2,}", raw):
                if branch_label(raw) or lot_of(raw) or fold_key(raw) in {"NX", "NA", "N/A", "NONE"}:
                    return
                label = tight(raw).rstrip(".")
            else:
                return
        g = groups[fold_key(label)]
        g["variants"][raw] += 1
        g["kind"][kind_of(label, where)] += 1
        g["n"] += 1
        if where:
            g["where"].add(where)
        if note:
            g["notes"].append(note)
    for r in eq_rows:
        add(r["status"], r["tab"])
    for r in loose_rows:
        add(r["status"], r["tab"])
    for r in sold_rows:
        for cell in (r["C"], r["F"]):
            if core_status(cell):
                add(cell, "Sold Sheet")
        # Notes column: only take specific statuses, not a bare "Sold"
        if r["I"] and core_status(r["I"]) and core_status(r["I"]) not in {"Sold", "Hold"}:
            add(r["I"], "Sold Sheet (notes)")
    for r in used_rows:
        add(r["status"], "Used Equipment")
        if r["rep"] and not looks_like_salesman(r["rep"]):
            add(r["rep"], "Used Equipment (rep column)")
    for r in we_owe_rows:
        add(r["status"], "We Owe")
    for r in tracker_eq:
        for col in ("Status", "Sale Status", "Derived Status", "Desk Status"):
            v = s(r.get(col))
            if v:
                add(v, "Tracker Equipment", note="From the 2026-11-30 tracker (may be derived by the build, not a raw sheet value).")
    for r in tracker_sold:
        for col in ("Status", "Sale Status"):
            v = s(r.get(col))
            if v:
                add(v, "Tracker Sold-Still-Listed", note="From the 2026-11-30 tracker (may be derived by the build).")
    for r in (tracker_att or []):
        for col in ("Status", "Sale Status", "Derived Status"):
            v = s(r.get(col))
            if v and not status_is_datey(v):
                add(v, "Tracker Attachments", note="From the 2026-11-30 tracker (may be derived by the build, not a raw sheet value).")
    rows = []
    for k, g in groups.items():
        canon = pick_canonical(g["variants"])
        # Prefer the cleaned label if it matches the fold key of any core
        for _rx, lab in STATUS_CORES:
            if fold_key(lab) == k:
                canon = lab
                break
        if k == fold_key("Not listed"):
            canon = "Not listed"
        kind = pick_canonical(g["kind"])
        notes = []
        if any("tracker" in n.lower() for n in g["notes"]):
            notes.append("Seen on the 2026-11-30 tracker; some tracker statuses are derived during the build, not typed on the sheet.")
        if fold_key(canon) in {"PENDINGSALE", "SALEPENDING"}:
            notes.append("Pending sale and Sale pending are listed separately. Confirm whether to combine them in the dropdown.")
        rows.append({
            "Suggested dropdown value": canon,
            "Kind": kind,
            "Times seen": g["n"],
            "Where seen": "; ".join(sorted(g["where"])),
            "Raw variants seen": variants_text(g["variants"], canon),
            "Notes": " ".join(notes),
        })
    kind_order = {"Sale status": 0, "Sold Sheet status": 1, "Dealer transfer": 2, "Rental / fleet": 3,
                  "Used equipment status": 4, "Attachment / We Owe status": 5, "Other / operational": 6}
    rows.sort(key=lambda r: (kind_order.get(r["Kind"], 9), -r["Times seen"], r["Suggested dropdown value"].lower()))
    return rows

def part_key(text):
    t = fold_key(text)
    t = re.sub(r"(WB|08)$", "", t)
    return t

def build_attachments(eq_rows, loose_rows, we_owe_rows, sold_rows, tracker_att, tracker_eq, compat, bucket, on_order_att):
    groups = defaultdict(lambda: {"variants": Counter(), "desc": Counter(), "fits": {}, "fit_src": set(),
        "mounted_on": set(), "loose": [], "qty": 0, "notes": []})
    def add_part(part, desc="", where=""):
        part = tight(part)
        if not part or looks_like_date(part) or not re.search(r"\d", part):
            return None
        # "k7967 9'' u17- doyle electr" -> K7967, leftover becomes description if missing
        m = re.match(r"^([A-Za-z]{1,3}-?[A-Za-z]*\d{2,5}[A-Za-z]{0,3})(?:-WB|-08)?\b(?:\s+|$)(.*)$", part)
        if m and (m.group(2) or "").strip():
            if not desc:
                desc = m.group(2).strip(" -")
            part = m.group(1)
        if looks_like_machine_model(part) and not looks_like_part(part):
            return None
        key = part_key(part)
        if not key:
            return None
        g = groups[key]
        g["variants"][part] += 1
        if desc:
            g["desc"][tight(desc)] += 1
        return g
    def add_fit(g, machines, source):
        if not g or not machines:
            return
        for m in machines:
            m = tight(m)
            if not m:
                continue
            g["fits"][m] = g["fits"].get(m, set())
            g["fits"][m].add(source)
            g["fit_src"].add(source)

    # Compat Map
    for r in compat:
        part = s(r.get("Part") or r.get("Part Number") or r.get("Attachment") or r.get("PN"))
        desc = s(r.get("Description") or r.get("Desc"))
        fits = s(r.get("Fits") or r.get("Machine") or r.get("Compatible") or r.get("Models") or r.get("Family"))
        src = s(r.get("Source") or r.get("Source of fit") or r.get("Fit source") or r.get("How known"))
        machines = []
        if fits:
            machines = [tight(x) for x in re.split(r"[;,\n/]+", fits) if tight(x) and len(tight(x)) > 1]
        g = add_part(part, desc, "Compat Map")
        if g and machines:
            label = "Tracker Compat Map"
            if src:
                label = f"Tracker Compat Map ({src})"
            add_fit(g, machines, label)

    # Bucket Master
    last_machine = ""
    for r in bucket:
        vendor = s(r.get("VENDOR") or r.get("Vendor"))
        machine = s(r.get("MACHINE") or r.get("Machine") or r.get("Models"))
        if machine:
            last_machine = machine
        else:
            machine = last_machine
        part = s(r.get("PART NUMBER") or r.get("Part Number") or r.get("Part"))
        desc = s(r.get("DESCRIPTION") or r.get("Description"))
        g = add_part(part, desc, "Bucket Master")
        machines = []
        if machine:
            for line in re.split(r"[\n;]+", machine):
                line = tight(line)
                if line and not re.fullmatch(r"(MINI|MINI \d+ CLASS|SKID|CTL|TRACTOR|LOADER).*", line, re.I):
                    machines.append(line)
                elif line and re.search(r"(KX|U\d|SVL|SSV|SCL|L\d|B\d|RTV|K008)", line, re.I):
                    machines.append(line)
        if g and machines:
            add_fit(g, machines, "Tracker Bucket Master")

    # Observed mounted
    for r in eq_rows:
        for p in parse_mounted_parts(r["mounted"]):
            g = add_part(p, "", r["tab"])
            if g:
                label = f"{r['model']} ({r['serial']}) at {r['branch']}"
                g["mounted_on"].add(label)
        # also pull tracker equipment mounted if present
    for r in tracker_eq:
        mounted = s(r.get("Mounted") or r.get("Mounted Attachments") or r.get("Attachments") or r.get("Wholegood Attachments"))
        model = s(r.get("Model"))
        ser = s(r.get("Serial") or r.get("Serial Number") or r.get("Serial #"))
        loc = s(r.get("Location") or r.get("Store") or r.get("Branch"))
        for p in parse_mounted_parts(mounted):
            g = add_part(p, "", "Tracker Equipment")
            if g and model:
                g["mounted_on"].add(f"{model} ({ser}) at {loc}" if ser else f"{model} at {loc}")

    for r in sold_rows:
        for p in parse_mounted_parts(r["G"]):
            add_part(p, "", "Sold Sheet")

    for r in loose_rows:
        g = add_part(r["part"], r["desc"], r["tab"])
        if g:
            g["loose"].append(f"{r['tab']} R{r['row']}")
            if r.get("family"):
                # family grouping is a hint but Sandy headers can be misplaced
                pass
    for r in we_owe_rows:
        add_part(r["part"], r["desc"], "We Owe")
    for r in tracker_att:
        part = s(r.get("Part") or r.get("Part Number") or r.get("Attachment") or r.get("Model"))
        desc = s(r.get("Description") or r.get("Desc"))
        qty = r.get("Qty") or r.get("QTY") or r.get("Quantity") or r.get("Count")
        g = add_part(part, desc, "Tracker Attachments")
        if g:
            try:
                g["qty"] += float(qty or 0)
            except (TypeError, ValueError):
                g["qty"] += 1
    for r in on_order_att:
        part = s(r.get("Part") or r.get("Part Number") or r.get("Attachment") or r.get("Model"))
        desc = s(r.get("Description"))
        fits = s(r.get("Fits") or r.get("Machine") or r.get("Compatible"))
        g = add_part(part, desc, "Tracker on-order attachments")
        if g and fits:
            add_fit(g, [tight(x) for x in re.split(r"[;,\n/]+", fits) if tight(x)], "Tracker on-order")

    rows = []
    for k, g in groups.items():
        canon = pick_canonical(g["variants"])
        desc = pick_canonical(g["desc"])
        # Prefer formal fit over observed
        formal = []
        observed_only = []
        sources = []
        for mach, srcs in sorted(g["fits"].items(), key=lambda kv: kv[0].lower()):
            formal.append(mach)
            sources.extend(sorted(srcs))
        if formal:
            fits = "; ".join(dict.fromkeys(formal))
            src = "; ".join(dict.fromkeys(sources))
        elif g["mounted_on"]:
            # extract machine models from observed
            models = []
            for lab in g["mounted_on"]:
                m = re.match(r"^(\S+)", lab)
                if m:
                    models.append(m.group(1))
            fits = "; ".join(dict.fromkeys(models)) if models else ""
            src = "Observed mounted on current sheet / tracker (no official fit table row found)"
        else:
            fits, src = "", "No fitment found in Compat Map, Bucket Master, order files, or mounted observations"
        rows.append({
            "Suggested part #": canon,
            "Description": desc,
            "Fits (machine models / families)": fits,
            "Source of fit information": src,
            "Observed mounted on": "; ".join(sorted(g["mounted_on"])[:12]) + (f"; … +{len(g['mounted_on'])-12} more" if len(g["mounted_on"]) > 12 else ""),
            "Loose rows on current sheet": "; ".join(g["loose"][:8]) + (f"; … +{len(g['loose'])-8} more" if len(g["loose"]) > 8 else ""),
            "Qty counted in tracker": int(g["qty"]) if g["qty"] == int(g["qty"]) else g["qty"],
            "Raw variants seen": variants_text(g["variants"], canon),
            "Notes": " ".join(g["notes"]),
        })
    # Flag close typo suspects without merging them
    keys = {fold_key(r["Suggested part #"]): r for r in rows}
    suspects = [("AP68LC", "APHD68LC", "Possible typo of AP-HD68LC — confirm before combining."),
                ("APHDL68LC", "APHD68LC", "Possible typo of AP-HD68LC — confirm before combining."),
                ("APHD74CL", "APHD74LC", "Possible typo of AP-HD74LC — confirm before combining.")]
    for typo, good, note in suspects:
        if typo in keys and good in keys:
            keys[typo]["Notes"] = (keys[typo]["Notes"] + " " if keys[typo]["Notes"] else "") + note
    rows.sort(key=lambda r: r["Suggested part #"].upper())
    return rows

EMAIL_MAP = {"cory": "Cory", "scottp": "Scott", "dave": "Dave", "kenny": "Kenny",
             "randy": "Randy", "skip": "Skip", "chris": "Chris", "jordan": "Jordan",
             "seaver": "Seaver", "kaden": "Kaden", "victor": "Victor", "david": "David"}

EQUIP_MASTER_SECTIONS = {
    "WALK BEHIND MOWER": "Walk-behind mower",
    "ZERO TURN MOWER": "Zero-Turn Mower",
    "TRACTOR": "Tractor",
    "UTILITY VEHICLES": "Utility Vehicle",
    "EXCAVATORS": "Compact Excavator",
    "FRONT LOADER": "Compact Loader (SCL)",
    "STAND ON": "Compact Loader (SCL)",
    "TRACK": "Compact Track Loader",
    "WHEEL": "Wheel Loader",
    "SKID STEER": "Skid Steer",
}

def normalize_salesman_raw(raw):
    t = tight(raw)
    m = re.match(r"^([A-Za-z0-9._%+-]+)@bec1\.com$", t, re.I)
    if m:
        local = m.group(1).lower()
        return EMAIL_MAP.get(local, title_person(re.sub(r"[._]+", " ", local))), True
    return t, False

def status_is_datey(text):
    t = tight(text)
    t = re.sub(r"^(date|dated)\s*:\s*", "", t, flags=re.I)
    return looks_like_date(t)

def map_eq(r):
    return {
        "Model": s(r.get("Model")),
        "Family": s(r.get("Model Family")),
        "Category": s(r.get("Category")),
        "Salesman": s(r.get("Salesman")),
        "Location": s(r.get("Location")),
        "Lot": s(r.get("Lot / Spot")),
        "Status": s(r.get("Sale Status (raw)")),
        "Sale Status": s(r.get("Sale Status (raw)")),
        "Derived Status": s(r.get("Derived Status")),
        "Mounted": s(r.get("Mounted Attachments")),
        "Serial": s(r.get("Serial #")),
        "Store": s(r.get("Location")),
        "Branch": s(r.get("Location")),
    }

def map_att(r):
    return {
        "Part": s(r.get("Part #")),
        "Part Number": s(r.get("Part #")),
        "Description": s(r.get("Description")),
        "Qty": r.get("Qty Counted"),
        "Quantity": r.get("Qty Counted"),
        "Location": s(r.get("Location")),
        "Branch": s(r.get("Location")),
        "Bin": s(r.get("Bin / Storage (col A)")),
        "Storage": s(r.get("Bin / Storage (col A)")),
        "Salesman": s(r.get("Salesman")),
        "Status": s(r.get("Sale Status (raw)")),
        "Derived Status": s(r.get("Derived Status")),
        "Compatible Model Family": s(r.get("Compatible Model Family")),
    }

def map_oo(r):
    return {
        "Item Class": s(r.get("Item Class")),
        "Model": s(r.get("Part # / Model")),
        "Family": s(r.get("Model Family")),
        "Group": s(r.get("Model Family")),
        "Category": "",
        "Part": s(r.get("Part # / Model")),
        "Part Number": s(r.get("Part # / Model")),
        "Description": s(r.get("Description")),
        "Fits": "" if s(r.get("Model Family")).lower() in {"", "fit not specified"} else s(r.get("Model Family")),
        "Machine": s(r.get("For Machine / Notes")),
        "Location": s(r.get("Location")),
        "Salesman": s(r.get("Salesperson")),
        "Sales person": s(r.get("Salesperson")),
        "Derived Status": s(r.get("Derived Status")),
        "Status": s(r.get("Order Status (raw)")),
    }

def map_compat(r):
    fits = s(r.get("Fits Machine Families")) or s(r.get("Attachment Group (as written)"))
    return {
        "Part": s(r.get("Part # (base)")),
        "Part Number": s(r.get("Part # (base)")),
        "Description": s(r.get("Description")),
        "Fits": fits,
        "Source": s(r.get("Source Type")),
        "Variants": s(r.get("Variants")),
    }

def map_sold_still(r):
    return {
        "Status": s(r.get("Sale Status (raw)")),
        "Sale Status": s(r.get("Sale Status (raw)")),
        "Salesman": s(r.get("Salesman")),
        "Location": s(r.get("Location")),
        "Model": s(r.get("Model / Part #")),
    }

def iter_equipment_master():
    wb = openpyxl.load_workbook(TRACKER, data_only=True)
    ws = wb["Equipment Master"]
    section = ""
    for r in range(3, ws.max_row + 1):
        b = s(ws.cell(r, 2).value)
        a = s(ws.cell(r, 1).value)
        if a.upper().startswith("TOTAL"):
            continue
        key = fold_key(b)
        if b and (b.upper() in EQUIP_MASTER_SECTIONS or a.upper() in {"CONSTRUCTION EQUIPMENT", "TRACTOR / TURFF EQUIPMENT"}):
            section = b if b.upper() in EQUIP_MASTER_SECTIONS else section
            if a.upper() == "CONSTRUCTION EQUIPMENT" and b.upper() in EQUIP_MASTER_SECTIONS:
                section = b
            continue
        if not b or b.upper() == "MODEL":
            continue
        if looks_like_sentence(b) or (not looks_like_machine_model(b) and not (re.search(r"\d", b) and len(b) <= 28 and b.count(" ") <= 2)):
            if b.upper() in EQUIP_MASTER_SECTIONS:
                section = b
            continue
        cat = EQUIP_MASTER_SECTIONS.get(section.upper(), "") or category_of(b)
        yield {"Model": b, "Family": family_of(b), "Category": cat, "Section": section}
    wb.close()

def write_workbook(tabs):
    from openpyxl import Workbook
    from openpyxl.styles import Font, Fill, PatternFill, Alignment, Border, Side
    from openpyxl.utils import get_column_letter
    from openpyxl.worksheet.table import Table, TableStyleInfo
    import csv

    navy = "1B365D"
    gold = "C5781A"
    header_fill = PatternFill("solid", fgColor=navy)
    header_font = Font(name="Calibri", bold=True, color="FFFFFF", size=11)
    title_font = Font(name="Calibri", bold=True, color=navy, size=16)
    sub_font = Font(name="Calibri", bold=True, color=navy, size=12)
    body_font = Font(name="Calibri", size=10)
    wrap = Alignment(wrap_text=True, vertical="top")
    thin = Border(
        left=Side(style="thin", color="D0D5DD"),
        right=Side(style="thin", color="D0D5DD"),
        top=Side(style="thin", color="D0D5DD"),
        bottom=Side(style="thin", color="D0D5DD"),
    )
    alt_fill = PatternFill("solid", fgColor="F4F6F8")
    note_fill = PatternFill("solid", fgColor="FFF4E5")

    wb = Workbook()
    # README first
    ws = wb.active
    ws.title = "README"
    readme_lines = tabs["README"]
    ws["A1"] = "BEC Wholegoods — Dropdown reference lists"
    ws["A1"].font = title_font
    ws.merge_cells("A1:B1")
    ws["A2"] = "Prepared 2026-12-02 for Penny (BEC Admin). America/Denver times."
    ws["A2"].font = Font(name="Calibri", italic=True, size=10, color="555555")
    ws.merge_cells("A2:B2")
    row = 4
    for block in readme_lines:
        if block.get("heading"):
            ws.cell(row, 1, block["heading"]).font = sub_font
            ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=2)
            row += 1
        for para in block.get("paras", []):
            c = ws.cell(row, 1, para)
            c.font = body_font
            c.alignment = Alignment(wrap_text=True, vertical="top")
            ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=2)
            ws.row_dimensions[row].height = 15 + 12 * (1 + para.count("\n") + len(para)//110)
            row += 1
        row += 1
    ws.column_dimensions["A"].width = 28
    ws.column_dimensions["B"].width = 90
    ws.row_dimensions[1].height = 22
    ws.freeze_panes = "A4"
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.oddFooter.left.text = "Not taken from the live Desk — built from the 2026-11-30 tracker and the 2026-12-01 sheet export."
    ws.oddFooter.left.fontSize = 8

    col_widths = {
        "Models": {"Suggested model": 22, "Model family/group": 20, "Category": 24, "Seen on": 42,
                   "Current sheet units": 18, "Tracker Equipment count": 22, "Sold Sheet rows": 16,
                   "Used Equipment rows": 20, "On-order machine lines": 22, "Raw variants seen": 40, "Notes": 44},
        "Locations": {"Suggested name": 26, "Type": 28, "Used at (branch)": 28, "Times seen": 14,
                      "Raw variants seen": 50, "Notes": 50},
        "Salesmen": {"Suggested name": 20, "Store(s)": 28, "Times seen": 14, "Where seen": 50,
                     "Raw variants seen": 40, "Notes": 55},
        "Statuses": {"Suggested dropdown value": 32, "Kind": 28, "Times seen": 14, "Where seen": 50,
                     "Raw variants seen": 50, "Notes": 55},
        "Attachments": {"Suggested part #": 22, "Description": 36, "Fits (machine models / families)": 36,
                        "Source of fit information": 48, "Observed mounted on": 50,
                        "Loose rows on current sheet": 40, "Qty counted in tracker": 20,
                        "Raw variants seen": 36, "Notes": 50},
    }

    order = ["Models", "Locations", "Salesmen", "Statuses", "Attachments"]
    for tab in order:
        rows = tabs[tab]
        headers = list(rows[0].keys()) if rows else list(col_widths[tab].keys())
        ws = wb.create_sheet(tab)
        for j, h in enumerate(headers, 1):
            cell = ws.cell(1, j, h)
            cell.font = header_font
            cell.fill = header_fill
            cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        for i, rec in enumerate(rows, 2):
            for j, h in enumerate(headers, 1):
                val = rec.get(h, "")
                cell = ws.cell(i, j, val if val not in (None,) else "")
                cell.font = body_font
                cell.alignment = wrap
                cell.border = thin
                if i % 2 == 0:
                    cell.fill = alt_fill
                if h == "Notes" and val:
                    cell.fill = note_fill
        ws.auto_filter.ref = f"A1:{get_column_letter(len(headers))}{max(1, len(rows)+1)}"
        ws.freeze_panes = "A2"
        ws.auto_filter.ref = f"A1:{get_column_letter(len(headers))}{max(2, len(rows)+1)}"
        ws.row_dimensions[1].height = 30
        for j, h in enumerate(headers, 1):
            ws.column_dimensions[get_column_letter(j)].width = col_widths[tab].get(h, 22)
        ws.sheet_view.showGridLines = False
        ws.page_setup.orientation = "landscape"
        ws.page_setup.fitToPage = True
        ws.page_setup.fitToWidth = 1
        ws.page_setup.fitToHeight = 0
        ws.sheet_properties.pageSetUpPr.fitToPage = True
        ws.oddFooter.left.text = "BEC dropdown reference lists — 2026-12-02 — from tracker + sheet export, not the Desk"
        ws.oddFooter.left.fontSize = 8
        ws.oddFooter.right.text = "Page &P"
        ws.oddFooter.right.fontSize = 8

        csv_path = OUT_DIR / f"BEC_Dropdown_Lists_2026-12-02_{tab}.csv"
        with csv_path.open("w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=headers, extrasaction="ignore")
            w.writeheader()
            for rec in rows:
                w.writerow({k: rec.get(k, "") for k in headers})

    # README csv
    csv_path = OUT_DIR / "BEC_Dropdown_Lists_2026-12-02_README.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Section", "Text"])
        for block in readme_lines:
            heading = block.get("heading", "")
            paras = block.get("paras", []) or [""]
            for i, para in enumerate(paras):
                w.writerow([heading if i == 0 else "", para])

    out = OUT_DIR / "BEC_Dropdown_Lists_2026-12-02.xlsx"
    wb.save(out)
    return out

def main():
    # Patch status date filter and salesman emails by wrapping adders via pre-clean
    eq_rows = list(iter_sheet_equipment())
    loose_rows = list(iter_sheet_loose())
    sold_rows = list(iter_sold_sheet())
    used_rows = list(iter_used())
    we_owe_rows = list(iter_we_owe())

    tracker_eq_raw = load_tracker_tab("Equipment")
    tracker_att_raw = load_tracker_tab("Attachments")
    tracker_oo_raw = load_tracker_tab("On Order")
    tracker_compat_raw = load_tracker_tab("Compat Map")
    tracker_bucket_raw = load_tracker_tab("Bucket Master")
    tracker_sold_raw = load_tracker_tab("Sold - Still Listed")
    tracker_used_raw = load_tracker_tab("Used")

    tracker_eq = [map_eq(r) for r in tracker_eq_raw]
    tracker_att = [map_att(r) for r in tracker_att_raw]
    oo = [map_oo(r) for r in tracker_oo_raw]
    on_order_mach = [r for r in oo if r["Item Class"] == "Machine"]
    on_order_att = [r for r in oo if r["Item Class"].startswith("Attachment")]
    compat = [map_compat(r) for r in tracker_compat_raw]
    # Bucket Master headers are already VENDOR / MACHINE / PART NUMBER / DESCRIPTION
    bucket = tracker_bucket_raw
    tracker_sold = [map_sold_still(r) for r in tracker_sold_raw]

    # Normalize salesman emails on tracker / on-order / we owe / loose before counting
    def tidy_sales(rows, key="salesman"):
        for r in rows:
            raw = r.get(key) or r.get("Salesman") or r.get("Sales person") or ""
            name, is_email = normalize_salesman_raw(raw)
            if is_email:
                if "salesman" in r:
                    r["salesman"] = name
                    r["_salesman_raw"] = raw
                if "Salesman" in r:
                    r["Salesman"] = name
                if "Sales person" in r:
                    r["Sales person"] = name
            elif key in r:
                r[key] = name
    tidy_sales(eq_rows); tidy_sales(loose_rows); tidy_sales(we_owe_rows)
    tidy_sales(tracker_eq, "Salesman"); tidy_sales(tracker_att, "Salesman")
    tidy_sales(on_order_mach, "Salesman"); tidy_sales(on_order_att, "Salesman")
    tidy_sales(used_rows, "rep")

    # Skip date-like loose / attachment statuses
    for r in loose_rows + tracker_att:
        st = r.get("status") or r.get("Status") or ""
        if status_is_datey(st):
            if "status" in r: r["status"] = ""
            if "Status" in r: r["Status"] = ""

    models = build_models(eq_rows, sold_rows, used_rows, tracker_eq, on_order_mach)
    # Add Equipment Master catalog models
    seen = {fold_key(m["Suggested model"]) for m in models}
    for r in iter_equipment_master():
        key = fold_key(r["Model"])
        if key in seen:
            for m in models:
                if fold_key(m["Suggested model"]) == key:
                    if "Tracker Equipment Master" not in m["Seen on"]:
                        m["Seen on"] = (m["Seen on"] + "; " if m["Seen on"] else "") + "Tracker Equipment Master (catalog)"
                    if r["Category"] and not m["Category"]:
                        m["Category"] = r["Category"]
                    break
        else:
            if not looks_like_machine_model(r["Model"]):
                continue
            models.append({
                "Suggested model": tight(r["Model"]),
                "Model family/group": r["Family"] or family_of(r["Model"]),
                "Category": r["Category"] or category_of(r["Model"]),
                "Seen on": "Tracker Equipment Master (catalog)",
                "Current sheet units": 0,
                "Tracker Equipment count": 0,
                "Sold Sheet rows": 0,
                "Used Equipment rows": 0,
                "On-order machine lines": 0,
                "Raw variants seen": "",
                "Notes": "Listed in the tracker Equipment Master catalog; not seen as an on-hand unit on the current sheet or tracker Equipment tab.",
            })
            seen.add(key)
    models.sort(key=lambda r: ((r["Category"] or "zzz"), (r["Model family/group"] or "zzz"), r["Suggested model"]))

    locations = build_locations(eq_rows, loose_rows, sold_rows, tracker_eq, tracker_att)
    salesmen = build_salesmen(eq_rows, loose_rows, used_rows, we_owe_rows, tracker_eq)
    # Also fold in attachment + on-order salespeople
    extra_sales = []
    for r in tracker_att:
        extra_sales.append((s(r.get("Salesman")), s(r.get("Location")), "Tracker Attachments"))
    for r in on_order_mach + on_order_att:
        extra_sales.append((s(r.get("Salesman") or r.get("Sales person")), s(r.get("Location")), "Tracker On Order"))
    if extra_sales:
        # rebuild with a synthetic loose-like pass by mutating via a tiny helper
        from collections import defaultdict as _dd
        idx = {fold_key(r["Suggested name"]): r for r in salesmen}
        for raw, loc, where in extra_sales:
            raw = tight(raw)
            if not raw:
                continue
            name, _ = normalize_salesman_raw(raw)
            if not looks_like_salesman(name) and fold_key(name) not in {fold_key(x) for x in NOT_SALESMEN}:
                if not looks_like_salesman(name):
                    continue
            if fold_key(name) in {fold_key(x) for x in NOT_SALESMEN}:
                continue
            pref = title_person(name)
            if fold_key(pref) == "KADEN":
                pref = "Kaden"
            key = fold_key(pref)
            br = branch_of(loc) or ""
            if key in idx:
                rec = idx[key]
                rec["Times seen"] += 1
                if br:
                    stores = set(x.strip() for x in rec["Store(s)"].split(";") if x.strip())
                    stores.add(br)
                    rec["Store(s)"] = "; ".join([b for b in BRANCHES if b in stores] + sorted(stores - set(BRANCHES)))
                if where not in rec["Where seen"]:
                    rec["Where seen"] = (rec["Where seen"] + "; " if rec["Where seen"] else "") + where
                if tight(raw) != tight(pref) and raw not in rec["Raw variants seen"]:
                    rec["Raw variants seen"] = (rec["Raw variants seen"] + "; " if rec["Raw variants seen"] else "") + raw
            else:
                rec = {
                    "Suggested name": pref,
                    "Store(s)": br,
                    "Times seen": 1,
                    "Where seen": where,
                    "Raw variants seen": raw if tight(raw) != tight(pref) else "",
                    "Notes": "Seen on the tracker (attachments or on-order file). On-order salesperson is often an email; mapped to a name when it was a bec1.com address.",
                }
                salesmen.append(rec)
                idx[key] = rec
        salesmen.sort(key=lambda r: (1 if r["Notes"].startswith("Not a salesman") else 0, r["Suggested name"].lower()))

    statuses = build_statuses(eq_rows, loose_rows, sold_rows, used_rows, we_owe_rows, tracker_eq, tracker_sold, tracker_att)
    # Attachments: also feed Compatible Model Family as a compat-like source
    extra_compat = []
    for r in tracker_att:
        fam = s(r.get("Compatible Model Family"))
        if fam and fam.lower() not in {"", "fit not specified"}:
            extra_compat.append({"Part": r["Part"], "Description": r.get("Description",""), "Fits": fam,
                                 "Source": "Tracker Attachments (Compatible Model Family column)"})
    attachments = build_attachments(eq_rows, loose_rows, we_owe_rows, sold_rows, tracker_att, tracker_eq,
                                    compat + extra_compat, bucket, on_order_att)

    # Flag loose-grouping-only fitment
    for rec in attachments:
        src = rec.get("Source of fit information") or ""
        if src.startswith("Tracker Compat Map") and "Loose-attachment tab grouping" in src and "Seen mounted" not in src and "Werk-Brau" not in src and "Kubota order" not in src and "Equipment tab header" not in src:
            note = "Fit comes only from a loose-attachment tab grouping; those group headers can be misplaced — verify before using in a dropdown."
            rec["Notes"] = (rec["Notes"] + " " if rec["Notes"] else "") + note

    readme = [
        {"heading": "What this is", "paras": [
            "Reference lists for dropdowns on Kelly’s cleaned copy of the BEC Wholegoods Google Sheet. One tab each for machine models, locations, salesmen, statuses, and attachments, plus this README.",
            "These lists were built from the inventory tracker workbook and from a live export of the Wholegoods sheet. They were NOT taken from the live Desk at bonnevilleinventorytracker.grok.me. That site requires a sign-in we do not have, so Desk dropdowns (if any) are not reflected here.",
        ]},
        {"heading": "Sources and dates", "paras": [
            "1) BEC_Inventory_Tracker_2026-11-30.xlsx — the tracker file that feeds the Desk. Built 2026-11-30 08:36 AM MT, uploaded about 08:40 AM MT. The copy used here is /workspace/inventory-qc/report_drive_2026-11-30.xlsx (byte-identical to the Drive / local tracker file). Tabs used include Equipment, Attachments, On Order, Compat Map, Bucket Master, Equipment Master, Used, and Sold - Still Listed.",
            "2) Live Wholegoods Google Sheet export saved as /workspace/inventory-qc/sheet_live_2026-12-01.xlsx. The sheet (id 1UIWPQ3MTNoFvee9KtKDzQ36tyD4H0WEz-2nnWEXW4dY) was last modified 2026-12-01 3:23 PM MT by Seaver Mounarath. Tabs used: Sandy / Springville / St. George Equipment and Loose Attachments, Sold Sheet, Used Equipment, and We Owe.",
            "3) Read-only review of the build scripts and config in /workspace/inventory/ (model-family and category rules, status patterns, location lists, attachment fit tables, and on-order files). Those files were not edited. On-order detail already in the tracker (Kubota 2026-11-02, LandPride 2026-11-02, Werk Brau 2026-11-09) was used through the tracker On Order and Compat Map tabs.",
        ]},
        {"heading": "How to use the tabs", "paras": [
            "Suggested values are the recommended dropdown spelling. “Raw variants seen” keeps typos, capitalization, and punctuation differences so you can decide what to accept. Counts are how often that value was seen in the sources above, not a promise of current on-hand quantity unless the column says so.",
            "Models — every distinct machine model, with the tracker’s model family/group and category when available, plus counts on the current sheet, tracker Equipment tab, Sold Sheet, Used Equipment, and on-order machine lines. Catalog-only models from the tracker Equipment Master are included and marked.",
            "Locations — branches (Sandy, Springville, St. George) and the lot/spot names used at each, plus attachment storage bins (TENT, Vidmar/Parts, canopy, SC##, and similar).",
            "Salesmen — distinct people from dedicated salesman / rep / salesperson columns (equipment, loose attachments, Used rep, We Owe, and the tracker). Store(s) is where they appeared. Text that is not a person’s name (for example DO NOT SELL or STG) is listed at the bottom and flagged to leave out of a people dropdown.",
            "Statuses — distinct status values in use, including sale statuses, Sold Sheet values (Delivered, Final signature, Shipped, and so on), dealer transfers, rental/fleet, and tracker-derived statuses such as Available. Tracker-derived values are noted as such.",
            "Attachments — part numbers with description, what they fit, and the source of that fit information. Official fitment comes first from the tracker Compat Map, then Bucket Master, then on-order pairing. If none of those exist, the machines they were observed mounted on are listed instead, and the source column says so.",
        ]},
        {"heading": "Normalization", "paras": [
            "Obvious variants were grouped: extra spaces, punctuation, and capitalization (Front lot / FRONT LOT / front Lot → Front Lot; STG / St George / st. George → St. George; Yard / Yd / yard → Yard; Show Room → Showroom; Done line → Done Line; Assembley → Assembly; Yard-Crated kept distinct from Yard). Attachment suffixes -WB and -08 were treated as the same base part (K7967-WB with K7967). Letter suffixes that change the part (K7875 vs K7875A) were kept separate. AP-HD74LLC (long floor) was not merged with AP-HD74LC. Close typo suspects such as AP-HD74CL or AP-68LC, if present, stay as their own rows with a raw-variant column — they were not auto-merged.",
            "Dave and David are listed separately. Confirm whether they are the same person before combining. Kaden/KADEN is shown as Kaden. Emails on on-order rows (for example cory@bec1.com) were mapped to the person’s name and the email is kept under raw variants.",
        ]},
        {"heading": "Caveats", "paras": [
            "Fitment coverage is partial. Many attachments have a Compat Map or Bucket Master row; others only have an observed mounted-on machine; some have no fit information at all. Loose-attachment tab groupings can be misplaced, so a fit that comes only from those groupings should be verified.",
            "The Sold Sheet is often misaligned (sale status, location, customer, and notes sometimes sit in the wrong columns). Only clear branch, lot, and status phrases were taken from it. Salesman names were not mined from Sold Sheet prose, so people who appear only there (for example Skip, Rus, or Mike J, if they are only in notes) may be under-counted.",
            "St. George Equipment column L is currently labeled 2522422 instead of Mounted Attachments; mounted text in that column was still read. Sandy Date-Out in column O has a blank header; that does not affect these lists.",
            "Street-number leftovers such as “215” were not treated as lot names. On-order “machine option” lines (telematics modems, tires) were not added as machine models.",
            "This workbook is a reference for dropdowns. It does not change the live sheet, the tracker, the Desk, or the build scripts. Nothing was sent to Penny or anyone else from this step — the files are saved under /workspace/inventory-qc/ only.",
        ]},
        {"heading": "Files saved alongside this workbook", "paras": [
            "/workspace/inventory-qc/BEC_Dropdown_Lists_2026-12-02.xlsx (this file)",
            "CSV copies of each tab: BEC_Dropdown_Lists_2026-12-02_README.csv, _Models.csv, _Locations.csv, _Salesmen.csv, _Statuses.csv, and _Attachments.csv in the same folder.",
        ]},
    ]

    paths = write_workbook({
        "README": readme,
        "Models": models,
        "Locations": locations,
        "Salesmen": salesmen,
        "Statuses": statuses,
        "Attachments": attachments,
    })
    print("WROTE", paths)
    print("COUNTS", {k: len(v) if k != "README" else len(v) for k,v in {
        "README": readme, "Models": models, "Locations": locations,
        "Salesmen": salesmen, "Statuses": statuses, "Attachments": attachments
    }.items()})
    return paths

if __name__ == "__main__":
    main()
