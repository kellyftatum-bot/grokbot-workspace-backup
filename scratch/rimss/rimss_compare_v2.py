#!/usr/bin/env python3
"""Compare the RIMSS Wholegood Count export with the tracker's on-hand data (read-only on both).
Usage: python3 rimss_compare.py RIMSS.xlsx TRACKER.xlsx OUT.xlsx"""
import sys, re, collections, datetime as dt, warnings
warnings.filterwarnings("ignore")
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter

RIMSS, TRK, OUT = sys.argv[1:4]
LOCS = ["Sandy", "Springville", "St. George"]
def N(x):
    k = re.sub(r"[^A-Z0-9]", "", str(x or "").strip().upper())
    return k.lstrip("0") or k if k.isdigit() else k      # numeric IDs: leading zeros don't matter (00085219 = 85219)
def s(x): return "" if x is None else str(x).strip()
def rloc(x):
    t = s(x).split("/")[-1].strip().lower()
    return {"sandy": "Sandy", "springville": "Springville", "st george": "St. George", "st. george": "St. George"}.get(t, s(x))
def pbase(p):
    k = N(p)
    k = re.sub(r"(WB|08)$", "", k) if re.match(r"^[A-Z]\d{4}", k) else k
    return k
def looks_pin(sr):
    raw = s(sr); k = N(raw)       # machine PIN / VIN: 14+ chars, letters + digits, no dash (attachment IDs are 'PART-SEQ')
    return "-" not in raw and " " not in raw and len(k) >= 14 and bool(re.search(r"[A-Z]", k)) and bool(re.search(r"\d", k))
SUFFIX = re.compile(r"(RENTAL|RETNAL|STG|SPR|SP|SG)$")
def alt_keys(raw):
    """RIMSS IDs with a store / rental tag or a variant letter: K7910B-1002SP -> K79101002, K7875-5009 - RENTAL -> K78755009."""
    out, k = set(), N(raw)
    k2 = SUFFIX.sub("", k)
    if k2 != k: out.add(k2)
    m = re.match(r"^([A-Z]{1,2}\d{4})[A-Z](\d.*)$", k2)
    if m: out.add(m.group(1) + m.group(2))
    return {x for x in out if len(x) >= 6}

# ---------------- RIMSS
ws = openpyxl.load_workbook(RIMSS).active
H = [c.value for c in ws[1]]
R = []
for row in ws.iter_rows(min_row=2, values_only=True):
    d = dict(zip(H, row))
    if not d.get("Wholegood Id"):
        continue      # totals row
    ad = d.get("Arrival Date")
    d["_arr"] = ad.date() if isinstance(ad, dt.datetime) else None
    d["_loc"] = rloc(d["Company Location"])
    d["_ser"], d["_stk"] = N(d["Serial Number"]), N(d["Stock Number"])
    desc0 = s(d["Description"]).split(" ")[0] if d["Description"] else ""
    d["_cands"] = {x for x in (N(d["Model"]), N(desc0), N(s(d["Serial Number"]).split("-")[0]), N(s(d["Stock Number"]).split("-")[0])) if len(x) >= 4}
    d["_alt"] = alt_keys(d["Serial Number"]) | alt_keys(d["Stock Number"])
    d["_m"] = None
    R.append(d)
rser = collections.Counter(d["_ser"] for d in R if d["_ser"])
for d in R:
    d["_dup"] = rser[d["_ser"]] > 1 if d["_ser"] else False

# ---------------- tracker
wb = openpyxl.load_workbook(TRK, read_only=True)
def tab(n):
    rows = list(wb[n].iter_rows(values_only=True)); h = rows[0]
    return [dict(zip(h, r)) for r in rows[1:] if any(v not in (None, "") for v in r)]
T = []
for e in tab("Equipment"):
    T.append(dict(kind="Machine", id=e["Record ID"], loc=e["Location"], model=s(e["Model"]), part="", ser=s(e["Serial #"]), keys={N(e["Serial #"])} - {""},
                  qty=1, status=s(e["Derived Status"]), datein=e["Date-In"].date() if isinstance(e["Date-In"], dt.datetime) else None,
                  stock=s(e["Stock # (RIMSS)"]), wgid=s(e["WGID (RIMSS)"]), src="%s!R%s" % (e["Source Tab"], e["Source Row"]), mounted=s(e["Mounted Attachments"]), notes=s(e["Notes"]),
                  nu="New", m=[]))
