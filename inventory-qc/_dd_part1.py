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
    (r"TRANS(?:FERRED)?\s+FROM\s+SANDY", "Transferred from Sandy"),
    (r"TRANS\s+FROM\s+SANDY", "Transferred from Sandy"),
    (r"\bQUOTED\b", "Quoted"),
    (r"PENDING\s+SALE", "Pending sale"),
    (r"SALE\s+PENDING", "Sale pending"),
    (r"\bSOLD\b", "Sold"),
    (r"SALES\s+ORDER", "Sales order"),
    (r"RENTAL\s+FLEET", "Rental fleet"),
    (r"DEALER\s+RENTAL\s+FLEET", "Dealer rental fleet"),
    (r"CONVERTED\s+TO\s+RENTAL", "Converted to rental"),
    (r"\bRENTAL\b", "Rental"),
    (r"DO\s+NOT\s+SELL", "Do not sell"),
    (r"PARTS\s+MISSING", "Parts missing"),
    (r"COMMITTED\s+IN\s+INVENTORY", "Committed in inventory"),
    (r"ON\s+SOLD\s+MACHINE", "On sold machine"),
    (r"HOLD\b", "Hold"),
]
MACHINE_MODEL_RX = re.compile(
    r"^(?:K008|KX\d|U\d|SVL|SSV|SCL|RTV|BX|B\d{4}|L\d{4}|LX\d|MX\d|M\d|M-|F\d{4}|ZD?\d|R\d{2,}|WHF|TR\d|S\d{3,}|C\d{4})",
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
    t = fold_key(model)
    m = re.match(r"^([A-Z]+[A-Z]*\d+(?:S(?=$|\d|[A-Z]))?)", t)
    if not m:
        return ""
    f = m.group(1)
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
    if re.match(r"^(K008|KX\d)", t):
        return False
    if re.match(r"^(AP|K\d{4}|ST\d|HK\d|S\d{4}|QH\d|BB\d|BH\d|BT\d|LA\d|PFL|RB\d|RCR|RTA)", t):
        return True
    return False

def looks_like_machine_model(text):
    t = tight(text)
    if not t or looks_like_date(t) or t.isdigit():
        return False
    f = fold_key(t)
    if looks_like_part(t) and not MACHINE_MODEL_RX.match(f):
        return False
    return bool(MACHINE_MODEL_RX.match(f) or re.match(r"^[A-Z]{2,}\d", f))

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
    if re.fullmatch(r"[A-Za-z][A-Za-z0-9 \-/*']{1,40}", t) and not looks_like_salesman(t) and not branch_of(t) and not lot_of(t):
        if re.search(r"WAIT|SIGN|DOC|SALE|SOLD|SHIP|DELIV|TRANS|QUOTE|PEND|RENT|HOLD|COMMIT|COMPLETE|ORDER|ATTACH", u):
            return tight(t).rstrip(".")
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
