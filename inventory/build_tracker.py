#!/usr/bin/env python3
"""
BEC Inventory Tracker builder.

Reads the messy "onhand" Google Sheet export (xlsx) and writes a clean,
normalized workbook: Summary, Equipment, Attachments, On Order, Compatibility,
Compat Map, Used, Issues.

Re-run after re-downloading the sheet:
    curl -L -o /workspace/onhand.xlsx \
      "https://docs.google.com/spreadsheets/d/1UIWPQ3MTNoFvee9KtKDzQ36tyD4H0WEz-2nnWEXW4dY/export?format=xlsx"
    python3 /workspace/inventory/build_tracker.py [input.xlsx] [output.xlsx]

Principles: never invent data. Raw values are kept next to any derived value,
every record carries its source tab + row, and anything ambiguous is flagged
on the Issues tab.
"""
import sys, os, glob, csv, re, zipfile, warnings, html, datetime as dt
from collections import defaultdict, Counter, OrderedDict
import openpyxl
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import werkbrau   # Werk-Brau order confirmation parser (PDF + structured CSV)
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

warnings.filterwarnings("ignore")

SRC = sys.argv[1] if len(sys.argv) > 1 else "/workspace/onhand.xlsx"
OUT = sys.argv[2] if len(sys.argv) > 2 else "/workspace/inventory/BEC_Inventory_Tracker.xlsx"
TODAY = dt.date.today()
STALE_DAYS = 30          # a tab whose latest count is older than this is "not recent"
LOCS = ["Sandy", "Springville", "St. George"]

# ---- on-order files (Kubota order exports etc.): every .xlsx dropped in this folder is read
ON_ORDER_DIR = os.environ.get("BEC_ON_ORDER_DIR", "/workspace/inventory/on_order")
# Ship-to dealer # -> location (confirmed by Kelly 09/30/2026). Any other dealer # is left "Unassigned" and flagged.
DEALER_LOCATIONS = {"57205": "Sandy", "57210": "Springville", "57215": "St. George"}
UNASSIGNED = "Unassigned"
# LandPride CSV: the DEALER column is the billing dealer (always Sandy), so location comes from the ship-to city / address.
SHIP_TO_LOCATIONS = [(r"\bSANDY\b|9330\s+S(OUTH)?\.?\s+300\s+W", "Sandy"), (r"\bSPRINGVILLE\b|215\s+S(OUTH)?\.?\s+2200\s+W", "Springville"),
                     (r"\bWASHINGTON\b|\bST\.?\s*GEORGE\b|1260\s+W(EST)?\.?\s+RED\s+HILLS", "St. George")]
# LandPride delivery date: PEG_DATE (promised ship/delivery date). REQUIRED_DATE equals ENTERED_DATE on every line
# (the requested/entry date) and the LOAD_BOL date is when it actually shipped; both are kept raw.
LP_DELIVERY_COL = "PEG_DATE"
COUNT_CANCELLED_AS_ON_ORDER = False   # Kubota lines with Order Status 'Cancelled' are shown but not counted
# Delivery-date column, in order of preference (first header that matches wins)
DELIVERY_COL_PATTERNS = [r"^est\.?\s*delivery\s*date$", r"^estimated\s+delivery", r"^delivery\s*date$", r"^eta$",
                         r"^expected\s+deliver", r"deliver(y|ed)?\s*date"]

# ---------------------------------------------------------------- helpers
def s(v):
    """Cell value -> clean string ('' for None). Whole floats become ints."""
    if v is None:
        return ""
    if isinstance(v, bool):
        return "TRUE" if v else "FALSE"
    if isinstance(v, float) and v.is_integer():
        return str(int(v))
    if isinstance(v, (dt.datetime, dt.date)):
        return v.strftime("%Y-%m-%d")
    return str(v).replace("\t", " ").strip()

def norm(x):
    return re.sub(r"\s+", "", s(x)).upper()

def ticked(v):
    return v is True or (isinstance(v, str) and v.strip().lower() == "x")

def as_date(v):
    if isinstance(v, dt.datetime):
        return v.date()
    if isinstance(v, dt.date):
        return v
    return None

def header_date(v):
    """Inventory-column header -> date. 'Inventoried 9/10' has no year: assume
    current year, or previous year if that would be >7 days in the future."""
    d = as_date(v)
    if d:
        return d
    m = re.search(r"(\d{1,2})/(\d{1,2})(?:/(\d{2,4}))?", s(v))
    if not m:
        return None
    mo, da, yr = int(m.group(1)), int(m.group(2)), m.group(3)
    if yr:
        yr = int(yr); yr = yr + 2000 if yr < 100 else yr
    else:
        yr = TODAY.year
        try:
            if dt.date(yr, mo, da) > TODAY + dt.timedelta(days=7):
                yr -= 1
        except ValueError:
            return None
    try:
        return dt.date(yr, mo, da)
    except ValueError:
        return None

def loc_of(text):
    t = norm(text).replace(".", "")
    if not t:
        return None
    if t.startswith("SANDY"):
        return "Sandy"
    if t.startswith("SPR") or t in ("SPV", "SPRINGVILLE"):
        return "Springville"
    if t.startswith("STG") or t.startswith("STGEORGE"):
        return "St. George"
    return None

VIN_RE = re.compile(r"^[A-Z0-9]{11,20}$")

def is_serial_like(text, part=""):
    t = s(text)
    if not t or re.search(r"\s", t) or '"' in t or "''" in t:
        return False
    if not re.search(r"\d", t):
        return False
    if part and norm(t) == norm(part):
        return False
    return 3 <= len(t) <= 30

EMBED_SN = [re.compile(r"\bS/?N[:#]?\s*([A-Z0-9][A-Z0-9-]{3,})", re.I),
            re.compile(r"\b(\d{7,}K?)\b")]

def embedded_serial(text):
    for rx in EMBED_SN:
        m = rx.search(s(text))
        if m:
            return m.group(1)
    return ""

# ---- persistent model corrections (confirmed by Kelly). Key = model as written with spaces/dashes/dots/slashes removed, upper case.
# Value = (correct model, serials it was confirmed for (info only - applied to every unit written this way), note).
MODEL_OVERRIDES, MODEL_OVR_LOG = {}, []     # serial-level model overrides (Kelly 10/22): model_overrides_*.json, store + serial, survive re-syncs
for _mf in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "model_overrides_*.json"))):
    import json as _json
    for _e in _json.load(open(_mf))["entries"]:
        MODEL_OVERRIDES[(_e["location"], re.sub(r"[^A-Z0-9]", "", _e["serial"].upper()))] = _e
MODEL_ALIASES = {
    "SSVPHRC": ("SSV65PHRC", ["KBCZ131CVTGB28720"], "Kelly confirmed 09/30/2026: St George Equipment R57, serial KBCZ131CVTGB28720 is an SSV65PHRC"),
}

def part_norm(p):
    t = s(p).split()
    return t[0].upper() if t else ""

def part_base(p):
    pn = part_norm(p)
    pn = re.sub(r"-?(WB|08)$", "", pn) if re.match(r"^K\d{4}[A-Z]?-?(WB|08)$", pn) else pn   # suffix = same part sold by Werk-Brau / Land Pride
    m = re.match(r"^(K\d{4})[A-Z]?$", pn)
    return m.group(1) if m else pn

def serial_core(serial, part):
    """Strip a leading part-number prefix from an attachment serial."""
    t = norm(serial)
    pb = part_base(part)
    for pre in sorted({part_norm(part), pb}, key=len, reverse=True):
        if pre and t.startswith(pre):
            rest = t[len(pre):]
            rest = re.sub(r"^[A-Z]?[-:]*", "", rest) if pre == pb else rest.lstrip("-:")
            return rest or t
    m = re.match(r"^K\d{4,5}[A-Z]?-(.+)$", t)
    return m.group(1) if m else t

def model_family(model):
    m = re.match(r"^([A-Z]+-?[A-Z]*\d+)", norm(model))
    return m.group(1) if m else ""

CATS = [(r"^(KX|K\d|U\d)", "Compact Excavator"), (r"^R\d", "Wheel Loader"),
        (r"^SSV", "Skid Steer"), (r"^SVL", "Compact Track Loader"),
        (r"^SCL", "Compact Loader (SCL)"), (r"^RTV", "Utility Vehicle"),
        (r"^BX", "Sub-Compact Tractor"), (r"^(B\d|LX|L\d|MX|M\d|M-)", "Tractor"),
        (r"^F\d", "Front Mower"), (r"^(Z|ZD)\d", "Zero-Turn Mower")]

FAMILY_ALIASES = {"KX008": "K008"}   # Kubota's model is K008-5; 'KX008-5' treated as a typo (flagged)

def fam_of_token(tok):
    """'BX1880V-1' -> BX1880, 'RTV-X2' -> RTVX2, 'ZD1211-3-60' -> ZD1211, 'R630' -> R630."""
    t = norm(tok)
    m = re.match(r"^([A-Z]+-?[A-Z]*\d+(?:S(?=$|-))?)", t)     # keep a trailing 'S' model suffix (BX23S)
    f = (m.group(1) if m else t).replace("-", "")
    return FAMILY_ALIASES.get(f, f)

def header_family(group):
    """Equipment group header -> canonical family ('' if the header has no model number)."""
    if not re.search(r"\d", s(group)):
        return ""
    return "/".join(fam_of_token(t) for t in re.split(r"[/,]", s(group)) if norm(t))

def model_matches_header(model, group):
    md = norm(model).replace("-", "")
    return any(md.startswith(fam_of_token(t)) or FAMILY_ALIASES.get(fam_of_token(md), None) == fam_of_token(t)
               for t in re.split(r"[/,]", s(group)) if norm(t))

def canon_group(h):
    """Loose-attachment group header -> canonical name (sorted tokens), e.g. 'U55, KX057' -> 'KX057 / U55'."""
    h = re.sub(r"\s+", " ", s(h)).strip()
    if re.search(r"tractor", h, re.I) or not re.search(r"\d", h):
        return h
    toks = [re.sub(r"\s+", "", t).upper() for t in re.split(r"[/,]", h) if t.strip()]
    return " / ".join(sorted(dict.fromkeys(toks)))

TRACTOR_PART_RX = re.compile(r"^(B\d{4}|BB\d|BH\d|BL\d|BT\d|BX\d|E\d{4}|F\d{4}|FH\d|L\d{4}|LA\d|LR\d|LX\d|M\d{4}|TL\d|V\d{4}|WC\d|SD-|TPR-|RB\d|SP-)")
def part_kind(pb):
    t = norm(pb)
    if TRACTOR_PART_RX.match(t):
        return "tractor/RTV/mower accessory"
    if re.match(r"^K\d{4}", t):
        return "excavator"
    if re.match(r"^S\d{4}", t):
        return "skid steer/CTL"
    return ""

def group_kind(group):
    toks = fam_tokens(group)
    kinds = set()
    for t in toks:
        t = t.rstrip("*")
        if re.match(r"^(KX|K0|U\d)", t): kinds.add("excavator")
        elif re.match(r"^(SSV|SVL|SCL)", t): kinds.add("skid steer/CTL")
        elif re.match(r"^R\d", t): kinds.add("wheel loader")
        elif re.match(r"^(BX?|LX?|M|ZD?|F)\d|^RTV", t) or t in ("B", "BX", "L", "LX"): kinds.add("tractor/RTV/mower accessory")
    return kinds

def category(model, family=""):
    t = norm(model) or norm(family)
    for rx, c in CATS:
        if re.match(rx, t):
            return c
    return ""

def fam_tokens(header):
    """Attachment/equipment group header -> list of machine-family tokens."""
    h = s(header)
    if re.search(r"tractor", h, re.I) and re.search(r"series", h, re.I):
        return ["B*", "BX*", "L*", "LX*"]
    return [norm(t).replace("-", "") for t in re.split(r"[/,]", h) if norm(t)]

def family_matches(token, machine_family, model):
    mf = norm(machine_family).replace("-", "")
    md = norm(model).replace("-", "")
    if token.endswith("*"):
        pre = token[:-1]
        return bool(re.match(r"^%s\d" % pre, mf) or re.match(r"^%s\d" % pre, md))
    if token == "RTV":
        return md.startswith("RTV")
    return bool(token) and (mf.startswith(token) or md.startswith(token))

def num(x):
    return int(x) if isinstance(x, float) and x.is_integer() else x

# ---------------------------------------------------------------- load
wb = openpyxl.load_workbook(SRC)
SHEETS = {ws.title.strip(): ws for ws in wb.worksheets}

def is_legacy_tab(tl):
    """Hidden snapshot tabs ('... (old layout)' - Sheets cuts the title to 31 chars, so any '(' - and 'St. George Loose Attachments old sheet')
    are never a source of units; neither is the 'On Order' tab (vendor lines come from the vendor files)."""
    tl = re.sub(r"\s+", " ", tl.lower()).strip()
    return "(" in tl or tl.endswith(" old sheet") or tl.endswith("loose attachments o") or tl == "on order"

def find_sheet(*keys, exclude=None):
    for t, ws in SHEETS.items():
        tl = re.sub(r"\s+", " ", t.lower())
        if is_legacy_tab(tl):
            continue
        if all(k in tl for k in keys) and not (exclude and exclude(tl)):
            return ws
    return None

def raw_cell_values(path, sheet_title):
    """Raw <v> values straight from the XML (recovers cells openpyxl turns into
    #VALUE!, e.g. out-of-range date serials)."""
    out = {}
    with zipfile.ZipFile(path) as z:
        wbx = z.read("xl/workbook.xml").decode("utf8")
        rels = z.read("xl/_rels/workbook.xml.rels").decode("utf8")
        rid = None
        for sm in re.finditer(r"<sheet [^>]*>", wbx):
            tag = sm.group(0)
            nm = re.search(r'name="([^"]*)"', tag); ri = re.search(r'r:id="([^"]+)"', tag)
            if nm and ri and html.unescape(nm.group(1)) == sheet_title:
                rid = ri.group(1); break
        if not rid:
            return out
        target = None
        for rm in re.finditer(r"<Relationship [^>]*>", rels):
            tag = rm.group(0)
            if 'Id="%s"' % rid in tag:
                target = re.search(r'Target="([^"]+)"', tag).group(1)
        if not target:
            return out
        target = target.lstrip("/")
        target = target if target.startswith("xl/") else "xl/" + target
        xml = z.read(target).decode("utf8")
        for cm in re.finditer(r'<c r="([A-Z]+\d+)"([^>]*)>(.*?)</c>', xml):
            vm = re.search(r"<v>([^<]*)</v>", cm.group(3))
            if vm:
                out[cm.group(1)] = vm.group(1)
    return out

issues = []
def issue(sev, typ, loc, item, serial, detail, action, src):
    issues.append(OrderedDict([("Severity", sev), ("Issue Type", typ), ("Location", loc or ""),
                               ("Item (Model / Part #)", item or ""), ("Serial", serial or ""),
                               ("Detail", detail), ("Suggested Action", action), ("Source", src)]))

BADCELLS = {}
for ws in wb.worksheets:
    errs = [c.coordinate for row in ws.iter_rows() for c in row if c.value == "#VALUE!"]
    if errs:
        raw = raw_cell_values(SRC, ws.title)
        for co in errs:
            BADCELLS[(ws.title.strip(), co)] = raw.get(co, "?")

def header_map(ws, *markers):
    """Find the header row containing any of the given markers (case-insensitive exact match)."""
    if not markers:
        raise ValueError("header_map requires at least one marker")
    want = {m.lower() for m in markers}
    for r in range(1, 8):
        vals = [s(c.value) for c in ws[r]]
        if any(v.lower() in want for v in vals):
            return r, {v.lower(): i for i, v in enumerate(vals) if v}
    raise RuntimeError("header '%s' not found in %s" % ("' or '".join(markers), ws.title))

# ---------------------------------------------------------------- equipment
EQ_TABS = [("Sandy", find_sheet("sandy", "equipment")),
           ("Springville", find_sheet("springville", "equipment")),
           ("St. George", find_sheet("george", "equipment"))]
HIST_RX = re.compile(r"(\d{4}-\d{2}-\d{2})\s*:\s*([A-Za-z]+)")
equipment, EQ_HEADERS = [], []
tab_latest_count = {}

for loc, ws in EQ_TABS:
    if ws is None:
        continue
    tab = ws.title.strip()
    # Sandy Equipment (~11/30/2026) renamed columns: Machine Model, Serial Number,
    # Branch (store; old "Location"), Location (lot/spot), Purchasing Customer,
    # Status, Wholegood Attachments, Intake Date, PDI. Date-Out is sometimes unlabeled.
    hr, H = header_map(ws, "Model", "Machine Model")
    ci = lambda *names: next((H[n] for n in names if n in H), None)
    c_model, c_ser, c_loc = ci("model", "machine model"), ci("serial #", "serial number"), ci("branch", "location")
    c_sales, c_cust, c_stat = ci("salesman"), ci("customer and sale order number", "purchasing customer", "customer / sales order", "customer / sale order"), ci("sale status", "status")
    c_mnt, c_notes = ci("mounted attachments", "wholegood attachments"), ci("notes")      # KEY column intentionally not read
    c_in, c_out, c_pdi, c_hrs = ci("date-in", "intake date"), ci("date-out", "date out", "out date"), ci("pdi'd", "pdi", "pdi done"), ci("hours at last inventory")
    c_hist, c_orig = ci("inventory check history"), ci("original status text")
    c_lot = c_loc + 1
    hdr_cells = list(ws[hr])
    if c_out is None and c_in is not None:
        nxt = c_in + 1
        if nxt < len(hdr_cells) and not s(hdr_cells[nxt].value):
            c_out = nxt
            issue("Medium", "Date-Out column has no header", loc, "", "",
                  "The column immediately after Intake Date / Date-In (%s) has no label; treating it as Date-Out so sold units can still be dropped." % get_column_letter(nxt + 1),
                  "Put the Date-Out label back on this tab.",
                  "%s!%s%d" % (tab, get_column_letter(nxt + 1), hr))
    inv_cols = []
    for i in range(c_model):
        hv = hdr_cells[i].value
        if "hour" in s(hv).lower():
            continue
        d = header_date(hv)
        if d and (as_date(hv) or "nventor" in s(hv).lower()):
            inv_cols.append((i, d))
    latest = max((d for _, d in inv_cols), default=None)
    tab_latest_count[tab] = latest
    group = ""
    for row in ws.iter_rows(min_row=hr + 1):
        r = row[0].row
        g = lambda i: row[i].value if i is not None and i < len(row) else None
        model, ser = s(g(c_model)), s(g(c_ser))
        others = [s(g(i)) for i in (c_loc, c_lot, c_sales, c_cust, c_stat, c_notes)]   # KEY column deliberately ignored
        mnt = s(g(c_mnt))
        ser_ok = bool(ser) and bool(re.search(r"\d", ser)) and len(ser) >= 4
        if (not ser_ok and not s(g(c_loc))) or (not model and not ser):   # no model and no serial = a stray / empty row, never a unit
            if model or mnt:
                if model:
                    group = model
                EQ_HEADERS.append((loc, tab, r, model or group, mnt))
                if ser:
                    issue("Low", "Stray value in header row", loc, model, ser,
                          "Group-header row has '%s' in the Serial # column." % ser,
                          "Clear the cell or move the value to the right row.", "%s!R%d" % (tab, r))
                if not model and mnt:
                    issue("Low", "Header row missing model", loc, group, "",
                          "Row lists attachments '%s' but has no Model; it sits under the '%s' group." % (mnt, group),
                          "Add the model-family name so compatibility is unambiguous.", "%s!R%d" % (tab, r))
            else:
                texts = [x for x in others if x] + ([s(g(c_in))] if s(g(c_in)) else [])
                if texts:
                    issue("Low", "Row with notes but no model/serial", loc, group, "",
                          "Row has '%s' but no model/serial." % "; ".join(texts),
                          "Confirm whether this row describes a unit; delete if obsolete.", "%s!R%d" % (tab, r))
                elif any(ticked(g(i)) for i, _ in inv_cols):
                    issue("Low", "Inventory tick on blank row", loc, group, "",
                          "Inventory box ticked on a row with no model/serial (group '%s')." % group,
                          "Remove the tick or fill in the unit.", "%s!R%d" % (tab, r))
            continue
        model_written, alias_note = model, ""
        ali = MODEL_ALIASES.get(re.sub(r"[\s\-_/.]", "", model.upper()))
        if ali:
            model, alias_note = ali[0], ali[2]
            issue("Low", "Model corrected by alias map", loc, model, ser,
                  "Sheet says '%s'; the build counts it as %s (%s)." % (model_written, model, alias_note),
                  "Correct the Model cell on the sheet to %s (the build keeps applying the alias until then)." % model, "%s!R%d" % (tab, r))
        _ovr = MODEL_OVERRIDES.get((loc, re.sub(r"[^A-Z0-9]", "", s(ser).upper()))) if ser else None
        if _ovr and s(model) != _ovr["model"]:
            model = _ovr["model"]
            alias_note = (alias_note + "; " if alias_note else "") + _ovr["confirmed"]
            MODEL_OVR_LOG.append((loc, ser, model_written, model))
            issue("Low", "Model corrected by serial override", loc, model, ser,
                  "Sheet says '%s'; the build counts it as %s (%s)." % (model_written, model, _ovr["confirmed"]),
                  "Correct the Model cell on the sheet to %s (model_overrides_*.json keeps applying until then)." % model, "%s!R%d" % (tab, r))
        ticks = [(d, ticked(g(i))) for i, d in inv_cols]
        if c_hist is not None and not inv_cols:      # 2026-12 layout: one 'YYYY-MM-DD: Yes; ...' text column
            ticks = []
            for dstr, val in HIST_RX.findall(s(g(c_hist))):
                try:
                    ticks.append((dt.datetime.strptime(dstr, "%Y-%m-%d").date(), val.strip().lower() in ("yes", "y", "true", "x")))
                except ValueError:
                    pass
        last = max((d for d, t in ticks if t), default=None)
        hfam = header_family(group)
        mfam = fam_of_token(model) if re.search(r"\d", model) else ""
        if _ovr and model == _ovr["model"] and _ovr.get("family"):
            hfam = mfam = _ovr["family"]
        if not hfam:
            fam = mfam or norm(group)          # header like 'Zero Turn Mower' / 'M-Series': use the model
        elif not model or model_matches_header(model, group):
            fam = hfam
        else:
            fam = mfam or hfam
            issue("Low", "Model doesn't match group header", loc, model, ser,
                  "Model '%s' is listed under group header '%s'. Grouped as '%s' in tracker." % (model, group, fam),
                  "Check for a model typo or move the row under the right header.", "%s!R%d" % (tab, r))
        din, dout, pv = g(c_in), g(c_out), g(c_pdi)
        _fx = lambda v: None if isinstance(v, bool) or (isinstance(v, str) and v.strip().upper() == "FALSE") else v
        din = _fx(din)      # checkbox FALSE in a date column = blank (real boolean or the text "FALSE" from an export)
        notes_txt, din_moved = s(g(c_notes)), ""
        if din not in (None, "") and as_date(din) is None:  # Kelly's rule: a Date-In that isn't a date goes to Notes, Date-In left blank
            din_moved = s(din)
            notes_txt = "%s ; %s" % (notes_txt, din_moved) if notes_txt else din_moved
            din = None
        dout = None if isinstance(dout, bool) and not dout else (None if isinstance(dout, bool) else _fx(dout))
        rec = OrderedDict([
            ("Record ID", ""), ("Location", loc),
            ("Date-In", as_date(din) or (s(din) if din not in (None, "") else None)),      # Kelly: Date-In sits just left of Category
            ("Category", category(model, fam)),
            ("Model Family", fam), ("Group Header (as written)", group), ("Model", model), ("Serial #", ser),
            ("Stock # (RIMSS)", ""), ("WGID (RIMSS)", ""), ("RIMSS Sales Status", ""), ("Derived Status", ""),
            ("Sale Status (raw)", s(g(c_stat)) + (" (original: %s)" % s(g(c_orig)) if s(g(c_stat)).lower().startswith("unclear") and s(g(c_orig)) else "")), ("Salesman", s(g(c_sales))), ("Customer / SO# (raw)", s(g(c_cust))),
            ("Mounted Attachments", mnt), ("Notes", notes_txt),
            ("Lot / Spot", s(g(c_lot))), ("Location (as entered)", s(g(c_loc))),
            ("Hours at Last Inventory", g(c_hrs) if c_hrs is not None else None),
            ("Date-Out", as_date(dout) or (s(dout) if dout not in (None, "") else None)),
            ("PDI'd", "Yes" if ticked(pv) else ("No" if pv is False else s(pv))),
            ("Last Inventoried", last),
            ("Inventory Checks", ", ".join("%s %s" % (d.strftime("%Y-%m-%d"), "Y" if t else "-") for d, t in ticks)),
            ("Flags", "MODEL-ALIAS (sheet: %s), " % model_written if alias_note else ""), ("Source Tab", tab), ("Source Row", r),
            ("_ticks", ticks), ("_model_sheet", model_written), ("_latest", latest), ("_din_raw", din), ("_din_moved", din_moved), ("_dout_raw", dout), ("_sold", [])])
        equipment.append(rec)

# ---------------------------------------------------------------- latest *complete* count per tab
COUNT_INFO = {}
FULL_COUNT_SHARE = 0.5   # a count column is "complete" if it has >= 50% of the ticks of the best column
def settle_counts(recs, latest_map):
    by_tab = defaultdict(list)
    for r in recs:
        by_tab[r["Source Tab"]].append(r)
    for tab, rs in by_tab.items():
        cnt = Counter()
        for r in rs:
            for d, t in r["_ticks"]:
                cnt[d] += 1 if t else 0
        if not cnt:
            continue
        mx = max(cnt.values())
        full = [d for d, n in cnt.items() if mx and n >= FULL_COUNT_SHARE * mx]
        lf = max(full) if full else max(cnt)
        partial = sorted((d, cnt[d]) for d in cnt if d > lf)
        COUNT_INFO[tab] = dict(latest_any=max(cnt), latest_full=lf, partial=partial, rows=len(rs),
                               counts=sorted(cnt.items()))
        latest_map[tab] = lf
        for r in rs:
            r["_latest"] = lf

def partial_note(tab):
    ci = COUNT_INFO.get(tab)
    if not ci or not ci["partial"]:
        return ""
    return " (a later count on %s looks partial: %s)" % (tab, ", ".join("%s = %d of %d rows ticked" % (d.strftime("%Y-%m-%d"), n, ci["rows"]) for d, n in ci["partial"]))

settle_counts(equipment, tab_latest_count)

# ---------------------------------------------------------------- status logic
SOLD_RX = re.compile(r"\bSOLD\b|\bSOD\b|SALE COMPLETE|DEP/SOLD|\bDELIVERED\b", re.I)
SHIP_RX = re.compile(r"\bSHIPPED\b", re.I)
PEND_RX = re.compile(r"SALE PENDING|\bPENDING\b|\bQUOTED\b|SUBMITTED|FINAL SIGNATURE|DOC(UMENT)?S? SENT|"
                     r"CREDIT APP|^\s*PO\s*$|WE OWE|\bSO\s+[A-Z]", re.I)
HOLD_RX = re.compile(r"DO NOT SEL|DON'?T SELL|DONT SELL|DO NOT SALE|MISSING DCU|PARTS MISSING|\bREPAIR\b", re.I)
RENT_RX = re.compile(r"RENTAL|RENT TO SELL|OUT ON RENT", re.I)
MOUNT_RX = re.compile(r"\bON (USED )?[A-Z]{1,3}\d{2,3}|\bON \d{5}\b|INSTALLED|MOVED (ONTO|TO|OVER)|MOVEED|MOUNTED", re.I)
XFER_RX = re.compile(r"(?<!PLEASE )(?:TRANSF?E?R+E?D?|TRANS|XFER)\s+(?:TO|FOR)\s+([A-Z. ]+)", re.I)
MISS_RX = re.compile(r"\bMISSING\b", re.I)