for u in tab("Used"):
    T.append(dict(kind="Machine (Used tab)", id=u["Record ID"], loc=rloc(u["RIMSS Location"]) if u.get("RIMSS Location") else "", model=s(u["Model"]), part="",
                  ser=s(u["Serial #"]), keys={N(u["Serial #"])} - {""}, qty=1, status="Used - %s" % s(u["Sold / Listing (col H)"]), datein=None,
                  stock=s(u["Stock # (RIMSS)"]), wgid=s(u["WGID (RIMSS)"]), src="%s!R%s" % (u["Source Tab"], u["Source Row"]), mounted="", nu="Used", m=[]))
for a in tab("Attachments"):
    part, sp, raw = s(a["Part #"]), s(a["Serial (parsed)"]), s(a["Serial / ID (raw)"])
    keys = {N(sp), N(raw), N(a.get("Alt Tag (SN: note)"))} - {""}; weak = set()
    for m_ in re.finditer(r"(?:serial|s/?n)\s*[:#]?\s*([A-Za-z0-9][A-Za-z0-9\-]{3,})", s(a.get("Notes")), re.I):
        keys.add(N(m_.group(1)))      # serial written in Notes, e.g. 'Serial: 175046-40120-1'
        sp = sp or m_.group(1)
    if sp and not N(sp).startswith(pbase(part)):
        keys.add(pbase(part) + N(sp))
    for v in (sp, raw):      # 'K74293A-2522431' / 'K7429A-2522422': part # + serial in one string -> RIMSS often has only the serial
        segs = [x for x in re.split(r"[-\s]+", s(v)) if x]
        if len(segs) >= 2 and len(N(segs[-1])) >= 5 and sum(ch.isdigit() for ch in segs[-1]) >= 5:
            keys.add(N(segs[-1]))
            if len(N(segs[-1])) < 6: weak.add(N(segs[-1]))   # short tail (HK01-3-32077): only counts if part # agrees
    for v in [sp, raw] + re.findall(r"(?:serial|s/?n)\s*[:#]?\s*([A-Za-z0-9-]{5,})", s(a.get("Notes")), re.I):
        if re.search(r"\d{4,}-\d{4,}-\d$", s(v)): keys.add(N(re.sub(r"-\d$", "", s(v))))   # '189194-10000-1' (our '-1' unit suffix)
    for k in list(keys):                       # our own store-tag suffix (K7966-1000STG)
        k2 = re.sub(r"(RENTAL|RETNAL|STG|SPR|SP|SG)$", "", k)
        if k2 != k and len(k2) >= 6: keys.add(k2)
    for v in (raw,):   # not Description: descriptions are often copied down the sheet                 # "8' Snowpush Utility SN:1175229"
        for m in re.findall(r"S/?N[:#\s]+([A-Za-z0-9-]{5,})", s(v), re.I): keys.add(N(m))
    T.append(dict(kind="Attachment", id=a["Record ID"], loc=a["Location"], model="", part=part, ser=sp or raw, keys={k for k in keys if len(k) >= 4},
                  qty=a["Qty Counted"] or 0, status=s(a["Derived Status"]), datein=None, stock="", wgid=s(a["WGID (RIMSS)"]),
                  src="%s!R%s" % (a["Source Tab"], a["Source Row"]), mounted="", nu="", desc=s(a["Description"]), weak=weak, m=[]))
for x in tab("Sold - Still Listed"):
    T.append(dict(kind="Sold-still-listed (%s)" % s(x["Type"]), id=x["Record ID"], loc=x["Location"], model=s(x["Model / Part #"]) if x["Type"] == "Machine" else "",
                  part=s(x["Model / Part #"]) if x["Type"] != "Machine" else "", ser=s(x["Serial"]), keys={N(x["Serial"])} - {""}, qty=x["Qty Counted on Tab"] or 0,
                  status="NOT ON HAND in tracker: " + s(x["Reason(s)"]), datein=None, stock="", wgid="", src="%s!R%s" % (x["Source Tab"], x["Source Row"]),
                  mounted="", nu="", m=[]))

