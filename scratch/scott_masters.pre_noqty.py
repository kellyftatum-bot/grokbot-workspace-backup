"""Builds the 'Equipment Master' and 'Bucket Master' tabs in Scott's layout from the tracker's live data.

Called from build_tracker.py:  scott_masters.build(out, globals())
Scott's workbook (SCOTT_SRC) is re-read on every run, so edits to his EQUIPMENT MASTER / BUCKET MASTER flow through.
Only the model / part lists, groupings and styling come from Scott's file; every count comes from our data.
"""
import os, re, difflib
from collections import OrderedDict, defaultdict, Counter
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.utils import get_column_letter

SCOTT_SRC = "/workspace/inventory/scott_tracker_source.xlsx"
ORANGE, GOLD, GREY = "E97132", "FFC000", "BFBFBF"
ADDED_FILL = PatternFill("solid", fgColor="DDEBF7")      # light blue = row added from our data (not in Scott's master)
AMBIG_FILL = PatternFill("solid", fgColor="FFF2CC")      # light yellow = units whose vendor isn't confirmed
FONT = "Aptos Narrow"
THIN = Side(style="thin", color="000000")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
GREEN_RULE = dict(fill=PatternFill(bgColor="C6EFCE"), font=Font(color="006100"))
RED_RULE = dict(fill=PatternFill(bgColor="FFC7CE"), font=Font(color="9C0006"))

def fill(c):
    return PatternFill("solid", fgColor=c)

def F(size=11, bold=False, italic=False, color=None, underline=None):
    return Font(name=FONT, size=size, bold=bold, italic=italic, color=color, underline=underline)

def N(p):
    """Normalized key: upper case, no spaces / dashes / dots / slashes."""
    return re.sub(r"[\s\-_/.]", "", str(p or "").upper())

def strip_vendor(p):
    """K7875-WB -> K7875, K7915WB -> K7915, K7875A-08 -> K7875A (Werk-Brau / Land Pride suffixes)."""
    return re.sub(r"(-?WB|-08)$", "", str(p or "").strip().upper())

VEND_ORDER = ["Werk-Brau", "Land Pride", "Kubota"]
VENDOR_OF_FILE = {"LandPride": "Land Pride", "Kubota": "Kubota"}
# vendor named in free text on our loose-attachment rows (notes, header-row notes, description, ...)
VENDOR_TEXT_RX = [("Werk-Brau", re.compile(r"\bW\.?B\b|WERK", re.I)), ("Land Pride", re.compile(r"\bL\.?P\b|LAND\s*PRIDE", re.I)),
                  ("Kubota", re.compile(r"\bKUBOTA\b", re.I))]

def vendor_of_scott(part, band):
    """Vendor of a row in Scott's BUCKET MASTER: -WB / -08 suffix first, else the vendor band (column A) it sits in."""
    u = str(part or "").strip().upper()
    if re.search(r"-?WB$", u):
        return "Werk-Brau"
    if u.endswith("-08"):
        return "Land Pride"
    b = str(band or "").upper()
    return "Werk-Brau" if "WERK" in b else "Land Pride" if "LAND" in b else "Kubota" if "KUBOTA" in b else ""

def vkey(part, part_base):
    """Vendor-neutral key: K7875-WB / K7875A-08 / K7875A -> K7875; AP-HD74LC -> APHD74LC."""
    return part_base(N(strip_vendor(part)))

def fams_in_label(label):
    """'MINI 1 CLASS\\nKX033-4\\nKX040-4\\nKX71-3S4\\nU35-4' -> ['KX033', 'KX040', 'KX71', 'U35']."""
    out = []
    for m in re.finditer(r"\b(KX|SSV|SVL|SCL|K|U|R)(\d+)", str(label or "").upper()):
        f = m.group(1) + m.group(2)
        if f not in out:
            out.append(f)
    return out