def xfer_out(text, loc):
    for m in XFER_RX.finditer(text):
        if loc_of(m.group(1).strip()) == loc:
            continue
        return m.group(1).strip()
    return None

def equip_status(rec):
    t = " | ".join([rec["Sale Status (raw)"], rec["Salesman"], rec["Customer / SO# (raw)"],
                    rec["Notes"], rec["Mounted Attachments"]])
    core = " | ".join([rec["Sale Status (raw)"], rec["Salesman"], rec["Customer / SO# (raw)"], rec["Notes"]])
    if re.search(r"\bSOLD\b|SALE COMPLETE|\(DELIVERED\)", t, re.I) and not re.search(r"sale pending", core, re.I):
        return "Sold / Delivered"
    if SHIP_RX.search(core):
        return "Shipped (verify)"
    if PEND_RX.search(core):
        return "Sale in progress"
    if HOLD_RX.search(t):
        return "Hold - do not sell"
    if RENT_RX.search(t):
        return "Rental"
    if xfer_out(core, rec["Location"]):
        return "Transfer out noted (verify)"
    if rec["Customer / SO# (raw)"] and rec["Salesman"]:
        return "Customer assigned (status blank)"
    return "Available"

for rec in equipment:
    rec["Derived Status"] = equip_status(rec)

# ---------------------------------------------------------------- RIMSS paid inventory
paid = []
ws = find_sheet("paid", "inventory")
if ws is not None:
    hr, H = header_map(ws, "WGID")
    for row in ws.iter_rows(min_row=hr + 1):
        v = [c.value for c in row]
        if not any(x not in (None, "") for x in v):
            continue
        g = lambda k: v[H[k]] if k in H and H[k] < len(v) else None
        paid.append(dict(loc=s(g("company location - rimss")), wgid=s(g("wgid")), stock=s(g("stock#")),
                         model=s(g("model")), status=s(g("sales status")), desc=s(g("description")),
                         make=s(g("make")), year=s(g("year")), serial=s(g("serial number")),
                         cost=g("cost"), nu=s(g("new used")), row=row[0].row, tab=ws.title.strip(), used=False))

def paid_match(serial, model):
    ns = norm(serial)
    if not ns:
        return None
    for p in paid:
        if len(ns) >= 10 and norm(p["serial"]) == ns:
            return p
    if len(ns) < 10:
        for p in paid:
            ps, st = norm(p["serial"]), norm(p["stock"])
            m3 = norm(model)[:3]
            same_model = m3 and (m3 == norm(p["model"])[:3] or m3 == norm(p["desc"])[:3])
            if same_model and (st.rstrip("A") == ns or ps == ns or (len(ns) >= 5 and ps.endswith(ns))):
                return p
    return None

for rec in equipment:
    p = paid_match(rec["Serial #"], rec["Model"])
    if p:
        p["used"] = True
        rec["Stock # (RIMSS)"], rec["WGID (RIMSS)"], rec["RIMSS Sales Status"] = p["stock"], p["wgid"], p["status"]
        rl = loc_of(p["loc"].split("/")[-1])
        if rl and rl != rec["Location"]:
            issue("Medium", "RIMSS location differs", rec["Location"], rec["Model"], rec["Serial #"],
                  "Listed on the %s tab but the RIMSS paid-inventory report shows '%s' (WGID %s)." % (rec["Location"], p["loc"], p["wgid"]),
                  "Confirm where the unit physically is and correct RIMSS or the tab.",
                  "%s!R%d; %s!R%d" % (rec["Source Tab"], rec["Source Row"], p["tab"], p["row"]))

# ---------------------------------------------------------------- Sold Sheet index
sold_rows = []
ws_sold = find_sheet("sold")
if ws_sold is not None:
    for row in ws_sold.iter_rows():
        vals = [c.value for c in row if c.value not in (None, "") and not isinstance(c.value, bool)]
        if not vals:
            continue
        toks = set()
        for v in vals:
            if isinstance(v, (int, float)):
                toks.add(s(v))
            elif isinstance(v, str):
                for t in re.split(r"[\s,;/()]+", v.upper()):
                    t = t.strip(".:")
                    if t:
                        toks.add(t)
        sold_rows.append(dict(row=row[0].row, text=" | ".join(s(v) for v in vals), toks=toks))
SOLD_TAB = ws_sold.title.strip() if ws_sold is not None else "Sold Sheet"

def sold_hits_equipment(serial, model):
    ns = norm(serial)
    strong, weak = [], []
    if not ns:
        return strong, weak
    mfam = model_family(model)[:5]
    for sr in sold_rows:
        if len(ns) >= 10 and ns in sr["toks"]:
            strong.append(sr)
        elif len(ns) < 10:
            if (ns in sr["toks"] or any(len(t) >= 10 and t.endswith(ns) for t in sr["toks"])) \
                    and mfam and mfam in norm(sr["text"]):
                weak.append(sr)
    return strong, weak

# ---- Kelly 10/22 1:32 PM decisions (rimss_decisions_*.json): drop duplicate equipment rows, keep-both serials etc.
import json as _json
_rdf = sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "rimss_decisions_*.json")))
RDEC = _json.load(open(_rdf[-1])) if _rdf else {}
RIMSS_DROP_LOG = []
for _d in RDEC.get("drop_duplicate_equipment", []):
    _hit = [e for e in equipment if norm(e["Serial #"]) == norm(_d["serial"])]
    if len(_hit) > 1 and any(e["Location"] == _d["keep_location"] for e in _hit):
        for e in _hit:
            if e["Location"] != _d["keep_location"]:
                equipment.remove(e); RIMSS_DROP_LOG.append((e["Location"], e["Model"], e["Serial #"]))
                issue("Low", "Duplicate row removed (RIMSS)", e["Location"], e["Model"], e["Serial #"],
                      "Removed the %s %s row: same serial as the %s row; per RIMSS and Kelly 10/22 it is one unit (%s)." % (e["Location"], e["Model"], _d["keep_location"], _d["why"]),
                      "Delete this row from the %s tab." % e["Source Tab"], "%s!R%s" % (e["Source Tab"], e["Source Row"]))
_KEEP_BOTH = {norm(k) for k in RDEC.get("keep_both_rows", {})}
# ---------------------------------------------------------------- equipment issues
serial_map = defaultdict(list)
for rec in equipment:
    if rec["Serial #"]:
        serial_map[norm(rec["Serial #"])].append(rec)
for ns, recs in serial_map.items():
    if len(recs) > 1:
        refs = "; ".join("%s!R%d (%s %s)" % (r["Source Tab"], r["Source Row"], r["Location"], r["Model"]) for r in recs)
        models = {norm(r["Model"])[:5] for r in recs}
        extra = " Models differ, so one entry likely has a wrong serial." if len(models) > 1 else ""
        issue("High", "Duplicate serial (equipment)", "/".join(sorted({r["Location"] for r in recs})),
              ", ".join(sorted({r["Model"] for r in recs})), recs[0]["Serial #"],
              "Same serial on %d on-hand rows.%s" % (len(recs), extra),
              "Decide which location really has the unit and remove the other row.", refs)
        for r in recs:
            r["Flags"] += "DUP-SERIAL, "

pref_by_fam = defaultdict(Counter)
for rec in equipment:
    ns = norm(rec["Serial #"])
    if len(ns) == 17 and VIN_RE.match(ns):
        pref_by_fam[norm(rec["Model Family"])][ns[:7]] += 1
owner_of_prefix = defaultdict(Counter)
for fam, c in pref_by_fam.items():
    for p, n in c.items():
        owner_of_prefix[p][fam] += n
for rec in equipment:
    ns, fam = norm(rec["Serial #"]), norm(rec["Model Family"])
    if len(ns) == 17 and VIN_RE.match(ns):
        p = ns[:7]
        others = [f for f in owner_of_prefix.get(p, {}) if f != fam and not f.startswith(fam[:3])]
        if others and pref_by_fam[fam][p] == 1 and sum(pref_by_fam[fam].values()) > 1:
            rec["Flags"] += "SERIAL-PATTERN, "
            issue("Medium", "Serial pattern belongs to another model", rec["Location"], rec["Model"], rec["Serial #"],
                  "Serial prefix %s is used by %s units, not %s. Probably a wrong or pasted serial." % (p, "/".join(others), fam),
                  "Check the serial plate and correct the serial.", "%s!R%d" % (rec["Source Tab"], rec["Source Row"]))

for rec in equipment:
    ref = "%s!R%d" % (rec["Source Tab"], rec["Source Row"])
    flags, loc, ser = [], rec["Location"], rec["Serial #"]
    if not rec["Model"]:
        flags.append("NO-MODEL")
        issue("Medium", "Missing model", loc, "", ser, "Row has serial '%s' but no model (sits under group '%s')." % (ser, rec["Model Family"]),
              "Fill in the model.", ref)
    if not ser:
        flags.append("NO-SERIAL")
        issue("High", "Missing serial (equipment)", loc, rec["Model"], "", "Unit listed with no serial number.",
              "Record the serial from the unit.", ref)
    elif not (len(norm(ser)) >= 11 and VIN_RE.match(norm(ser))):
        flags.append("SHORT-SERIAL")
        issue("Low", "Partial serial (equipment)", loc, rec["Model"], ser,
              "Serial '%s' is not a full PIN/VIN, so it can't be matched reliably against RIMSS or the Sold Sheet." % ser,
              "Replace with the full serial.", ref)
    el = loc_of(rec["Location (as entered)"])
    if el and el != loc:
        flags.append("LOC-MISMATCH")
        issue("Medium", "Location column differs from tab", loc, rec["Model"], ser,
              "Row is on the %s tab but Location says '%s'." % (loc, rec["Location (as entered)"]),
              "Move the row to the right tab or fix the Location.", ref)
    stt = rec["Derived Status"]
    if stt in ("Sold / Delivered", "Shipped (verify)"):
        rec["_sold"].append(("Status on tab reads %s" % ("SHIPPED" if stt.startswith("Shipped") else "sold/delivered"), None, ""))
        flags.append("SOLD-ON-HAND")
        issue("High", "Sold but still listed on hand", loc, rec["Model"], ser,
              "Status reads '%s' (sale status: %s; customer: %s; attachments/notes: %s)." % (
                  stt, rec["Sale Status (raw)"] or "-", rec["Customer / SO# (raw)"] or "-",
                  rec["Mounted Attachments"] or rec["Notes"] or "-"),
              "If it has left the lot, move it to the Sold Sheet.", ref)
    if stt == "Transfer out noted (verify)":
        flags.append("XFER?")
        issue("Medium", "Transfer noted - verify location", loc, rec["Model"], ser,
              "Text mentions a transfer to another location/dealer: '%s'." % (rec["Sale Status (raw)"] or rec["Customer / SO# (raw)"] or rec["Notes"]),
              "Confirm the unit's location and move the row.", ref)
    strong, weak = sold_hits_equipment(ser, rec["Model"])
    if strong:
        rec["_sold"].append(("Serial is on the Sold Sheet", [x["row"] for x in strong[:3]], strong[0]["text"]))
        flags.append("ON-SOLD-SHEET")
        issue("High", "Serial also on Sold Sheet", loc, rec["Model"], ser,
              "Also on Sold Sheet row(s) %s: %s" % (", ".join(str(x["row"]) for x in strong[:3]), strong[0]["text"][:160]),
              "Check whether it's sold, transferred back, or a copy/paste leftover, and remove the stale row.",
              ref + "; " + "; ".join("%s!R%d" % (SOLD_TAB, x["row"]) for x in strong[:3]))
    elif weak:
        flags.append("SOLD-SHEET?")
        issue("Medium", "Possible match on Sold Sheet (partial serial)", loc, rec["Model"], ser,
              "Short serial matches Sold Sheet row(s) %s: %s" % (", ".join(str(x["row"]) for x in weak[:3]), weak[0]["text"][:160]),
              "Verify with the full serial.", ref + "; " + "; ".join("%s!R%d" % (SOLD_TAB, x["row"]) for x in weak[:3]))
    if rec.get("_din_moved"):      # Date-In held text, now in Notes: the date is missing (not a bad date)
        flags.append("DATE-IN-MISSING")
        issue("Medium", "Date-In missing (text moved to Notes)", loc, rec["Model"], ser,
              "Date-In held '%s' instead of a date; that text was moved to Notes and Date-In left blank." % rec["_din_moved"][:100],
              "Enter the real Date-In (and move the text to Notes / Mounted Attachments on the sheet).", ref)
    for col, raw in (("Date-In", rec["_din_raw"]), ("Date-Out", rec["_dout_raw"])):
        if raw in (None, ""):
            continue
        d = as_date(raw)
        if d is None:
            flags.append("BAD-DATE")
            if isinstance(raw, (int, float)):
                try:
                    conv = (dt.date(1899, 12, 30) + dt.timedelta(days=float(raw))).strftime("%Y-%m-%d")
                except OverflowError:
                    conv = "out of range"
                txt = "%s holds the number %s instead of a date (read as a date serial that would be %s)." % (col, s(raw), conv)
            else:
                txt = "%s holds text instead of a date: '%s'." % (col, s(raw)[:100])
            issue("Medium", "Bad date value", loc, rec["Model"], ser, txt, "Enter the real date.", ref)
        elif d > TODAY or d.year < 2015:
            flags.append("BAD-DATE")
            issue("Medium", "Date out of expected range", loc, rec["Model"], ser, "%s is %s." % (col, d.strftime("%Y-%m-%d")),
                  "Correct the date.", ref)
    _ms = {norm(k): v for k, v in RDEC.get("mark_sold", {}).items()}.get(norm(ser))
    if _ms and (not _ms.get("location") or _ms["location"] == loc):
        rec["_sold"].append(("Marked sold / out by decision (%s)" % _ms["why"], None, ""))
        issue("Low", "Marked sold / out (decision)", loc, rec["Model"], ser, _ms["why"], "Move the row to the Sold Sheet.", ref)
    if rec["_dout_raw"] not in (None, ""):
        # Kelly 10/23/2026: any unit with a Date-Out filled in is sold / out - never counted on hand
        flags.append("DATE-OUT")
        rec["_sold"].append(("Date-Out filled (%s) - treated as sold / out" % s(rec["_dout_raw"]), None, ""))
        issue("Medium", "Date-Out filled - treated as sold / out, not on hand", loc, rec["Model"], ser,
              "Date-Out = %s, so the unit is not counted on hand (rule 10/23)." % s(rec["_dout_raw"]),
              "If it's gone, move it to the Sold Sheet; if it is still here, clear Date-Out.", ref)
    latest, din = rec["_latest"], as_date(rec["_din_raw"])
    if latest:
        latest_tick = any(t for d, t in rec["_ticks"] if d >= latest)
        if not latest_tick and not (din and din > latest):
            if rec["Last Inventoried"] is None:
                flags.append("NEVER-COUNTED")
                issue("Medium", "Never ticked in any recorded count", loc, rec["Model"], ser,
                      "No inventory box ticked in any of the tab's counts (%s)." % rec["Inventory Checks"],
                      "Physically verify the unit.", ref)
            else:
                flags.append("NOT-IN-LAST-COUNT")
                issue("Low", "Not ticked in latest count", loc, rec["Model"], ser,
                      "Latest complete count on this tab is %s; unit last ticked %s.%s" % (latest.strftime("%Y-%m-%d"), rec["Last Inventoried"].strftime("%Y-%m-%d"), partial_note(rec["Source Tab"])),
                      "Physically verify the unit.", ref)
    rec["Flags"] = (rec["Flags"] + ", ".join(dict.fromkeys(flags))).strip(", ")

# ---------------------------------------------------------------- loose attachments
LOOSE_TABS = [("Sandy", find_sheet("sandy", "loose")),
              ("Springville", find_sheet("springville", "loose")),
              ("St. George", find_sheet("george", "loose"))]
OLD_STG = None   # the hidden "St. George Loose Attachments old sheet" is not a source of units (Kelly 2026-12-08); no stale-duplicate comparison
LOOSE_PART_HEADERS = []   # (loc, tab, row, family, part, desc) for the compatibility map

def parse_loose_v2(loc, ws, record_headers=True):
    """Loose-attachment layout used since 2026-12 (columns found by header name):
    Inventoried Date | Part Number | Description | Serial | Qty | Branch | Location | Fits (Machine Group) | Inventory History | QOO |
    Status | Status Group | Salesman | Customer / Sales Order | Notes | Highlight in Source | Row Type | Source Row | Original Status Text |
    Other Data (unlabeled columns).  Row Type 'Fits Group' / 'Part' rows are section rows (not counted); 'Unit', 'Single-Line Item',
    'Count Line' rows are counted; 'Incomplete Row' rows are empty placeholders and skipped."""
    tab = ws.title.strip()
    hr, H = header_map(ws, "Part Number")
    ci = lambda *names: next((H[n] for n in names if n in H), None)
    need = {"part number": ci("part number"), "serial": ci("serial"), "qty": ci("qty"), "status": ci("status"), "row type": ci("row type")}
    miss = [k for k, v in need.items() if v is None]
    if miss:
        raise RuntimeError("loose tab %s: header(s) not found: %s" % (tab, ", ".join(miss)))
    c_inv, c_part, c_desc, c_ser, c_qty = ci("inventoried date"), need["part number"], ci("description"), need["serial"], need["qty"]
    c_branch, c_spot, c_fits, c_hist, c_qoo = ci("branch"), ci("location"), ci("fits (machine group)", "fits"), ci("inventory history"), ci("qoo")
    c_stat, c_sales, c_cust, c_notes = need["status"], ci("salesman"), ci("customer / sales order", "customer / sales order number", "customer and sale order number"), ci("notes")
    c_rt, c_ost, c_other = need["row type"], ci("original status text"), ci("other data (unlabeled columns)", "other data")
    out, descs = [], {}
    family = ""
    all_dates = set()
    for row in ws.iter_rows(min_row=hr + 1):
        r = row[0].row
        g = lambda i: row[i].value if i is not None and i < len(row) else None
        rt, part, fits = s(g(c_rt)), s(g(c_part)), s(g(c_fits))
        hist = s(g(c_hist))
        ticks = []
        for dstr, val in HIST_RX.findall(hist):
            try:
                d = dt.datetime.strptime(dstr, "%Y-%m-%d").date()
            except ValueError:
                continue
            ticks.append((d, val.strip().lower() in ("yes", "y", "x", "true")))
        din = g(c_inv)
        if not ticks and as_date(din):
            ticks = [(as_date(din), True)]
        ticks.sort()
        all_dates |= {d for d, _ in ticks}
        if rt == "Fits Group":
            family = fits or part or family
            continue
        if fits and not rt:
            family = family or fits
        fam_here = fits or family
        desc_here, ser_raw_cell = s(g(c_desc)), g(c_ser)
        if rt == "Part":                       # part header row: no units of its own
            if part and record_headers and fam_here:
                LOOSE_PART_HEADERS.append((loc, tab, r, fam_here, part, desc_here))
            if part and desc_here:
                descs.setdefault(part_norm(part), desc_here)
            continue
        if rt == "Incomplete Row":
            continue
        qty_raw = g(c_qty)
        stat, ost = s(g(c_stat)), s(g(c_ost))
        sales, cust, notes = s(g(c_sales)), s(g(c_cust)), s(g(c_notes))
        serial_raw = s(ser_raw_cell)
        if not (part or desc_here or serial_raw or qty_raw not in (None, "") or stat or sales or cust or notes):
            txt = " ".join(s(x.value) for x in row if x.value not in (None, "")).strip()
            if hist and not HIST_RX.search(hist):
                issue("Low", "Stray note on a loose tab", loc, "", "", "Cell %s%d says: '%s'." % (get_column_letter((c_hist or 0) + 1), r, hist[:140]),
                      "Move the note onto the item it is about, or delete it.", "%s!R%d" % (tab, r))
            continue
        if not rt:
            issue("Low", "Loose row without Row Type, Qty or Status", loc, part, serial_raw,
                  "Row %d (%s %s) has no Row Type%s%s." % (r, part, serial_raw, ", no Qty" if qty_raw in (None, "") else "", ", no Status" if not stat else ""),
                  "Fill in Qty and Status (or Row Type) so it is counted.", "%s!R%d" % (tab, r))
        sale_stat = stat
        if ost and ost.lower() not in stat.lower():
            sale_stat = ("%s (%s)" % (stat, ost)) if stat else ost
        if part and desc_here:
            descs.setdefault(part_norm(part), desc_here)
        if record_headers and fam_here and part and rt != "Count Line":
            LOOSE_PART_HEADERS.append((loc, tab, r, fam_here, part, desc_here))
        serial = ""
        if serial_raw:
            serial = serial_raw if (is_serial_like(serial_raw) or re.fullmatch(r"\d+", serial_raw)) else embedded_serial(serial_raw)
        unknown_sn = "??" in serial_raw or bool(re.search(r"no\s*sn", " ".join([desc_here, cust, stat, notes]), re.I))
        alt = ""
        if re.match(r"^\s*SN[:#.]", cust, re.I):
            alt, cust = cust, ""
        anytick = any(t for _, t in ticks)
        if isinstance(qty_raw, (int, float)) and not isinstance(qty_raw, bool):
            q, basis = float(qty_raw), "QTY column"
        elif s(qty_raw) and re.match(r"^\s*(\d+)", s(qty_raw)):
            q, basis = float(re.match(r"^\s*(\d+)", s(qty_raw)).group(1)), "QTY text '%s'" % s(qty_raw)
        elif anytick:
            q, basis = 1.0, "Inventory tick, QTY blank"
        else:
            q, basis = 0.0, "Not counted (QTY blank, no tick)"
        qoo = g(c_qoo) if c_qoo is not None else None
        rec = OrderedDict([
            ("Record ID", ""), ("Location", loc), ("Compatible Model Family", canon_group(fam_here)),
            ("Group Header (as written)", fam_here), ("Group Check", ""),
            ("Part #", part), ("Part # Source", "on row"),
            ("Description", desc_here or descs.get(part_norm(part), "")),
            ("Serial / ID (raw)", serial_raw), ("Serial (parsed)", serial), ("Alt Tag (SN: note)", alt),
            ("QTY (raw)", qty_raw if qty_raw not in (None, "") else None),
            ("Qty on Order (QOO)", qoo if qoo not in (None, "") else None),
            ("Qty Counted", num(q)), ("Count Basis", basis), ("Derived Status", ""), ("Available Qty", 0),
            ("WGID (RIMSS)", ""),
            ("Salesman", sales), ("Customer / SO# (raw)", cust), ("Sale Status (raw)", sale_stat), ("Notes", notes),
            ("Part Notes (header row)", s(g(c_other))), ("Bin / Storage (col A)", s(g(c_spot))),
            ("Last Inventoried", max((d for d, t in ticks if t), default=None)),
            ("Inventory Checks", ", ".join("%s %s" % (d.strftime("%Y-%m-%d"), "Y" if t else "-") for d, t in ticks)),
            ("Flags", ""), ("Source Tab", tab), ("Source Row", r),
            ("_ticks", ticks), ("_latest", None), ("_unknown_sn", unknown_sn), ("_sold", []),
            ("_pb", part_base(part)), ("_core", serial_core(serial, part) if serial else "")])
        out.append(rec)
    latest = max(all_dates) if all_dates else None
    for rec in out:
        rec["_latest"] = latest
    return out, latest, descs

def parse_loose(loc, ws, record_headers=True):
    tab = ws.title.strip()
    if any(s(c.value).lower() == "part number" for r in range(1, 4) for c in ws[r]) and any(s(c.value).lower() == "row type" for r in range(1, 4) for c in ws[r]):
        return parse_loose_v2(loc, ws, record_headers)
    hr, H = header_map(ws, "Attachments")
    ci = lambda *names: next((H[n] for n in names if n in H), None)
    c_part, c_desc = ci("attachments"), ci("description", "description: ss buckets")
    c_qoo, c_qty = ci("qoo"), ci("qty")
    c_sales, c_cust, c_stat, c_notes = ci("salesman"), ci("customer and sale order number"), ci("sale status"), ci("notes")
    hdr_cells = list(ws[hr])
    inv_cols = [(i, header_date(hdr_cells[i].value)) for i in range(1, c_part) if header_date(hdr_cells[i].value)]
    latest = max((d for _, d in inv_cols), default=None)
    out, descs = [], {}
    family = ""
    cur_part, cur_part_row, cur_desc, cur_part_notes = "", None, "", ""
    for row in ws.iter_rows(min_row=hr + 1):
        r = row[0].row
        g = lambda i: row[i].value if i is not None and i < len(row) else None
        a, part, f = s(g(0)), s(g(c_part)), g(c_desc)
        fs = s(f)
        qty_raw = g(c_qty)
        qoo = g(c_qoo) if c_qoo is not None else None
        sales, cust, stat, notes = s(g(c_sales)), s(g(c_cust)), s(g(c_stat)), s(g(c_notes))
        if as_date(g(c_stat)):
            stat = "date: " + s(g(c_stat))
        if as_date(g(c_notes)):
            notes = "date: " + s(g(c_notes))
        ticks = [(d, ticked(g(i))) for i, d in inv_cols]
        anytick = any(t for _, t in ticks)
        if a and not part and not fs and not anytick and qty_raw in (None, ""):
            family = a                                   # model-family group header
            cur_part, cur_part_row, cur_desc, cur_part_notes = "", None, "", ""
            continue
        if not part and not fs and not anytick and qty_raw in (None, "", 0) and not (sales or cust or stat or notes):
            continue
        has_ctx = anytick or qty_raw not in (None, "") or bool(sales or cust or stat)
        serial_raw, desc_here, part_src = "", "", ""
        if part:
            p_on_row = part
            if isinstance(f, (int, float)) and not isinstance(f, bool):
                serial_raw = s(f)
            elif fs and is_serial_like(fs, part):
                serial_raw = fs
            elif fs:
                desc_here = fs
                if embedded_serial(fs):
                    serial_raw = fs
            if record_headers and family:
                LOOSE_PART_HEADERS.append((loc, tab, r, family, part, desc_here))
            if not (has_ctx or serial_raw):
                cur_part, cur_part_row, cur_desc = part, r, desc_here
                cur_part_notes = " ".join(x for x in (notes, cust, stat) if x)
                if desc_here:
                    descs.setdefault(part_norm(part), desc_here)
                continue
            if part_norm(part) != part_norm(cur_part):
                cur_part, cur_part_row, cur_part_notes = part, r, ""
                cur_desc = desc_here or descs.get(part_norm(part), "")
            if desc_here:
                descs.setdefault(part_norm(part), desc_here)
            part_src = "on row"
        else:
            if fs and not isinstance(f, (int, float)) and not is_serial_like(fs) and not embedded_serial(fs) and not has_ctx:
                m = re.match(r"^([A-Z]{1,3}\d{3,5}[A-Z]?)\b\s*(.*)$", fs, re.I)
                cur_part, cur_desc = (m.group(1).upper(), m.group(2) or fs) if m else ("", fs)
                cur_part_row, cur_part_notes = r, notes
                if m and record_headers and family:
                    LOOSE_PART_HEADERS.append((loc, tab, r, family, cur_part, cur_desc))
                continue
            p_on_row = cur_part
            if fs:
                if isinstance(f, (int, float)) or is_serial_like(fs) or embedded_serial(fs):
                    serial_raw = fs
                else:
                    desc_here = fs
            part_src = ("from header row %d" % cur_part_row) if cur_part_row else "none"
        serial = ""
        if serial_raw:
            serial = serial_raw if (is_serial_like(serial_raw) or re.fullmatch(r"\d+", serial_raw)) else embedded_serial(serial_raw)
        unknown_sn = "??" in serial_raw or bool(re.search(r"no\s*sn", " ".join([fs, cust, stat, notes]), re.I))
        alt = ""
        if re.match(r"^\s*SN[:#.]", cust, re.I):
            alt, cust = cust, ""
        if isinstance(qty_raw, (int, float)) and not isinstance(qty_raw, bool):
            q, basis = float(qty_raw), "QTY column"
        elif s(qty_raw) and re.match(r"^\s*(\d+)", s(qty_raw)):
            q, basis = float(re.match(r"^\s*(\d+)", s(qty_raw)).group(1)), "QTY text '%s'" % s(qty_raw)
        elif anytick:
            q, basis = 1.0, "Inventory tick, QTY blank"
        else:
            q, basis = 0.0, "Not counted (QTY blank, no tick)"
        rec = OrderedDict([
            ("Record ID", ""), ("Location", loc), ("Compatible Model Family", canon_group(family)),
            ("Group Header (as written)", family), ("Group Check", ""),
            ("Part #", s(p_on_row)), ("Part # Source", part_src),
            ("Description", desc_here or cur_desc or descs.get(part_norm(p_on_row), "")),
            ("Serial / ID (raw)", serial_raw), ("Serial (parsed)", serial), ("Alt Tag (SN: note)", alt),
            ("QTY (raw)", qty_raw if qty_raw not in (None, "") else None),
            ("Qty on Order (QOO)", qoo if qoo not in (None, "") else None),
            ("Qty Counted", num(q)), ("Count Basis", basis), ("Derived Status", ""), ("Available Qty", 0),
            ("WGID (RIMSS)", ""),
            ("Salesman", sales), ("Customer / SO# (raw)", cust), ("Sale Status (raw)", stat), ("Notes", notes),
            ("Part Notes (header row)", cur_part_notes), ("Bin / Storage (col A)", a),
            ("Last Inventoried", max((d for d, t in ticks if t), default=None)),
            ("Inventory Checks", ", ".join("%s %s" % (d.strftime("%Y-%m-%d"), "Y" if t else "-") for d, t in ticks)),
            ("Flags", ""), ("Source Tab", tab), ("Source Row", r),
            ("_ticks", ticks), ("_latest", latest), ("_unknown_sn", unknown_sn), ("_sold", []),
            ("_pb", part_base(p_on_row)), ("_core", serial_core(serial, p_on_row) if serial else "")])
        out.append(rec)
    return out, latest, descs