def part_ok(t, r):
    pb = pbase(t["part"] or t["model"])
    if len(pb) < 4: return False
    return any(c.startswith(pb[:5]) or pb.startswith(c[:5]) for c in r["_cands"])

# ---------------- matching
idx = collections.defaultdict(list)
for t in T:
    for k in t["keys"]:
        idx[k].append(t)
amb = []
def take(r, t, how):
    r["_m"], r["_how"] = t, how; t["m"].append(r)
for r in R:      # pass 1: exact serial / stock
    hits = []
    for k in (r["_ser"], r["_stk"]):
        if len(k) >= 4:
            hits += [t for t in idx.get(k, []) if t not in hits and not (k in t.get("weak", ()) and not part_ok(t, r))]
    how = "serial/stock exact"
    strong = len(r["_ser"]) >= 8 or (len(r["_ser"]) >= 6 and sum(ch.isdigit() for ch in r["_ser"]) >= 6)
    hits = [t for t in hits if strong or t["kind"].startswith("Machine") or part_ok(t, r)]
    if not hits:
        for k in r["_alt"]:
            hits += [t for t in idx.get(k, []) if t not in hits and part_ok(t, r)]
        how = "serial after dropping RIMSS store/rental tag or variant letter (%s)" % s(r["Serial Number"])
    if not hits: continue
    free = [t for t in hits if len(t["m"]) < max(1, int(t["qty"] or 1))]
    pick = free or hits
    if len(pick) > 1:
        same = [t for t in pick if t["loc"] == r["_loc"]]
        pick = same if len(same) == 1 else pick
    if len(pick) == 1:
        take(r, pick[0], how)
    else:
        r["_amb"] = "several tracker rows share this serial: " + ", ".join("%s (%s)" % (t["id"], t["loc"]) for t in pick[:5])
# pass 1b: non-serialized goods. RIMSS puts the part # in Serial / Stock # / Model (e.g. 85219 POLY CUTTING EDGE); our row has the
# part # and a quantity but no serial. Match part # + location, drawing down the row's counted qty; prefer same location.
nos = collections.defaultdict(list)
for t in T:
    if t["kind"] == "Attachment" and not (t["keys"] - {pbase(t["part"]), N(t["part"])}):
        nos[pbase(t["part"])].append(t)
        if N(t["part"]) != pbase(t["part"]): nos[N(t["part"])].append(t)
for r in R:
    if r["_m"] is not None: continue
    ks = [k for k in dict.fromkeys([r["_ser"], r["_stk"], N(r["Model"])] + [pbase(x) for x in (r["_ser"], r["_stk"], N(r["Model"]))]) if len(k) >= 4]
    cand = []
    for k in ks:
        cand += [t for t in nos.get(k, []) if t not in cand]
    if not cand: continue
    def room(t): return int(t["qty"] or 0) - len(t["m"])
    for pool, how in (([t for t in cand if t["loc"] == r["_loc"] and room(t) > 0], "part # / stock # + location (no serial on our sheet)"),
                      ([t for t in cand if room(t) > 0], "part # / stock # (no serial on our sheet) - DIFFERENT location")):
        if pool:
            take(r, pool[0], how); break
    else:
        r["_partnote"] = "Part is on our sheet (%s) but every counted unit there is already matched - RIMSS has more of this part than we counted" % ", ".join(
            "%s %s qty %s" % (t["id"], t["loc"], t["qty"]) for t in cand[:4])

for r in R:      # pass 2: partial serial (tracker has a short serial) + model
    if r["_m"] is not None or len(r["_ser"]) < 8: continue
    c = [t for t in T if t["kind"].startswith("Machine") and not t["m"] and t["keys"] and min(len(k) for k in t["keys"]) >= 4
         and any(len(k) < 10 and r["_ser"].endswith(k) for k in t["keys"]) and N(t["model"])[:3] in {x[:3] for x in r["_cands"] | {N(r["Model"])}}]
    if len(c) == 1: take(r, c[0], "partial serial (tracker serial is the tail of the RIMSS PIN) + model")
    elif len(c) > 1: r["_amb"] = "partial serial fits several tracker machines: " + ", ".join(t["id"] for t in c)