def build(out, g):
    if not os.path.exists(SCOTT_SRC):
        g["issue"]("Low", "Scott's workbook not found", "", "", "", "%s is missing, so the Equipment Master / Bucket Master tabs were not built." % SCOTT_SRC,
                   "Put Scott's INVENTORY TRACKER workbook at that path.", SCOTT_SRC)
        return None
    s, norm, num, LOCS = g["s"], g["norm"], g["num"], g["LOCS"]
    part_base, family_matches, category, fam_of_token = g["part_base"], g["family_matches"], g["category"], g["fam_of_token"]
    generic_tractor_fit = g["generic_tractor_fit"]
    equipment, attachments, on_order, sold_listed = g["equipment"], g["attachments"], g["on_order"], g["sold_listed"]
    compat, FILE_LINES, PART_DESC = g["compat"], g["KUBOTA"], g["PART_DESC"]
    ALL_EQ = g.get("ALL_EQUIPMENT", equipment)
    swb = openpyxl.load_workbook(SCOTT_SRC)
    em_ws = next((w for w in swb.worksheets if re.sub(r"\s+", " ", w.title.strip().upper()) == "EQUIPMENT MASTER"), None)
    bm_ws = next((w for w in swb.worksheets if re.sub(r"\s+", " ", w.title.strip().upper()) == "BUCKET MASTER"), None)
    flags = []          # (tab, row placeholder key, type, item, detail)

    def flag(tab, ftype, item, detail, row=None):
        flags.append(OrderedDict([("Tab", tab), ("Row", row), ("Flag Type", ftype), ("Item", item), ("Detail", detail)]))

    # ======================================================================= our machine data
    def canon_model(m):
        k = N(m)
        return "K008" + k[5:] if k.startswith("KX008") else k      # KX008-5 is Kubota's K008-5 (typo already flagged elsewhere)
    mach_oh = defaultdict(Counter)       # our model string -> location -> units on hand
    mach_oo = defaultdict(Counter)       # our model string -> location -> counted on-order units
    mach_fam, mach_cat = {}, {}
    for e in equipment:
        m = s(e["Model"]).upper() or "(model blank - %s family)" % (e["Model Family"] or "?")
        mach_oh[m][e["Location"]] += 1
        mach_fam.setdefault(m, e["Model Family"]); mach_cat.setdefault(m, e.get("Category") or category(m, e["Model Family"]))
    for o in FILE_LINES:
        if o["Item Class"] == "Machine" and o["Counts as On Order"] == "Yes":
            m = s(o["Part # / Model"]).upper()
            mach_oo[m][o["Location"]] += o["Qty"] or 0
            mach_fam.setdefault(m, o["Model Family"]); mach_cat.setdefault(m, category(m, o["Model Family"]))
    our_models = sorted(set(mach_oh) | set(mach_oo), key=lambda m: (N(m), m))
    seen_models = {canon_model(e["Model"]) for e in list(ALL_EQ) + list(sold_listed) if s(e.get("Model"))}
    seen_models |= {canon_model(o["Part # / Model"]) for o in FILE_LINES if o["Item Class"] == "Machine"}

    # ======================================================================= EQUIPMENT MASTER template
    em_rows = []            # dicts: kind = title/header/band-start/group/model/blank/note
    band_of_row = {}
    if em_ws is not None:
        bands = []
        for mr in em_ws.merged_cells.ranges:
            if mr.min_col == 1 and mr.max_col == 1 and mr.max_row > mr.min_row:
                bands.append((mr.min_row, mr.max_row, s(em_ws.cell(mr.min_row, 1).value)))
        bands.sort()
        last = max((b[1] for b in bands), default=em_ws.max_row)
        for r in range(2, last + 1):
            b = next((x for x in bands if x[0] <= r <= x[1]), None)
            band_of_row[r] = b[2] if b else ""
            v = s(em_ws.cell(r, 2).value)
            isfill = em_ws.cell(r, 2).fill.fill_type == "solid"
            if r == 2:
                continue
            if not v:
                em_rows.append(dict(kind="blank", band=band_of_row[r], srow=r))
            elif isfill and em_ws.cell(r, 2).font.b and not any(em_ws.cell(r, c).value is not None for c in range(5, 11)):
                merged_wide = any(mr.min_row == r and mr.max_col >= 10 for mr in em_ws.merged_cells.ranges)
                em_rows.append(dict(kind="note" if merged_wide else "group", text=v, band=band_of_row[r], srow=r))
            else:
                em_rows.append(dict(kind="model", model=v, band=band_of_row[r], srow=r,
                                    scott=[em_ws.cell(r, c).value for c in range(5, 11)]))
    # match our models to Scott rows
    scott_models = [x for x in em_rows if x["kind"] == "model"]
    by_key = defaultdict(list)
    for x in scott_models:
        by_key[canon_model(x["model"])].append(x)
        x["ours"] = []
    unmatched = []
    for m in our_models:
        k = canon_model(m)
        hit = by_key.get(k) or (by_key.get(k[:-1]) if k.endswith("1") and len(k) > 4 else None)
        if hit:
            hit[0]["ours"].append(m)
        else:
            unmatched.append(m)
    # where to add unmatched models: class group by category, then the sub-series run (blank-row separated) by prefix
    CAT_GROUP = {"Zero-Turn Mower": "ZERO TURN MOWER", "Walk-Behind Mower": "WALK BEHIND MOWER", "Sub-Compact Tractor": "TRACTOR",
                 "Tractor": "TRACTOR", "Front Mower": "TRACTOR", "Utility Vehicle": "UTILITY VEHICLES", "Compact Excavator": "EXCAVATORS",
                 "Compact Loader (SCL)": "STAND ON", "Compact Track Loader": "TRACK", "Wheel Loader": "WHEEL", "Skid Steer": "SKID STEER"}
    def prefix(m):
        t = N(m)
        mm = re.match(r"^(KX|K|U|BX|B|LX|L|MX|M|F|ZD|Z|RTV|SSV|SVL|SCL|R|WHF)", t)
        return mm.group(1) if mm else t[:2]
    def insert_model(m):
        grp_name = CAT_GROUP.get(mach_cat.get(m) or category(m, mach_fam.get(m, "")), "")
        gi = next((i for i, x in enumerate(em_rows) if x["kind"] == "group" and x["text"].upper() == grp_name), None)
        new = dict(kind="model", model=m, band=em_rows[gi]["band"] if gi is not None else "", srow=None, scott=None, ours=[m], added=True)
        if gi is None:      # no class group in Scott's sheet: add one at the end of the construction band / end of sheet
            new_grp = dict(kind="group", text="OTHER (ADDED)", band=em_rows[-1]["band"] if em_rows else "", srow=None, added=True)
            em_rows.append(new_grp); em_rows.append(new); return
        end = next((i for i in range(gi + 1, len(em_rows)) if em_rows[i]["kind"] in ("group", "note")), len(em_rows))
        # best run inside the group: last model row with the same prefix
        pos = None
        for i in range(gi + 1, end):
            if em_rows[i]["kind"] == "model" and prefix(em_rows[i]["model"]) == prefix(m):
                pos = i
        if pos is None:
            pos = max([i for i in range(gi + 1, end) if em_rows[i]["kind"] == "model"] or [gi])
        # keep added models sorted after the last same-prefix row
        while pos + 1 < end and em_rows[pos + 1].get("added") and prefix(em_rows[pos + 1]["model"]) == prefix(m) and N(em_rows[pos + 1]["model"]) < N(m):
            pos += 1
        em_rows.insert(pos + 1, new)
    for m in unmatched:
        insert_model(m)
    all_scott_keys = [canon_model(x["model"]) for x in scott_models]
    for x in em_rows:
        if x["kind"] != "model":
            continue
        oh = Counter(); oo = Counter()
        for m in x["ours"]:
            oh.update(mach_oh.get(m, {})); oo.update(mach_oo.get(m, {}))
        x["vals"] = [oh.get("Sandy", 0), oo.get("Sandy", 0), oh.get("Springville", 0), oo.get("Springville", 0), oh.get("St. George", 0), oo.get("St. George", 0)]
        notes = []
        if x.get("added"):
            m = x["model"]
            close = difflib.get_close_matches(canon_model(m), all_scott_keys, n=1, cutoff=0.8)
            closest = next((y["model"] for y in scott_models if canon_model(y["model"]) == close[0]), "") if close else ""
            notes.append("ADDED - not in Scott's master" + ("; closest Scott model: %s (check for a typo / same model)" % closest if closest else ""))
            flag("Equipment Master", "Model added (not in Scott's master)", m,
                 "Class %s; on hand %d, on order %s.%s" % (mach_cat.get(m) or "?", sum(mach_oh.get(m, {}).values()), num(sum(mach_oo.get(m, {}).values())),
                                                           " Closest Scott model: %s." % closest if closest else ""))
        else:
            other = [m for m in x["ours"] if canon_model(m) != canon_model(x["model"])]
            if other:
                notes.append("Also counts our model(s): %s" % ", ".join(other))
            if not x["ours"] and canon_model(x["model"]) not in seen_models:
                notes.append("Not in our data (never on our sheets or order files)")
                flag("Equipment Master", "Scott model not in our data", x["model"], "Never seen on our equipment tabs, Sold sheet or on-order files (row kept, counts 0).")
        x["notes"] = "; ".join(notes)

    # ======================================================================= our attachment data (descriptions / families / compat)
    att_desc = {}; att_fams = defaultdict(set)
    for a in attachments:
        if not s(a["Part #"]):
            continue
        k = N(s(a["Part #"]).split()[0])
        att_desc.setdefault(k, s(a["Description"]))
        if a["Compatible Model Family"] and a["Qty Counted"]:
            att_fams[k].add(a["Compatible Model Family"])
    for o in FILE_LINES:
        if o["Item Class"] == "Attachment" and s(o["Part # / Model"]):
            att_desc.setdefault(N(s(o["Part # / Model"]).split()[0]), s(o["Description"]))
    seen_parts = {N(s(a["Part #"]).split()[0]) for a in list(attachments) + [x for x in sold_listed if s(x.get("Part #"))] if s(a.get("Part #"))}
    seen_parts |= {N(s(o["Part # / Model"]).split()[0]) for o in on_order if s(o["Part # / Model"])}
    seen_pb = {part_base(k) for k in seen_parts}
    compat_by_pb = defaultdict(list)
    for c in compat.values():
        compat_by_pb[c["pb"]].append(c)

    def part_fits(pb, fam):
        """True / False / None(no data) - does our compatibility data say part base pb fits machine family fam?"""
        cs = [c for c in compat_by_pb.get(pb, []) if re.search(r"\d", c["fam"]) or re.search(r"tractor", c["fam"], re.I)]
        if not cs:
            return None      # no data, or only non-machine groups such as 'MISC'
        for c in cs:
            if re.search(r"tractor", c["fam"], re.I) and not any(t for t in c["types"] if t != "Loose-attachment tab grouping"):
                if generic_tractor_fit(pb, fam) == "match":
                    return True
                continue
            if any(family_matches(t, fam, fam) for t in c["tokens"]):
                return True
        return False

    def fit_fams(pb):
        cs = [c for c in compat_by_pb.get(pb, []) if re.search(r"\d", c["fam"]) or re.search(r"tractor", c["fam"], re.I)]
        return sorted({c["fam"] for c in cs})

    # ======================================================================= BUCKET MASTER template
    groups = []     # dict(band, section, label, fams, rows=[...], srow)
    if bm_ws is not None:
        bands = sorted((mr.min_row, mr.max_row, s(bm_ws.cell(mr.min_row, 1).value)) for mr in bm_ws.merged_cells.ranges
                       if mr.min_col == 1 and mr.max_col == 1 and mr.max_row > mr.min_row)
        labels = {mr.min_row: (mr.max_row, s(bm_ws.cell(mr.min_row, 2).value)) for mr in bm_ws.merged_cells.ranges
                  if mr.min_col == 2 and mr.max_col == 4}
        wide = {mr.min_row: s(bm_ws.cell(mr.min_row, 2).value) for mr in bm_ws.merged_cells.ranges if mr.min_col == 2 and mr.max_col >= 12}
        last = max((b[1] for b in bands), default=bm_ws.max_row)
        section, cur, prev_band = "", None, ""
        for r in range(3, last + 1):
            band = next((b[2] for b in bands if b[0] <= r <= b[1]), "") or prev_band
            prev_band = band
            if r in wide:
                section = wide[r]; cur = None; continue
            part = s(bm_ws.cell(r, 5).value)
            if r in labels or cur is None or cur["band"] != band:
                lab = labels[r][1] if r in labels else ""
                cur = dict(band=band, section=section if band.upper().startswith("KUBOTA") else "", label=lab, fams=fams_in_label(lab), rows=[], srow=r,
                           label_blank=not lab)
                groups.append(cur)
            if part:
                cur["rows"].append(dict(part=part, desc=s(bm_ws.cell(r, 6).value), srow=r, source="Scott",
                                        scott=[bm_ws.cell(r, c).value for c in range(7, 13)]))
        # a group with a blank label: infer machine families from what our compat data says its parts fit
        for gr in groups:
            if gr["fams"]:
                continue
            votes = Counter()
            for row in gr["rows"]:
                for c in compat_by_pb.get(part_base(strip_vendor(row["part"])), []):
                    for t in c["tokens"]:
                        if re.match(r"^(KX|K0|U\d|SSV|SVL|SCL|R\d)", t):
                            votes[t] += 1
            if votes and not re.search(r"FORK", gr["label"], re.I):
                top = [t for t, n in votes.most_common() if n >= max(2, votes.most_common(1)[0][1] // 2)]
                gr["fams"] = top[:4]; gr["inferred"] = True
                flag("Bucket Master", "Blank machine label in Scott's master", ", ".join(r_["part"] for r_ in gr["rows"][:3]) + " ...",
                     "Scott's rows %d-%d have no machine label; our compatibility data points to %s, so that's used (marked 'inferred')."
                     % (gr["rows"][0]["srow"], gr["rows"][-1]["srow"], " / ".join(gr["fams"])))
            elif gr["rows"] and not gr["label"]:
                flag("Bucket Master", "Blank machine label in Scott's master", ", ".join(r_["part"] for r_ in gr["rows"]),
                     "Scott's rows %d-%d have no machine label and our data doesn't say what they fit." % (gr["rows"][0]["srow"], gr["rows"][-1]["srow"]))

    # ======================================================================= vendor assignment
    # Scott's vendor = the -WB / -08 suffix on his part #, else the vendor band the row sits in (his KUBOTA / LAND PRIDE / WERK BRAU
    # tabs are formula views of exactly these BUCKET MASTER bands). His hard-coded ON HAND / ON ORDER cells are the last vendor-level count.
    vcat = defaultdict(lambda: defaultdict(list))        # part base -> vendor -> Scott rows
    for gr in groups:
        for row in gr["rows"]:
            row["group"] = gr
            row["vendor"] = vendor_of_scott(row["part"], gr["band"])
            vcat[vkey(row["part"], part_base)][row["vendor"]].append(row)
    def our_vkey(k):
        b = part_base(k)
        return b if b in vcat else ("AP" + b if "AP" + b in vcat else b)
    ord_vend = defaultdict(set)          # part base -> vendors whose order files (any line, any status) list it
    for o in FILE_LINES:
        if o["Item Class"] == "Attachment" and s(o["Part # / Model"]):
            ord_vend[our_vkey(N(s(o["Part # / Model"]).split()[0]))].add(VENDOR_OF_FILE.get(o["Vendor"], o["Vendor"]))
    LOC_I = {"Sandy": 0, "Springville": 2, "St. George": 4}
    def scott_count(vk, vendor, loc):
        i = LOC_I.get(loc)
        if i is None:
            return 0, 0
        oh = sum(x for row in vcat[vk].get(vendor, []) for x in [row["scott"][i]] if isinstance(x, (int, float)))
        oo = sum(x for row in vcat[vk].get(vendor, []) for x in [row["scott"][i + 1]] if isinstance(x, (int, float)))
        return oh, oo
    TEXT_FIELDS = ("Notes", "Part Notes (header row)", "Customer / SO# (raw)", "Sale Status (raw)", "Description", "Bin / Storage (col A)", "Alt Tag (SN: note)")
    pending = defaultdict(list)          # (vkey, loc) -> records still undecided after the confirmed rules
    for a in attachments:
        a["Vendor"], a["Vendor Confidence"], a["Vendor Basis"] = "", "", ""
        if not s(a["Part #"]):
            continue
        k = N(s(a["Part #"]).split()[0]); vk = our_vkey(k)
        txt = " | ".join(s(a.get(f_)) for f_ in TEXT_FIELDS if s(a.get(f_)))
        said = [(v, m.group(0)) for v, rx in VENDOR_TEXT_RX for m in [rx.search(txt)] if m]
        sfx = re.search(r"(-?WB|-08)$", s(a["Part #"]).split()[0].upper())
        scott_v = sorted(vcat[vk].keys()) if vk in vcat else []
        if len({v for v, _ in said}) == 1:
            v, hit = said[0]
            src = next(f_ for f_ in TEXT_FIELDS if s(a.get(f_)) and VENDOR_TEXT_RX[[x[0] for x in VENDOR_TEXT_RX].index(v)][1].search(s(a.get(f_))))
            a["Vendor"], a["Vendor Confidence"], a["Vendor Basis"] = v, "Confirmed", "Our sheet says so (%s: '%s')" % (src, s(a.get(src))[:60])
        elif sfx:
            v = "Werk-Brau" if "WB" in sfx.group(1) else "Land Pride"
            a["Vendor"], a["Vendor Confidence"], a["Vendor Basis"] = v, "Confirmed", "Vendor suffix on our part # (%s)" % s(a["Part #"])
        elif len(scott_v) == 1:
            v = scott_v[0]; ov = ord_vend.get(vk, set())
            if ov and v not in ov:
                a["Vendor"], a["Vendor Confidence"] = "Ambiguous (%s / %s)" % (v, " / ".join(sorted(ov))), "Ambiguous"
                a["Vendor Basis"] = "Scott lists %s only under %s, but our order files buy it from %s" % (s(a["Part #"]), v, ", ".join(sorted(ov)))
            else:
                a["Vendor"], a["Vendor Confidence"] = v, "Confirmed"
                a["Vendor Basis"] = "Only on Scott's %s list (%s)" % (v, ", ".join(dict.fromkeys(r_["part"] for r_ in vcat[vk][v])))
        elif not scott_v:
            ov = ord_vend.get(vk, set())
            if len(ov) == 1:
                v = next(iter(ov))
                a["Vendor"], a["Vendor Confidence"], a["Vendor Basis"] = v, "Confirmed", "Not on Scott's vendor tabs; our %s order files list this part" % v
            else:
                a["Vendor"], a["Vendor Confidence"] = "Not determined", "Not determined"
                a["Vendor Basis"] = "Not on Scott's vendor tabs, no vendor note on our sheet, not in our order files" if not ov else \
                    "Not on Scott's vendor tabs; ordered from more than one vendor (%s)" % ", ".join(sorted(ov))
        else:
            pending[(vk, a["Location"])].append(a)
    # multi-vendor parts: use Scott's own count at the same location when it names exactly one vendor and covers all our units
    vendor_evidence = {}
    for (vk, loc), recs in pending.items():
        qty = sum(r_["Qty Counted"] or 0 for r_ in recs)
        cand = sorted(vcat[vk].keys(), key=lambda v: VEND_ORDER.index(v))
        cnt = {v: scott_count(vk, v, loc) for v in cand}
        pos = [v for v in cand if sum(cnt[v]) > 0]
        ev = "; ".join("%s %s OH / %s OO" % (v, num(cnt[v][0]), num(cnt[v][1])) for v in cand)
        vendor_evidence[(vk, loc)] = ev
        if len(pos) == 1 and qty <= sum(cnt[pos[0]]):
            for r_ in recs:
                r_["Vendor"], r_["Vendor Confidence"] = pos[0], "Inferred"
                r_["Vendor Basis"] = "Part is on Scott's %s lists; his %s count shows only %s (%s)" % (" / ".join(cand), loc, pos[0], ev)
        else:
            why = ("his %s count shows %s" % (loc, "no units for any of them" if not pos else "units for more than one" if len(pos) > 1
                   else "only %s, but fewer (%s) than our %s" % (pos[0], num(sum(cnt[pos[0]])), num(qty))))
            for r_ in recs:
                r_["Vendor"], r_["Vendor Confidence"] = "Ambiguous (%s)" % " / ".join(cand), "Ambiguous"
                r_["Vendor Basis"] = "Part is on Scott's %s lists and our sheet has no vendor note; %s (%s)" % (" / ".join(cand), why, ev)
    # put the three vendor columns right after Description on every attachment record (Attachments tab)
    for a in attachments:
        vv = (a["Vendor"], a["Vendor Confidence"], a["Vendor Basis"])
        items = [(k_, v_) for k_, v_ in a.items() if k_ not in ("Vendor", "Vendor Confidence", "Vendor Basis")]
        a.clear()
        for k_, v_ in items:
            a[k_] = v_
            if k_ == "Description":
                a["Vendor"], a["Vendor Confidence"], a["Vendor Basis"] = vv
    # ---- on-hand / on-order units by (part key, vendor)
    att_oh = defaultdict(Counter); att_oo = defaultdict(Counter); oo_vendor = defaultdict(Counter)
    tiers = defaultdict(Counter)          # (k, vendor) -> confidence -> units (on hand + on order)
    vend_tot = defaultdict(lambda: [0, 0])        # (vendor bucket, loc) -> [on hand, on order]
    tier_tot = defaultdict(Counter)       # vendor bucket -> confidence -> units
    def vbucket(v):
        return v if v in VEND_ORDER else ("Ambiguous" if v.startswith("Ambiguous") else "Not determined")
    rec_by_src = {}
    for a in attachments:
        rec_by_src[(a["Source Tab"], a["Source Row"])] = a
        if not s(a["Part #"]) or not a["Qty Counted"]:
            continue
        k = N(s(a["Part #"]).split()[0]); key = (k, a["Vendor"])
        att_oh[key][a["Location"]] += a["Qty Counted"]
        tiers[key][a["Vendor Confidence"]] += a["Qty Counted"]
        if a["Location"] in LOCS:
            vend_tot[(vbucket(a["Vendor"]), a["Location"])][0] += a["Qty Counted"]
        tier_tot[vbucket(a["Vendor"])][a["Vendor Confidence"]] += a["Qty Counted"]
    for o in FILE_LINES:
        if o["Item Class"] == "Attachment" and o["Counts as On Order"] == "Yes":
            k = N(s(o["Part # / Model"]).split()[0]) if s(o["Part # / Model"]) else ""
            if not k:
                continue
            v = VENDOR_OF_FILE.get(o["Vendor"], o["Vendor"]); key = (k, v)
            att_oo[key][o["Location"]] += o["Qty"] or 0
            oo_vendor[key]["%s order file" % v] += o["Qty"] or 0
            tiers[key]["Confirmed"] += o["Qty"] or 0
            if o["Location"] in LOCS:
                vend_tot[(vbucket(v), o["Location"])][1] += o["Qty"] or 0
            tier_tot[vbucket(v)]["Confirmed (order file)"] += o["Qty"] or 0
    for o in on_order:      # QOO rows from the loose-attachment tabs (Quantity on Order): vendor as decided for that sheet row
        if s(o["Type"]).startswith("Quantity on Order") and s(o["Part # / Model"]):
            k = N(s(o["Part # / Model"]).split()[0])
            q = o["Qty"] or 0
            src = rec_by_src.get((o["Source Tab"], o["Source Row"]))
            v = src["Vendor"] if src else "Not determined"
            if q and o["Location"] in LOCS:
                key = (k, v)
                att_oo[key][o["Location"]] += q; oo_vendor[key]["QOO (inventory sheet)"] += q
                tiers[key][src["Vendor Confidence"] if src else "Not determined"] += q
                vend_tot[(vbucket(v), o["Location"])][1] += q
                tier_tot[vbucket(v)][src["Vendor Confidence"] if src else "Not determined"] += q

    # ---- which of our machine families each group covers
    our_fams = OrderedDict()
    for m in our_models:
        f = mach_fam.get(m) or fam_of_token(m)
        our_fams.setdefault(f, []).append(m)
    def fam_in_group(f, gr):
        return any(f == gf or f.startswith(gf) or ("/" in f and any(p.startswith(gf) for p in f.split("/"))) for gf in gr["fams"])

    # ---- place our units on rows: each (part, vendor) lands on exactly one row of that vendor
    placed = {}
    def best_row(cands, k):
        fams_here = set()
        for fam_hdr in att_fams.get(k, ()):
            fams_here |= set(fams_in_label(fam_hdr))
        for r_ in cands:
            if fams_here & set(r_["group"]["fams"]):
                return r_
        return cands[0]
    BAND_OF_VENDOR = {}
    for gr in groups:
        BAND_OF_VENDOR.setdefault(vendor_of_scott("", gr["band"]), gr["band"])
    vendor_groups_added = []          # groups created inside a vendor band for a part Scott only lists under another vendor
    def vendor_group_for(vend, src_gr):
        band = BAND_OF_VENDOR.get(vend, vend.upper())
        for gr in groups + vendor_groups_added:
            if gr["band"] == band and set(gr["fams"]) & set(src_gr["fams"]) and (gr["section"] == src_gr["section"] or not gr["section"]):
                return gr
        gr = dict(band=band, section=src_gr["section"] if vend == "Kubota" else "", label=src_gr["label"], fams=list(src_gr["fams"]), rows=[],
                  srow=None, added=True, vendor_added=True)
        vendor_groups_added.append(gr)
        return gr
    ambig_after = defaultdict(list)       # anchor row id -> ambiguous rows to insert right after it
    all_keys = sorted(set(att_oh) | set(att_oo))
    added_parts = []
    for k, vend in all_keys:
        vk = our_vkey(k)
        rows_all = [r_ for v_ in VEND_ORDER for r_ in vcat.get(vk, {}).get(v_, [])]
        if not rows_all:
            added_parts.append((k, vend)); continue
        exact = lambda rs: [r_ for r_ in rs if N(strip_vendor(r_["part"])) == k or N(r_["part"]) == k or N(r_["part"]) == "AP" + k]
        if vend in VEND_ORDER:
            vr = [r_ for r_ in rows_all if r_["vendor"] == vend]
            if vr:
                prim = best_row(exact(vr) or vr, k)
                prim.setdefault("keys", []).append((k, vend))
                placed[(k, vend)] = prim
                for r_ in exact(vr) or []:
                    if r_ is not prim:
                        r_.setdefault("dup_of", []).append(prim)
            else:
                src = best_row(exact(rows_all) or rows_all, k)
                gr = vendor_group_for(vend, src["group"])
                row = dict(part=k if not k.startswith("AP") else src["part"], desc=src["desc"] or att_desc.get(k, ""), srow=None, source="Added vendor row",
                           vendor=vend, scott=None, keys=[(k, vend)], group=gr,
                           fitnote="Scott lists this part only under %s (%s)" % (src["vendor"], src["part"]))
                gr["rows"].append(row); placed[(k, vend)] = row
                flag("Bucket Master", "Vendor row added (Scott has the part under another vendor)", "%s (%s)" % (k, vend),
                     "Our data has %s units from %s, but Scott lists %s only under %s ('%s'). Added a %s row under '%s'."
                     % (num(sum(att_oh[(k, vend)].values()) + sum(att_oo[(k, vend)].values())), vend, k, src["vendor"],
                        s(src["group"]["label"]).replace("\n", " "), vend, s(gr["label"]).replace("\n", " ")))
        else:
            kub = [r_ for r_ in rows_all if r_["vendor"] == "Kubota"]
            anchor = best_row(exact(kub) or kub or exact(rows_all) or rows_all, k)
            row = dict(part=k if not k.startswith("AP") else anchor["part"], desc=anchor["desc"], srow=None, source="Ambiguous", vendor=vend, scott=None,
                       keys=[(k, vend)], group=anchor["group"], amb=True,
                       fitnote="Same machines as %s (Scott's %s row)" % (anchor["part"], anchor["vendor"]))
            ambig_after[id(anchor)].append(row); placed[(k, vend)] = row
    for gr in groups:
        new = []
        for r_ in gr["rows"]:
            new.append(r_)
            new.extend(ambig_after.get(id(r_), []))
        gr["rows"] = new

    # ---- added parts: put each under the one group whose machines it fits best (Kubota band), else tractor/other sections
    kub_groups = [gr for gr in groups if gr["band"].upper().startswith("KUBOTA") and gr["fams"]]
    extra_groups = OrderedDict()      # label -> group dict (added)
    def fams_fit_by_part(pb):
        fits = set()
        for f in our_fams:
            if part_fits(pb, f):
                fits.add(f)
        return fits
    # tractor / turf series groups (not in Scott's Bucket Master)
    SERIES = [("BX", "BX SERIES (SUB-COMPACT)"), ("B", "B SERIES"), ("LX", "LX SERIES"), ("L", "L SERIES"), ("MX", "MX SERIES"),
              ("M", "M SERIES"), ("F", "F FRONT MOWERS"), ("ZD", "ZERO TURN MOWERS"), ("Z", "ZERO TURN MOWERS"), ("RTV", "UTILITY VEHICLES (RTV)")]
    def series_of(f):
        t = N(f)
        for p, lab in SERIES:
            if re.match(r"^%s\d" % p, t) or (p == "RTV" and t.startswith("RTV")):
                return lab
        return None
    for f, ms in our_fams.items():
        if any(fam_in_group(f, gr) for gr in groups):
            continue
        lab = series_of(f)
        if lab:
            key = ("TRACTOR / TURF / UTV (ADDED - not in Scott's Bucket Master)", lab)
        else:
            key = (None, f)      # a construction machine with no group in Scott's sheet (e.g. R640)
        gr = extra_groups.get(key)
        if gr is None:
            gr = dict(band="KUBOTA", section=key[0] or "SKID / TRACK / WHEEL LOADER", label=lab or f, fams=[], rows=[], srow=None, added=True,
                      series=lab)
            extra_groups[key] = gr
        if f not in gr["fams"]:
            gr["fams"].append(f)
    other_rows = []
    for k, vend in added_parts:
        pb = part_base(k)
        fits = fams_fit_by_part(pb)
        tot = sum(att_oh[(k, vend)].values()) + sum(att_oo[(k, vend)].values())
        if not tot:
            continue
        best, bscore = None, 0
        for gr in kub_groups + list(extra_groups.values()):
            sc = sum(1 for f in fits if fam_in_group(f, gr))
            if sc > bscore and not (re.search(r"PIN GRABBER", gr["label"]) and not re.match(r"^K6\d", k)):
                best, bscore = gr, sc
        row = dict(part=k, desc=att_desc.get(k) or PART_DESC.get(k, ""), srow=None, source="Added (our data)", scott=None, vendor=vend,
                   keys=[(k, vend)], fitnote="Fits (our compatibility data): %s" % ", ".join(sorted(fits)) if fits else "")
        if best is not None:
            row["group"] = best; best["rows"].append(row); placed[(k, vend)] = row
        else:
            row["fitnote"] = "Fit not known: %s" % ("; ".join(fit_fams(pb)) or "not in our compatibility data")
            other_rows.append(row); placed[(k, vend)] = row
    other_group = dict(band="OTHER", section="", label="OTHER - OUR STOCK NOT MATCHED TO A MACHINE\n(fit not known)", fams=[],
                       rows=sorted(other_rows, key=lambda r_: (N(r_["part"]), r_["vendor"])), srow=None, added=True)
    for r_ in other_group["rows"]:
        r_["group"] = other_group

    # ---- values + flags for every bucket row
    all_groups = []
    for gr in groups:         # vendor groups added for a band go right after that band's last Scott group
        all_groups.append(gr)
        nxt = groups[groups.index(gr) + 1] if groups.index(gr) + 1 < len(groups) else None
        if nxt is None or nxt["band"] != gr["band"]:
            all_groups += [vg for vg in vendor_groups_added if vg["band"] == gr["band"]]
    all_groups += [vg for vg in vendor_groups_added if vg not in all_groups]
    constr_added = [gr for key, gr in extra_groups.items() if key[0] is None]
    tract_added = sorted([gr for key, gr in extra_groups.items() if key[0] is not None], key=lambda gr: [x[1] for x in SERIES].index(gr["label"]))
    all_groups += constr_added + tract_added + ([other_group] if other_group["rows"] else [])
    def conf_txt(keys):
        t = Counter()
        for key in keys:
            t.update(tiers.get(key, {}))
        return ", ".join("%s %s" % (num(n), c.lower()) for c, n in sorted(t.items(), key=lambda x: ["Confirmed", "Inferred", "Ambiguous", "Not determined"].index(x[0]) if x[0] in ["Confirmed", "Inferred", "Ambiguous", "Not determined"] else 9) if n)
    for gr in all_groups:
        for row in gr["rows"]:
            oh = Counter(); oo = Counter(); ven = Counter()
            for key in row.get("keys", []):
                oh.update(att_oh.get(key, {})); oo.update(att_oo.get(key, {})); ven.update(oo_vendor.get(key, {}))
            row["vals"] = [oh.get("Sandy", 0), oo.get("Sandy", 0), oh.get("Springville", 0), oo.get("Springville", 0), oh.get("St. George", 0), oo.get("St. George", 0)]
            row["primary"] = True
            units = sum(row["vals"])
            if row.get("amb"):
                row["vendor_txt"] = "NOT CONFIRMED: %s" % row["vendor"].replace("Ambiguous (", "").rstrip(")").replace(" / ", " or ")
            elif row["vendor"] in VEND_ORDER:
                row["vendor_txt"] = row["vendor"] + (" (%s)" % conf_txt(row.get("keys", [])) if units else "")
            else:
                row["vendor_txt"] = row["vendor"] or ""
            notes = []
            if row["source"] == "Scott":
                keys = row.get("keys", [])
                for k0, v0 in keys:
                    if N(strip_vendor(row["part"])) != k0 and N(row["part"]) != k0:
                        notes.append("Our part # %s counted here" % k0)
                for pr in row.get("dup_of", []):
                    notes.append("Same part also listed under %s - counted there" % s(pr["group"]["label"]).replace("\n", " "))
                pb = part_base(strip_vendor(row["part"]))
                nk = N(row["part"])
                if not keys and nk not in seen_parts and N(strip_vendor(row["part"])) not in seen_parts and pb not in compat_by_pb \
                        and not (nk.startswith("AP") and nk[2:] in seen_parts):
                    notes.append("Part # not in our data")
                    flag("Bucket Master", "Scott part # not in our data", row["part"],
                         "Under '%s': never seen on our loose-attachment tabs, Sold sheet, on-order files or compatibility data." % s(gr["label"]).replace("\n", " "))
                if gr["fams"] and not gr.get("inferred"):
                    fit_any = [part_fits(pb, f) for f in gr["fams"]]
                    if all(x is False for x in fit_any):
                        notes.append("Our compat data says it fits %s, not this group" % "; ".join(fit_fams(pb)))
                        flag("Bucket Master", "Scott pairing contradicts our compatibility data", row["part"],
                             "Scott lists it under '%s' (%s); our data says %s fits: %s." % (s(gr["label"]).replace("\n", " "), "/".join(gr["fams"]), pb, "; ".join(fit_fams(pb))))
                row["fitnote"] = "Scott's pairing" + (" (our compat data agrees)" if gr["fams"] and any(part_fits(pb, f) for f in gr["fams"]) else "")
            elif row["source"] == "Ambiguous":
                notes.append("Vendor not confirmed - kept off Scott's vendor rows (see Masters - Flags)")
            else:
                if ven:
                    notes.append("On order from: %s" % ", ".join("%s %s" % (v, num(q)) for v, q in ven.most_common()))
                if row["source"] == "Added vendor row":
                    notes.append("ADDED %s row - Scott lists this part under another vendor" % row["vendor"])
                elif row["group"] is not other_group:
                    notes.append("ADDED - not on Scott's list")
            row["notes"] = "; ".join(x for x in notes if x)
    # ---- vendor flags (units on hand only; on-order file lines always carry their vendor)
    vgrp = OrderedDict()
    for a in sorted(attachments, key=lambda a: (s(a["Part #"]), s(a["Location"]))):
        if not s(a["Part #"]) or not a["Qty Counted"] or a["Vendor Confidence"] not in ("Ambiguous", "Inferred", "Not determined"):
            continue
        k = N(s(a["Part #"]).split()[0])
        gk = (a["Vendor Confidence"], k, a["Location"] if a["Vendor Confidence"] != "Not determined" else "")
        vgrp.setdefault(gk, []).append(a)
    for (conf, k, loc), recs in vgrp.items():
        q = sum(r_["Qty Counted"] for r_ in recs)
        v = recs[0]["Vendor"]
        row = placed.get((k, v))
        gr_ = row["group"] if row else None
        where = ("(no label in Scott's sheet; inferred %s)" % " / ".join(gr_["fams"]) if gr_.get("inferred") else s(gr_["label"]).replace("\n", " ")) if gr_ else "?"
        k = s(recs[0]["Part #"]).split()[0].upper()
        if conf == "Ambiguous":
            flag("Bucket Master", "Attachment vendor ambiguous", "%s @ %s (%s on hand)" % (k, loc, num(q)),
                 "%s. Shown on a yellow 'NOT CONFIRMED' row under '%s'." % (recs[0]["Vendor Basis"], where))
        elif conf == "Inferred":
            flag("Bucket Master", "Attachment vendor inferred (please confirm)", "%s @ %s (%s on hand) -> %s" % (k, loc, num(q), v),
                 "%s. Counted on Scott's %s row under '%s'." % (recs[0]["Vendor Basis"], v, where))
        else:
            per = Counter()
            for r_ in recs:
                per[r_["Location"]] += r_["Qty Counted"]
            flag("Bucket Master", "Attachment vendor not determined", "%s (%s on hand: %s)" % (k, num(q), ", ".join("%s %s" % (l_, num(n_)) for l_, n_ in per.items())),
                 "%s. Row under '%s'." % (recs[0]["Vendor Basis"], where))

    # machine families with no attachment rows / no stock
    fam_rows = {}
    for f, ms in our_fams.items():
        rows_f = [row for gr in all_groups if gr is not other_group and fam_in_group(f, gr) for row in gr["rows"]]
        units = sum(sum(r_["vals"]) for r_ in rows_f if r_["primary"])
        fam_rows[f] = (len(rows_f), units)
        if not rows_f:
            flag("Bucket Master", "Machine with no attachments listed", "%s (%s)" % (f, ", ".join(ms)),
                 "No attachment in Scott's master or our compatibility data is known to fit this machine.")
        elif not units:
            flag("Bucket Master", "Machine with no attachments in stock or on order", "%s (%s)" % (f, ", ".join(ms)),
                 "%d attachment row(s) listed for it, but none on hand or on order at any location." % len(rows_f))

    # ======================================================================= write Equipment Master
    ws = out.create_sheet("Equipment Master")
    widths = {"A": 9, "B": 9.14, "C": 7.29, "D": 6.43, "E": 9.5, "F": 11.57, "G": 13.29, "H": 11.57, "I": 13.0, "J": 11.57, "K": 34, "L": 46}
    for c_, w_ in widths.items():
        ws.column_dimensions[c_].width = w_
    ws["A1"].fill = fill(ORANGE)
    ws.merge_cells("B1:J1"); ws["B1"] = "Equipment Inventory Tracker 2026"; ws["B1"].font = F(14, True); ws["B1"].fill = fill(ORANGE)
    ws["B1"].alignment = Alignment(horizontal="center", vertical="center")
    for col, txt in zip("BEFGHIJKL", ["Model", "Sandy", "On Order", "Springville", "On Order", "St. George", "On Order", "Our models counted here", "Notes / flags"]):
        c = ws["%s2" % col]; c.value = txt; c.font = F(14 if col in "BEFGHIJ" else 11, True); c.fill = fill(GOLD); c.border = BOX
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    ws.merge_cells("B2:D2")
    ws.row_dimensions[1].height = 18.75; ws.row_dimensions[2].height = 18.75
    r = 3; band_spans = OrderedDict(); data_rows = []
    for x in em_rows:
        band_spans.setdefault(x["band"], [r, r])[1] = r
        if x["kind"] == "blank":
            for col in range(2, 11):
                ws.cell(r, col).border = BOX
            ws.merge_cells(start_row=r, start_column=2, end_row=r, end_column=4)
        elif x["kind"] in ("group", "note"):
            ws.cell(r, 2, x["text"] + (" (ADDED)" if x.get("added") else ""))
            if x["kind"] == "note":
                ws.merge_cells(start_row=r, start_column=2, end_row=r, end_column=10); ws.cell(r, 2).fill = fill(ORANGE)
                ws.cell(r, 2).font = F(11, True); ws.cell(r, 2).alignment = Alignment(horizontal="center", wrap_text=True)
            else:
                ws.merge_cells(start_row=r, start_column=2, end_row=r, end_column=4)
                for col in range(2, 11):
                    ws.cell(r, col).fill = fill(GOLD); ws.cell(r, col).border = BOX
                ws.cell(r, 2).font = F(11, True)
        else:
            ws.cell(r, 2, x["model"]); ws.merge_cells(start_row=r, start_column=2, end_row=r, end_column=4)
            ws.cell(r, 2).font = F(11, italic=bool(x.get("added")))
            if x.get("added"):
                for col in range(2, 5):
                    ws.cell(r, col).fill = ADDED_FILL
            for j, v in enumerate(x["vals"]):
                c = ws.cell(r, 5 + j, v if v else None); c.font = F(11); c.alignment = Alignment(horizontal="center")
            ws.cell(r, 11, ", ".join("%s (%s OH / %s OO)" % (m, sum(mach_oh.get(m, {}).values()), num(sum(mach_oo.get(m, {}).values()))) for m in x["ours"])).font = F(10)
            ws.cell(r, 12, x["notes"]).font = F(10, color="C00000" if x["notes"].startswith(("ADDED", "Not in")) else None)
            for col in range(2, 13):
                ws.cell(r, col).border = BOX
            data_rows.append(r)
            x["out_row"] = r
        r += 1
    last_data = r - 1
    for band, (a, b) in band_spans.items():
        ws.merge_cells(start_row=2 if a == 3 else a, start_column=1, end_row=b, end_column=1)
        c = ws.cell(2 if a == 3 else a, 1, band)
        c.fill = fill(GOLD if "CONSTRUCTION" in band.upper() else ORANGE); c.font = F(16, True)
        c.alignment = Alignment(text_rotation=90, horizontal="center", vertical="center", wrap_text=True)
    ws.merge_cells(start_row=r, start_column=1, end_row=r, end_column=4)
    ws.cell(r, 1, "TOTAL:").font = F(11, True); ws.cell(r, 1).alignment = Alignment(horizontal="right")
    for j in range(6):
        col = get_column_letter(5 + j)
        c = ws.cell(r, 5 + j, "=SUM(%s3:%s%d)" % (col, col, last_data)); c.font = F(11, True); c.alignment = Alignment(horizontal="center"); c.border = BOX
    em_total_row = r
    em_tot = [sum(x["vals"][j] for x in em_rows if x["kind"] == "model") for j in range(6)]
    for cols, rule in (("E", GREEN_RULE), ("G", GREEN_RULE), ("I", GREEN_RULE), ("F", RED_RULE), ("H", RED_RULE), ("J", RED_RULE)):
        ws.conditional_formatting.add("%s3:%s%d" % (cols, cols, last_data), CellIsRule(operator="greaterThan", formula=["0"], **rule))
    ws.freeze_panes = "E3"
    ws.cell(r + 2, 2, "Counts are live from the tracker (on hand = not sold/delivered/shipped; On Order = counted lines from the on-order files, past delivery dates excluded). "
            "Models and layout follow Scott's EQUIPMENT MASTER; blue italic rows were added from our data. Green = on hand > 0, red = on order > 0 (Scott's colours).").font = F(10, italic=True)
    ws.page_setup.orientation = "portrait"; ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True

    # ======================================================================= write Bucket Master
    wb_ = out.create_sheet("Bucket Master")
    widths = {"A": 8.86, "B": 9.14, "C": 9.14, "D": 9.71, "E": 16.57, "F": 41.71, "G": 9.71, "H": 10.86, "I": 9.71, "J": 10.86, "K": 9.71, "L": 10.86,
              "M": 9, "N": 42, "O": 30, "P": 52, "Q": 38}
    for c_, w_ in widths.items():
        wb_.column_dimensions[c_].width = w_
    wb_.merge_cells("A1:F1"); wb_["A1"] = "Bucket Inventory Tracker 2026"
    for rng, txt, c0 in (("G1:H1", "SANDY", "G1"), ("I1:J1", "SPRINGVILLE", "I1"), ("K1:L1", "ST. GEORGE", "K1")):
        wb_.merge_cells(rng); wb_[c0] = txt
    for col in range(1, 13):
        c = wb_.cell(1, col); c.fill = fill(ORANGE); c.font = F(14, True); c.alignment = Alignment(horizontal="center", vertical="center")
    hdr = ["VENDOR", "MACHINE", "", "", "PART NUMBER", "DESCRIPTION", "ON HAND", "ON ORDER", "ON HAND", "ON ORDER", "ON HAND", "ON ORDER",
           "COUNT IN TOTAL", "OUR VENDOR (units: how sure)", "FIT SOURCE", "NOTES / FLAGS", "OUR MACHINES IN THIS GROUP (on hand / on order)"]
    for j, t in enumerate(hdr, 1):
        c = wb_.cell(2, j, t or None); c.fill = fill(GOLD); c.font = F(11, True); c.border = BOX
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    wb_.merge_cells("B2:D2")
    wb_.row_dimensions[2].height = 30
    r = 3; band_spans = []; cur_band = None; cur_section = None; total_ranges = []
    def machines_txt(gr):
        parts = []
        for f, ms in our_fams.items():
            if fam_in_group(f, gr):
                for m in ms:
                    parts.append("%s (%d / %s)" % (m, sum(mach_oh.get(m, {}).values()), num(sum(mach_oo.get(m, {}).values()))))
        if not gr["fams"]:
            return "(not model-specific in Scott's sheet)"
        return "; ".join(parts) if parts else "(none of our machines: %s)" % " / ".join(gr["fams"])
    for gr in all_groups:
        if gr["band"] != cur_band:
            if band_spans:
                band_spans[-1][2] = r - 1
            band_spans.append([gr["band"], r, r]); cur_band = gr["band"]; cur_section = None
        if gr["section"] and gr["section"] != cur_section:
            wb_.merge_cells(start_row=r, start_column=2, end_row=r, end_column=12)
            c = wb_.cell(r, 2, gr["section"]); c.fill = fill(ORANGE); c.font = F(11, True); c.alignment = Alignment(horizontal="center")
            for col in range(2, 13):
                wb_.cell(r, col).border = BOX
            cur_section = gr["section"]; r += 1
        if not gr["rows"]:
            continue
        g0 = r
        for row in gr["rows"]:
            wb_.cell(r, 5, row["part"]); wb_.cell(r, 6, row["desc"] or None)
            for j, v in enumerate(row["vals"]):
                c = wb_.cell(r, 7 + j, v if v else None); c.alignment = Alignment(horizontal="center")
            wb_.cell(r, 13, "Y" if row["primary"] else "-").alignment = Alignment(horizontal="center")
            wb_.cell(r, 14, row.get("vendor_txt", "") or None)
            wb_.cell(r, 15, row.get("fitnote", ""))
            wb_.cell(r, 16, row["notes"])
            added = row["source"] != "Scott"
            for col in range(5, 17):
                c = wb_.cell(r, col); c.border = BOX
                c.font = F(11 if col < 13 else 10, italic=added and col in (5, 6), bold=bool(row.get("amb")) and col == 14,
                           color="C00000" if ((col == 16 and ("not in our data" in row["notes"] or "not this group" in row["notes"])) or (col == 14 and row.get("amb"))) else ("808080" if col < 13 and not row["primary"] else None))
                if row.get("amb") and col in (5, 6, 14):
                    c.fill = AMBIG_FILL
                elif added and col in (5, 6):
                    c.fill = ADDED_FILL
            row["out_row"] = r
            r += 1
        wb_.merge_cells(start_row=g0, start_column=2, end_row=r - 1, end_column=4)
        lab = gr["label"] or ""
        if gr.get("inferred"):
            lab = "(no label in Scott's sheet)\n%s\n(inferred)" % "\n".join(gr["fams"])
        elif gr.get("added") and gr is not other_group:
            lab = (lab + "\n" if lab != "/".join(gr["fams"]) else "") + "\n".join(gr["fams"]) + "\n(ADDED)" if gr.get("series") else lab + "\n(ADDED)"
        c = wb_.cell(g0, 2, lab); c.font = F(11, True, italic=bool(gr.get("added") or gr.get("inferred")))
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        if gr.get("added"):
            c.fill = ADDED_FILL
        for rr in range(g0, r):
            for col in (2, 3, 4):
                wb_.cell(rr, col).border = BOX
        wb_.merge_cells(start_row=g0, start_column=17, end_row=r - 1, end_column=17)
        c = wb_.cell(g0, 17, machines_txt(gr) if gr is not other_group else ""); c.font = F(10)
        c.alignment = Alignment(vertical="center", wrap_text=True)
        for rr in range(g0, r):
            wb_.cell(rr, 17).border = BOX
    band_spans[-1][2] = r - 1
    for band, a, b in band_spans:
        wb_.merge_cells(start_row=a, start_column=1, end_row=b, end_column=1)
        c = wb_.cell(a, 1, band)
        c.fill = fill(GOLD if "LAND" in band.upper() else (GREY if band == "OTHER" else ORANGE))
        c.font = F(20, True, underline="single"); c.alignment = Alignment(text_rotation=90, horizontal="center", vertical="center")
        for rr in range(a, b + 1):
            wb_.cell(rr, 1).border = BOX
    last_b = r - 1
    wb_.merge_cells(start_row=r, start_column=1, end_row=r, end_column=6)
    wb_.cell(r, 1, "TOTAL:").font = F(14, True, color="FF0000"); wb_.cell(r, 1).alignment = Alignment(horizontal="center")
    for j in range(6):
        col = get_column_letter(7 + j)
        c = wb_.cell(r, 7 + j, '=SUMIFS(%s3:%s%d,$M$3:$M$%d,"Y")' % (col, col, last_b, last_b)); c.font = F(11, True, color="FF0000")
        c.alignment = Alignment(horizontal="center"); c.border = BOX
    bm_total_row = r
    bm_tot = [sum(row["vals"][j] for gr in all_groups for row in gr["rows"] if row["primary"]) for j in range(6)]
    for cols, rule in (("G", GREEN_RULE), ("I", GREEN_RULE), ("K", GREEN_RULE), ("H", RED_RULE), ("J", RED_RULE), ("L", RED_RULE)):
        wb_.conditional_formatting.add("%s3:%s%d" % (cols, cols, last_b), CellIsRule(operator="greaterThan", formula=["0"], **rule))
    wb_.freeze_panes = "G3"
    wb_.cell(r + 2, 2, "Counts are live from the tracker: ON HAND = loose-attachment units counted on hand (sold ones excluded); ON ORDER = counted attachment lines from the "
             "Kubota/LandPride order files plus any QOO, past delivery dates excluded. Groups and parts follow Scott's BUCKET MASTER; blue italic rows/groups were added from our "
             "data. Units sit on the row of the vendor they came from (Werk-Brau / Land Pride / Kubota, per Scott's vendor bands and -WB / -08 suffixes); "
             "yellow 'NOT CONFIRMED' rows hold units whose vendor our data can't settle - see Masters - Flags. Green = on hand > 0, red = on order > 0.").font = F(10, italic=True)
    wb_.page_setup.orientation = "landscape"; wb_.page_setup.fitToWidth = 1; wb_.page_setup.fitToHeight = 0
    wb_.sheet_properties.pageSetUpPr.fitToPage = True

    # ======================================================================= flags tab
    fws = out.create_sheet("Masters - Flags")
    cols = ["Flag ID", "Tab", "Flag Type", "Item", "Detail"]
    for j, t in enumerate(cols, 1):
        c = fws.cell(1, j, t); c.fill = PatternFill("solid", fgColor="1F4E78"); c.font = Font(bold=True, color="FFFFFF")
    order = {"Model added (not in Scott's master)": 1, "Machine with no attachments listed": 2, "Machine with no attachments in stock or on order": 3,
             "Scott pairing contradicts our compatibility data": 4, "Blank machine label in Scott's master": 5, "Scott part # not in our data": 6, "Scott model not in our data": 7,
             "Attachment vendor ambiguous": 8, "Attachment vendor inferred (please confirm)": 9, "Vendor row added (Scott has the part under another vendor)": 10,
             "Attachment vendor not determined": 11}
    flags.sort(key=lambda f_: (order.get(f_["Flag Type"], 9), f_["Tab"], s(f_["Item"])))
    for i, f_ in enumerate(flags, 2):
        vals = ["MF-%03d" % (i - 1), f_["Tab"], f_["Flag Type"], f_["Item"], f_["Detail"]]
        for j, v in enumerate(vals, 1):
            fws.cell(i, j, v).alignment = Alignment(wrap_text=j == 5, vertical="top")
    for c_, w_ in zip("ABCDE", (9, 17, 44, 40, 110)):
        fws.column_dimensions[c_].width = w_
    fws.freeze_panes = "A2"; fws.auto_filter.ref = "A1:E%d" % max(1, len(flags) + 1)

    res = dict(em_tot=em_tot, bm_tot=bm_tot, flags=flags, em_rows=em_rows, groups=all_groups, other_group=other_group,
               em_models=sum(1 for x in em_rows if x["kind"] == "model"), em_added=sum(1 for x in em_rows if x.get("added") and x["kind"] == "model"),
               em_scott=len(scott_models), em_scott_matched=sum(1 for x in scott_models if x["ours"]), our_models=len(our_models),
               bm_rows=sum(len(gr["rows"]) for gr in all_groups), bm_scott_rows=sum(1 for gr in groups for row in gr["rows"] if row["source"] == "Scott"),
               bm_scott_matched=sum(1 for gr in groups for row in gr["rows"] if row["source"] == "Scott" and row.get("keys")),
               bm_added=sum(1 for gr in all_groups for row in gr["rows"] if row["source"] != "Scott"), fam_rows=fam_rows,
               em_total_row=em_total_row, bm_total_row=bm_total_row, vend_tot={k_: list(v_) for k_, v_ in vend_tot.items()},
               tier_tot={k_: dict(v_) for k_, v_ in tier_tot.items()}, vendor_rows_added=len([r_ for gr in all_groups for r_ in gr["rows"] if r_["source"] == "Added vendor row"]),
               ambig_rows=len([r_ for gr in all_groups for r_ in gr["rows"] if r_.get("amb")]))
    return res