attachments, loose_latest, PART_DESC = [], {}, {}
for loc, ws in LOOSE_TABS:
    if ws is None:
        continue
    recs, latest, descs = parse_loose(loc, ws)
    attachments += recs
    loose_latest[ws.title.strip()] = latest
    for k, v in descs.items():
        PART_DESC.setdefault(k, v)

settle_counts(attachments, loose_latest)

# ---- physical-count overrides (persistent; e.g. physical_counts_2026-10-21.json). Keyed by store + serial so they survive re-syncs.
PHYS_LOG = []
def _pc_norm(x):
    k = re.sub(r"[^A-Z0-9]", "", s(x).upper())
    return (k.lstrip("0") or k) if k.isdigit() else k
for _pcf in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "physical_counts_*.json"))):
    import json as _json
    _pc = _json.load(open(_pcf))
    _pdate = dt.datetime.strptime(_pc["count_date"], "%Y-%m-%d").date()
    _by = defaultdict(list)
    for _r in attachments:
        _ks = {_pc_norm(_r["Serial (parsed)"]), _pc_norm(_r["Serial / ID (raw)"]), _pc_norm(_r["Alt Tag (SN: note)"])}
        for _v in (_r["Serial (parsed)"], _r["Serial / ID (raw)"], _r["Alt Tag (SN: note)"], _r["Notes"], _r["Description"]):
            for _tok in re.split(r"[^A-Za-z0-9-]+", s(_v)):       # 'K7426A-2522261', 'SN# 1176016'
                for _seg in _tok.split("-"):
                    if len(_pc_norm(_seg)) >= 6: _ks.add(_pc_norm(_seg))
        for _k in _ks - {""}:
            if _r not in _by[(_r["Location"], _k)]: _by[(_r["Location"], _k)].append(_r)
    for _e in _pc["entries"]:
        _hits = _by.get((_e["location"], _pc_norm(_e["serial"])), [])
        if len(_hits) != 1:
            PHYS_LOG.append((_e, "no single matching row (%d) - not applied" % len(_hits))); continue
        _r = _hits[0]
        _lf = loose_latest.get(s(_r["Source Tab"]).strip()) or loose_latest.get(_r["Source Tab"])
        if _lf and (_lf.date() if isinstance(_lf, dt.datetime) else _lf) > _pdate:
            PHYS_LOG.append((_e, "tab has a newer complete count (%s) - sheet wins" % _lf.strftime("%Y-%m-%d"))); continue
        _old = _r["Qty Counted"]
        _r["_phys"] = (_pc["count_date"], _old, _e["qty"])
        _r["Last Inventoried"] = dt.datetime.combine(_pdate, dt.time())   # Kelly 10/21: counted items last inventoried on the count date
        if _old != _e["qty"]:
            _r["Qty Counted"], _r["Count Basis"] = num(_e["qty"]), "Physical count %s (override)" % _pdate.strftime("%Y-%m-%d")
            PHYS_LOG.append((_e, "applied: %s -> %s" % (_old, _e["qty"])))
        else:
            PHYS_LOG.append((_e, "confirmed (already %s)" % _old))

mounted_blobs = []
for e in equipment:
    txt = " ".join([e["Mounted Attachments"], e["Notes"]])
    if txt.strip():
        b = re.sub(r"[()]", "-", txt.upper()).replace(":", "-")
        mounted_blobs.append((e, re.sub(r"\s+", "", b)))

def mounted_on(rec):
    core, pb = rec["_core"], rec["_pb"]
    if not core or "?" in core or len(core) < 3:
        return []
    cands = set()
    for p in {pb, part_norm(rec["Part #"]), pb + "A", pb + "B"}:
        if p:
            cands |= {p + "-" + core, p + core}
    hits = []
    for e, blob in mounted_blobs:
        found = any(re.search(re.escape(c) + r"(?![0-9])", blob) for c in cands)
        if not found and len(core) >= 6 and core.isdigit():
            found = bool(re.search(r"(?<![0-9])" + core + r"(?![0-9])", blob))
        if found:
            hits.append(e)
    return hits

def sold_hits_attachment(rec):
    core, pb = rec["_core"], rec["_pb"]
    if not core or "?" in core:
        return []
    keys = {pb + "-" + core, part_norm(rec["Part #"]) + "-" + core}
    return [sr for sr in sold_rows if (len(core) >= 6 and core in sr["toks"]) or (keys & sr["toks"])]

def attach_status(rec):
    core = " | ".join([rec["Salesman"], rec["Customer / SO# (raw)"], rec["Sale Status (raw)"], rec["Notes"]])
    latest_tick = any(t for d, t in rec["_ticks"] if rec["_latest"] and d >= rec["_latest"])
    if SOLD_RX.search(core) and not re.search(r"lost sale", core, re.I):
        return "Sold"
    if PEND_RX.search(core):
        return "Pending / committed"
    if MOUNT_RX.search(core):
        return "Mounted / installed on machine"
    if xfer_out(core, rec["Location"]):
        return "Transfer out noted (verify)"
    if MISS_RX.search(core) and not latest_tick:
        return "Missing (per notes)"
    if rec["Salesman"] and rec["Customer / SO# (raw)"]:
        return "Customer assigned (status blank)"
    return "Available"

for rec in attachments:
    rec["Derived Status"] = attach_status(rec)
    rec["Available Qty"] = rec["Qty Counted"] if rec["Derived Status"] == "Available" else 0
    pk, gk = part_kind(rec["_pb"]), group_kind(rec["Group Header (as written)"])
    if pk and gk and pk not in gk and not (pk == "excavator" and gk & {"wheel loader"}):
        rec["Group Check"] = "Doubtful: %s part under '%s' header" % (pk, rec["Group Header (as written)"])

# a long block of mis-grouped rows: treat everything from the block's first doubtful row to the end of
# that group as doubtful (catches misc/numeric part #s mixed into the block, e.g. Sandy loose rows 526+)
by_grp = defaultdict(list)
for rec in attachments:
    by_grp[(rec["Source Tab"], rec["Group Header (as written)"])].append(rec)
BLOCK_RANGES = {}
for key, rs in by_grp.items():
    rs.sort(key=lambda r: r["Source Row"])
    idx = [i for i, r in enumerate(rs) if r["Group Check"]]
    if len(idx) >= 20:
        tail = rs[idx[0]:]
        if len(idx) >= 0.6 * len(tail):
            BLOCK_RANGES[key] = (tail[0]["Source Row"], tail[-1]["Source Row"])
            for r in tail:
                if not r["Group Check"]:
                    r["Group Check"] = "Doubtful: inside a block of mis-grouped rows under '%s' (rows %d-%d)" % (key[1], tail[0]["Source Row"], tail[-1]["Source Row"])

# group-header gaps: runs of doubtful rows on the same tab
runs = defaultdict(list)
for rec in attachments:
    if rec["Group Check"].startswith("Doubtful"):
        runs[(rec["Source Tab"], rec["Group Header (as written)"])].append(rec)
for (tab, grp_name), rs in runs.items():
    rows_ = [r["Source Row"] for r in rs]
    issue("Medium", "Attachments under the wrong group header (header likely missing)", rs[0]["Location"], grp_name, "",
          "%d attachment row(s) between rows %d and %d sit under the '%s' header but look like other equipment's parts (e.g. %s). "
          "They are NOT used for compatibility." % (len(rs), min(rows_), max(rows_), grp_name,
          ", ".join(dict.fromkeys("%s %s" % (r["Part #"], r["Description"][:25]) for r in rs[:40]))[:220]),
          "Add the right model-family header rows (e.g. 'Tractor B, BX, L, LX Series', 'RTV') above these parts.",
          "%s rows %d-%d" % (tab, min(rows_), max(rows_)))

by_key = defaultdict(list)
for rec in attachments:
    if rec["_core"] and "?" not in rec["_core"]:
        by_key[(rec["_pb"], rec["_core"])].append(rec)
for (pb, core), recs in by_key.items():
    if len(recs) > 1 and not any(norm(r["Serial (parsed)"]) in _KEEP_BOTH for r in recs):
        refs = "; ".join("%s!R%d" % (r["Source Tab"], r["Source Row"]) for r in recs)
        issue("Medium", "Duplicate serial (attachments)", "/".join(sorted({r["Location"] for r in recs})), pb,
              recs[0]["Serial (parsed)"], "Same part/serial listed %d times (counted qty total %s)." % (len(recs), num(sum(r["Qty Counted"] for r in recs))),
              "Keep one row per physical attachment.", refs)
        for r in recs:
            r["Flags"] += "DUP-SERIAL, "

# ---- Kelly 10/22 3:56 PM (rimss_decisions mounted_not_loose): loose row is really on a machine -> not counted loose
MNL_LOG = []
for _m in RDEC.get("mounted_not_loose", []):
    for rec in attachments:
        if rec["Location"] == _m["location"] and norm(rec["Serial (parsed)"]) == norm(_m["serial"]) and norm(rec["Part #"]).startswith(norm(_m["part"])):
            MNL_LOG.append((rec["Record ID"] if "Record ID" in rec else "", rec["Qty Counted"]))
            rec["Qty Counted"] = 0; rec["Available Qty"] = 0; rec["Derived Status"] = "Mounted / installed on machine"
            rec["_mnl"] = True; rec["Count Basis"] = "Not counted loose: on %s %s (Kelly 10/22)" % (_m["machine"], _m["machine_serial"])
            _n = "On %s %s per Kelly 10/22 - not counted loose" % (_m["machine"], _m["machine_serial"])
            if _n not in s(rec["Notes"]): rec["Notes"] = ((rec["Notes"] + " | ") if rec["Notes"] else "") + _n
print("mounted_not_loose applied:", MNL_LOG)
for rec in attachments:
    ref = "%s!R%d" % (rec["Source Tab"], rec["Source Row"])
    loc, flags, latest = rec["Location"], [], rec["_latest"]
    if rec["Derived Status"] == "Sold":
        rec["_sold"].append(("Marked sold on the loose tab (%s)" % " / ".join(x for x in (rec["Customer / SO# (raw)"], rec["Sale Status (raw)"], rec["Notes"]) if x)[:80], None, ""))
    if rec["Derived Status"] == "Sold" and rec["Qty Counted"]:
        flags.append("SOLD-ON-HAND")
        issue("Medium", "Sold attachment still counted on hand", loc, rec["Part #"], rec["Serial (parsed)"],
              "Marked sold (%s) but QTY/tick still counts it." % " / ".join(x for x in (rec["Salesman"], rec["Customer / SO# (raw)"], rec["Sale Status (raw)"], rec["Notes"]) if x),
              "If it has been delivered, move it to the Sold Sheet.", ref)
    hits = mounted_on(rec)
    for e in hits:
        if e["_sold"]:
            rec["_sold"].append(("Listed as mounted on %s %s, which is sold (%s!R%d)" % (e["Model"], e["Serial #"], e["Source Tab"], e["Source Row"]),
                                 e["_sold"][0][1], e["_sold"][0][2]))
            break
    if hits and rec["Qty Counted"]:
        flags.append("ALSO-MOUNTED")
        e = hits[0]
        issue("Medium", "Loose attachment also listed as mounted", loc, rec["Part #"], rec["Serial (parsed)"],
              "Counted as loose here, but also appears in the mounted attachments of %s %s (%s)%s." % (
                  e["Model"], e["Serial #"], e["Location"], " - row already notes it's on a machine" if rec["Derived Status"].startswith("Mounted") else ""),
              "Decide whether it's on the machine or on the shelf; remove the loose count if mounted.",
              ref + "; %s!R%d" % (e["Source Tab"], e["Source Row"]))
    sh = sold_hits_attachment(rec)
    if sh:
        flags.append("ON-SOLD-SHEET")
        x = sh[0]
        first = [norm(v) for v in x["text"].split(" | ")[:2]]
        standalone = any(f.startswith(rec["_pb"]) or (rec["_core"] and f == rec["_core"]) for f in first if f)
        rec["_sold"].append(("Sold on its own (Sold Sheet)" if standalone else "Serial listed with a sold machine on the Sold Sheet",
                             [x["row"]], x["text"]))
    if sh and rec["Qty Counted"]:
        x = sh[0]
        first = [norm(v) for v in x["text"].split(" | ")[:2]]
        standalone = any(f.startswith(rec["_pb"]) or (rec["_core"] and f == rec["_core"]) for f in first if f)
        if standalone:
            issue("High", "Attachment sold on its own but still counted on hand", loc, rec["Part #"], rec["Serial (parsed)"],
                  "Sold Sheet row %d lists this attachment: %s" % (x["row"], x["text"][:160]),
                  "Confirm it was sold/delivered; remove from on-hand if so.", ref + "; %s!R%d" % (SOLD_TAB, x["row"]))
        else:
            issue("Medium", "Attachment serial listed on a sold machine", loc, rec["Part #"], rec["Serial (parsed)"],
                  "Counted loose here, but Sold Sheet row %d lists it with a sold machine: %s" % (x["row"], x["text"][:160]),
                  "Check whether it went out with that machine (then remove it here) or was swapped off before delivery.",
                  ref + "; %s!R%d" % (SOLD_TAB, x["row"]))
    if rec["Qty Counted"] and (not rec["Serial (parsed)"] or rec["_unknown_sn"]):
        flags.append("NO-SERIAL")
    if not rec["Part #"]:
        flags.append("NO-PART#")
        issue("Medium", "Attachment row without part #", loc, "", rec["Serial / ID (raw)"],
              "Row '%s' has no part number on the row or in a header above it." % (rec["Serial / ID (raw)"] or rec["Description"]),
              "Add the part number.", ref)
    mpre = re.match(r"^((?:K|AP-|[A-Z]{1,3})\d{3,5}[A-Z]?)-", norm(rec["Serial / ID (raw)"]))
    if mpre and rec["_pb"] and part_base(mpre.group(1)) != rec["_pb"] and not mpre.group(1).startswith(rec["_pb"]) \
            and not rec["_pb"].startswith(part_base(mpre.group(1))):
        flags.append("PART-MISMATCH")
        issue("Low", "ID starts with a different part number", loc, rec["Part #"], rec["Serial / ID (raw)"],
              "Row is counted as part %s but its ID starts with %s (typo, or row under the wrong part)." % (rec["Part #"], mpre.group(1)),
              "Check the part plate and fix the part # or the ID.", ref)
    if rec["Qty Counted"] == 0 and rec["Count Basis"].startswith("Not counted") and rec["Derived Status"] == "Available":
        flags.append("UNCONFIRMED")
    if latest and rec["Qty Counted"] and not any(t for d, t in rec["_ticks"] if d >= latest):
        flags.append("NOT-IN-LAST-COUNT")
    if latest and MISS_RX.search(rec["Notes"] + " " + rec["Customer / SO# (raw)"]) and any(t for d, t in rec["_ticks"] if d >= latest):
        issue("Low", "Note says missing but ticked in latest count", loc, rec["Part #"], rec["Serial (parsed)"],
              "Notes: '%s' but it was ticked on %s." % (rec["Notes"] or rec["Customer / SO# (raw)"], latest.strftime("%Y-%m-%d")),
              "Clear the old note if the item was found.", ref)
    rec["Flags"] = (rec["Flags"] + ", ".join(flags)).strip(", ")

grp = defaultdict(list)
for rec in attachments:
    f = rec["Flags"]
    if "NO-SERIAL" in f:
        grp[("Low", "Counted attachment without a usable serial", rec["Location"], rec["_pb"] or "(none)")].append(rec)
    if "UNCONFIRMED" in f:
        grp[("Low", "Listed attachment not counted (no QTY, no tick)", rec["Location"], rec["_pb"] or "(none)")].append(rec)
    if "NOT-IN-LAST-COUNT" in f:
        grp[("Low", "Attachment not ticked in latest count", rec["Location"], rec["_pb"] or "(none)")].append(rec)
GTXT = {"Counted attachment without a usable serial": ("{n} counted row(s) with blank or '????' serial. IDs: {ids}", "Record serials when next counted."),
        "Listed attachment not counted (no QTY, no tick)": ("{n} row(s) have no QTY and no tick, so they're left out of counts (may be mounted, sold, or gone). IDs: {ids}",
                                                            "Confirm and either set QTY or move the row off the on-hand tab."),
        "Attachment not ticked in latest count": ("{n} counted row(s) not ticked in the tab's latest complete count ({d}). IDs: {ids}", "Physically verify.")}
for (sev, typ, loc, part), recs in sorted(grp.items(), key=lambda kv: (kv[0][1], kv[0][2], kv[0][3])):
    ids = ", ".join(r["Serial / ID (raw)"] for r in recs if r["Serial / ID (raw)"])[:150] or "-"
    d = (recs[0]["_latest"].strftime("%Y-%m-%d") if recs[0]["_latest"] else "?") + partial_note(recs[0]["Source Tab"])
    issue(sev, typ, loc, part, "", GTXT[typ][0].format(n=len(recs), ids=ids, d=d), GTXT[typ][1],
          "%s rows %s" % (recs[0]["Source Tab"], ", ".join(str(r["Source Row"]) for r in recs)))

# ---------------------------------------------------------------- recency / stale tab
for tab, latest in list(tab_latest_count.items()) + list(loose_latest.items()):
    if latest is None:
        issue("Medium", "Tab has no inventory-count columns", "", "", "", "Couldn't find dated inventory columns on '%s'." % tab,
              "Add dated count columns.", tab)
    elif (TODAY - latest).days > STALE_DAYS:
        issue("Medium", "Tab not inventoried recently", loc_of(tab.split()[0]) or ("St. George" if "george" in tab.lower() else ""), "", "",
              "Latest complete count on '%s' is %s (%d days ago)%s." % (tab, latest.strftime("%Y-%m-%d"), (TODAY - latest).days, partial_note(tab)),
              "Finish / do a fresh count at this location.", tab)
    elif COUNT_INFO.get(tab, {}).get("partial"):
        issue("Low", "Latest count looks partial", loc_of(tab.split()[0]) or ("St. George" if "george" in tab.lower() else ""), "", "",
              "Latest complete count on '%s' is %s%s. The partial column is not used for 'not ticked' checks." % (tab, latest.strftime("%Y-%m-%d"), partial_note(tab)),
              "Finish the count, then re-run the tracker.", tab)

old_summary = {}
if OLD_STG is not None:
    old_recs, old_latest, _ = parse_loose("St. George", OLD_STG, record_headers=False)
    cur_stg = [r for r in attachments if r["Location"] == "St. George"]
    cur_keys = {(r["_pb"], r["_core"]) for r in cur_stg if r["_core"]}
    cur_cores = {r["_core"] for r in cur_stg if r["_core"]}
    old_keyed = [r for r in old_recs if r["_core"]]
    in_both = [r for r in old_keyed if (r["_pb"], r["_core"]) in cur_keys or r["_core"] in cur_cores]
    only_old = [r for r in old_keyed if r not in in_both]
    old_dates = sorted({d for r in old_recs for d, _ in r["_ticks"]})
    cur_dates = sorted({d for r in cur_stg for d, _ in r["_ticks"]})
    stale = bool(old_dates and cur_dates and max(old_dates) < min(cur_dates))
    old_summary = dict(tab=OLD_STG.title.strip(), dates=old_dates, cur_dates=cur_dates, rows=len(old_recs),
                       ser=len(old_keyed), both=len(in_both), only=len(only_old), stale=stale,
                       only_examples=["%s %s (R%d)" % (r["Part #"], r["Serial / ID (raw)"], r["Source Row"]) for r in only_old])
    issue("Medium" if stale else "Low", "Stale duplicate tab", "St. George", "", "",
          "'%s' count dates: %s; current St. George loose tab: %s. %d of %d rows with serials also appear on the current tab; %d appear only on the old tab (e.g. %s). %s"
          % (old_summary["tab"], ", ".join(d.strftime("%Y-%m-%d") for d in old_dates),
             ", ".join(d.strftime("%Y-%m-%d") for d in cur_dates), len(in_both), len(old_keyed), len(only_old),
             "; ".join(old_summary["only_examples"][:6]),
             "It's an older snapshot and is NOT used for on-hand counts." if stale else "Couldn't confirm it's older; please check it."),
          "Archive or hide the old tab after checking the 'only on old tab' items.", old_summary["tab"])

for (tab, co), raw in sorted(BADCELLS.items()):
    rown = int(re.sub(r"[A-Z]+", "", co))
    ctx = " | ".join(s(c.value) for c in SHEETS[tab][rown] if c.value not in (None, "", False, True, "#VALUE!"))[:140]
    issue("Medium", "Bad date value", "", "", "",
          "Cell %s is formatted as a date but holds %s, which is outside Excel's date range (shows as #VALUE!). Row: %s" % (co, raw, ctx),
          "Re-enter the intended date.", "%s!%s" % (tab, co))

# ---------------------------------------------------------------- used / trade-ins
used_rows = []
ws_used = find_sheet("used", "equipment")
if ws_used is not None:
    section, H = "", None
    for row in ws_used.iter_rows():
        v = [c.value for c in row]
        a = s(v[0]) if v else ""
        nonempty = [x for x in v if x not in (None, "")]
        if not nonempty:
            continue
        if len(nonempty) == 1 and a and a.upper() == a:
            section, H = a, None; continue
        if a.lower().startswith("make"):
            H = [s(x) for x in v]; continue
        if H is None:
            continue
        g = lambda i: v[i] if i < len(v) else None
        used_rows.append(OrderedDict([
            ("Record ID", ""), ("Section", section.title()), ("Make", s(g(0))), ("Model", s(g(1))), ("Serial #", s(g(2))),
            ("Year", s(g(3))), ("Hours (raw)", s(g(4))), ("Price", g(5)), ("Bottom $", g(6)),
            ("Sold / Listing (col H)", s(g(7))), ("Rep / Listing Status (col I)", s(g(8))), ("Owner / Notes (col J)", s(g(9))),
            ("WGID (RIMSS)", ""), ("Stock # (RIMSS)", ""), ("RIMSS Location", ""), ("RIMSS Cost", None),
            ("Flags", ""), ("Source Tab", ws_used.title.strip()), ("Source Row", row[0].row)]))
# ---- RIMSS model rule (Kelly 10/22/2026): when a tracker serial matches a RIMSS serial, RIMSS's model and serial spelling are correct.
# Reads rimss_models_*.json (made by rimss_models.py from the RIMSS Wholegood Count export). Serial match normalized like rimss_compare_v3:
# upper case, non-alphanumerics dropped, leading zeros dropped on all-digit IDs; then (only if no exact hit) RIMSS store / rental tag or variant letter dropped.
# Not applied (listed as questions on Issues): serial on 2+ RIMSS records with different models, serial on 2+ tracker rows, a machine whose RIMSS
# model is a different machine category, an attachment whose RIMSS model is a same-length near-miss (<=2 characters) of ours found nowhere else.
def _rn(x):
    k = re.sub(r"[^A-Z0-9]", "", s(x).upper())
    return (k.lstrip("0") or k) if k.isdigit() else k
def _ralt(raw):
    out_, k = set(), _rn(raw)
    k2 = re.sub(r"(RENTAL|RETNAL|STG|SPR|SP|SG)$", "", k)
    if k2 != k: out_.add(k2)
    m_ = re.match(r"^([A-Z]{1,2}\d{4})[A-Z](\d.*)$", k2)
    if m_: out_.add(m_.group(1) + m_.group(2))
    return {x for x in out_ if len(x) >= 6}