mtok = collections.defaultdict(list)
for t in T:
    for tok in re.split(r"[,;/&\s]+", t.get("mounted", "") + " " + (t.get("notes", "") if t["kind"].startswith("Machine") else "")):
        if len(N(tok)) >= 6: mtok[N(tok)].append(t)
        segs = [x for x in tok.split("-") if x]
        if len(segs) >= 2 and len(N(segs[-1])) >= 5:      # 'LA545-B1609' -> RIMSS serial B1609 (part LA545)
            mtok[(N(segs[0]), N(segs[-1]))].append(t)
            mtok[(pbase(N("".join(segs[:-1]))), N(segs[-1]))].append(t)
            if sum(ch.isdigit() for ch in segs[-1]) >= 6: mtok[N(segs[-1])].append(t)
for r in R:      # pass 3: listed only as mounted-attachment text on a machine
    if r["_m"] is None:
        h = mtok.get(r["_ser"]) or mtok.get(r["_stk"]) or next((mtok[(c, r["_ser"])] for c in r["_cands"] | {N(r["Model"]), pbase(N(r["Model"])), pbase(N(r.get("Description","").split(" ")[0]))} if (c, r["_ser"]) in mtok), None)
        if not h and len(r["_ser"]) >= 5:   # free text: 'LA1056- A0128-Bucket', 'LA766: B0119', 'LA1065A sn: G6632'
            ser_raw = re.escape(s(r["Serial Number"]).strip().upper())
            mp = N(r["Model"])[:5]
            h = [m for m in T if m["kind"].startswith("Machine") and len(mp) >= 4
                 and re.search(r"(?<![A-Z0-9])" + ser_raw + r"(?![A-Z0-9])", (m.get("mounted", "") + " " + m.get("notes", "")).upper())
                 and mp in N(m.get("mounted", "") + m.get("notes", ""))] or None
        if h: r["_mounted_on"] = h[0]

# pass 4: near-miss serials (possible typos) between unmatched RIMSS machines and unmatched tracker machines - flagged, NOT matched
def ham(a, b): return sum(x != y for x, y in zip(a, b)) + abs(len(a) - len(b))
near = []
um_t = [t for t in T if t["kind"].startswith("Machine") and not t["m"] and t["keys"] and max(len(k) for k in t["keys"]) >= 12]
for r in R:
    if r["_m"] is None and looks_pin(r["Serial Number"]):
        for t in um_t:
            k = max(t["keys"], key=len)
            if len(k) == len(r["_ser"]) and 1 <= ham(k, r["_ser"]) <= 2:
                near.append((r, t)); r.setdefault("_near", []).append(t); t.setdefault("near", []).append(r)

# ---------------- outputs
def rk(r): return r["_loc"]
cat1, cat2, cat3 = [], [], []
def rdesc(r): return s(r["Description"])
def rtype(r):
    if r["_m"]: return "Machine" if r["_m"]["kind"].startswith("Machine") else "Attachment"
    return "Machine (inferred: PIN-style serial)" if looks_pin(r["Serial Number"]) else "Attachment (inferred)"
for r in R:
    if r["_m"] is None:
        note = []
        if r.get("_mounted_on"): note.append("Only in tracker as mounted-attachment text on %s %s %s (%s)" % (r["_mounted_on"]["id"], r["_mounted_on"]["model"], r["_mounted_on"]["ser"], r["_mounted_on"]["loc"]))
        if r.get("_amb"): note.append("AMBIGUOUS: " + r["_amb"])
        if r["_dup"]: note.append("Serial appears more than once in RIMSS")
        if r.get("_partnote"): note.append(r["_partnote"])
        for t in r.get("_near", []): note.append("POSSIBLE TYPO: our %s %s (%s) has serial %s" % (t["id"], t["model"], t["loc"], t["ser"]))
        if not r["_ser"]: note.append("No serial in RIMSS")
        cat1.append([r["_loc"], rtype(r), r["Wholegood Id"], r["Stock Number"], r["Make"], r["Model"], rdesc(r), r["Serial Number"], r["Year"], r["New Used"],
                     r["_arr"], "; ".join(note)])
for t in T:
    if t["m"] or t["kind"].startswith("Sold"): continue
    if t["kind"] == "Attachment" and (not (t["keys"] - {pbase(t["part"]), N(t["part"])}) or not t["qty"]): continue      # no serial -> count comparison (tab 4); uncounted -> not on hand
    cat2.append([t["loc"], t["kind"], t["id"], t["model"] or t["part"], t.get("desc", ""), t["ser"], t["qty"], t["status"], t["datein"], t["src"],
                 ("Short / partial serial - can't be matched reliably" if t["kind"].startswith("Machine") and t["keys"] and max(len(k) for k in t["keys"]) < 10 else
                 ("No serial on our sheet" if not t["keys"] else "")) + "".join("POSSIBLE TYPO: RIMSS WGID %s %s (%s) has serial %s" % (
                     r["Wholegood Id"], s(r["Model"]), r["_loc"], s(r["Serial Number"])) for r in t.get("near", []))])
SEV = {"High": 0, "Medium": 1, "Low": 2}
def add3(sev, r, t, field, ours, theirs, note=""):
    cat3.append([sev, r["_loc"], t["loc"], t["kind"], t["id"], t["model"] or t["part"], r["Serial Number"], r["Wholegood Id"], r["Stock Number"], field, ours, theirs,
                 r.get("_how", ""), t["src"], note])
for r in R:
    t = r["_m"]
    if t is None:
        continue
    if t["kind"].startswith("Sold"):
        add3("High", r, t, "Status", t["status"], "RIMSS: AFS (active, for sale)", "Tracker treats it as sold/delivered; RIMSS still carries it")
    elif t["kind"] == "Attachment" and "used up" in r.get("_how", ""):
        add3("Medium", r, t, "Quantity", "our row counts %s (qty already matched by other RIMSS units)" % t["qty"], "RIMSS has another unit of %s" % s(r["Model"] or r["Stock Number"]))
    elif t["kind"] == "Attachment" and not t["qty"]:
        add3("Medium", r, t, "Status", "Listed on our sheet but NOT counted (no qty / no tick): %s" % t["status"], "RIMSS: AFS")
    elif t["status"] not in ("Available", "") and not t["kind"].endswith("(Used tab)"):
        add3("Low", r, t, "Status", t["status"], "RIMSS: AFS", "Our sheet shows a sale/hold/rental note; RIMSS still AFS")
    if t["loc"] and r["_loc"] != t["loc"]:
        if "no serial" in r.get("_how", ""):
            add3("Medium", r, t, "Location (part # only)", t["loc"], r["_loc"], "No serial on either side - matched on part #; likely a transfer not entered in RIMSS")
        else:
            add3("High", r, t, "Location", t["loc"], r["_loc"])
    if t["kind"].startswith("Machine"):
        rm, tm = N(r["Model"]), N(t["model"])
        if rm and tm and not (rm.startswith(tm[:min(len(tm), 6)]) or tm.startswith(rm[:min(len(rm), 6)])):
            add3("Medium", r, t, "Model", t["model"], s(r["Model"]))
        if t["datein"] and r["_arr"] and abs((t["datein"] - r["_arr"]).days) > 7:
            add3("Low", r, t, "Date-In vs Arrival Date", t["datein"].isoformat(), r["_arr"].isoformat(), "%+d days" % (t["datein"] - r["_arr"]).days)
        if t["stock"] and N(t["stock"]) != r["_stk"]:
            add3("Medium", r, t, "Stock #", t["stock"], s(r["Stock Number"]), "Tracker stock # comes from the Paid Inventory tab")
        if t["wgid"] and s(t["wgid"]) != s(r["Wholegood Id"]):
            add3("Medium", r, t, "WGID", t["wgid"], s(r["Wholegood Id"]))
        rn = s(r["New Used"]) or "?"
        if (t["nu"] == "Used") != (rn == "Used"):
            add3("Low", r, t, "New / Used", t["nu"], rn)
    elif t["kind"] == "Attachment":
        if not part_ok(t, r):
            add3("Medium", r, t, "Part # / description", "%s %s" % (t["part"], t.get("desc", "")), "%s %s" % (s(r["Model"]), rdesc(r)), "Serial matches but part looks different")
    if "partial" in r.get("_how", ""):
        add3("Low", r, t, "Serial", t["ser"], s(r["Serial Number"]), "Matched on the tail of the PIN + model - confirm")
    if r["_dup"]:
        add3("Medium", r, t, "Duplicate in RIMSS", "", s(r["Serial Number"]), "Same serial on more than one RIMSS wholegood")