def _ham(a, b): return sum(x != y for x, y in zip(a, b)) + abs(len(a) - len(b))
RIMSS_MODEL_LOG, RIMSS_MODEL_Q, RIMSS_SERIAL_LOG, RIMSS_LOC_LOG = [], [], [], []
_rmf = sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "rimss_models_*.json")))
if _rmf:
    import json as _json
    _RM = _json.load(open(_rmf[-1]))["entries"]
    _rx, _ra = defaultdict(list), defaultdict(list)
    for _e in _RM:
        if _rn(_e["serial"]): _rx[_rn(_e["serial"])].append(_e)
        for _k in _ralt(_e["serial"]): _ra[_k].append(_e)
    _units = [("Equipment", e, "Model", ["Serial #"]) for e in equipment] + [("Used", u, "Model", ["Serial #"]) for u in used_rows] + \
             [("Attachments", a, "Part #", ["Serial (parsed)", "Serial / ID (raw)"]) for a in attachments if s(a["Serial (parsed)"]) or s(a["Serial / ID (raw)"])]
    _PHYS_E = [pe for _pcf in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "physical_counts_*.json"))) for pe in (lambda d: d.get("entries", d) if isinstance(d, dict) else d)(_json.load(open(_pcf))) if isinstance(pe, dict) and pe.get("part")]
    _known_parts = {_rn(part_norm(a["Part #"])) for a in attachments}
    def _hits(rec, sf):
        ks = {_rn(rec[f]) for f in sf} - {""}
        h = [e_ for k in ks for e_ in _rx.get(k, [])]
        if not h: h = [e_ for k in ks for e_ in _ra.get(k, [])]
        return list({e_["wgid"]: e_ for e_ in h}.values())
    _by_ser = defaultdict(list)
    _found = []
    for t_, rec, mf, sf in _units:
        h = _hits(rec, sf)
        if h:
            _found.append((t_, rec, mf, sf, h))
            for e_ in h: _by_ser[(t_ == "Attachments", _rn(e_["serial"]))].append(rec)
    for t_, rec, mf, sf, h in _found:
        cur = s(rec[mf]); ser = s(rec[sf[0]]) or s(rec[sf[-1]]); loc = rec.get("Location") or ""
        ref = "%s!R%s" % (rec["Source Tab"], rec["Source Row"])
        models = sorted({e_["model"] for e_ in h})
        att = t_ == "Attachments"
        same = (lambda m_: _rn(part_norm(m_)) == _rn(part_norm(cur))) if att else (lambda m_: _rn(m_) == _rn(cur))
        def ask(why):
            RIMSS_MODEL_Q.append((t_, loc, ser, cur, ", ".join(models), why))
            issue("Medium", "RIMSS model not applied - Kelly to decide", loc, cur, ser,
                  "Serial matches RIMSS %s (model %s). Not changed: %s" % (", ".join("WGID %s" % e_["wgid"] for e_ in h), " / ".join(models), why),
                  "Tell us which model is right (or fix RIMSS / the sheet).", ref)
        _sk = {_rn(rec[f]) for f in sf} | {_rn(e_["serial"]) for e_ in h}
        _dec = lambda key: next((v for k, v in RDEC.get(key, {}).items() if _rn(k) in _sk), None) if isinstance(RDEC.get(key), dict) else None
        if len(models) > 1:
            if any(_rn(k) in _sk for k in RDEC.get("multi_record_ok", [])) or all(same(m_) for m_ in models):
                h = [e_ for e_ in h if same(e_["model"])][:1]
                if not h: continue
            else:
                ask("the serial is on %d RIMSS records with different models" % len(h)); continue
        e_ = h[0]; new = e_["model"]
        _km = _dec("keep_model") or _dec("model_alias")
        if _km:
            new = _km["model"]
            if s(new) != s(e_["model"]):
                issue("Low", "RIMSS model not used as written (Kelly 10/22)", loc, new, e_["serial"],
                      "RIMSS WGID %s says model %s; using %s: %s." % (e_["wgid"], e_["model"], new, _km["why"]), "None (or fix RIMSS).", ref)
        if att and not same(new) and s(cur):
            # Kelly 2026-12-08: RIMSS model matching never rewrites an attachment's part number; the sheet's Part Number stays as written.
            issue("Low", "RIMSS model differs from sheet part number (part number kept)", loc, cur, e_["serial"],
                  "Serial matches RIMSS WGID %s, model %s. Sheet part number %s is kept as written." % (e_["wgid"], new, cur),
                  "Check the part number against RIMSS; fix whichever is wrong.", ref)
            new = cur
        if not same(new) and att:
            _pc = [pe for pe in _PHYS_E if pe["location"] == loc and _rn(pe["serial"]) in {_rn(rec[f]) for f in sf}]
            if _pc and _rn(part_norm(_pc[0]["part"])) != _rn(part_norm(new)):
                rec["_count_move"] = (_pc[0]["part"], new, num(_pc[0].get("qty", 1) or 1))
        orig = rec.setdefault("_rimss_orig", {})
        if not same(new):
            orig.setdefault(mf, rec[mf]); rec[mf] = new
            if t_ == "Equipment":
                orig.setdefault("Model Family", rec["Model Family"]); orig.setdefault("Category", rec["Category"])
                rec["Model Family"] = fam_of_token(new); rec["Category"] = category(new, rec["Model Family"])
            if att:
                rec["_pb"] = part_base(new)
            rec["Flags"] = (s(rec.get("Flags")) + ", MODEL-FROM-RIMSS (sheet: %s)" % cur).strip(", ")
            RIMSS_MODEL_LOG.append((t_, loc, ser, cur, new, e_["wgid"]))
            issue("Low", "Model set from RIMSS (Wholegoods said %s)" % cur, loc, new, e_["serial"],
                  "Serial matches RIMSS WGID %s, model %s. Tracker shows %s (Kelly 10/22: RIMSS model is correct)." % (e_["wgid"], new, new),
                  "Correct the Model cell on the sheet to %s (the build keeps applying RIMSS until then)." % new, ref)
        for f in sf:
            if s(rec[f]) and s(rec[f]) != e_["serial"] and _rn(rec[f]) in ({_rn(e_["serial"])} | _ralt(e_["serial"])):
                orig.setdefault(f, rec[f]); RIMSS_SERIAL_LOG.append((t_, loc, s(rec[f]), e_["serial"])); rec[f] = e_["serial"]
        _nl = {"Sandy K LLC/Sandy": "Sandy", "Sandy K LLC/Springville": "Springville", "Sandy K LLC/St George": "St. George"}.get(e_["location"])
        if _nl and t_ != "Used" and rec.get("Location") and rec["Location"] != _nl and not _dec("keep_both_rows") and not _dec("__none__"):
            RIMSS_LOC_LOG.append((t_, rec["Location"], _nl, s(rec[mf]), e_["serial"]))     # info only (Kelly 10/22 1:42 PM: don't move anything)
            issue("Low", "Location differs from RIMSS (info only)", rec["Location"], s(rec[mf]), e_["serial"],
                  "Tracker has this unit at %s (%s tab); RIMSS WGID %s has it at %s. Not moved - the tracker keeps its own store." % (rec["Location"], rec["Source Tab"], e_["wgid"], _nl),
                  "None required; fix RIMSS or the sheet if one is wrong.", ref)
        if att and "Serial (parsed)" in orig:
            rec["_core"] = serial_core(rec["Serial (parsed)"], rec["Part #"])
print("RIMSS model rule: %d model changes, %d serial spellings, %d questions" % (len(RIMSS_MODEL_LOG), len(RIMSS_SERIAL_LOG), len(RIMSS_MODEL_Q)))
for x in RIMSS_MODEL_LOG: print("  model:", x)
for x in RIMSS_SERIAL_LOG: print("  serial:", x)
for x in RIMSS_MODEL_Q: print("  question:", x)
for x in RIMSS_LOC_LOG: print("  location:", x)

for u in used_rows:
    p = paid_match(u["Serial #"], u["Model"])
    if p:
        p["used"] = True
        u["WGID (RIMSS)"], u["Stock # (RIMSS)"], u["RIMSS Location"], u["RIMSS Cost"] = p["wgid"], p["stock"], p["loc"], p["cost"]
    if "?" in u["Serial #"] or not u["Serial #"] or "?" in u["Model"]:
        u["Flags"] = "MISSING-DETAILS"
        issue("Low", "Used/consignment unit missing details", "", u["Model"], u["Serial #"],
              "Row has '???' or blank model/serial/year.", "Fill in the unit details.", "%s!R%d" % (u["Source Tab"], u["Source Row"]))
    strong, weak = sold_hits_equipment(u["Serial #"], u["Model"])
    _uok = norm(u["Serial #"]) in {norm(k) for k in RDEC.get("used_on_hand_ok", {})}
    if (strong or weak) and not _uok and not u["Sold / Listing (col H)"].upper().startswith("SOLD"):
        x = (strong or weak)[0]
        u["Flags"] = (u["Flags"] + ", SOLD-SHEET?").strip(", ")
        issue("Medium", "Used unit possibly on Sold Sheet", "", u["Model"], u["Serial #"],
              "Serial matches Sold Sheet row %d: %s" % (x["row"], x["text"][:140]), "Confirm and mark SOLD if it's gone.",
              "%s!R%d; %s!R%d" % (u["Source Tab"], u["Source Row"], SOLD_TAB, x["row"]))

def rimss_attachment_hits(p):
    ids = {x for x in (norm(p["serial"]), norm(p["stock"])) if len(x) >= 4}
    mpb = part_base(p["model"])[:4]
    hits = []
    for a in attachments:
        cands = {norm(a["Serial (parsed)"]), a["_core"]}
        if ids & cands and (not mpb or a["_pb"][:4] == mpb or not a["_pb"]):
            hits.append(a)
    return hits

def rimss_mounted_hits(p):
    ids = {x for x in (norm(p["serial"]), norm(p["stock"])) if len(x) >= 4}
    mp = part_norm(p["model"]).replace("-", "")[:5]
    out_ = []
    for e, blob in mounted_blobs:
        b = blob.replace("-", "")
        txt = " | ".join([e["Mounted Attachments"], e["Notes"]]).upper()
        if mp and mp in b and any(re.search(r"(?<![0-9A-Z])" + re.escape(i) + r"(?![0-9A-Z])", txt.replace("-", " ")) for i in ids):
            out_.append(e)
    return out_

for p in paid:
    if p["used"]:
        continue
    rl = loc_of(p["loc"].split("/")[-1]) or ""
    ref = "%s!R%d" % (p["tab"], p["row"])
    ah = rimss_attachment_hits(p)
    if ah:
        a = ah[0]
        a["WGID (RIMSS)"] = p["wgid"]
        p["used"] = True
        if rl and rl != a["Location"]:
            issue("Medium", "RIMSS location differs", a["Location"], a["Part #"], a["Serial (parsed)"],
                  "Loose attachment on the %s tab; RIMSS paid-inventory report shows '%s' (WGID %s)." % (a["Location"], p["loc"], p["wgid"]),
                  "Confirm where it physically is and correct RIMSS or the tab.", "%s!R%d; %s" % (a["Source Tab"], a["Source Row"], ref))
        continue
    mh = rimss_mounted_hits(p)
    if mh:
        e = mh[0]
        p["used"] = True
        issue("Low", "RIMSS paid attachment tracked only as mounted text", e["Location"], p["model"], p["serial"],
              "RIMSS WGID %s (%s, %s) appears only in the mounted-attachments text of %s %s (%s)%s." % (
                  p["wgid"], p["loc"], p["status"], e["Model"], e["Serial #"], e["Location"],
                  "; RIMSS location differs" if rl and rl != e["Location"] else ""),
              "OK if it's sold as a package; otherwise list it on the loose tab.", "%s; %s!R%d" % (ref, e["Source Tab"], e["Source Row"]))
        continue
    sh_ = [sr for sr in sold_rows if {norm(p["serial"]), norm(p["stock"])} & sr["toks"] and len(norm(p["stock"])) >= 4]
    extra = (" It does appear on Sold Sheet row %d: %s" % (sh_[0]["row"], sh_[0]["text"][:120])) if sh_ else ""
    issue("Medium", "RIMSS paid unit not found on any tab", rl, p["model"], p["serial"],
          "RIMSS paid-inventory report (WGID %s, stock %s, %s, status %s) has no matching row on the equipment, loose-attachment or used tabs.%s" % (
              p["wgid"], p["stock"], p["loc"], p["status"], extra),
          "Find the unit, or update RIMSS if it was sold/transferred.", ref + ("; %s!R%d" % (SOLD_TAB, sh_[0]["row"]) if sh_ else ""))

# ---------------------------------------------------------------- on order
on_order = []
OO_COLS = ("Record ID", "Vendor", "Type", "Derived Status", "Counts as On Order", "Flags", "Delivery Date", "Delivery Date Source", "Location",
           "Item Class", "Model Family", "Part # / Model", "Description", "Qty", "SO Date", "SO #", "Order Line #", "Dealer PO#",
           "Order Type / Reason", "Order Status (raw)", "Ship-To Dealer # (raw)", "Salesperson", "Customer", "For Machine / Notes",
           "Service Notes", "Status Notes (raw)", "Row Colour -> Key", "Shipment Date (raw)", "Delivery Qty (raw)", "BOL # (raw)",
           "Create Date (raw)", "First Date (raw)", "Mat Available - Group (raw)", "Mat Available - Line (raw)", "Plant (raw)",
           "Bill Material (raw)", "Serial (raw)", "Other Columns (raw)", "Possible Arrival Match", "Source File", "Source Tab", "Source Row")
def oo(**kw):
    base = OrderedDict([(k, None) for k in OO_COLS])
    base["Counts as On Order"] = "Yes"
    base["Flags"] = ""
    base["Source File"] = os.path.basename(SRC)
    base.update(kw)
    on_order.append(base)

ws_owe = find_sheet("we owe")
KEYMAP = {}
if ws_owe is not None:
    for row in ws_owe.iter_rows():
        a = s(row[0].value)
        if a.lower() in ("black", "yellow", "blue", "green") and len(row) > 1:
            fl = row[0].fill
            rgb = fl.fgColor.rgb if fl is not None and fl.fill_type else None
            KEYMAP[rgb if isinstance(rgb, str) else "none"] = "%s = %s" % (a, s(row[1].value))
    hr, H = header_map(ws_owe, "Attachments")
    section = "Wholegood with we-owe attachment"
    for row in ws_owe.iter_rows(min_row=hr + 1):
        v = [c.value for c in row] + [None] * 10
        a = s(v[0])
        if a.lower() == "key":
            break
        nonempty = [x for x in v[:9] if x not in (None, "", 0)]
        if not nonempty:
            continue
        if len(nonempty) == 1 and a:
            section = a.strip().rstrip(".")
            continue
        fl = row[0].fill
        rgb = fl.fgColor.rgb if fl is not None and fl.fill_type else None
        rgb = rgb if isinstance(rgb, str) else None
        colour = KEYMAP.get(rgb) or ("no fill colour (white)" if rgb in (None, "FFFFFFFF", "00000000") else rgb)
        stat = s(v[8])
        ds = ("Installed (per status notes)" if re.search(r"install", stat, re.I) else
              "Arrived (per status notes)" if re.search(r"arrived", stat, re.I) else
              "Ordered" if re.search(r"order", stat, re.I) else "No status note")
        oo(Type=section, **{"Part # / Model": a, "Description": s(v[1]), "SO Date": as_date(v[2]) or (s(v[2]) or None),
                            "SO #": s(v[3]), "Salesperson": s(v[4]), "Customer": s(v[5]), "For Machine / Notes": s(v[6]),
                            "Service Notes": s(v[7]), "Status Notes (raw)": stat, "Row Colour -> Key": colour,
                            "Derived Status": ds, "Qty": 1, "Location": "", "Item Class": "Attachment (owed with a sold wholegood)" if section.lower().startswith("wholegood") else "Attachment",
                            "Source Tab": ws_owe.title.strip(), "Source Row": row[0].row})
        if ds.startswith("Installed"):
            issue("Low", "We Owe line looks complete", "", a, "",
                  "Status notes say '%s' but the line is still on We Owe with no colour code." % stat,
                  "Per the sheet's key, colour it / move it to the Sold Sheet once invoiced.", "%s!R%d" % (ws_owe.title.strip(), row[0].row))
for rec in attachments:
    if rec["Qty on Order (QOO)"] not in (None, "", 0, False):
        oo(Type="Quantity on Order (QOO) on loose-attachment tab", **{"Part # / Model": rec["Part #"], "Description": rec["Description"],
           "Derived Status": "On order: QOO = %s" % s(rec["Qty on Order (QOO)"]), "Qty": rec["Qty on Order (QOO)"], "Location": rec["Location"],
           "Item Class": "Attachment", "Model Family": rec["Compatible Model Family"],
           "Source Tab": rec["Source Tab"], "Source Row": rec["Source Row"]})
for e in equipment:
    t = " | ".join(x for x in [e["Salesman"], e["Customer / SO# (raw)"], e["Sale Status (raw)"], e["Notes"], e["Mounted Attachments"]] if x)
    if re.search(r"ON ORDER|NEEDS? TO (BE )?ORDER", t, re.I):
        oo(Type="Noted on equipment row", **{"Part # / Model": e["Model"], "Description": t, "For Machine / Notes": "%s %s" % (e["Model"], e["Serial #"]),
           "Derived Status": "On order per note", "Location": e["Location"], "Source Tab": e["Source Tab"], "Source Row": e["Source Row"]})
ws = find_sheet("transfer", "request")
if ws is not None:
    for row in ws.iter_rows(min_row=2):
        v = [c.value for c in row] + [None] * 12
        if not any(x not in (None, "") for x in v[:11]):
            continue
        status = s(v[10])
        if status.lower() == "delivered":
            continue
        items = " ; ".join(s(x) for x in v[2:5] if s(x) and s(x).lower() != "na")
        want = ", ".join(s(x) for x in v[5:8] if x)
        oo(Type="Transfer request (not marked Delivered)", **{"Part # / Model": items[:60], "Description": items, "SO Date": as_date(v[0]),
           "Salesperson": s(v[1]), "For Machine / Notes": ("Wanted by: " + want) if want else "", "Status Notes (raw)": status or s(v[8]),
           "Derived Status": "Open? (no 'Delivered' mark)", "Source Tab": ws.title.strip(), "Source Row": row[0].row})
ws = find_sheet("order", "request")
if ws is not None:
    for row in ws.iter_rows(min_row=2):
        v = [c.value for c in row] + [None] * 6
        if not any(x not in (None, "") for x in v[:6]):
            continue
        oo(Type="Attachment WG order request", **{"Part # / Model": s(v[2]), "SO Date": as_date(v[0]), "SO #": s(v[3]),
           "Salesperson": s(v[1]), "Customer": s(v[4]),
           "Derived Status": "Looks like a test entry" if "test" in (s(v[3]) + s(v[4])).lower() else "Requested",
           "Source Tab": ws.title.strip(), "Source Row": row[0].row})

# ---------------------------------------------------------------- sold units still listed -> own tab
ALL_EQUIPMENT = equipment
def sold_row(kind, rec, item, desc, qty):
    reasons = rec["_sold"]
    srows = sorted({r for _, rows, _ in reasons if rows for r in rows})
    stext = next((t for _, rows, t in reasons if rows), "")
    return OrderedDict([
        ("Record ID", ""), ("Type", kind), ("Location", rec["Location"]), ("Model / Part #", item),
        ("Serial", rec.get("Serial #") or rec.get("Serial / ID (raw)") or ""), ("Model Family / Description", desc),
        ("Reason(s)", " ; ".join(dict.fromkeys(r for r, _, _ in reasons))),
        ("Sold Sheet Row(s)", ", ".join(str(r) for r in srows)), ("Sold Sheet Entry", stext[:250]),
        ("Sale Status (raw)", rec["Sale Status (raw)"]), ("Salesman", rec["Salesman"]),
        ("Customer / SO# (raw)", rec["Customer / SO# (raw)"]), ("Notes", rec["Notes"]),
        ("Mounted Attachments", rec.get("Mounted Attachments", "")), ("Qty Counted on Tab", qty),
        ("Last Inventoried", rec["Last Inventoried"]), ("Flags", rec["Flags"]),
        ("Source Tab", rec["Source Tab"]), ("Source Row", rec["Source Row"])])

sold_listed = []
for e in equipment:
    if e["_sold"]:
        sold_listed.append(sold_row("Machine", e, e["Model"], e["Model Family"], 1))
_pre_sold_att = list(attachments)
for a in attachments:
    if a["_sold"]:
        sold_listed.append(sold_row("Loose attachment", a, a["Part #"], a["Description"], a["Qty Counted"]))
equipment = [e for e in equipment if not e["_sold"]]
attachments = [a for a in attachments if not a["_sold"]]

# ---- serial additions (Kelly 10/21 3:14 PM): units on her count that are on no tab - one on-hand row each (serial_additions_*.json)
SERIAL_ADD_LOG = []
for _sf in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "serial_additions_*.json"))):
    import json as _json, copy as _copy
    _sa = _json.load(open(_sf)); _sd = dt.datetime.strptime(_sa["count_date"], "%Y-%m-%d"); _sds = _sd.strftime("%Y-%m-%d")
    for _e in _sa["entries"]:
        _ns = norm(_e["serial"])
        if any(_ns and (_ns == norm(x["Serial (parsed)"]) or _ns == norm(x["Serial / ID (raw)"])) for x in attachments):
            SERIAL_ADD_LOG.append((_e["part"], _e["serial"], "already on a tab - not added")); continue
        _tpl = next((x for x in attachments if part_norm(x["Part #"]) == part_norm(_e["part"])), None) or attachments[0]
        nr = OrderedDict((k, (_copy.copy(v) if k.startswith("_") else ("" if not isinstance(v, (int, float)) or isinstance(v, bool) else v))) for k, v in _tpl.items())
        same = _tpl is not attachments[0]
        nr.update({"Location": _e["location"], "Part #": _tpl["Part #"] if same else _e["part"], "Serial / ID (raw)": _e["serial"], "Serial (parsed)": _e["serial"],
                   "Alt Tag (SN: note)": "", "QTY (raw)": None, "Qty on Order (QOO)": None, "WGID (RIMSS)": _e.get("wgid", ""),
                   "Salesman": "", "Customer / SO# (raw)": "", "Sale Status (raw)": "", "Bin / Storage (col A)": "", "Flags": "", "Group Check": "",
                   "Notes": "Physical count %s: on her count, not on any tab (store: %s)" % (_sds, _e.get("loc_source", "")),
                   "Derived Status": "Available", "Qty Counted": 1, "Available Qty": 1, "Count Basis": "Physical count %s" % _sds,
                   "Last Inventoried": _sd, "Source Tab": "Physical count %s (PDF page)" % _sds, "Source Row": int(_e.get("pdf_page") or 1),
                   "Part # Source": "physical count list", "Inventory Checks": "", "_ticks": [], "_sold": [], "_unknown_sn": False, "_added": True,
                   "_core": serial_core(_e["serial"], _e["part"])})
        nr.pop("_phys", None)
        if not same:
            nr.update({"Compatible Model Family": "", "Group Header (as written)": "", "Description": PART_DESC.get(part_norm(_e["part"]), ""),
                       "Part Notes (header row)": "", "_pb": part_base(_e["part"])})
        _same_loc = [i for i, x in enumerate(attachments) if x["Location"] == _e["location"] and part_norm(x["Part #"]) == part_norm(nr["Part #"])]
        _idx = max(_same_loc or [i for i, x in enumerate(attachments) if x["Location"] == _e["location"]] or [len(attachments) - 1])
        attachments.insert(_idx + 1, nr)
        SERIAL_ADD_LOG.append((_e["part"], _e["serial"], "added at %s" % _e["location"]))
print("serial additions:", SERIAL_ADD_LOG)

# ---- per-part physical count (Kelly 10/21): handwritten number per part = on hand at that store, regardless of serials / sold flags / sheet
PART_COUNT_LOG = []
_all_att_for_tpl = list(attachments) + [x for x in _pre_sold_att if x["_sold"]]
for _pf in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "physical_part_counts_*.json"))):
    import json as _json, copy as _copy
    _pp = _json.load(open(_pf)); _L = _pp["location"]
    _pd = dt.datetime.strptime(_pp["count_date"], "%Y-%m-%d"); _pds = _pd.strftime("%Y-%m-%d")
    _nk = lambda x: re.sub(r"^AP(?=[A-Z])", "", re.sub(r"[^A-Z0-9]", "", part_norm(x)))     # first token; AP-PFL4648 = PFL4648 = 'AP-PFL4648 48"'
    PART_COUNT_SKIPPED = []; PART_COUNT_CONFLICT = []
    _pk = lambda x: _nk(x["Part #"] if x.get("_count_move") else x.get("_rimss_orig", {}).get("Part #", x["Part #"]))
    _adj = Counter()
    for x in attachments:
        if x.get("_count_move"):
            _adj[_nk(x["_count_move"][0])] -= x["_count_move"][2]; _adj[_nk(x["_count_move"][1])] += x["_count_move"][2]
    PART_COUNT_ADJ = [(_part, num(_c), num(num(_c) + _adj[_nk(_part)])) for _part, _c in _pp["counts"].items() if _adj[_nk(_part)]] + \
        [(x["_count_move"][1], None, "+%s (not on her count list)" % num(_adj[_nk(x["_count_move"][1])])) for x in attachments if x.get("_count_move") and not any(_nk(p_) == _nk(x["_count_move"][1]) for p_ in _pp["counts"])]
    print("count adjusted for RIMSS-moved serials:", sorted(set(map(str, PART_COUNT_ADJ))))
    for _part, _company in _pp["counts"].items():
        _company = num(num(_company) + _adj[_nk(_part)])
        _company = num(_company - sum(1 for x in attachments if x.get("_mnl") and _pk(x) == _nk(_part)))   # Kelly 10/22 3:56 PM: her count included it; it's on a machine
        # Kelly 10/21 (9:14): the count is COMPANY-WIDE. Other stores keep the Wholegoods-sheet quantity (sold rows already removed above;
        # the serial-level 10/21 override is undone there), and the location in the file gets the remainder.
        _others = [x for x in attachments if x["Location"] != _pp["location"] and _pk(x) == _nk(_part) and not x.get("_mnl")]
        for x in _others:
            if x.get("_phys"):
                x["Qty Counted"] = num(x["_phys"][1]); x["Count Basis"] = "Wholegoods sheet (company-wide count %s: other stores as on the sheet)" % _pds
                x["Available Qty"] = x["Qty Counted"] if x["Derived Status"] == "Available" else 0
                x.pop("_phys", None)
            if not x["Qty Counted"] and s(x["Derived Status"]).startswith("Mounted"):     # listed on the sheet, unsold, installed on a machine: Kelly counts it
                x["Qty Counted"] = 1; x["Count Basis"] = "Listed on the sheet, installed on a machine (company-wide count %s)" % _pds
                x["Last Inventoried"] = _pd
        _oth = Counter()
        for x in _others: _oth[x["Location"]] += x["Qty Counted"] or 0
        _target = num(_company - sum(_oth.values()))
        if _target < 0:
            PART_COUNT_SKIPPED.append((_part, _company, dict(_oth))); continue
        _rows = [x for x in attachments if x["Location"] == _L and _pk(x) == _nk(_part) and not x.get("_mnl")]
        _old = num(sum(x["Qty Counted"] for x in _rows))
        def _touch(x, q):
            _was = x["Qty Counted"]; x.pop("_phys", None)
            x["Qty Counted"] = num(q); x["Count Basis"] = "Physical count %s (per-part, %s)" % (_pds, _L)
            x["Available Qty"] = x["Qty Counted"] if x["Derived Status"] == "Available" else 0
            x["Last Inventoried"] = _pd
            _n = "Physical count %s" % _pds + ("" if _was == x["Qty Counted"] else " (Wholegoods sheet showed %s)" % num(_was))
            if _n not in s(x["Notes"]): x["Notes"] = ((x["Notes"] + " | ") if x["Notes"] else "") + _n
        for x in _rows:
            x["Last Inventoried"] = _pd
        _cur = _old
        if _cur > _target:      # zero rows not confirmed by serial on the count first, from the bottom up
            for x in sorted(_rows, key=lambda x: (bool(x.get("_added")), bool(x.get("_phys")), -_rows.index(x))):
                if _cur <= _target: break
                q = x["Qty Counted"] or 0
                if not q: continue
                keep = max(0, q - (_cur - _target)); _touch(x, keep); _cur -= q - keep
                if x.get("_added") and keep < q: PART_COUNT_CONFLICT.append((_part, _company, x["Location"], x["Serial (parsed)"]))
        elif _cur < _target:    # first count rows of this part showing 0, then add one row for the remainder
            for x in _rows:
                if _cur >= _target: break
                if not x["Qty Counted"]:
                    _touch(x, 1); _cur += 1
            if _cur < _target:
                _tpl = next((x for x in _all_att_for_tpl if _nk(x["Part #"]) == _nk(_part)), None)
                nr = OrderedDict((k, ("" if not isinstance(v, (int, float, list, dict)) or isinstance(v, bool) else v)) for k, v in (_tpl or attachments[0]).items())
                for k in list(nr.keys()):
                    if k.startswith("_"): nr[k] = _copy.copy((_tpl or attachments[0])[k])
                nr.update({"Location": _L, "Part #": _part if not _tpl else _tpl["Part #"], "Serial / ID (raw)": "", "Serial (parsed)": "", "Alt Tag (SN: note)": "",
                           "QTY (raw)": None, "Qty on Order (QOO)": None, "WGID (RIMSS)": "", "Salesman": "", "Customer / SO# (raw)": "", "Sale Status (raw)": "",
                           "Notes": "", "Bin / Storage (col A)": "", "Derived Status": "Available", "Flags": "", "Group Check": "",
                           "Source Tab": "Physical count %s (PDF page)" % _pds, "Source Row": int(_pp.get("first_page", {}).get(_part, 1)), "Qty Counted": 0, "Available Qty": 0,
                           "Part # Source": "physical count list", "Inventory Checks": "", "_ticks": [], "_sold": [], "_core": "", "_unknown_sn": False})
                if not _tpl:
                    nr.update({"Compatible Model Family": "", "Group Header (as written)": "", "Description": PART_DESC.get(part_norm(_part), ""), "Part Notes (header row)": "",
                               "Vendor": "Land Pride" if "Vendor" in nr else nr.get("Vendor", ""), "_pb": part_base(_part)})
                _touch(nr, _target - _cur)
                nr["Notes"] = "Physical count %s: %s on hand counted, no matching row on the %s tab" % (_pds, num(_target - _cur), _L)
                nr.pop("_phys", None)
                _idx = max([attachments.index(x) for x in _rows] or [max([i for i, x in enumerate(attachments) if x["Location"] == _L] or [len(attachments) - 1])])
                attachments.insert(_idx + 1, nr); _rows.append(nr); _cur = _target
        PART_COUNT_LOG.append((_L, _part, _old, num(sum(x["Qty Counted"] for x in _rows)), _target, dict(_oth), _company))