for r, t in near:
    add3("Medium", r, t, "Possible serial typo (not matched)", t["ser"], s(r["Serial Number"]), "Serials differ by %d character(s); models %s / %s - check the plate" % (
        ham(max(t["keys"], key=len), r["_ser"]), t["model"], s(r["Model"])))
seen_ser = collections.defaultdict(list)
for t in T:
    if t["kind"].startswith("Machine"):
        for k in t["keys"]:
            if len(k) >= 10: seen_ser[k].append(t)
for k, ts in seen_ser.items():
    if len(ts) > 1:
        r = next((x for x in R if x["_ser"] == k), None)
        for t in ts:
            cat3.append(["High", r["_loc"] if r else "", t["loc"], t["kind"], t["id"], t["model"], t["ser"], r["Wholegood Id"] if r else "", r["Stock Number"] if r else "",
                         "Same serial on 2+ tracker rows", ", ".join("%s (%s)" % (x["id"], x["loc"]) for x in ts), ("RIMSS: %s" % r["_loc"]) if r else "not in RIMSS",
                         "", t["src"], "One of our rows is wrong - left unmatched"])
cat3.sort(key=lambda x: (SEV[x[0]], x[9], x[1]))
for t in T:      # tracker row matched by several RIMSS records
    if len(t["m"]) > max(1, int(t["qty"] or 1)) and not all("no serial" in x.get("_how", "") for x in t["m"]):
        r = t["m"][0]
        add3("Medium", r, t, "Matched more than once", "qty %s" % t["qty"], "%d RIMSS records: WGID %s" % (len(t["m"]), ", ".join(s(x["Wholegood Id"]) for x in t["m"])))

# ---------------- tab 4: attachment counts by part + location (all attachment units, serial or not)
def r_part(r):
    if r["_m"] and r["_m"]["part"]: return pbase(r["_m"]["part"])
    m = N(r["Model"]); d0 = N(s(r["Description"]).split(" ")[0]) if r["Description"] else ""; sp = N(s(r["Serial Number"]).split("-")[0])
    for c in (m, d0 if re.search(r"\d", d0) else "", sp):
        if len(c) >= 4: return pbase(c)
    return N(r["Description"])[:12] or "?"
rc, tc, rdsc, tdsc = collections.Counter(), collections.Counter(), {}, {}
for r in R:
    if rtype(r).startswith("Attachment"):
        k = (r_part(r), r["_loc"]); rc[k] += 1; rdsc.setdefault(k[0], rdesc(r))
for t in T:
    if t["kind"] == "Attachment" and t["qty"]:
        k = (pbase(t["part"]) or N(t.get("desc"))[:12], t["loc"]); tc[k] += t["qty"]; tdsc.setdefault(k[0], t.get("desc", ""))
allk = sorted({k[0] for k in set(rc) | set(tc)}, key=len)
canon = {}
for k in allk:      # spelling variants: AP-PFL4648-48 -> AP-PFL4648 (a longer key that starts with a shorter known key of 6+ chars)
    canon[k] = next((c for c in allk if len(c) >= 6 and len(c) < len(k) and k.startswith(c)), k)
def fold(c):
    o = collections.Counter()
    for (pk, L), v in c.items(): o[(canon[pk], L)] += v
    return o
rc, tc = fold(rc), fold(tc)
for k in list(rdsc): rdsc.setdefault(canon.get(k, k), rdsc[k])
for k in list(tdsc): tdsc.setdefault(canon.get(k, k), tdsc[k])
cat4 = []
for k in sorted(set(rc) | set(tc)):
    if rc[k] != tc[k]:
        cat4.append([k[1], k[0], tdsc.get(k[0]) or rdsc.get(k[0], ""), rdsc.get(k[0], ""), rc[k], tc[k], tc[k] - rc[k]])