print("per-part physical count:", sum(1 for x in PART_COUNT_LOG if x[3] == x[4]), "of", len(PART_COUNT_LOG), "parts set;",
      "changed", [(x[1], x[2], x[3]) for x in PART_COUNT_LOG if x[2] != x[3]], "SKIPPED", PART_COUNT_SKIPPED, "SERIAL-ROW CONFLICTS", PART_COUNT_CONFLICT)

# ---------------------------------------------------------------- on-order files (Kubota exports)
MACHINE_PREFIXES = ("CONSTRUCTION", "COMPACT UTILITY", "UTILITY VEHICLE", "AG EQUIPMENT", "TRACTOR", "TURF", "MOWER", "ZERO TURN")
def order_item_class(desc, model):
    pre = s(desc).split("-")[0].strip().upper()
    if re.match(r"^DCU\d", norm(model)):
        return "Machine option (telematics modem)"
    if pre in MACHINE_PREFIXES:
        return "Machine"
    if pre == "TIRE":
        return "Machine option (tires)"
    if pre in ("ATTACHMENT", "IMPLEMENT"):
        return "Attachment"
    return "Other (%s)" % (pre.title() if pre else "no description")

ORDER_LEVEL_KEYS = ("order#", "order #", "order number", "dealer po#", "dealer po #", "order type", "order reason",
                    "ship to dealer#", "ship to dealer #", "ship-to", "ship to", "power unit order")
KNOWN_RAW = {"order#": "SO #", "order #": "SO #", "order number": "SO #", "dealer po#": "Dealer PO#", "dealer po #": "Dealer PO#",
             "order line #": "Order Line #", "model": "Part # / Model", "product description": "Description", "description": "Description",
             "order status": "Order Status (raw)", "create date": "Create Date (raw)", "first date": "First Date (raw)",
             "mat available- group": "Mat Available - Group (raw)", "mat available- line": "Mat Available - Line (raw)",
             "plant": "Plant (raw)", "order qty": "Qty", "delivery qty": "Delivery Qty (raw)", "shipment date": "Shipment Date (raw)",
             "bol no": "BOL # (raw)", "bill material": "Bill Material (raw)", "ship to dealer#": "Ship-To Dealer # (raw)",
             "ship to dealer #": "Ship-To Dealer # (raw)", "order type": None, "order reason": None, "power unit order": None}
ORDER_FILES = []
# Vendor detection by column signature (not file name), so future batches get labelled too.
VENDOR_SIGNATURES = [
    ("Kubota", "xlsx", {"order#", "dealer po#", "ship to dealer#", "power unit order", "bill material", "order line #", "product description",
                        "mat available- group", "mat available- line", "plant", "est delivery date", "bol no."}, 4),
    ("LandPride", "csv", {"TERRITORY", "MODEL", "CONFIG", "QUANTITY_ORDERED", "PEG_DATE", "LOAD_BOL", "SHIP_INST", "ORDER_NUMBER",
                          "WAREHOUSE", "SHIP_TO", "LOT#"}, 5),
    ("Werk Brau", "csv", werkbrau.CSV_SIGNATURE, 6),     # structured CSV written from Werk-Brau order confirmations
]
def detect_vendor(kind, headers):
    hs = {s(h).strip().lower() if kind == "xlsx" else s(h).strip().upper() for h in headers}
    for vendor, k, sig, need in VENDOR_SIGNATURES:
        if k == kind and len(hs & sig) >= need:
            return vendor
    return "Unknown vendor (%s)" % kind

def parse_order_file(path):
    fname = os.path.basename(path)
    wb_rows = werkbrau.read_open_orders_xlsx(path)
    if wb_rows is not None:
        info = dict(file=fname, sheet="Data", header_row=1, columns=[],
                    delivery_col="Requested_Delivery_Date", lines=0, skipped=[], vendor="Werk Brau")
        ORDER_FILES.append(info)
        # Carry only documented fit metadata for unchanged order/part pairs, never archived quantities or prices.
        ref = {}
        refpath = os.path.join(ON_ORDER_DIR, "archive", "werkbrau_on_order_batch1.csv")
        if os.path.exists(refpath):
            with open(refpath, newline="", encoding="utf-8-sig") as f:
                for r in csv.DictReader(f):
                    ref[(r["order_no"], r["part_no"])] = r.get("machine_fit", "")
        for d in wb_rows:
            d["machine_fit"] = ref.get((d["order_no"], d["part_no"]), "")
            if d["machine_fit"]:
                d["details"] += "; Fit metadata: archived confirmation for same order and part"
            add_werkbrau_line(fname, "Data", d["source_row"], d, info)
        return
    try:
        owb = openpyxl.load_workbook(path)
    except Exception as ex:
        issue("Medium", "On-order file could not be read", "", "", "", "%s: %s" % (fname, ex), "Re-save it as .xlsx.", fname)
        return
    for ows in owb.worksheets:
        hr, H = None, {}
        for r in range(1, min(ows.max_row, 15) + 1):
            vals = [s(c.value).lower() for c in ows[r]]
            if "model" in vals and any(v in vals for v in ("order#", "order #", "order number", "order line #")):
                hr, H = r, {v: i for i, v in enumerate(vals) if v}
                break
        if hr is None:
            if ows.max_row > 1:
                issue("Low", "On-order sheet not recognized", "", "", "", "%s / %s: no header row with 'Model' and 'Order#' found." % (fname, ows.title),
                      "Check the export format.", "%s / %s" % (fname, ows.title))
            continue
        hdr = {i: s(ows.cell(hr, i + 1).value) for i in H.values()}
        dcol, dname = None, ""
        for pat in DELIVERY_COL_PATTERNS:
            hit = [(i, n) for n, i in H.items() if re.search(pat, n) and "qty" not in n]
            if hit:
                dcol, dname = hit[0][0], hdr[hit[0][0]]
                break
        ser_col = next((i for n, i in H.items() if re.search(r"serial|\bpin\b|\bvin\b", n)), None)
        merged = {}
        for m in ows.merged_cells.ranges:
            v = ows.cell(m.min_row, m.min_col).value
            for rr in range(m.min_row, m.max_row + 1):
                for cc in range(m.min_col, m.max_col + 1):
                    merged[(rr, cc)] = v
        order_cols = [i for n, i in H.items() if n in ORDER_LEVEL_KEYS]
        c_order = next((H[k] for k in ("order#", "order #", "order number") if k in H), None)
        c_model = H.get("model"); c_desc = H.get("product description", H.get("description"))
        vendor = detect_vendor("xlsx", H.keys())
        info = dict(file=fname, sheet=ows.title, header_row=hr, columns=[hdr[i] for i in sorted(hdr)], delivery_col=dname,
                    lines=0, skipped=[], vendor=vendor)
        if not vendor.startswith("Kubota"):
            issue("Low", "On-order file vendor not recognized", "", "", "", "%s / %s: columns don't match a known vendor export; read with the Kubota layout rules." % (fname, ows.title),
                  "Tell me which vendor this is so its format can be added.", "%s / %s" % (fname, ows.title))
        ORDER_FILES.append(info)
        last = {}
        lines = []
        for row in ows.iter_rows(min_row=hr + 1):
            r = row[0].row
            v = {}
            for i in hdr:
                x = row[i].value if i < len(row) else None
                if x is None:
                    x = merged.get((r, i + 1))
                v[i] = x
            if c_order is not None and s(v.get(c_order)):
                last = {i: v[i] for i in order_cols}
            elif c_order is not None:
                for i in order_cols:
                    if v.get(i) in (None, ""):
                        v[i] = last.get(i)
            model = s(v.get(c_model))
            if not model:
                txt = " ".join(s(x) for x in v.values() if s(x))
                if txt:
                    info["skipped"].append("R%d: %s" % (r, txt[:60].replace("\n", " ")))
                continue
            lines.append((r, v, model))
        # machine model(s) per order, for "ordered with" attachments
        order_machines = defaultdict(list)
        for r, v, model in lines:
            if order_item_class(v.get(c_desc), model) == "Machine":
                order_machines[s(v.get(c_order))].append(model)
        for r, v, model in lines:
            info["lines"] += 1
            desc = s(v.get(c_desc))
            cls = order_item_class(desc, model)
            g = lambda key: v.get(H[key]) if key in H else None
            dealer = s(g("ship to dealer#") or g("ship to dealer #") or g("ship-to") or g("ship to"))
            loc = DEALER_LOCATIONS.get(dealer) or loc_of(dealer) or UNASSIGNED
            ddate = as_date(v.get(dcol)) if dcol is not None else None
            ostat = s(g("order status"))
            qty = v.get(H["order qty"]) if "order qty" in H else None
            qty = num(qty) if isinstance(qty, (int, float)) and not isinstance(qty, bool) else 1
            ship = as_date(g("shipment date"))
            if re.search(r"cancel", ostat, re.I) and not COUNT_CANCELLED_AS_ON_ORDER:
                st, counts = "Cancelled - not counted", "No"
            elif ddate and ddate < TODAY:
                st, counts = "Delivery date passed - not counted", "No"
            elif ddate:
                st, counts = "On order (delivery %s)" % ddate.strftime("%Y-%m-%d"), "Yes"
            else:
                st, counts = "On order (no delivery date)", "Yes"
            if counts == "Yes" and re.match(r"\s*retail", s(g("order type")), re.I):     # Kelly 10/21: only stock orders count as on order
                st, counts = "Retail (customer) order - not counted", "No"
            mach_here = order_machines.get(s(v.get(c_order)), [])
            fam = fam_of_token(model) if cls == "Machine" else ""
            fits = "/".join(dict.fromkeys(fam_of_token(m) for m in mach_here)) if cls != "Machine" else ""
            rec = dict(Type="%s order file" % vendor, Vendor=vendor, **{"Derived Status": st, "Counts as On Order": counts,
                       "Delivery Date": ddate, "Delivery Date Source": dname or "(no delivery-date column)",
                       "Location": loc, "Item Class": cls, "Model Family": fam or fits,
                       "Order Type / Reason": " / ".join(x for x in (s(g("order type")), s(g("order reason"))) if x),
                       "For Machine / Notes": ("Ordered with %s" % ", ".join(dict.fromkeys(mach_here))) if (mach_here and cls != "Machine") else "",
                       "Serial (raw)": s(v.get(ser_col)) if ser_col is not None else "",
                       "Source File": fname, "Source Tab": ows.title, "Source Row": r})
            other = []
            for i, name in hdr.items():
                key = name.lower()
                val = v.get(i)
                if i == dcol or i == ser_col:
                    continue
                if key in KNOWN_RAW:
                    tgt = KNOWN_RAW[key]
                    if tgt and tgt not in rec:
                        rec[tgt] = qty if tgt == "Qty" else (num(val) if isinstance(val, (int, float)) and not isinstance(val, bool)
                                                             else (as_date(val) or s(val) or None))
                elif val not in (None, ""):
                    other.append("%s: %s" % (name, s(val)))
            rec["Other Columns (raw)"] = "; ".join(other)
            rec["Qty"] = qty
            rec["Part # / Model"] = model
            rec["Description"] = desc
            if ship and not ddate and counts == "Yes":
                rec["Derived Status"] = "On order (no delivery date; shipped %s)" % ship.strftime("%Y-%m-%d")
            oo(**rec)

def parse_date_text(t):
    t = s(t)
    for fmt in ("%Y-%m-%d", "%m/%d/%Y", "%m/%d/%y"):
        try:
            return dt.datetime.strptime(t, fmt).date()
        except ValueError:
            pass
    return None

def ship_to_location(*texts):
    t = " ".join(s(x) for x in texts).upper()
    for rx, loc in SHIP_TO_LOCATIONS:
        if re.search(rx, t, re.I):
            return loc
    return None

LP_REPEAT = []
def parse_csv_order_file(path):
    fname = os.path.basename(path)
    with open(path, newline="", encoding="utf-8-sig") as fh:
        rows = list(csv.reader(fh))
    if not rows:
        return
    hdr = [h.strip() for h in rows[0]]
    H = {h.upper(): i for i, h in enumerate(hdr)}
    if detect_vendor("csv", hdr) == "Werk Brau":
        return parse_werkbrau_csv(path, hdr, rows)
    if not all(k in H for k in ("MODEL", "ORDER_NUMBER")) or not ("SHIP_TO" in H or "CITY" in H):
        issue("Low", "On-order file not recognized", "", "", "", "%s: header %s doesn't match a known on-order format." % (fname, hdr[:8]),
              "Check the export format.", fname)
        return
    dname = LP_DELIVERY_COL if LP_DELIVERY_COL in H else ""
    vendor = detect_vendor("csv", hdr)
    info = dict(file=fname, sheet="(csv)", header_row=1, columns=hdr, delivery_col=dname, lines=0, skipped=[], vendor=vendor)
    if vendor != "LandPride":
        issue("Low", "On-order file vendor not recognized", "", "", "", "%s: columns look like an order export but don't match a known vendor; read with the LandPride layout rules." % fname,
              "Tell me which vendor this is so its format can be added.", fname)
    ORDER_FILES.append(info)
    for rn, row in enumerate(rows[1:], 2):
        g = lambda k: row[H[k]].strip() if k in H and H[k] < len(row) else ""
        model = g("MODEL")
        if not model:
            if any(x.strip() for x in row):
                info["skipped"].append("R%d" % rn)
            continue
        info["lines"] += 1
        ddate = parse_date_text(g(dname)) if dname else None
        stat = g("STATUS")
        qty_t = g("QUANTITY_ORDERED")
        qty = num(float(qty_t)) if re.fullmatch(r"\d+(\.\d+)?", qty_t) else 1
        bol = g("LOAD_BOL")
        mb = re.search(r"(\d{4}-\d{2}-\d{2})\s*$", bol)
        ship = parse_date_text(mb.group(1)) if mb else None
        loc = ship_to_location(g("CITY"), g("SHIP_TO")) or UNASSIGNED
        if re.search(r"cancel", stat, re.I) and not COUNT_CANCELLED_AS_ON_ORDER:
            st, counts = "Cancelled - not counted", "No"
        elif ddate and ddate < TODAY:
            st, counts = "Delivery date passed - not counted", "No"
        elif ddate:
            st, counts = "On order (delivery %s)" % ddate.strftime("%Y-%m-%d"), "Yes"
        else:
            st, counts = "On order (no delivery date)", "Yes"
        if ship and counts == "Yes" and not ddate:
            st = "On order (no delivery date; shipped %s)" % ship.strftime("%Y-%m-%d")
        _km = re.search(r"_(\d{4}-\d{2}-\d{2})_kelly\.csv$", fname, re.I)
        if _km:      # Kelly's own on-order list: every line on it IS on order (replaces the Land Pride file), whatever its status / date
            st, counts = "On order (Kelly's list %s; LP status %s)" % (dt.datetime.strptime(_km.group(1), "%Y-%m-%d").strftime("%Y-%m-%d"), stat or "-"), "Yes"
            if not re.match(r"^\s*stock", g("KELLY_NOTE"), re.I):     # Kelly 10/21: only lines she marked 'Stock' count; customer lines do not
                st, counts = "Customer order (%s) per Kelly's list %s - not counted" % (g("KELLY_NOTE") or "no mark", _km.group(1)), "No"
        known = {"TERRITORY", "MODEL", "QUANTITY_ORDERED", "STATUS", "ENTERED_DATE", "REQUIRED_DATE", "PEG_DATE", "LOAD_BOL",
                 "ORDER_NUMBER", "ITEM", "PO", "SHIP_TO", "CITY", "STATE", "DEALER"}
        other = "; ".join("%s: %s" % (h, row[i].strip()) for i, h in enumerate(hdr) if h.upper() not in known and i < len(row) and row[i].strip())
        po = g("PO")
        rec = {"Type": "%s order file" % vendor, "Vendor": vendor, "Derived Status": st, "Counts as On Order": counts, "Delivery Date": ddate,
               "Delivery Date Source": dname or "(no delivery-date column)", "Location": loc, "Item Class": "Attachment",
               "Model Family": "", "Part # / Model": model, "Description": "Land Pride %s" % model + (" (config %s)" % g("CONFIG") if g("CONFIG") else ""),
               "Qty": qty, "For Machine / Notes": g("KELLY_NOTE"), "Serial (raw)": "", "SO Date": parse_date_text(g("ENTERED_DATE")), "SO #": g("ORDER_NUMBER"), "Order Line #": g("ITEM"),
               "Dealer PO#": po, "Order Type / Reason": "Land Pride / priority %s" % g("PRIORITY") if g("PRIORITY") else "Land Pride",
               "Order Status (raw)": stat, "Ship-To Dealer # (raw)": "%s, %s %s" % (g("SHIP_TO"), g("CITY"), g("STATE")),
               "Shipment Date (raw)": ship, "BOL # (raw)": bol, "Create Date (raw)": parse_date_text(g("ENTERED_DATE")),
               "First Date (raw)": None, "Mat Available - Group (raw)": None, "Mat Available - Line (raw)": None,
               "Other Columns (raw)": "REQUIRED_DATE: %s; DEALER (billing): %s; %s" % (g("REQUIRED_DATE"), g("DEALER"), other), "_lot": g("LOT#"),
               "Source File": fname, "Source Tab": "(csv)", "Source Row": rn}
        oo(**rec)
        o = on_order[-1]
        if counts == "Yes" and po and not re.match(r"^(STOCK|\d{1,2}/\d{1,2}/\d{2,4}$)", po, re.I):
            add_flag(o, "NON-STOCK PO (possible customer order): '%s'" % po)
    lp = [o for o in on_order if o["Source File"] == fname]
    grp = defaultdict(list)
    for o in lp:
        grp[(norm(o["Part # / Model"]), o.get("_lot") or s(o["Dealer PO#"]))].append(o)
    rep_ = [v for k, v in grp.items() if len(v) > 1 and len({x["Qty"] for x in v}) == 1 and v[0]["Qty"] > 1]
    for v in rep_:
        for o in v:
            add_flag(o, "QTY MAY REPEAT ACROSS SPLIT LINES")
    LP_REPEAT.extend((fname, v) for v in rep_)
    un = [o for o in lp if o["Location"] == UNASSIGNED]
    if un:
        issue("Medium", "On-order lines without a location", UNASSIGNED, "", "", "%d line(s) in %s have a ship-to that doesn't match a BEC location." % (len(un), fname),
              "Add the ship-to to SHIP_TO_LOCATIONS.", "%s rows %s" % (fname, ", ".join(str(o["Source Row"]) for o in un)))

# ---- Werk Brau: structured CSV (werkbrau.CSV_COLUMNS) and/or the confirmation PDFs themselves
WB_ORDERS_FROM_CSV = {}        # order no -> csv file name (a PDF of an order already in a CSV is not counted again)
LOC_ABBR = {"Sandy": "Sandy", "Springville": "SV", "St. George": "St.G"}
def po_locations(po):
    """BEC locations named in a PO text, e.g. 'SV | ST.G STOCK ORDER' -> [Springville, St. George]."""
    t = " %s " % s(po).upper()
    pats = [("Sandy", r"\bSANDY\b"), ("Springville", r"\bSV\b|\bSPRINGVILLE\b|\bSPV\b"), ("St. George", r"\bST\.?\s*G(EORGE)?\b|\bSTG\b")]
    return [L for L, rx in pats if re.search(rx, t)]
WB_SPLIT = []
def add_werkbrau_line(fname, tab, row_no, d, info):
    """d: one line as a dict with werkbrau.CSV_COLUMNS keys (strings)."""
    qty_t = s(d.get("qty"))
    qty = num(float(qty_t)) if re.fullmatch(r"\d+(\.\d+)?", qty_t) else None
    if qty is None:
        info["skipped"].append("R%s (qty '%s')" % (row_no, qty_t))
        return
    info["lines"] += 1
    ddate = parse_date_text(d.get("approx_ship_date"))
    loc_col = s(d.get("location"))
    loc = loc_col if loc_col in LOCS else (ship_to_location(d.get("ship_to_city"), d.get("ship_to")) or UNASSIGNED)
    if loc == UNASSIGNED and tab == "Data" and d.get("no_ship_to_column"):
        loc = "Sandy"   # Kelly 2026-12-08: Werk Brau always ships to Sandy (file has no ship-to column)
    if ddate and ddate < TODAY:
        st, counts = "Delivery date passed - not counted", "No"
    elif ddate:
        st, counts = "On order (delivery %s)" % ddate.strftime("%Y-%m-%d"), "Yes"
    else:
        st, counts = "On order (no delivery date)", "Yes"
    exclusion = werkbrau.stock_only_exclusion(d.get("po", ""), d.get("status", ""))
    if exclusion:
        st, counts = exclusion, "No"
    if qty <= 0:
        st, counts = "No outstanding quantity - not counted", "No"
    if loc == UNASSIGNED:
        st, counts = "Store undetermined - not counted", "No"
    part, fit = s(d.get("part_no")).upper(), s(d.get("machine_fit"))
    desc = "Werk-Brau %s" % s(d.get("description")) + (" (%s)" % fit if fit else "")
    other = "; ".join(x for x in ("Unit price: %s" % s(d.get("unit_price")) if s(d.get("unit_price")) else "",
                                  "Line amount: %s" % s(d.get("line_amount")) if s(d.get("line_amount")) else "",
                                  "Base part: %s" % s(d.get("base_part")) if s(d.get("base_part")) else "",
                                  "Ship-to city: %s" % s(d.get("ship_to_city")) if s(d.get("ship_to_city")) else "",
                                  "Details: %s" % s(d.get("details")) if s(d.get("details")) else "",
                                  "Quote: %s" % s(d.get("quote_no")) if s(d.get("quote_no")) else "") if x)
    rec = {"Type": "Werk Brau order file", "Vendor": "Werk Brau", "Derived Status": st, "Counts as On Order": counts, "Delivery Date": ddate,
           "Delivery Date Source": "Requested_Delivery_Date (Werk-Brau Data)" if tab == "Data" else "Approx. Ship Date (Werk-Brau confirmation)", "Location": loc, "Item Class": "Attachment",
           "Model Family": " / ".join(x.strip() for x in re.split(r"\s*/\s*", re.sub(r"^KUBOTA\s+", "", fit, flags=re.I)) if x.strip()) if fit else "",
           "Part # / Model": part, "Description": desc, "Qty": qty,
           "For Machine / Notes": "Werk-Brau fit: %s" % fit if fit else "", "Serial (raw)": "",
           "SO Date": parse_date_text(d.get("order_date")), "SO #": s(d.get("order_no")), "Order Line #": s(d.get("order_line")) or None,
           "Dealer PO#": s(d.get("po")), "Order Type / Reason": "Werk Brau stock order" if re.search(r"\bSTOCK\b", s(d.get("po")), re.I) else "Werk Brau",
           "Order Status (raw)": s(d.get("status")) or "Order confirmation", "Ship-To Dealer # (raw)": s(d.get("ship_to")) or s(d.get("ship_to_city")),
           "Salesperson": s(d.get("salesperson")) or None, "Create Date (raw)": parse_date_text(d.get("order_date")),
           "Other Columns (raw)": other, "Source File": fname, "Source Tab": tab, "Source Row": row_no}
    oo(**rec)
    o = on_order[-1]
    if exclusion:
        add_flag(o, exclusion + ": '%s'" % s(d.get("po")))
    elif werkbrau.non_stock_note(d.get("po")) and counts == "Yes":
        add_flag(o, werkbrau.non_stock_note(d.get("po")))
    if loc == UNASSIGNED:
        add_flag(o, "Store cannot be determined from ship-to - not counted")
    pl = po_locations(d.get("po"))
    if len(pl) > 1:
        names = [L for L in LOCS if L in pl]
        o["_split"] = "%s split pending: PO says %s" % ("/".join(LOC_ABBR[L] for L in names), " and ".join(names))
        add_flag(o, o["_split"])
        WB_SPLIT.append(o)
    elif pl and loc != UNASSIGNED and pl[0] != loc:
        o["_split"] = "PO names %s but ship-to is %s" % (pl[0], loc)
        add_flag(o, o["_split"])
        WB_SPLIT.append(o)
    if counts == "Yes" and s(d.get("po")) and not re.search(r"\bSTOCK\b", s(d.get("po")), re.I):
        add_flag(o, "NON-STOCK PO (possible customer order): '%s'" % s(d.get("po")))

def parse_werkbrau_csv(path, hdr, rows):
    fname = os.path.basename(path)
    info = dict(file=fname, sheet="(csv)", header_row=1, columns=hdr, delivery_col="approx_ship_date", lines=0, skipped=[], vendor="Werk Brau")
    ORDER_FILES.append(info)
    H = {h.strip().lower(): i for i, h in enumerate(hdr)}
    for rn, row in enumerate(rows[1:], 2):
        if not any(x.strip() for x in row):
            continue
        d = {k: (row[i].strip() if i < len(row) else "") for k, i in H.items()}
        if not d.get("part_no"):
            info["skipped"].append("R%d" % rn)
            continue
        if d.get("order_no"):
            WB_ORDERS_FROM_CSV.setdefault(d["order_no"], fname)
        add_werkbrau_line(fname, "(csv)", rn, d, info)

def parse_werkbrau_pdf(path):
    fname = os.path.basename(path)
    try:
        text = werkbrau.pdf_text(path)
    except Exception as ex:
        issue("Medium", "On-order file could not be read", "", "", "", "%s: %s" % (fname, ex), "Check that pdftotext (poppler-utils) is installed.", fname)
        return
    if not werkbrau.is_confirmation(text):
        issue("Low", "On-order file not recognized", "", "", "", "%s: PDF isn't a Werk-Brau order confirmation." % fname, "Check the file.", fname)
        return
    o_ = werkbrau.parse_confirmation(text, fname)
    info = dict(file=fname, sheet="(pdf)", header_row=None, columns=[], delivery_col="Approx. Ship Date", lines=0, skipped=list(o_["skipped"]),
                vendor="Werk Brau", order_no=o_["order_no"], pdf_units=num(sum(x["qty"] for x in o_["lines"])), pdf_total=o_["total"],
                pdf_line_sum=o_["line_sum"], warnings=o_["warnings"])
    ORDER_FILES.append(info)
    if o_["order_no"] in WB_ORDERS_FROM_CSV:
        info["dup_of"] = WB_ORDERS_FROM_CSV[o_["order_no"]]      # already counted from the structured CSV
        return
    for w in o_["warnings"]:
        issue("Medium", "Werk-Brau confirmation didn't parse cleanly", "", "", "", "%s (order %s): %s" % (fname, o_["order_no"], w),
              "Check the PDF; enter the lines in a Werk Brau CSV if needed.", fname)
    for i, r in enumerate(werkbrau.csv_rows(o_, ""), 1):
        r["ship_to"] = ", ".join(o_["ship_to"][1:]) if len(o_["ship_to"]) > 1 else ", ".join(o_["ship_to"])
        r["salesperson"], r["quote_no"] = o_["salesperson"], o_["quote_no"]
        add_werkbrau_line(fname, "(pdf)", i, r, info)

def add_flag(o, f):
    o["Flags"] = ", ".join(x for x in (o["Flags"], f) if x)

for path in sorted(glob.glob(os.path.join(ON_ORDER_DIR, "*.xlsx")) + glob.glob(os.path.join(ON_ORDER_DIR, "*.xlsm"))
                   + glob.glob(os.path.join(ON_ORDER_DIR, "*.csv"))):
    if os.path.basename(path).startswith("~$"):
        continue
    if path.lower().endswith(".csv"):
        parse_csv_order_file(path)
    else:
        parse_order_file(path)
# PDFs last, so an order already entered in a Werk Brau CSV isn't counted twice
for path in sorted(glob.glob(os.path.join(ON_ORDER_DIR, "*.pdf")) + glob.glob(os.path.join(ON_ORDER_DIR, "*.PDF"))):
    parse_werkbrau_pdf(path)
for o in WB_SPLIT:
    issue("Medium", "Werk Brau order: location split pending", o["Location"], o["Part # / Model"], "",
          "Order %s line %s x%s (PO '%s', ship-to %s): %s. Ship-to location %s; see Counts as On Order for eligibility."
          % (o["SO #"], o["Part # / Model"], num(o["Qty"]), o["Dealer PO#"], o["Location"], o["_split"], o["Location"]),
          "Tell me how many units go to each location; then split the line in the Werk Brau CSV (location column).",
          "%s %s R%s" % (o["Source File"], o["Source Tab"], o["Source Row"]))

def is_file_line(o):
    return s(o["Type"]).endswith(" order file")
KUBOTA = [o for o in on_order if is_file_line(o)]     # all lines from on-order files (Kubota + LandPride + Werk Brau)
retail = [o for o in KUBOTA if s(o["Order Type / Reason"]).lower().startswith("retail") and o["Counts as On Order"] == "Yes"]
for o in retail:
    add_flag(o, "RETAIL ORDER (customer-sold)")
if retail:
    issue("Low", "Retail (customer-sold) orders counted as on order", "", "", "",
          "%d counted line(s) / %s unit(s) are Retail Orders (already sold to a customer), incl. %s machine unit(s): %s. Counted as on order for now."
          % (len(retail), num(sum(o["Qty"] or 0 for o in retail)), num(sum(o["Qty"] or 0 for o in retail if o["Item Class"] == "Machine")),
             ", ".join("%s (%s)" % (o["Part # / Model"], o["Location"]) for o in retail if o["Item Class"] == "Machine")),
          "Decide whether customer-sold orders should count as available incoming stock.",
          "%s rows %s" % (retail[0]["Source File"], ", ".join(str(o["Source Row"]) for o in retail)))
# align on-order machine families with the families used on the on-hand tabs (e.g. BX23SLSB-R-1 -> BX23S, not BX23)
KNOWN_FAMS = sorted({e["Model Family"] for e in ALL_EQUIPMENT if e["Model Family"] and "/" not in e["Model Family"]}, key=len, reverse=True)
def align_family(model, fam):
    md = norm(model).replace("-", "")
    best = next((f for f in KNOWN_FAMS if md.startswith(f)), "")
    return best if len(best) > len(fam) else fam
for o in KUBOTA:
    if o["Item Class"] == "Machine":
        o["Model Family"] = align_family(o["Part # / Model"], o["Model Family"])
fam_by_model = {o["Part # / Model"]: o["Model Family"] for o in KUBOTA if o["Item Class"] == "Machine"}
for o in KUBOTA:
    if o["Item Class"] != "Machine" and o["For Machine / Notes"].startswith("Ordered with "):
        o["Model Family"] = "/".join(dict.fromkeys(fam_by_model.get(m, fam_of_token(m)) for m in o["For Machine / Notes"][13:].split(", ")))
# location issues
for (f, dealer), rows_ in sorted(Counter((o["Source File"], s(o["Ship-To Dealer # (raw)"])) for o in KUBOTA if o["Location"] == UNASSIGNED and o["Type"] == "Kubota order file").items()):
    issue("Medium", "On-order lines without a location", UNASSIGNED, "", "",
          "%d line(s) in %s ship to dealer #%s. The file doesn't say which BEC location that is, so they're left Unassigned."
          % (rows_, f, dealer or "(blank)"),
          "Confirm which location dealer #%s is; then set DEALER_LOCATIONS in build_tracker.py." % (dealer or "?"), f)
shipped_nodate = [o for o in KUBOTA if "shipped" in o["Derived Status"]]
if shipped_nodate:
    issue("Low", "Shipped but no delivery date (still counted as on order)", "", "", "",
          "%d line(s) are Invoiced with a Shipment Date and BOL but no Est Delivery Date, so they count as on order per the rule. They may already have arrived (e.g. %s)."
          % (len(shipped_nodate), "; ".join("%s ship %s" % (o["Part # / Model"], s(o["Shipment Date (raw)"])) for o in shipped_nodate[:4])),
          "Check whether they've arrived.", "%s rows %s" % (shipped_nodate[0]["Source File"], ", ".join(str(o["Source Row"]) for o in shipped_nodate)))

# possible arrivals: exact ID / serial match against on-hand stock, then model + Date-In heuristic
onhand_tokens = defaultdict(list)
for rec in equipment + attachments:
    for k, val in rec.items():
        if k.startswith("_") or not isinstance(val, str):
            continue
        for t in re.findall(r"[A-Z0-9][A-Z0-9-]{4,}", val.upper()):
            onhand_tokens[t].append(rec)
for o in KUBOTA:
    ids = [("Order#", s(o["SO #"])), ("Dealer PO#", s(o["Dealer PO#"])), ("BOL", s(o["BOL # (raw)"])), ("Serial", s(o["Serial (raw)"]))]
    for label, val in ids:
        if val and norm(val) in onhand_tokens:
            e = onhand_tokens[norm(val)][0]
            o["Possible Arrival Match"] = "%s %s found on %s!R%d" % (label, val, e["Source Tab"], e["Source Row"])
            issue("Medium", "On-order line may already be on hand (ID match)", e["Location"], o["Part # / Model"], val,
                  "%s %s from %s R%d also appears on on-hand row %s!R%d." % (label, val, o["Source File"], o["Source Row"], e["Source Tab"], e["Source Row"]),
                  "If it has arrived, it shouldn't count as on order.", "%s R%d; %s!R%d" % (o["Source File"], o["Source Row"], e["Source Tab"], e["Source Row"]))
            break
arrival_hits = []
used_units = set()
shipped_mach = [o for o in KUBOTA if o["Item Class"] == "Machine" and not o["Possible Arrival Match"]
                and not o["Derived Status"].startswith("Cancelled") and isinstance(o["Shipment Date (raw)"], (dt.date, dt.datetime))]
shipped_mach.sort(key=lambda o: (as_date(o["Shipment Date (raw)"]), o["Source Row"]))
for o in shipped_mach:           # one on-hand unit can explain at most one shipped line (earliest shipment first)
    ship = as_date(o["Shipment Date (raw)"])
    cands = sorted([e for e in equipment if id(e) not in used_units and norm(e["Model"]) == norm(o["Part # / Model"])
                    and as_date(e["Date-In"]) and ship <= as_date(e["Date-In"]) <= ship + dt.timedelta(days=30)
                    and (o["Location"] == UNASSIGNED or e["Location"] == o["Location"])], key=lambda e: as_date(e["Date-In"]))
    if cands:
        e = cands[0]
        used_units.add(id(e))
        o["Possible Arrival Match"] = "Shipped %s; same model came in %s at %s: %s (%s!R%d). Model + date match only (no serial in the file)." % (
            ship.strftime("%Y-%m-%d"), as_date(e["Date-In"]).strftime("%Y-%m-%d"), e["Location"], e["Serial #"], e["Source Tab"], e["Source Row"])
        arrival_hits.append(o)
for o in arrival_hits:
    if o["Counts as On Order"] == "Yes":
        add_flag(o, "MAY HAVE ARRIVED (model + date match)")
nodate_hits = [o for o in arrival_hits if o["Counts as On Order"] == "Yes" and not o["Delivery Date"]]
early_hits = [o for o in arrival_hits if o["Counts as On Order"] == "Yes" and o["Delivery Date"]]
passed_hits = [o for o in arrival_hits if o["Counts as On Order"] != "Yes"]
for o in nodate_hits:
    issue("Medium", "Counted as on order but may have arrived", o["Location"], o["Part # / Model"], "",
          "%s R%d is invoiced/shipped with no delivery date, so it still counts as on order. %s" % (o["Source File"], o["Source Row"], o["Possible Arrival Match"]),
          "Confirm whether it arrived.", "%s R%d" % (o["Source File"], o["Source Row"]))
if early_hits:
    issue("Low", "Shipped machine may have arrived before its Est Delivery Date", "", "", "",
          "%d shipped machine line(s) with a future Est Delivery Date have a same-model unit that already came in after the ship date (e.g. %s). They still count as on order."
          % (len(early_hits), "; ".join("R%d %s ETA %s -> %s" % (o["Source Row"], o["Part # / Model"], o["Delivery Date"].strftime("%Y-%m-%d"),
                                                                    o["Possible Arrival Match"].split(": ")[1].split(" (")[0]) for o in early_hits[:4])),
          "Check them. They still count as on order for now (Kelly's default); if they've arrived they shouldn't.",
          "%s rows %s" % (early_hits[0]["Source File"], ", ".join(str(o["Source Row"]) for o in early_hits)))
if passed_hits:
    issue("Low", "Delivered machine lines matched to on-hand units", "", "", "",
          "%d machine line(s) with a passed delivery date match a same-model unit that came in after the ship date (model + date only). Useful for confirming the dealer # -> location mapping."
          % len(passed_hits), "No action needed unless the match looks wrong.",
          "%s rows %s" % (passed_hits[0]["Source File"], ", ".join(str(o["Source Row"]) for o in passed_hits)))

# LandPride (attachments, no serials): INVOICED lines with a BOL = shipped. Look for loose units of the same part at the
# ship-to location whose first inventory tick is on/after the BOL ship date (i.e. new since it shipped). Each unit used once.
def first_tick(a):
    return min((d for d, t in a["_ticks"] if t), default=None)
loc_complete = {}
for a in attachments:
    lt = loose_latest.get(s(a["Source Tab"]).strip())
    if lt and (a["Location"] not in loc_complete or lt > loc_complete[a["Location"]]):
        loc_complete[a["Location"]] = lt
used_att = defaultdict(float)
LP_ARR = defaultdict(list)
lp_ship = [o for o in KUBOTA if o["Type"] == "LandPride order file" and not o["Possible Arrival Match"]
           and s(o["Order Status (raw)"]).upper().startswith("INVOICED") and as_date(o["Shipment Date (raw)"])]
lp_ship.sort(key=lambda o: (as_date(o["Shipment Date (raw)"]), o["Source Row"]))
for o in lp_ship:
    ship, pb, loc = as_date(o["Shipment Date (raw)"]), part_base(o["Part # / Model"]), o["Location"]
    need = o["Qty"] or 1
    same = [a for a in attachments if a["_pb"] == pb and a["Location"] == loc and a["Qty Counted"]]
    new = sorted([a for a in same if first_tick(a) and first_tick(a) >= ship and used_att[id(a)] < a["Qty Counted"]],
                 key=lambda a: (first_tick(a), a["Source Row"]))
    got, rows_ = 0, []
    for a in new:
        if got >= need:
            break
        take = min(a["Qty Counted"] - used_att[id(a)], need - got)
        used_att[id(a)] += take; got += take
        rows_.append("%s!R%d (first ticked %s)" % (a["Source Tab"].strip(), a["Source Row"], first_tick(a).strftime("%Y-%m-%d")))
    lc = loc_complete.get(loc)
    dd = o["Delivery Date"]
    if got >= need:
        kind = "found"
        o["Possible Arrival Match"] = "Likely arrived: %s of %s unit(s) of %s at %s are new since the %s ship date: %s. Part + date match only (no serials in the file)." % (
            num(got), num(need), pb, loc, ship.strftime("%Y-%m-%d"), "; ".join(rows_))
    elif got:
        kind = "partial"
        o["Possible Arrival Match"] = "Partly found: %s of %s unit(s) of %s at %s are new since the %s ship date: %s." % (num(got), num(need), pb, loc, ship.strftime("%Y-%m-%d"), "; ".join(rows_))
    elif not lc or lc < ship:
        kind = "unverifiable"
        o["Possible Arrival Match"] = "Can't verify: the last complete %s loose-attachment count (%s) is before the %s ship date.%s" % (
            loc, lc.strftime("%Y-%m-%d") if lc else "none", ship.strftime("%Y-%m-%d"),
            " Same part on hand there: %s." % ", ".join("%s!R%d" % (a["Source Tab"].strip(), a["Source Row"]) for a in same) if same else "")
    elif dd and lc < dd:
        kind = "not yet counted"
        o["Possible Arrival Match"] = "Not found yet: delivery date %s is after the last complete %s count (%s), so it may not have been counted yet.%s" % (
            dd.strftime("%Y-%m-%d"), loc, lc.strftime("%Y-%m-%d"),
            " Same part on hand but ticked before the ship date (older stock): %s." % ", ".join("%s!R%d" % (a["Source Tab"].strip(), a["Source Row"]) for a in same) if same else "")
    else:
        kind = "not found"
        o["Possible Arrival Match"] = "Delivered per file but not found as new stock at %s (last complete count %s).%s" % (
            loc, lc.strftime("%Y-%m-%d"),
            " Same part on hand but ticked before the %s ship date (older stock): %s." % (ship.strftime("%Y-%m-%d"), ", ".join("%s!R%d" % (a["Source Tab"].strip(), a["Source Row"]) for a in same)) if same else " No unit of this part on hand there.")
        add_flag(o, "DELIVERED PER FILE, NOT FOUND ON HAND")
    LP_ARR[kind].append(o)
if lp_ship:
    fn = lp_ship[0]["Source File"]
    issue("Low", "LandPride shipped lines checked against on-hand stock", "", "", "",
          "%d INVOICED line(s) with a BOL checked: %s. Match = same part at the ship-to location, first ticked on/after the BOL ship date (part + date only)."
          % (len(lp_ship), "; ".join("%s %d line(s) / %s unit(s)" % (k, len(v), num(sum(o["Qty"] or 0 for o in v))) for k, v in LP_ARR.items())),
          "See 'Possible Arrival Match' on the On Order tab.", "%s rows %s" % (fn, ", ".join(str(o["Source Row"]) for o in lp_ship)))
    for o in LP_ARR["not found"]:
        issue("Medium", "Delivered per on-order file but not found on hand", o["Location"], o["Part # / Model"], "",
              "%s R%d: %s x%s, BOL %s, delivery date %s. %s" % (o["Source File"], o["Source Row"], o["Part # / Model"], num(o["Qty"]), o["BOL # (raw)"],
                                                               o["Delivery Date"].strftime("%Y-%m-%d") if o["Delivery Date"] else "none", o["Possible Arrival Match"]),
              "Check whether it arrived and was added to the loose-attachment tab.", "%s R%d" % (o["Source File"], o["Source Row"]))
if LP_REPEAT:
    fname = LP_REPEAT[0][0]
    def _ev(v):
        found = [o for o in v if s(o["Possible Arrival Match"]).startswith("Likely arrived")]
        return "%s lot %s: %d lines x qty %s%s" % (v[0]["Part # / Model"], v[0].get("_lot") or "?", len(v), num(v[0]["Qty"]),
               (" (arrival check found %s new unit(s) for %d of these line(s))" % (num(sum(o["Qty"] for o in found)), len(found))) if found else "")
    issue("Low", "LandPride quantity may be repeated on split lines", "", "", "",
          "In %s, QUANTITY_ORDERED repeats on several lines of the same item/lot: %s. It could be the order total repeated on each line, which would overstate units. Units are counted as written (per line); where the arrival check found new units at the ship-to location, the counts fit a per-line reading."
          % (fname, "; ".join(_ev(v) for f_, v in LP_REPEAT)),
          "Confirm with Land Pride / Kelly whether QUANTITY_ORDERED is per line.", fname)

# ---------------------------------------------------------------- compatibility
compat = OrderedDict()
def add_compat(fam, part, desc, src, srctype, loc):
    pb = part_base(part)
    if not pb or re.fullmatch(r"\d+", pb) or len(pb) < 3:
        return
    k = (re.sub(r"\s+", " ", s(fam)).strip(), pb)
    c = compat.setdefault(k, dict(fam=k[0], tokens=fam_tokens(fam), pb=pb, variants=set(), desc="", srcs=[], types=set(), locs=set()))
    c["variants"].add(part_norm(part))
    c["desc"] = c["desc"] or desc or PART_DESC.get(part_norm(part), "")
    if src not in c["srcs"]:
        c["srcs"].append(src)
    c["types"].add(srctype); c["locs"].add(loc)

def doubtful(fam, part):
    pk, gk = part_kind(part_base(part)), group_kind(fam)
    return bool(pk and gk and pk not in gk and not (pk == "excavator" and "wheel loader" in gk))

for (loc, tab, r, fam, part, desc) in LOOSE_PART_HEADERS:
    br = BLOCK_RANGES.get((tab, fam))
    if doubtful(fam, part) or (br and br[0] <= r <= br[1] + 5):
        continue
    add_compat(canon_group(fam), part, "" if is_serial_like(desc, part) else desc, "%s!R%d" % (tab, r), "Loose-attachment tab grouping", loc)
for rec in attachments:
    if rec["Compatible Model Family"] and rec["Part #"] and not rec["Group Check"]:
        add_compat(rec["Compatible Model Family"], rec["Part #"], rec["Description"],
                   "%s!R%d" % (rec["Source Tab"], rec["Source Row"]), "Loose-attachment tab grouping", rec["Location"])
for (loc, tab, r, model, mnt) in EQ_HEADERS:
    for t in re.split(r"[,\s]+", mnt):
        if re.match(r"^(K\d{4}[A-Z]?|HK\d{2}-\d|AP-[A-Z0-9]+|DCU\d{4}|S\d{4}[A-Z]?|C\d{4})$", t.strip().upper()):
            add_compat(model, t.strip(), "", "%s!R%d" % (tab, r), "Equipment tab header row", loc)

KNOWN_PARTS = {part_base(x[4]) for x in LOOSE_PART_HEADERS} | {a["_pb"] for a in attachments if a["_pb"]}
PART_TOKEN_RX = re.compile(r"\b(AP-[A-Z0-9]+|[A-Z]{1,3}\d{3,5}[A-Z]?)(?=[-\s,(:]|$)")
for e in ALL_EQUIPMENT:     # sold machines still count as evidence of what fits
    fam = e["Model Family"]
    if not fam:
        continue
    for m in PART_TOKEN_RX.finditer(e["Mounted Attachments"].upper()):
        pb = part_base(m.group(1))
        if pb in KNOWN_PARTS and not norm(e["Model"]).startswith(pb) and not doubtful(fam, pb):
            add_compat(fam, m.group(1), "", "%s!R%d" % (e["Source Tab"], e["Source Row"]), "Seen mounted on this machine family", e["Location"])

for o in KUBOTA:
    if o["Item Class"] == "Attachment" and o["Model Family"] and not o["Derived Status"].startswith("Cancelled"):
        for f in o["Model Family"].split("/"):
            add_compat(f, o["Part # / Model"], o["Description"], "%s R%d" % (o["Source File"], o["Source Row"]),
                       "Werk-Brau confirmation fit text" if o["Type"] == "Werk Brau order file" else "Ordered with this machine family (Kubota order)", o["Location"])

def generic_tractor_fit(pb, fam):
    """For the generic 'Tractor B, BX, L, LX Series' group: Kubota accessory part #s start with the
    series letters (BX2822A -> BX, L4476 -> L, LX2980 -> LX, LA526 loader -> L/LX). Parts whose prefix
    matches no series (BB, BT, AP-..., numeric) are kept for every tractor but marked 'fit not specified'."""
    pp = re.match(r"^[A-Z]+", pb); mp = re.match(r"^[A-Z]+", norm(fam))
    pp, mp = (pp.group(0) if pp else ""), (mp.group(0) if mp else "")
    if pp in ("B", "BX", "L", "LX", "M"):
        return "match" if pp == mp else "no"
    if pp == "LA":
        return "match" if mp in ("L", "LX", "MX") else "no"
    return "unspecified"

compat_by_pb = defaultdict(list)
for c in compat.values():
    compat_by_pb[c["pb"]].append(c)
def known_fit(pb):
    """Groups that list this part, excluding generic tractor groups whose fit isn't specified for this part #."""
    cs = compat_by_pb.get(pb, [])
    real = [c for c in cs if not (re.search(r"tractor", c["fam"], re.I) and generic_tractor_fit(pb, "") == "unspecified")]
    return sorted({c["fam"] for c in real}), sorted({c["fam"] for c in cs if c not in real})
for o in KUBOTA:
    if o["Item Class"] != "Attachment" or (o["Type"] in ("Kubota order file", "Werk Brau order file") and o["Model Family"]):
        continue
    real, gen = known_fit(part_base(o["Part # / Model"]))
    if real:
        o["Model Family"] = " ; ".join(real)
        note = "Fit per compat map: %s" % " ; ".join(real)
    elif gen:
        o["Model Family"] = "fit not specified"
        note = "Fit not specified (the sheet lists it only under the generic '%s' group)" % " ; ".join(gen)
    else:
        o["Model Family"] = "fit not specified"
        note = "Fit not specified (part not in the compat map)"
    o["For Machine / Notes"] = ", ".join(x for x in (o["For Machine / Notes"], note) if x)

# incoming (counted on-order) quantities, kept separate from on-hand stock
incoming_att = defaultdict(lambda: defaultdict(float))
incoming_att_v = defaultdict(lambda: defaultdict(Counter))
incoming_mach = defaultdict(lambda: defaultdict(list))
for o in KUBOTA:
    if o["Counts as On Order"] != "Yes":
        continue
    if o["Item Class"] == "Attachment":
        incoming_att[part_base(o["Part # / Model"])][o["Location"]] += o["Qty"] or 0
        incoming_att_v[part_base(o["Part # / Model"])][o["Location"]][o["Vendor"]] += o["Qty"] or 0
    elif o["Item Class"] == "Machine":
        incoming_mach[o["Location"]][o["Model Family"]].append(o)
INC_LOC = "Unassigned (on order)"
def vend_label(cnt):
    """Counter(vendor -> qty) -> 'LandPride' or 'Kubota 2 + LandPride 1'."""
    cnt = {v: q for v, q in cnt.items() if q}
    if len(cnt) <= 1:
        return next(iter(cnt), "")
    return " + ".join("%s %s" % (v, num(q)) for v, q in sorted(cnt.items(), key=lambda kv: vendor_rank(kv[0])))
def inc_vendors(pb, loc=None):
    d = incoming_att_v.get(pb, {})
    if loc is not None:
        return vend_label(d.get(UNASSIGNED if loc == INC_LOC else loc, Counter()))
    tot = Counter()
    for c_ in d.values():
        tot.update(c_)
    return vend_label(tot)

avail = defaultdict(lambda: defaultdict(float))
counted = defaultdict(lambda: defaultdict(float))
variants_seen = defaultdict(set)
for rec in attachments:
    pb = rec["_pb"]
    if pb:
        avail[pb][rec["Location"]] += rec["Available Qty"]
        counted[pb][rec["Location"]] += rec["Qty Counted"]
        variants_seen[pb].add(part_norm(rec["Part #"]))

mach = defaultdict(lambda: defaultdict(list))
for e in equipment:
    mach[e["Location"]][e["Model Family"] or "(no family)"].append(e)

def inc_here(pb, loc):
    return num(incoming_att[pb].get(UNASSIGNED if loc == INC_LOC else loc, 0))

compat_rows = []
for loc in LOCS + [INC_LOC]:
    inc_key = UNASSIGNED if loc == INC_LOC else loc
    fams = set(mach[loc]) | set(incoming_mach[inc_key])
    for fam in sorted(fams):
        units = mach[loc][fam] if loc in mach and fam in mach[loc] else []
        inc = incoming_mach[inc_key].get(fam, [])
        models = Counter(u["Model"] or "(blank)" for u in units)
        inc_models = Counter(); inc_mv = defaultdict(Counter)
        for o in inc:
            inc_models[o["Part # / Model"]] += o["Qty"] or 0
            inc_mv[o["Part # / Model"]][o["Vendor"]] += o["Qty"] or 0
        n_av = sum(1 for u in units if u["Derived Status"] == "Available")
        sample = units[0]["Model"] if units else inc[0]["Part # / Model"]
        entries = [c for c in compat.values() if any(family_matches(t, fam, sample) for t in c["tokens"])]
        base = OrderedDict([("Location", loc), ("Machine Family", fam),
                            ("Models On Hand", ", ".join("%s x%d" % kv for kv in models.most_common())),
                            ("Machines On Hand", len(units)), ("Machines Available", n_av),
                            ("Machines On Order (incoming)", num(sum(inc_models.values()))),
                            ("Models On Order", ", ".join("%s x%s (%s)" % (m, num(q), vend_label(inc_mv[m])) for m, q in inc_models.most_common()))])
        seen, rows_here = set(), []
        for c in sorted(entries, key=lambda c: c["pb"]):
            if c["pb"] in seen:
                continue
            seen.add(c["pb"])
            same = [x for x in entries if x["pb"] == c["pb"]]
            per = {L: num(avail[c["pb"]].get(L, 0)) for L in LOCS}
            types = sorted({t for x in same for t in x["types"]})
            strong_src = any(t != "Loose-attachment tab grouping" for x in same for t in x["types"])
            generic_only = all(re.search(r"tractor", x["fam"], re.I) for x in same) and not strong_src
            fit_note = ""
            if generic_only:
                gf = generic_tractor_fit(c["pb"], fam)
                if gf == "no":
                    continue
                fit_note = "Generic tractor group: fit not specified - verify" if gf == "unspecified" else "Generic tractor group; part # prefix matches series"
            inc_tot = num(sum(incoming_att[c["pb"]].values()))
            if sum(per.values()) == 0 and not strong_src and not inc_tot:
                continue   # listed-only parts with no stock anywhere are on the Compat Map tab instead
            r = OrderedDict(base)
            r.update([("Compatible Part #", c["pb"]),
                      ("Part Variants Seen", ", ".join(sorted(variants_seen.get(c["pb"], set()) | {v for x in same for v in x["variants"]}))),
                      ("Description", next((x["desc"] for x in same if x["desc"]), "") or PART_DESC.get(c["pb"], "")),
                      ("Attachment Group(s)", " ; ".join(sorted({x["fam"] for x in same}))),
                      ("Avail Qty @ This Location", per.get(loc)),
                      ("Avail @ Sandy", per["Sandy"]), ("Avail @ Springville", per["Springville"]), ("Avail @ St. George", per["St. George"]),
                      ("Avail @ Other Locations", num(sum(v for L, v in per.items() if L != loc))),
                      ("Counted @ This Location (incl. sold/mounted)", num(counted[c["pb"]].get(loc, 0))),
                      ("On Order @ This Location (incoming)", inc_here(c["pb"], loc) if loc != INC_LOC else None),
                      ("On Order Vendor @ This Location", inc_vendors(c["pb"], loc) if loc != INC_LOC else None),
                      ("On Order - Unassigned (incoming)", num(incoming_att[c["pb"]].get(UNASSIGNED, 0))),
                      ("On Order - All (incoming)", inc_tot), ("On Order Vendor - All", inc_vendors(c["pb"])),
                      ("Compat Source", " + ".join(types)), ("Fit Note", fit_note),
                      ("Compat Evidence (rows)", "; ".join(sorted({sx for x in same for sx in x["srcs"]}))[:200])])
            rows_here.append(r)
        if not rows_here:
            r = OrderedDict(base)
            r.update([("Compatible Part #", "(none listed in sheet)"), ("Part Variants Seen", ""), ("Description", ""),
                      ("Attachment Group(s)", ""), ("Avail Qty @ This Location", None), ("Avail @ Sandy", None),
                      ("Avail @ Springville", None), ("Avail @ St. George", None), ("Avail @ Other Locations", None),
                      ("Counted @ This Location (incl. sold/mounted)", None), ("On Order @ This Location (incoming)", None),
                      ("On Order Vendor @ This Location", None),
                      ("On Order - Unassigned (incoming)", None), ("On Order - All (incoming)", None), ("On Order Vendor - All", None),
                      ("Compat Source", ""), ("Fit Note", ""), ("Compat Evidence (rows)", "")])
            rows_here.append(r)
        compat_rows += rows_here