cat4.sort(key=lambda x: (-abs(x[6]), x[0], x[1]))

# ---------------- workbook
out = openpyxl.Workbook(); S = out.active; S.title = "Summary"
HF, HFILL = Font(bold=True, color="FFFFFF"), PatternFill("solid", fgColor="1F4E78")
def sheet(name, hdr, rows, widths):
    w = out.create_sheet(name); w.append(hdr)
    for c in w[1]: c.font, c.fill, c.alignment = HF, HFILL, Alignment(wrap_text=True, vertical="center")
    for r in rows: w.append(r)
    for i, x in enumerate(widths, 1): w.column_dimensions[get_column_letter(i)].width = x
    w.freeze_panes = "A2"; w.auto_filter.ref = "A1:%s%d" % (get_column_letter(len(hdr)), len(rows) + 1)
    for row in w.iter_rows(min_row=2):
        for c in row:
            if isinstance(c.value, (dt.date, dt.datetime)): c.number_format = "mm/dd/yyyy"
    return w
sheet("1 In RIMSS not tracker", ["RIMSS Location", "Type", "Wholegood Id", "Stock #", "Make", "Model", "Description", "Serial", "Year", "New/Used", "Arrival Date", "Notes / flags"],
      sorted(cat1, key=lambda x: (x[0], x[1], s(x[5]) or s(x[6]))), [12, 22, 11, 16, 12, 16, 40, 22, 6, 9, 11, 60])
sheet("2 In tracker not RIMSS", ["Tracker Location", "Type", "Record ID", "Model / Part #", "Description", "Serial", "Qty", "Tracker status", "Date-In", "Source (Wholegoods)", "Notes"],
      sorted(cat2, key=lambda x: (x[0], x[1], x[3])), [12, 18, 10, 18, 30, 22, 5, 28, 11, 26, 40])
sheet("3 Contradictions", ["Severity", "RIMSS Location", "Tracker Location", "Tracker type", "Record ID", "Model / Part #", "Serial (RIMSS)", "Wholegood Id", "Stock # (RIMSS)",
      "Field", "Tracker says", "RIMSS says", "How matched", "Source (Wholegoods)", "Note"], cat3, [9, 12, 12, 16, 10, 16, 22, 11, 16, 18, 34, 30, 26, 24, 40])
sheet("4 Attachment count diffs", ["Location", "Part # (normalized)", "Description (tracker)", "Description (RIMSS)", "RIMSS units", "Tracker units (counted)", "Tracker - RIMSS"],
      cat4, [12, 18, 34, 34, 11, 13, 12])
def by_loc(rows, li, f=lambda r: 1):
    c = collections.Counter()
    for r in rows: c[r[li]] += f(r)
    return c
matched = [r for r in R if r["_m"]]
S["A1"] = "RIMSS Wholegood Count vs BEC Inventory Tracker - %s" % dt.date.today().strftime("%m/%d/%Y"); S["A1"].font = Font(bold=True, size=14)
S["A2"] = "RIMSS file: %s (%d active AFS wholegoods). Tracker: built from the latest BEC Wholegoods export (%s). Read-only comparison; neither file was changed." % (RIMSS.split("/")[-1], len(R), TRK.split("/")[-1])
rowsum = [["", "Sandy", "Springville", "St. George", "Other/blank", "Total"]]
def line(label, c):
    tot = sum(c.values()); oth = sum(v for k, v in c.items() if k not in LOCS)
    rowsum.append([label] + [c.get(L, 0) for L in LOCS] + [oth, tot])