NOFIT = "(fit not specified)"
inc_desc = {}
for o in KUBOTA:
    inc_desc.setdefault(part_base(o["Part # / Model"]), o["Description"])
for loc in LOCS + [INC_LOC]:
    inc_key = UNASSIGNED if loc == INC_LOC else loc
    for pb in sorted(pb for pb in incoming_att if incoming_att[pb].get(inc_key) and not known_fit(pb)[0]
                     and not any(r["Compatible Part #"] == pb and r["Location"] == loc for r in compat_rows)):
        _, gen = known_fit(pb)
        compat_rows.append(OrderedDict([("Location", loc), ("Machine Family", NOFIT), ("Models On Hand", ""), ("Machines On Hand", 0),
            ("Machines Available", 0), ("Machines On Order (incoming)", 0), ("Models On Order", ""),
            ("Compatible Part #", pb), ("Part Variants Seen", ", ".join(sorted(variants_seen.get(pb, set())))),
            ("Description", inc_desc.get(pb, "") or PART_DESC.get(pb, "")), ("Attachment Group(s)", " ; ".join(gen)),
            ("Avail Qty @ This Location", None), ("Avail @ Sandy", None), ("Avail @ Springville", None), ("Avail @ St. George", None),
            ("Avail @ Other Locations", None), ("Counted @ This Location (incl. sold/mounted)", None),
            ("On Order @ This Location (incoming)", inc_here(pb, loc) if loc != INC_LOC else None),
            ("On Order Vendor @ This Location", inc_vendors(pb, loc) if loc != INC_LOC else None),
            ("On Order - Unassigned (incoming)", num(incoming_att[pb].get(UNASSIGNED, 0))),
            ("On Order - All (incoming)", num(sum(incoming_att[pb].values()))), ("On Order Vendor - All", inc_vendors(pb)),
            ("Compat Source", "On-order file only"),
            ("Fit Note", "Incoming attachment, fit not specified" + (" (generic tractor group only)" if gen else " (not in compat map)")),
            ("Compat Evidence (rows)", "; ".join("%s R%d" % (o["Source File"], o["Source Row"]) for o in KUBOTA
                                                 if part_base(o["Part # / Model"]) == pb and o["Counts as On Order"] == "Yes" and o["Location"] == inc_key)[:200])]))

compact_rows = []
for loc in LOCS + [INC_LOC]:
    for fam in sorted({r["Machine Family"] for r in compat_rows if r["Location"] == loc}):
        rs = [r for r in compat_rows if r["Location"] == loc and r["Machine Family"] == fam]
        units = mach[loc][fam] if loc in mach and fam in mach[loc] else []
        real = [r for r in rs if r["Compatible Part #"] != "(none listed in sheet)"]
        gen = [r for r in real if r.get("Fit Note", "").startswith("Generic tractor group: fit")]
        real = [r for r in real if r not in gen]
        here = [r for r in real if r["Avail Qty @ This Location"]]
        other = [r for r in real if not r["Avail Qty @ This Location"] and r["Avail @ Other Locations"]]
        def fmt_other(r):
            parts = ["%s %s" % (L.replace("Springville", "SPV").replace("St. George", "STG"), r["Avail @ " + L]) for L in LOCS if L != loc and r["Avail @ " + L]]
            return "%s (%s)" % (r["Compatible Part #"], ", ".join(parts))
        compact_rows.append(OrderedDict([
            ("Location", loc), ("Machine Family", fam), ("Category", "Incoming attachments - fit unknown" if fam == NOFIT else category(fam)),
            ("Models On Hand", rs[0]["Models On Hand"] if rs else ""), ("Machines On Hand", len(units)),
            ("Machines Available", sum(1 for u in units if u["Derived Status"] == "Available")),
            ("Machines On Order (incoming)", rs[0]["Machines On Order (incoming)"] if rs else 0),
            ("Models On Order", rs[0]["Models On Order"] if rs else ""),
            ("# Compatible Parts Available Here", len(here)),
            ("Compatible Attachments Available Here (part x qty)", ", ".join("%s x%s" % (r["Compatible Part #"], r["Avail Qty @ This Location"]) for r in here)),
            ("# Only At Other Locations", len(other)),
            ("Compatible Attachments Only At Other Locations", ", ".join(fmt_other(r) for r in other)),
            ("Listed Compatible, None Available Anywhere", "" if fam == NOFIT else ", ".join(r["Compatible Part #"] for r in real if not r["Avail Qty @ This Location"] and not r["Avail @ Other Locations"])),
            ("Generic Tractor Attachments Here (fit not specified)", ", ".join("%s x%s" % (r["Compatible Part #"], r["Avail Qty @ This Location"]) for r in gen if r["Avail Qty @ This Location"])),
            ("Compatible Attachments On Order (incoming: part x qty, this location / unassigned)",
             ", ".join("%s x%s (%s%s)" % (r["Compatible Part #"], r["On Order @ This Location (incoming)"] or r["On Order - Unassigned (incoming)"],
                                         r["On Order Vendor @ This Location"] if r["On Order @ This Location (incoming)"] else inc_vendors(r["Compatible Part #"], INC_LOC),
                                         "" if r["On Order @ This Location (incoming)"] else ", unassigned")
                       for r in real + gen if (r["On Order @ This Location (incoming)"] or r["On Order - Unassigned (incoming)"]))),
        ]))

compat_map_rows = []
for c in sorted(compat.values(), key=lambda c: (c["fam"].upper(), c["pb"])):
    compat_map_rows.append(OrderedDict([
        ("Attachment Group (as written)", c["fam"]),
        ("Fits Machine Families", ", ".join(t.replace("*", "-series") for t in c["tokens"]) or "(general)"),
        ("Part # (base)", c["pb"]), ("Variants", ", ".join(sorted(c["variants"]))),
        ("Description", c["desc"] or PART_DESC.get(c["pb"], "")),
        ("Avail @ Sandy", num(avail[c["pb"]].get("Sandy", 0))), ("Avail @ Springville", num(avail[c["pb"]].get("Springville", 0))),
        ("Avail @ St. George", num(avail[c["pb"]].get("St. George", 0))),
        ("On Order (incoming, all)", num(sum(incoming_att[c["pb"]].values()))), ("On Order Vendor", inc_vendors(c["pb"])),
        ("Source Type", " + ".join(sorted(c["types"]))), ("Listed At", ", ".join(sorted(c["locs"]))),
        ("Source Rows (first 6)", "; ".join(c["srcs"][:6]) + (" ..." if len(c["srcs"]) > 6 else ""))]))

# ---------------------------------------------------------------- IDs
# Kelly (10/12): within each location, each Equipment category runs oldest to newest by Date-In (blank dates last; ties keep sheet order)
_cat_rank = {}
for _e in equipment: _cat_rank.setdefault((_e["Location"], _e["Category"]), len(_cat_rank))
_loc_rank = {L: i for i, L in enumerate(LOCS)}
equipment.sort(key=lambda e: (_loc_rank.get(e["Location"], len(LOCS)), _cat_rank[(e["Location"], e["Category"])],
                              as_date(e["Date-In"]) is None, as_date(e["Date-In"]) or dt.date.max))
for i, r in enumerate(equipment, 1): r["Record ID"] = "EQ-%04d" % i
for r in attachments:      # note physical-count overrides that differ from the Wholegoods sheet
    if r.get("_phys") and r["_phys"][1] != r["_phys"][2]:
        _d = dt.datetime.strptime(r["_phys"][0], "%Y-%m-%d").strftime("%Y-%m-%d")
        r["Notes"] = ((r["Notes"] + " | ") if r["Notes"] else "") + "Physical count %s: %s on hand; Wholegoods sheet shows %s" % (_d, num(r["_phys"][2]), num(r["_phys"][1]))
for i, r in enumerate(attachments, 1): r["Record ID"] = "AT-%04d" % i
def internal_vendor(o):
    t, tab = s(o["Type"]), s(o["Source Tab"]).lower()
    if t.startswith("Quantity on Order"): return "QOO (inventory sheet)"
    if t.startswith("Transfer request") or "transfer request" in tab: return "BEC Transfer Request"
    if "order request" in t.lower() or "order request" in tab: return "BEC Order Request"
    if "we owe" in tab: return "BEC We Owe"
    if t.startswith("Noted on equipment row"): return "BEC Equipment Note"
    return "BEC (Google Sheet)"
for o in on_order:
    if not o["Vendor"]:
        o["Vendor"] = internal_vendor(o)
VENDOR_ORDER = ["Kubota", "LandPride", "Werk Brau"]
def vendor_rank(v):
    return (VENDOR_ORDER.index(v), v) if v in VENDOR_ORDER else (len(VENDOR_ORDER) + (0 if not v.startswith("Unknown") else -0.5), v)
LOC_ORDER = LOCS + [UNASSIGNED]
on_order.sort(key=lambda o: (vendor_rank(o["Vendor"]), LOC_ORDER.index(o["Location"]) if o["Location"] in LOC_ORDER else len(LOC_ORDER),
                             o["Delivery Date"] is None, as_date(o["Delivery Date"]) or dt.date.max, s(o["Source File"]), s(o["Source Tab"]), o["Source Row"] or 0))
for i, r in enumerate(on_order, 1): r["Record ID"] = "OO-%04d" % i
for i, r in enumerate(used_rows, 1): r["Record ID"] = "US-%03d" % i
sold_listed.sort(key=lambda r: (r["Type"], r["Location"], r["Source Tab"], r["Source Row"]))
for i, r in enumerate(sold_listed, 1): r["Record ID"] = "SL-%03d" % i
SEV_ORDER = {"High": 0, "Medium": 1, "Low": 2}
issues.sort(key=lambda x: (SEV_ORDER[x["Severity"]], x["Issue Type"], x["Location"], x["Source"]))
for i, r in enumerate(issues, 1):
    r["Issue ID"] = "IS-%04d" % i
    r.move_to_end("Issue ID", last=False)

# ---------------------------------------------------------------- write workbook
HDR_FILL = PatternFill("solid", fgColor="1F4E78")
HDR_FONT = Font(bold=True, color="FFFFFF")
TITLE_FONT = Font(bold=True, size=14, color="1F4E78")
SUB_FONT = Font(bold=True, size=12, color="1F4E78")
THIN = Side(style="thin", color="D9D9D9")
SEV_FILL = {"High": "F8CBAD", "Medium": "FFE699", "Low": "E2EFDA"}
STATUS_FILL = {"Delivery date passed - not counted": "D9D9D9", "Cancelled - not counted": "D9D9D9",
               "Available": "E2EFDA", "Sold / Delivered": "F8CBAD", "Sold": "F8CBAD", "Shipped (verify)": "F8CBAD",
               "Sale in progress": "FFE699", "Pending / committed": "FFE699", "Hold - do not sell": "F4B084",
               "Customer assigned (status blank)": "FFF2CC", "Mounted / installed on machine": "DDEBF7",
               "Transfer out noted (verify)": "D9D9D9", "Missing (per notes)": "F4B084", "Rental": "DDEBF7"}
WRAP_COLS = {"Mounted Attachments", "Notes", "Detail", "Suggested Action", "Description", "Customer / SO# (raw)",
             "Models On Hand", "Status Notes (raw)", "Source", "Source Rows (first 6)", "Part Notes (header row)",
             "For Machine / Notes", "Inventory Checks", "Part Variants Seen", "Attachment Group(s)", "Serial / ID (raw)",
             "Compatible Attachments Available Here (part x qty)", "Compatible Attachments Only At Other Locations",
             "Listed Compatible, None Available Anywhere", "Compat Evidence (rows)", "Group Check",
             "Generic Tractor Attachments Here (fit not specified)", "Reason(s)", "Sold Sheet Entry", "Possible Arrival Match",
             "Other Columns (raw)", "Compatible Attachments On Order (incoming: part x qty, this location / unassigned)", "Models On Order"}
NARROW = {"Record ID": 9, "Issue ID": 9, "Source Row": 8, "Location": 11, "Severity": 9, "Qty Counted": 8,
          "Available Qty": 9, "Machines On Hand": 9, "Machines Available": 9}

out = openpyxl.Workbook()
out.remove(out.active)

def write_table(ws, rows, cols=None, status_col=None, freeze_col=3):
    if not rows:
        ws["A1"] = "(no records found)"
        return
    cols = cols or [k for k in rows[0].keys() if not k.startswith("_")]
    for j, c in enumerate(cols, 1):
        cell = ws.cell(1, j, c)
        cell.fill, cell.font = PatternFill("solid", fgColor="1F4E78"), HDR_FONT
        cell.alignment = Alignment(wrap_text=True, vertical="center")
    for i, r in enumerate(rows, 2):
        for j, c in enumerate(cols, 1):
            v = r.get(c)
            cell = ws.cell(i, j, None if v == "" else v)
            if isinstance(v, (dt.date, dt.datetime)):
                cell.number_format = "yyyy-mm-dd"
            cell.alignment = Alignment(wrap_text=c in WRAP_COLS, vertical="top")
        if status_col and r.get(status_col) in STATUS_FILL:
            ws.cell(i, cols.index(status_col) + 1).fill = PatternFill("solid", fgColor=STATUS_FILL[r[status_col]])
        elif status_col and s(r.get(status_col)).startswith("On order ("):
            ws.cell(i, cols.index(status_col) + 1).fill = PatternFill("solid", fgColor="DDEBF7")
        if "Severity" in cols and r.get("Severity") in SEV_FILL:
            ws.cell(i, cols.index("Severity") + 1).fill = PatternFill("solid", fgColor=SEV_FILL[r["Severity"]])
    for j, c in enumerate(cols, 1):
        if c in NARROW:
            w = NARROW[c]
        else:
            longest = max([len(s(r.get(c))) for r in rows] + [min(len(c), 18)])
            w = min(longest + 2, 55 if c in WRAP_COLS else 32)
        ws.column_dimensions[get_column_letter(j)].width = max(w, 8)
    ws.auto_filter.ref = "A1:%s%d" % (get_column_letter(len(cols)), len(rows) + 1)
    ws.freeze_panes = ws.cell(2, freeze_col)
    ws.row_dimensions[1].height = 36

# ---- Summary
S = out.create_sheet("Summary")
S["A1"] = "BEC Inventory Tracker - Summary"; S["A1"].font = TITLE_FONT
S["A2"] = "Built %s from %s. Counts come from the on-hand tabs; see the notes at the bottom for the rules." % (TODAY.strftime("%Y-%m-%d"), SRC.split("/")[-1])
S["A2"].font = Font(italic=True, color="595959")
srow = 4

def sum_table(title, header, data, note=None):
    global srow
    S.cell(srow, 1, title).font = SUB_FONT; srow += 1
    if note:
        S.cell(srow, 1, note).font = Font(italic=True, color="595959"); srow += 1
    for j, h in enumerate(header, 1):
        c = S.cell(srow, j, h); c.fill, c.font = PatternFill("solid", fgColor="1F4E78"), HDR_FONT
        c.alignment = Alignment(wrap_text=True, horizontal="center", vertical="center")
    S.row_dimensions[srow].height = 45
    srow += 1
    for d in data:
        for j, v in enumerate(d, 1):
            c = S.cell(srow, j, v)
            c.border = Border(bottom=THIN)
            if s(d[0]).upper() == "TOTAL":
                c.font = Font(bold=True)
                c.fill = PatternFill("solid", fgColor="DDEBF7")
        srow += 1
    srow += 1

ov = []
for L in LOCS + ["TOTAL"]:
    E = [e for e in equipment if L == "TOTAL" or e["Location"] == L]
    A = [a for a in attachments if L == "TOTAL" or a["Location"] == L]
    st = Counter(e["Derived Status"] for e in E)
    SL = [x for x in sold_listed if L == "TOTAL" or x["Location"] == L]
    ov.append([L, len(E), st["Available"], st["Sale in progress"], st["Customer assigned (status blank)"],
               st["Hold - do not sell"] + st["Rental"] + st["Transfer out noted (verify)"],
               num(sum(a["Qty Counted"] for a in A)), num(sum(a["Available Qty"] for a in A)),
               len({a["_pb"] for a in A if a["Qty Counted"]}),
               sum(1 for x in SL if x["Type"] == "Machine"),
               sum(1 for x in SL if x["Type"] != "Machine"), num(sum(x["Qty Counted on Tab"] or 0 for x in SL if x["Type"] != "Machine")),
               len([i for i in issues if (L == "TOTAL" or L in i["Location"]) and i["Severity"] == "High"])])
    KCL = [o for o in KUBOTA if o["Counts as On Order"] == "Yes" and (L == "TOTAL" or o["Location"] == L)]
    row_ = ov[-1]
    row_.insert(3, num(sum(o["Qty"] or 0 for o in KCL if o["Item Class"] == "Machine")))       # after Machines available
    row_.insert(9, num(sum(o["Qty"] or 0 for o in KCL if o["Item Class"] == "Attachment")))    # after loose units available
sum_table("1. On hand by location",
          ["Location", "Machines on hand", "Machines available", "Machines on order (incoming, counted)", "Sale in progress (flagged, still on hand)", "Customer assigned, status blank",
           "Hold / rental / transfer-out", "Loose attachment units on hand",
           "Loose attachment units available", "Attachment units on order (incoming, counted)", "Distinct attachment part #s on hand",
           "Machines moved to 'Sold - Still Listed'", "Attachment rows moved to 'Sold - Still Listed'", "Attachment units moved (were counted)",
           "High-severity issues"], ov,
          "Machines = one row per unit on the three Equipment tabs. Attachments = loose-attachment tabs only (mounted attachments ride with the machine). "
          "Sold, delivered or shipped units, machines whose serial is on the Sold Sheet, and loose attachments sold on their own or tied to a sold machine are NOT counted; they are on the 'Sold - Still Listed' tab.")

fams = sorted({e["Model Family"] or "(none)" for e in equipment}, key=lambda f: (category(f), f))
data = []
for f in fams:
    rv, tot, tav = [f, category(f)], 0, 0
    for L in LOCS:
        E = [e for e in equipment if e["Location"] == L and (e["Model Family"] or "(none)") == f]
        av = sum(1 for e in E if e["Derived Status"] == "Available")
        rv += [len(E) or None, av or None]; tot += len(E); tav += av
    data.append(rv + [tot, tav])
tot_row = ["TOTAL", ""]
for L in LOCS:
    E = [e for e in equipment if e["Location"] == L]
    tot_row += [len(E), sum(1 for e in E if e["Derived Status"] == "Available")]
data.append(tot_row + [len(equipment), sum(1 for e in equipment if e["Derived Status"] == "Available")])
sum_table("2. Machines on hand by model family",
          ["Model Family", "Category"] + sum((["%s on hand" % L, "%s available" % L] for L in LOCS), []) + ["Total on hand", "Total available"], data)

def sum_group(a):
    g = a["Compatible Model Family"] or "(no group)"
    return g + "  [mis-filed rows, header likely missing]" if a["Group Check"] else g
groups = sorted({sum_group(a) for a in attachments}, key=lambda x: x.strip().upper())
data = []
for gname in groups:
    rv, tc, ta = [gname.strip()], 0, 0
    for L in LOCS:
        A = [a for a in attachments if a["Location"] == L and sum_group(a) == gname]
        c, av = num(sum(a["Qty Counted"] for a in A)), num(sum(a["Available Qty"] for a in A))
        rv += [c or None, av or None]; tc += c; ta += av
    data.append(rv + [num(tc), num(ta)])
tot_row = ["TOTAL"]
for L in LOCS:
    A = [a for a in attachments if a["Location"] == L]
    tot_row += [num(sum(a["Qty Counted"] for a in A)), num(sum(a["Available Qty"] for a in A))]
data.append(tot_row + [num(sum(a["Qty Counted"] for a in attachments)), num(sum(a["Available Qty"] for a in attachments))])
sum_table("3. Loose attachments by compatible model group (units)",
          ["Attachment Group (header on tab)"] + sum((["%s counted" % L, "%s available" % L] for L in LOCS), []) + ["Total counted", "Total available"], data,
          "Group names are normalized (e.g. St. George's 'U55, KX057' = 'KX057 / U55'); the as-written header is kept on the Attachments tab. "
          "Rows marked 'mis-filed' sit under a header that doesn't fit them (e.g. tractor/RTV parts under Sandy's SSV/SVL header), so they're shown separately. See Issues.")

def kb_bucket(o):
    d = o["Derived Status"]
    if d.startswith("On order (delivery"): return "On order - has delivery date (today or later)"
    if d.startswith("On order"): return "On order - no delivery date"
    return d
for f in ORDER_FILES:
    if f.get("dup_of"):
        continue
    L_ = [o for o in KUBOTA if o["Source File"] == f["file"] and o["Source Tab"] == f["sheet"]]
    b = Counter(kb_bucket(o) for o in L_); bu = Counter()
    for o in L_:
        bu[kb_bucket(o)] += o["Qty"] or 0
    order_ = ["On order - has delivery date (today or later)", "On order - no delivery date", "Delivery date passed - not counted", "Cancelled - not counted"]
    order_ += sorted(set(b) - set(order_))
    data = [[k, b[k], num(bu[k]), "Yes" if k.startswith("On order") else "No"] for k in order_ if b[k]]
    data.append(["TOTAL", len(L_), num(sum(bu.values())), ""])
    lp_ = f.get("vendor") == "LandPride"
    wb_ = f.get("vendor") == "Werk Brau"
    if wb_:
        dups = [g_ for g_ in ORDER_FILES if g_.get("dup_of") == f["file"]]
        ords = sorted({o["SO #"] for o in L_})
        sum_table("4a. Werk Brau on-order file: %s%s" % (f["file"], " (order %s)" % ", ".join(ords) if ords else ""),
                  ["Line status", "Lines", "Units (qty)", "Counts as on order?"], data,
                  "Delivery date = Requested_Delivery_Date in Excel Data, or Approx. Ship Date on confirmations. Lines whose date is before %s are not counted; "
                  "Werk Brau lines count whether or not the PO is a STOCK PO. Customer/retail-named, cancelled and undetermined-store lines do not count. Excel uses Outstanding_Qty, not overview pivot counts. Location = ship-to address; a PO naming multiple locations is flagged 'split pending'. FREIGHT lines are skipped.%s"
                  % (TODAY.strftime("%Y-%m-%d"),
                     (" Confirmation PDF(s) also in the folder for the same order(s): %s - parsed and checked (%s) but not counted again."
                      % (", ".join(g_["file"] for g_ in dups),
                         "; ".join("order %s: %s units, lines %s vs Total USD %s" % (g_["order_no"], num(g_["pdf_units"]), "{:,.2f}".format(g_["pdf_line_sum"]),
                                   "{:,.2f}".format(g_["pdf_total"]) if g_["pdf_total"] is not None else "?") for g_ in dups))) if dups else ""))
        continue
    sum_table("4a. %s on-order file: %s%s" % ("LandPride" if lp_ else "Kubota", f["file"], "" if lp_ else " (sheet '%s')" % f["sheet"]),
              ["Line status", "Lines", "Units (%s)" % ("QUANTITY_ORDERED" if lp_ else "Order Qty"), "Counts as on order?"], data,
              "Delivery date = the '%s' column. Lines whose delivery date is before %s are not counted; a date of today or later, or no date, counts. Cancelled lines are not counted.%s"
              % (f["delivery_col"] or "(none found)", TODAY.strftime("%Y-%m-%d"),
                 " PEG_DATE = promised ship/delivery date; REQUIRED_DATE equals ENTERED_DATE on every line (request/entry date) and the LOAD_BOL date is the actual ship date, so both are kept raw. Location = ship-to city/address (DEALER is the billing dealer). All items are Land Pride implements (attachments)." if lp_ else ""))
KC = [o for o in KUBOTA if o["Counts as On Order"] == "Yes"]
classes = ["Machine", "Attachment", "Machine option (telematics modem)", "Machine option (tires)"]
classes += sorted({o["Item Class"] for o in KC} - set(classes))
data = []
for L in LOCS + ([UNASSIGNED] if any(o["Location"] == UNASSIGNED for o in KC) else []) + ["TOTAL"]:
    R = [o for o in KC if L == "TOTAL" or o["Location"] == L]
    data.append([L] + [num(sum(o["Qty"] or 0 for o in R if o["Item Class"] == c)) for c in classes] + [len(R)])
data_lp = []
for vend_ in ("LandPride", "Werk Brau"):
    for L in LOCS + ["TOTAL"]:
        R = [o for o in KC if (L == "TOTAL" or o["Location"] == L) and o["Type"] == "%s order file" % vend_]
        data_lp.append([L + " (of which %s)" % vend_, "", num(sum(o["Qty"] or 0 for o in R))] + [""] * (len(classes) - 2) + [len(R)])
sum_table("4b. Counted on-order units by location (all on-order files: Kubota + LandPride + Werk Brau)", ["Location"] + ["%s units" % c for c in classes] + ["Lines"], data + data_lp,
          "Kubota location = ship-to dealer # (%s); LandPride and Werk Brau location = ship-to city/address. Kubota retail orders and Werk Brau customer/retail-named or cancelled POs are excluded (non-STOCK POs count). Possible early arrivals remain counted and flagged on the On Order tab."
          % ", ".join("%s = %s" % kv for kv in sorted(DEALER_LOCATIONS.items())))
data = []
vl = defaultdict(list)
for o in on_order:
    vl[(o["Vendor"], o["Location"] or "(no location)")].append(o)
def _vrow(label, loc, R, internal):
    cnt = [o for o in R if o["Counts as On Order"] == "Yes"]
    if internal:
        return [label, loc, None, None, None, None, None, None, len(R), "Google Sheet list: shown on On Order, not added to incoming counts"]
    u = lambda cls: num(sum(o["Qty"] or 0 for o in cnt if o["Item Class"] == cls))
    other = num(sum(o["Qty"] or 0 for o in cnt if o["Item Class"] not in ("Machine", "Attachment")))
    return [label, loc, u("Machine"), u("Attachment"), other, len(cnt),
            sum(1 for o in R if o["Derived Status"].startswith("Delivery date passed")),
            sum(1 for o in R if o["Derived Status"].startswith("Cancelled")), len(R), ""]
vendors_ = sorted({v for v, _ in vl}, key=vendor_rank)
for v in vendors_:
    internal = not any(is_file_line(o) for (vv, _), R in vl.items() if vv == v for o in R)
    locs_ = sorted({L for vv, L in vl if vv == v}, key=lambda L: LOC_ORDER.index(L) if L in LOC_ORDER else 99)
    for i_, L in enumerate(locs_):
        data.append(_vrow(v if i_ == 0 else "", L, vl[(v, L)], internal))
    if len(locs_) > 1:
        data.append(_vrow("", "%s total" % v, [o for (vv, _), R in vl.items() if vv == v for o in R], internal))
data.append(_vrow("TOTAL (vendor files)", "", KUBOTA, False))
sum_table("4b1. On order by Vendor x Location", ["Vendor", "Location", "Machine units (counted)", "Attachment units (counted)",
          "Machine option / other units (counted)", "Lines counted", "Lines not counted - delivery date passed", "Lines not counted - cancelled",
          "Total lines", "Note"], data,
          "Vendor comes from each file's column signature / header, not its name (Kubota export / LandPride CSV / Werk Brau CSV or 'Werk-Brau Order Confirmation' PDF), so new batches are labelled from their contents. "
          "A Werk-Brau PDF whose order # is already in a Werk Brau CSV is not counted twice. "
          "BEC We Owe / Transfer Request / Order Request / QOO / Equipment Note rows come from the Google Sheet and are listed only (same as before).")

data = []
for L in LOCS + ([UNASSIGNED] if any(o["Location"] == UNASSIGNED for o in KC) else []):
    mcl = Counter()
    for o in KC:
        if o["Item Class"] == "Machine" and o["Location"] == L:
            mcl[o["Part # / Model"]] += o["Qty"] or 0
    mc_ = sorted(mcl.items(), key=lambda kv: (-kv[1], kv[0]))
    cut = mc_[4][1] if len(mc_) >= 5 else 0
    for i_, (m_, n_) in enumerate([kv for kv in mc_ if kv[1] >= cut]):
        rank = 1 + sum(1 for kv in mc_ if kv[1] > n_)
        data.append([L if i_ == 0 else "", rank, m_, category(m_), num(n_)])
sum_table("4b2. Top 5 machine models on order per location (counted units; ties at rank 5 all shown)", ["Location", "Rank", "Model", "Category", "Units"], data)
mc = Counter(); mf = {}
for o in KC:
    if o["Item Class"] == "Machine":
        mc[o["Part # / Model"]] += o["Qty"] or 0; mf[o["Part # / Model"]] = o["Model Family"]
fc = Counter()
for o in KC:
    if o["Item Class"] == "Machine":
        fc[o["Model Family"]] += o["Qty"] or 0
data = [[f_, category(f_), num(n)] for f_, n in fc.most_common()] + [["TOTAL", "", num(sum(fc.values()))]]
sum_table("4c. Machines on order by model family (counted)", ["Model Family", "Category", "Units"], data)
ac = Counter(); ad = {}
for o in KC:
    if o["Item Class"] == "Attachment":
        ac[o["Part # / Model"]] += o["Qty"] or 0; ad[o["Part # / Model"]] = o["Description"]
data = [[p_, ad[p_][:70], num(n)] for p_, n in ac.most_common(15)]
sum_table("4d. Top attachments on order (counted, top 15)", ["Part #", "Description", "Units"], data)
oc = Counter((o["Type"], o["Derived Status"]) for o in on_order if not is_file_line(o))
data = [[t, st, n] for (t, st), n in sorted(oc.items())] + [["TOTAL", "", sum(oc.values())]]
sum_table("4e. Other on order / owed (from the Google Sheet)", ["Type", "Status", "Lines"], data,
          ("QOO = Quantity on Order (confirmed by Kelly). %d loose-attachment row(s) currently have a QOO filled in; they're listed as on order and not counted as on hand. "
           % sum(1 for o in on_order if o["Type"].startswith("Quantity on Order"))) + "We Owe has no location column.")

ic = Counter((i["Severity"], i["Issue Type"]) for i in issues)
data = [[sev, t, n] for (sev, t), n in sorted(ic.items(), key=lambda kv: (SEV_ORDER[kv[0][0]], -kv[1], kv[0][1]))] + [["TOTAL", "", len(issues)]]
sum_table("5. Data-quality issues (details on the Issues tab)", ["Severity", "Issue Type", "Count"], data)

S.cell(srow, 1, "Notes, rules & assumptions").font = SUB_FONT; srow += 1
for n in [
    "Kelly confirmed that delivered, shipped and sold units are not on hand. They are left out of every count, the Compatibility availability and this Summary, and listed on the 'Sold - Still Listed' tab with the reason and the matching Sold Sheet row so they can be removed from the Google Sheet. Sale-in-progress units (Quoted, Submitted to KTC, etc.) stay on hand and are flagged.",
    "The Google Sheet is the source of truth. Every record has Source Tab + Source Row so you can find it there. Re-run build_tracker.py after re-downloading.",
    "Equipment rows = rows with a serial (4+ characters incl. a digit) or a Location. Rows with only a Model are group headers; part #s listed on header rows feed the compatibility map.",
    "Model Family = the group header above the row, shortened to the model number (e.g. 'BX1880V-1' -> BX1880, 'RTV-X2' -> RTVX2). If the model doesn't start with the header (e.g. SSV65PHFRC under 'SCL1000'), the family comes from the model and the row is flagged. Headers without a model number ('Zero Turn Mower', 'M-Series') use the model. 'KX008-5' is treated as K008.",
    "Derived Status comes from keywords in Sale Status / Salesman / Customer / Notes / Mounted Attachments (SOLD, SHIPPED, Quoted, Submitted to KTC, DO NOT SELL, rental, transfer to...). Raw values are kept next to it. The equipment tabs' KEY column is ignored entirely (Kelly: not needed) and isn't written out.",
    "On-order Vendor column: detected from each file's column signature (VENDOR_SIGNATURES), not the file name; Google Sheet rows are labelled by source (BEC We Owe, BEC Transfer Request, BEC Order Request, QOO (inventory sheet), BEC Equipment Note). The On Order tab is sorted by Vendor, then Location, then Delivery Date (blank dates last).",
    "On-order files: every .xlsx, .csv and .pdf in %s is read (Kubota order exports; LandPride CSV recognised by its MODEL / ORDER_NUMBER / SHIP_TO columns, location from the ship-to city, delivery date = PEG_DATE; Werk Brau = Excel Data tab (Outstanding_Qty, Requested_Delivery_Date), the structured CSV written by werkbrau.py (order_no / part_no / base_part / approx_ship_date columns) or a 'Werk-Brau Order Confirmation' PDF dropped in directly, location from the ship-to address, delivery date = Approx. Ship Date, FREIGHT skipped; a PDF whose order # is already in a Werk Brau CSV is checked but not counted again). Order-level fields (Order#, PO, ship-to...) are filled down from merged cells. Delivery Date = 'Est Delivery Date'; other dates are kept raw. Lines with a delivery date before the run date are shown as 'Delivery date passed - not counted'; no date = still on order; cancelled = not counted. Machines/attachments are classified from the Product Description prefix (CONSTRUCTION / COMPACT UTILITY / UTILITY VEHICLE / AG EQUIPMENT = machine; ATTACHMENT / IMPLEMENT = attachment; TIRE and DCU telematics modems = machine options)." % ON_ORDER_DIR,
    "QOO on the loose-attachment tabs = Quantity on Order. Filled-in QOO values go to the On Order tab and never add to on-hand counts.",
    "Attachment qty: the QTY column when filled; otherwise 1 if any inventory box is ticked (an 'x' counts as a tick); otherwise 0, flagged as 'not counted'. Available Qty = Qty Counted only when Derived Status = Available.",
    "Physical-count overrides (physical_counts_*.json, e.g. the 2026-10-21 Land Pride stock-list count) set Qty Counted for the matching store + serial; Count Basis says 'Physical count', and Notes show the Wholegoods value when it differs. An override stops applying once that tab has a newer complete inventory.",
    "Inventory header dates with no year (e.g. 'Inventoried 9/10') are read as %d." % TODAY.year,
    "'St. George Loose Attachments o' is treated as an old snapshot and is NOT counted (see Issues).",
    "Sold Sheet: its layout shifts between blocks, so it's only used as a lookup for serials that also appear on on-hand tabs.",
    "Serials are compared ignoring spaces/tabs and case. Attachment serials are compared on part base (K7875A = K7875) + serial number.",
    "The unlabeled checkbox columns to the right of PDI'd on the equipment tabs (all blank/FALSE) are ignored.",
    "Compatibility sources: (1) loose-attachment group headers (e.g. 'KX030 / KX033 / U35 / KX040' -> KX030, KX033, U35, KX040); (2) part #s written on equipment group-header rows; (3) part #s seen in a machine's Mounted Attachments. A machine matches when its family/model starts with a token. 'Tractor B, BX, L, LX Series' matches B/BX/L/LX models.",
    "Parts that sit under a clearly wrong header (e.g. tractor parts under Sandy's SSV/SVL header) are not used for compatibility. The Compatibility tab lists parts in stock somewhere, or backed by source (2) or (3); the Compat Map tab lists every pairing found.",
    "Latest complete count = newest count column with at least half as many ticks as the best column. Partial counts in progress (Sandy loose 9/30, St. George equipment 9/29) are shown but not used to flag 'not ticked'.",
]:
    S.cell(srow, 1, "- " + n); srow += 1
S.column_dimensions["A"].width = 36
S.column_dimensions["B"].width = 30
for j in range(3, 17):
    S.column_dimensions[get_column_letter(j)].width = 14
S.freeze_panes = "A4"

# ---- Scott-format tabs (layout from Scott's INVENTORY TRACKER workbook, counts from our data) - right after Summary
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import scott_masters
MASTERS = scott_masters.build(out, globals())
if MASTERS:
    srow += 1
    S.cell(srow, 1, "Scott-format tabs (Equipment Master / Bucket Master)").font = SUB_FONT; srow += 1
    for n in [
        "Attachment-to-machine pairings (KUBOTA band of Bucket Master) follow Kelly's 'Attach - Equip' tab in %s; layout, model list and the Werk-Brau / Land Pride bands follow Scott's EQUIPMENT MASTER / BUCKET MASTER (%s). All counts are our live data - no quantity is read from either workbook. Blue italic rows were added from our data; see 'Masters - Flags' for added models, mismatches and machines without attachments." % (scott_masters.SCOTT_SRC, scott_masters.LAYOUT_SRC),
        "Bucket Master: a part listed on more than one row (e.g. K7876 and K7876-WB, or under two machine groups) shows the same units on each row; each unit is added into TOTAL from one row only (the Kubota row; Werk Brau on-order units from the Werk-Brau row). COUNT IN TOTAL: %d repeat rows marked '-', %d rows marked 'Part' (some numbers grey)." % (MASTERS["mirror_rows"], len(MASTERS["part_rows"])),
        "Equipment Master totals (Sandy OH / OO, Springville OH / OO, St. George OH / OO): %s. Bucket Master totals: %s." % (" / ".join(str(num(x)) for x in MASTERS["em_tot"]), " / ".join(str(num(x)) for x in MASTERS["bm_tot"])),
    ]:
        S.cell(srow, 1, "- " + n); srow += 1
    srow += 1
    vrows = []
    combos = sorted({b for (b, l) in MASTERS["vend_tot"]}, key=lambda b: (b == "Not determined", len(b.split(" / ")),
                    [scott_masters.DISPLAY_VEND.index(v) if v in scott_masters.DISPLAY_VEND else 9 for v in b.split(" / ")]))
    for vb in combos + ["TOTAL"]:
        rowv = [vb]
        for L in LOCS:
            for j in (0, 1):
                rowv.append(num(sum(v[j] for (b, l), v in MASTERS["vend_tot"].items() if l == L and (vb == "TOTAL" or b == vb))))
        rowv += [num(sum(x for x in rowv[1::2])), num(sum(x for x in rowv[2::2]))]
        vrows.append(rowv)
    sum_table("Attachments by vendor x location (units)", ["Vendor(s) offering the part"] + ["%s %s" % (L, t_) for L in LOCS for t_ in ("on hand", "on order")] + ["Total on hand", "Total on order"],
              vrows, note="Loose attachments counted on hand + counted attachment lines on order, each unit counted ONCE, grouped by every vendor that offers the "
              "part. A -WB / -08 suffix only means the same part is also sold by Werk-Brau / Land Pride (K7876 = K7876-WB), so 'Kubota / Werk-Brau' = the part "
              "is on both lists. Vendors come from Kelly's Attach - Equip (Kubota band), Scott's KUBOTA / LAND PRIDE / WERK BRAU lists and -WB / -08 rows, "
              "vendor notes on our sheets, and the order file each line came from. 'Not determined' = on none of those. Row-level reasons: Attachments tab 'Vendor Basis'.")

# ---- At-A-Glance (Kelly's AT-A-GLANCE layout, our live counts) - right after Summary
import at_a_glance
AAG = at_a_glance.build(out, MASTERS, globals(), index=out.sheetnames.index("Summary") + 1 if "Summary" in out.sheetnames else 0)
if AAG:
    srow += 1
    S.cell(srow, 1, "At-A-Glance tab").font = SUB_FONT; srow += 1
    for n in [
        "Same layout as the AT-A-GLANCE tab in Kelly's Attachments vs. Equipment workbook (%s - reference only, no numbers read from it), filled with our live counts: %d attachment rows in %d machine groups." % (AAG["layout_source"], AAG["rows"], AAG["groups"]),
        "Attachments on its list: %s on hand / %s on order; other attachments: %s / %s; all attachments %s / %s (= Bucket Master TOTAL). Machines in its groups: %s / %s; other machines: %s / %s; all machines %s / %s (= Equipment Master TOTAL)." % tuple(
            num(x) for x in (AAG["listed"] + AAG["other"] + (AAG["listed"][0] + AAG["other"][0], AAG["listed"][1] + AAG["other"][1]) + AAG["mach_groups"] + AAG["mach_other"] +
                             (AAG["mach_groups"][0] + AAG["mach_other"][0], AAG["mach_groups"][1] + AAG["mach_other"][1]))),
    ]:
        S.cell(srow, 1, "- " + n); srow += 1
    S.cell(srow, 1, "- Per location (attachments on hand / on order; machines on hand / on order): " + "; ".join(
        "%s %s / %s; %s / %s" % (L, num(AAG["loc"]["listed"][L][0] + AAG["loc"]["other"][L][0]), num(AAG["loc"]["listed"][L][1] + AAG["loc"]["other"][L][1]),
                                 num(AAG["loc"]["mach_groups"][L][0] + AAG["loc"]["mach_other"][L][0]), num(AAG["loc"]["mach_groups"][L][1] + AAG["loc"]["mach_other"][L][1]))
        for L in LOCS) + "."); srow += 1

# ---- RIMSS WGIDs (Kelly 10/21): persistent map from the verified v3 RIMSS match; one RIMSS record <-> one row only
WGID_LOG = Counter()
for _wf in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "rimss_wgid_*.json"))):
    import json as _json
    _tabs = {"Equipment": (equipment, lambda r: (r["Location"], s(r["Model"]), s(r["Serial #"]))),
             "Attachments": (attachments, lambda r: (r["Location"], s(r["Part #"]), s(r["Serial / ID (raw)"]), s(r["Serial (parsed)"]))),
             "Used": (used_rows, lambda r: (s(r["Make"]), s(r["Model"]), s(r["Serial #"])))}
    _ix = {}
    for _t, (_rows, _kf) in _tabs.items():
        _d = defaultdict(list)
        for _r in _rows: _d[tuple(_kf(_r))].append(_r)
        _ix[_t] = _d
    for _e in _json.load(open(_wf))["entries"]:
        _h = _ix[_e["tab"]].get(tuple(s(x) for x in _e["key"]), [])
        if not _h:      # model / serial corrected (RIMSS rule or override): the map key still has the sheet values
            _rows, _kf = _tabs[_e["tab"]]
            _h = [r_ for r_ in _rows if tuple(s(x) for x in _kf({**r_, **r_.get("_rimss_orig", {}), **({"Model": r_["_model_sheet"]} if r_.get("_model_sheet") and _e["tab"] == "Equipment" else {})})) == tuple(s(x) for x in _e["key"])]
        if len(_h) != 1: WGID_LOG["not applied: %d matching rows" % len(_h)] += 1; continue
        _cur = s(_h[0].get("WGID (RIMSS)"))
        if _cur and _cur != s(_e["wgid"]): WGID_LOG["not applied: row already has a different WGID"] += 1; continue
        _h[0]["WGID (RIMSS)"] = s(_e["wgid"]); WGID_LOG["filled " + _e["tab"]] += 1
print("RIMSS WGID map:", dict(WGID_LOG)); print("model overrides:", MODEL_OVR_LOG)
# Kelly 10/21: 'remove the Inventory checks' and 'remove group header' -> these columns are not written
DROP_COLS = {"Inventory Checks", "Group Header (as written)"}
_eq_cols = [k for k in equipment[0].keys() if not k.startswith("_") and k not in DROP_COLS] if equipment else None
write_table(out.create_sheet("Equipment"), equipment, cols=_eq_cols, status_col="Derived Status", freeze_col=6)   # frozen: Record ID .. Model Family
# Kelly (10/12): Attachments laid out like the Equipment tab - who/where/what first, then serial, qty + status, sale info, notes, audit/source last
ATT_ORDER = ["Record ID", "Location", "Compatible Model Family", "Part #", "Description", "Serial / ID (raw)",
             "Serial (parsed)", "WGID (RIMSS)", "Vendor", "Qty Counted", "Available Qty", "Qty on Order (QOO)", "Derived Status",
             "Sale Status (raw)", "Salesman", "Customer / SO# (raw)", "Notes", "Part Notes (header row)", "Bin / Storage (col A)",
             "QTY (raw)", "Alt Tag (SN: note)", "Last Inventoried", "Group Check", "Part # Source", "Vendor Basis",
             "Count Basis", "Flags", "Source Tab", "Source Row"]
_att_keys = [k for k in attachments[0].keys() if not k.startswith("_")] if attachments else []
_att_cols = [c for c in ATT_ORDER if c in _att_keys]
_att_cols[-3:-3] = [c for c in _att_keys if c not in _att_cols and c not in DROP_COLS]      # anything new lands just before Flags / Source
write_table(out.create_sheet("Attachments"), attachments, cols=_att_cols or None, status_col="Derived Status", freeze_col=5)   # frozen: Record ID .. Part #
write_table(out.create_sheet("On Order"), on_order, status_col="Derived Status", freeze_col=4)
write_table(out.create_sheet("Compatibility"), compact_rows, freeze_col=3)
write_table(out.create_sheet("Compat Detail"), compat_rows, freeze_col=3)
write_table(out.create_sheet("Compat Map"), compat_map_rows, freeze_col=4)
write_table(out.create_sheet("Used"), used_rows, freeze_col=5)
write_table(out.create_sheet("Sold - Still Listed"), sold_listed, freeze_col=5)
write_table(out.create_sheet("Issues"), issues, cols=["Issue ID", "Severity", "Issue Type", "Location", "Item (Model / Part #)",
                                                      "Serial", "Detail", "Suggested Action", "Source"], freeze_col=4)
# ---- Kelly 10/21: tidy Equipment Master / Bucket Master (same look as the Equipment tab; no data, merges or formulas changed)
def _tidy_master(ws, last_col, widths, text_cols, hide_cols=()):
    from openpyxl.styles import Font as _Fo, PatternFill as _PF, Border as _Bo, Side as _Si, Alignment as _Al
    NAVY, BAND, STRIPE = "1F4E78", "D9E1F2", "F2F2F2"
    thin = _Si(style="thin", color="BFBFBF"); box = _Bo(left=thin, right=thin, top=thin, bottom=thin)
    for col, w in widths.items(): ws.column_dimensions[col].width = w
    for col in hide_cols: ws.column_dimensions[col].hidden = True
    band_rows = set()
    for m in ws.merged_cells.ranges:
        if m.min_row == m.max_row and m.min_row > 2 and m.min_col == 2 and m.max_col >= 10: band_rows.add(m.min_row)
    tot = next((r for r in range(ws.max_row, 2, -1) if s(ws.cell(r, 1).value).startswith("TOTAL")), ws.max_row)
    for r in range(3, tot):      # category rows (e.g. WALK BEHIND MOWER): bold label in B, nothing in the count columns
        if ws.cell(r, 2).value and ws.cell(r, 2).font.bold and all(ws.cell(r, c).value in (None, "") for c in range(5, min(last_col, 12) + 1)):
            band_rows.add(r)
    rot = {(m.min_row, m.min_col): ws.cell(m.min_row, m.min_col).alignment.text_rotation for m in ws.merged_cells.ranges if m.min_col == 1 and m.max_row > m.min_row}
    stripe = 0
    for r in range(1, ws.max_row + 1):
        is_band = r in band_rows
        if 2 < r < tot and not is_band: stripe ^= 1
        for c in range(1, last_col + 1):
            cell = ws.cell(r, c); f = cell.font
            if (r, c) in rot and rot[(r, c)]:      # rotated store / vendor label in column A (its merge can start in the header row)
                cell.font = _Fo(name="Calibri", size=14, bold=True, color="FFFFFF" if r <= 2 else NAVY)
                cell.fill = _PF("solid", fgColor=NAVY if r <= 2 else BAND)
                cell.alignment = _Al(text_rotation=rot[(r, c)], horizontal="center", vertical="center", wrap_text=True)
            elif r <= 2:
                cell.font = _Fo(name="Calibri", size=14 if r == 1 else 10, bold=True, color="FFFFFF")
                cell.fill = _PF("solid", fgColor=NAVY)
                cell.alignment = _Al(horizontal="center", vertical="center", wrap_text=True)
            elif is_band:
                cell.font = _Fo(name="Calibri", size=10, bold=True, color=NAVY)
                cell.fill = _PF("solid", fgColor=BAND)
                cell.alignment = _Al(horizontal="left", vertical="center", indent=1)
            elif c == 1:
                cell.font = _Fo(name="Calibri", size=14 if len(s(cell.value)) > 3 else 10, bold=True, color=NAVY)
                cell.fill = _PF("solid", fgColor=BAND)
                cell.alignment = _Al(text_rotation=cell.alignment.text_rotation or 0, horizontal="center", vertical="center", wrap_text=True)
            elif r == tot:
                cell.font = _Fo(name="Calibri", size=11, bold=True, color=NAVY)
                cell.fill = _PF("solid", fgColor=BAND)
                if isinstance(cell.value, (int, float)) or s(cell.value).startswith("="): cell.number_format = "0;-0;;@"
            else:
                cell.font = _Fo(name="Calibri", size=10, bold=f.bold, italic=f.italic, color=f.color, underline=f.underline)
                cur = ((cell.fill.fgColor.rgb or "") if cell.fill is not None and cell.fill.fill_type == "solid" else "")
                cur = cur if isinstance(cur, str) else ""
                if not cur or cur[-6:] in ("FFFFFF", "000000", "F2F2F2", "ED7D31", "F4B084", "FFC000", "F79646"):
                    cell.fill = _PF("solid", fgColor=STRIPE) if stripe else _PF(fill_type=None)
                if c in text_cols:
                    cell.alignment = _Al(horizontal="left", vertical="top", wrap_text=True)
                elif isinstance(cell.value, (int, float)) or s(cell.value).startswith("="):
                    cell.alignment = _Al(horizontal="center", vertical="top")
                    cell.number_format = "0;-0;;@"
                else:
                    cell.alignment = _Al(horizontal=cell.alignment.horizontal or "left", vertical=cell.alignment.vertical or "top", wrap_text=True)
            cell.border = box

_tidy_master(out["Equipment Master"], 12,
             {"A": 9, "B": 26, "C": 1.5, "D": 1.5, "E": 10, "F": 10, "G": 11, "H": 10, "I": 11, "J": 10, "K": 30, "L": 50}, text_cols={11, 12})
_tidy_master(out["Bucket Master"], 17,
             {"A": 9, "B": 22, "C": 1.5, "D": 1.5, "E": 16, "F": 40, "G": 9, "H": 9, "I": 9, "J": 9, "K": 9, "L": 9, "M": 9,
              "N": 30, "O": 28, "P": 50, "Q": 34, "R": 2}, text_cols={6, 14, 15, 16, 17}, hide_cols=("R", "S", "T", "U", "V", "W", "X"))
# ---- print setup for the three print tabs (letter landscape, fit to width, header rows repeated, tab + date header, page # footer)
from openpyxl.worksheet.properties import PageSetupProperties
PRINT_GRIDLINES = {"At-A-Glance": True}      # Equipment / Bucket Master already have thin cell borders
PRINT_AS_OF = TODAY.strftime("%b %d, %Y").replace(" 0", " ")
PRINT_TABS = {"Equipment Master": ("L", "1:2", "Equipment Master"),
              "Bucket Master": ("M", "1:2", "Bucket Master (Master Attachments)"),     # N:Q reference text and hidden S:X helpers not printed
              "At-A-Glance": ("W", "1:2", "At-A-Glance")}
def _hf(s_):
    return s_.replace("&", "&&")
for _tab, (_lastcol, _titles, _label) in PRINT_TABS.items():
    if _tab not in out.sheetnames:
        continue
    _ws = out[_tab]
    _ws.print_area = "A1:%s%d" % (_lastcol, _ws.max_row)
    _ws.print_title_rows = _titles
    _ws.page_setup.orientation = "landscape"
    _ws.page_setup.paperSize = _ws.PAPERSIZE_LETTER
    _ws.page_setup.fitToWidth = 1
    _ws.page_setup.fitToHeight = 0
    _ws.page_setup.firstPageNumber = 1
    _ws.page_setup.useFirstPageNumber = True
    _ws.sheet_properties.pageSetUpPr = PageSetupProperties(fitToPage=True)
    _ws.page_margins.left = _ws.page_margins.right = 0.25
    _ws.page_margins.top = _ws.page_margins.bottom = 0.55
    _ws.page_margins.header = _ws.page_margins.footer = 0.2
    _ws.print_options.horizontalCentered = True
    _ws.print_options.gridLines = PRINT_GRIDLINES.get(_tab, False)
    for _h in (_ws.oddHeader, _ws.evenHeader, _ws.firstHeader):
        _h.left.text = ""      # Kelly 10/21: tab title is already row 1 of the sheet, so it is not repeated in the page header
        _h.right.text = _hf("BEC Inventory - as of %s" % PRINT_AS_OF); _h.right.size = 10
    for _h in (_ws.oddFooter, _ws.evenFooter, _ws.firstFooter):
        _h.center.text = "Page &P of &N"; _h.center.size = 9
        _h.left.text = _hf(_label); _h.left.size = 8
out.save(OUT)
# ---- size: pack losslessly (shared strings + max zip compression) and check against the OneDrive connector limit
import xlsx_pack, json
SIZE_WARN_BYTES = 950_000          # OneDrive create_or_update_file accepts at most 1 MB; keep a margin
raw_size = os.path.getsize(OUT)
final_size = xlsx_pack.pack(OUT)
print("Wrote", OUT, "(%s bytes; %s before packing)" % (format(final_size, ","), format(raw_size, ",")))
if final_size > SIZE_WARN_BYTES:
    print("WARNING: %s is %s bytes, over the %s-byte limit for the OneDrive upload (1 MB max). "
          "Consider moving the Compat Detail tab to a separate file." % (OUT, format(final_size, ","), format(SIZE_WARN_BYTES, ",")))
# ---- totals sidecar (read by sync_check.py for change summaries)
_L = ["Sandy", "Springville", "St. George"]
_tot = {"built_at": dt.datetime.now().isoformat(timespec="seconds"), "source": SRC, "file": OUT, "bytes": final_size,
        "machines": {L: {"on_hand": num(MASTERS["em_tot"][2 * i]), "on_order": num(MASTERS["em_tot"][2 * i + 1])} for i, L in enumerate(_L)} if MASTERS else {},
        "attachments": {L: {"on_hand": num(MASTERS["bm_tot"][2 * i]), "on_order": num(MASTERS["bm_tot"][2 * i + 1])} for i, L in enumerate(_L)} if MASTERS else {},
        "rows": {"equipment": len(equipment), "attachments": len(attachments), "on_order": len(on_order), "used": len(used_rows),
                 "sold_still_listed": len(sold_listed), "issues": len(issues)}}
with open(os.path.splitext(OUT)[0] + ".totals.json", "w") as fh:
    json.dump(_tot, fh, indent=1, default=str)
if AAG:
    print("at-a-glance variants (our part -> row)", AAG["variants"])
    print("at-a-glance per location", AAG["loc"])
print("on-order files", [(f["file"], f["sheet"], f["lines"], f["delivery_col"]) for f in ORDER_FILES])
print("file-line status", Counter((o["Type"], kb_bucket(o)) for o in KUBOTA))
print("sold-still-listed", len(sold_listed), Counter((r["Type"], r["Location"]) for r in sold_listed))
print("equipment", len(equipment), "| attachments", len(attachments), "| on_order", len(on_order), "| used", len(used_rows),
      "| compat compact", len(compact_rows), "| compat rows", len(compat_rows), "| compat map", len(compat_map_rows), "| issues", len(issues))

if PHYS_LOG:
    _c = Counter(m.split(":")[0].split(" (")[0] for _, m in PHYS_LOG)
    print("physical-count overrides:", dict(_c))
    for _e, _m in PHYS_LOG:
        if not _m.startswith("confirmed"): print("  ", _e["location"], _e["part"], _e["serial"], "->", _m)