line("RIMSS wholegoods (all)", by_loc(R, "_loc") if False else collections.Counter(r["_loc"] for r in R))
line("  RIMSS machines (matched or PIN-style)", collections.Counter(r["_loc"] for r in R if rtype(r).startswith("Machine")))
line("  RIMSS attachments / other", collections.Counter(r["_loc"] for r in R if rtype(r).startswith("Attachment")))
line("Tracker machines on hand (Equipment tab)", collections.Counter(t["loc"] for t in T if t["kind"] == "Machine"))
line("Tracker used units (Used tab)", collections.Counter(t["loc"] or "Other/blank" for t in T if t["kind"].endswith("(Used tab)")))
line("Tracker attachments on hand (counted units)", collections.Counter({L: sum(t["qty"] for t in T if t["kind"] == "Attachment" and t["loc"] == L) for L in LOCS}))
line("Matched RIMSS records (by serial)", collections.Counter(r["_loc"] for r in matched))
line("1 In RIMSS, not in tracker", by_loc(cat1, 0))
line("  of which machines (PIN-style)", by_loc([x for x in cat1 if x[1].startswith("Machine")], 0))
line("  of which only as mounted-attachment text", by_loc([x for x in cat1 if "mounted" in x[11]], 0))
line("2 In tracker (serialized), not in RIMSS", by_loc(cat2, 0))
line("  of which machines", by_loc([x for x in cat2 if x[1].startswith("Machine")], 0))
line("  possible serial typos (machines)", collections.Counter(r["_loc"] for r, t in near))
line("3 Contradictions (rows)", by_loc(cat3, 1))
line("  High severity", by_loc([x for x in cat3 if x[0] == "High"], 1))
line("4 Part/location count differences (lines)", by_loc(cat4, 0))
line("  net tracker - RIMSS units", by_loc(cat4, 0, lambda r: r[6]))
for i, r in enumerate(rowsum, 4):
    for j, v in enumerate(r, 1):
        c = S.cell(i, j, v)
        if i == 4: c.font, c.fill = HF, HFILL
S.column_dimensions["A"].width = 46
for L in "BCDEF": S.column_dimensions[L].width = 13
n = 4 + len(rowsum) + 1
notes = [
 "How matching works: (1) exact serial OR RIMSS stock # vs our serial (also serials written in our Notes / Alt Tag), trimmed, case-insensitive, dashes/spaces ignored, leading zeros ignored on numeric IDs (spaces/dashes ignored; for attachments also part# + serial); short attachment IDs (< 8 chars) only match when the part # agrees.",
 "     Our 'PART-SERIAL' style IDs (e.g. K74293A-2522431) also match on the serial part alone; IDs with 6+ digits match without the part # check.",
 "(1b) non-serialized goods: RIMSS puts the part # in Serial / Stock # (e.g. 85219 POLY CUTTING EDGE); these match our rows with that part # and no serial, one unit per counted qty, same location first.",
 "(2) machines whose serial on our sheet is only the tail of the PIN are matched on that tail + model, and listed in tab 3 as 'Serial' (Low) to confirm.",
 "(3) RIMSS units not on any tab but written in a machine's Mounted Attachments text are listed in tab 1 with that note (they are on the lot, just not tracked as loose attachments).",
 "Machine vs attachment for unmatched RIMSS records is inferred from the serial (17-character style PIN = machine) - RIMSS's Category/Group/Class columns are empty in this export.",
 "Tracker on-hand = Equipment tab + Used tab + counted attachment units. Units the tracker treats as sold/delivered ('Sold - Still Listed') are not on hand; if RIMSS still carries them they appear in tab 3 as High.",
 "Tab 4 compares attachment units by part # and location across ALL attachments (with or without serials), so a unit missing in tab 1/2 also shows here as a count difference.",
 "RIMSS Arrival Date: %d of %d records carry Excel's 'no date' value (shows #VALUE!); only real dates are compared." % (sum(1 for r in R if not r["_arr"]), len(R)),
 "Possible serial typos (machine serials that differ by 1-2 characters) are flagged in tabs 1, 2 and 3 but NOT matched - check the plate before fixing either system.",
 "Part # spelling variants (e.g. AP-PFL4648-48 vs AP-PFL4648) are merged in tab 4 when the longer one starts with the shorter (6+ characters).",
 "Cost / liability columns from RIMSS are not copied into this workbook.",
]
for i, t in enumerate(notes):
    S.cell(n + i, 1, t).alignment = Alignment(wrap_text=False)
out.save(OUT)
print("RIMSS", len(R), "matched", len(matched), "| cat1", len(cat1), "cat2", len(cat2), "cat3", len(cat3), "cat4", len(cat4))
for r in rowsum: print(r)
