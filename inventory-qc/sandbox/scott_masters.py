"""Builds the 'Equipment Master' and 'Bucket Master' tabs in Scott's layout from the tracker's live data.

Called from build_tracker.py:  scott_masters.build(out, globals())
SCOTT_SRC (the tracker's source workbook - since 09/30/2026 Kelly's workbook) is re-read on every run. Its 'Attach - Equip' tab is the
main guide to which attachment fits which machine (it replaces the KUBOTA band of Scott's BUCKET MASTER). If SCOTT_SRC has no
EQUIPMENT MASTER / BUCKET MASTER, the layout (bands, Werk-Brau / Land Pride rows, vendor tabs, model list) comes from LAYOUT_SRC,
Scott's INVENTORY TRACKER workbook. Only model / part lists, labels, groupings and styling are read; every count comes from our data.
"""
import os, re, difflib
from collections import OrderedDict, defaultdict, Counter
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.utils import get_column_letter

# Kelly's Attachments vs. Equipment workbook - REFERENCE ONLY: part #s, descriptions and machine labels are read; never a quantity.
# (TRACKER_REF_SRC env var overrides the path; used to prove no quantity from it reaches the tracker.)
SCOTT_SRC = os.environ.get("TRACKER_REF_SRC", "/workspace/inventory-qc/sandbox/scott_tracker_source.xlsx")
LAYOUT_SRC = "/workspace/inventory-qc/sandbox/scott_layout_template.xlsx"    # Scott's INVENTORY TRACKER: EQUIPMENT MASTER / BUCKET MASTER layout + vendor lists
# Kelly's Attach - Equip merges these rows into its 'KX040' block, but her AT-A-GLANCE labels the block 'U48', Scott's KUBOTA band left them
# unlabelled right after his KX040 rows, and his Werk-Brau / Land Pride bands list K7252 under U48. K7876 / K7877B stay under KX040
# (Attach - Equip, Scott's KX040 label and his WB / LP bands agree). Confirm with Kelly.
KELLY_REGROUP = {"U48": (["K7262", "K7252", "K7253", "K7263", "K7254", "K7264", "K7255", "K7256", "K7474A", "K7926"],
                         "Attach - Equip merges them into 'KX040', AT-A-GLANCE says 'U48', Scott's WB / LP bands list K7252 under U48")}
DISPLAY_VEND = ["Kubota", "Werk-Brau", "Land Pride"]
ORANGE, GOLD, GREY = "E97132", "FFC000", "BFBFBF"
ADDED_FILL = PatternFill("solid", fgColor="DDEBF7")      # light blue = row added from our data (not in Scott's master)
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
def wrap_note(ws, row, c1, c2):
    """Merge a long footnote across c1..c2, wrap it and size the row so it prints inside the page width."""
    import math
    from openpyxl.utils import get_column_letter as _gl
    c = ws.cell(row, c1); txt = str(c.value or "")
    width = sum((ws.column_dimensions[_gl(i)].width or 8.43) for i in range(c1, c2 + 1))
    ws.merge_cells(start_row=row, start_column=c1, end_row=row, end_column=c2)
    c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.row_dimensions[row].height = max(15, 13.5 * math.ceil(len(txt) / (width * 1.05)) + 3)

VENDOR_OF_FILE = {"LandPride": "Land Pride", "Kubota": "Kubota", "Werk Brau": "Werk-Brau"}
# vendor named in free text on our loose-attachment rows (notes, header-row notes, description, ...)
VENDOR_TEXT_RX = [("Werk-Brau", re.compile(r"\bW\.?B\b|WERK", re.I)), ("Land Pride", re.compile(r"\bL\.?P\b|LAND\s*PRIDE", re.I)),
                  ("Kubota", re.compile(r"\bKUBOTA\b", re.I))]

def strip_p(p):
    """'AP-HD68LC (P)' -> 'AP-HD68LC' (Kelly marks some parts with (P))."""
    return re.sub(r"\s*\(P\)\s*$", "", str(p or "").strip(), flags=re.I)

def sheet(wb, name):
    return next((w for w in wb.worksheets if re.sub(r"\s+", " ", w.title.strip().upper()) == name), None)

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
    src_wb = openpyxl.load_workbook(SCOTT_SRC) if os.path.exists(SCOTT_SRC) else None
    lay_wb = src_wb if src_wb is not None and sheet(src_wb, "BUCKET MASTER") is not None else \
        (openpyxl.load_workbook(LAYOUT_SRC) if os.path.exists(LAYOUT_SRC) else None)
    if lay_wb is None:
        g["issue"]("Low", "Scott's layout workbook not found", "", "", "", "Neither %s nor %s has an EQUIPMENT MASTER / BUCKET MASTER, so those tabs were not built."
                   % (SCOTT_SRC, LAYOUT_SRC), "Put Scott's INVENTORY TRACKER workbook at %s." % LAYOUT_SRC, LAYOUT_SRC)
        return None
    s, norm, num, LOCS = g["s"], g["norm"], g["num"], g["LOCS"]
    part_base, family_matches, category, fam_of_token = g["part_base"], g["family_matches"], g["category"], g["fam_of_token"]
    generic_tractor_fit = g["generic_tractor_fit"]
    equipment, attachments, on_order, sold_listed = g["equipment"], g["attachments"], g["on_order"], g["sold_listed"]
    compat, FILE_LINES, PART_DESC = g["compat"], g["KUBOTA"], g["PART_DESC"]
    ALL_EQ = g.get("ALL_EQUIPMENT", equipment)
    em_ws = sheet(lay_wb, "EQUIPMENT MASTER")
    bm_ws = sheet(lay_wb, "BUCKET MASTER")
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
            elif isfill and em_ws.cell(r, 2).font.b:      # layout only (fill + bold); Scott's quantity cells are never read
                merged_wide = any(mr.min_row == r and mr.max_col >= 10 for mr in em_ws.merged_cells.ranges)
                em_rows.append(dict(kind="note" if merged_wide else "group", text=v, band=band_of_row[r], srow=r))
            else:
                em_rows.append(dict(kind="model", model=v, band=band_of_row[r], srow=r))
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

    # ======================================================================= pairing guide: Kelly's workbook (SCOTT_SRC) 'Attach - Equip'
    # Kelly's list replaces Scott's KUBOTA band as the main guide to which attachment fits which machine. Only part #s, descriptions and
    # machine labels are read; her AT-A-GLANCE / Package Coverage / On Hand / On Order quantity cells are never used.
    def read_guide(ws, pcol, lcol, dcol):
        starts = {mr.min_row: mr.max_row for mr in ws.merged_cells.ranges if mr.min_col == lcol}
        out_, cur_ = [], None
        for r in range(2, ws.max_row + 1):
            lab = s(ws.cell(r, lcol).value)
            if r in starts or lab:
                cur_ = dict(label=re.sub(r"\s*\n\s*", " ", lab), rows=[], srow=r); out_.append(cur_)
            raw = s(ws.cell(r, pcol).value)
            if not raw:
                continue
            if cur_ is None:
                cur_ = dict(label="", rows=[], srow=r); out_.append(cur_)
            cur_["rows"].append(dict(part=strip_p(raw), desc=s(ws.cell(r, dcol).value) if dcol else "", krow=r, pmark=bool(re.search(r"\(P\)", raw, re.I))))
        return out_
    k_ae = sheet(src_wb, "ATTACH - EQUIP") if src_wb is not None else None
    kelly = read_guide(k_ae, 1, 3, 2) if k_ae is not None else []
    k_label = {}                     # N(part) -> Kelly's Attach - Equip label
    for kg in kelly:
        for row in kg["rows"]:
            k_label.setdefault(N(row["part"]), kg["label"])
    # cross-check her other tabs (labels only) so disagreements between her own tabs are visible
    other_labels = OrderedDict()
    k_ag = sheet(src_wb, "AT-A-GLANCE") if src_wb is not None else None
    if k_ag is not None:
        other_labels["AT-A-GLANCE"] = {N(row["part"]): kg["label"] for kg in read_guide(k_ag, 1, 5, 2) for row in kg["rows"]}
    k_pc = sheet(src_wb, "PACKAGE COVERAGE") if src_wb is not None else None
    if k_pc is not None:
        mA = {mr.min_row: mr.max_row for mr in k_pc.merged_cells.ranges if mr.min_col == 1}
        pcl, lastlab = {}, ""
        for r in range(2, k_pc.max_row + 1):
            p_ = strip_p(k_pc.cell(r, 1).value)
            if p_:
                eqs = [re.sub(r"\s*\n\s*", " ", s(k_pc.cell(x, 9).value)) for x in range(r, mA.get(r, r) + 1) if s(k_pc.cell(x, 9).value)]
                lastlab = ", ".join(eqs) or lastlab
                pcl[N(p_)] = lastlab
        other_labels["Package Coverage"] = pcl
    def lab_key(lab):
        return tuple(sorted(fams_in_label(lab))) or (N(lab),)
    regroup_of = {N(p_): (lab, why) for lab, (parts, why) in KELLY_REGROUP.items() for p_ in parts}
    for pk, lab in k_label.items():
        diffs = []
        for tab, labs in other_labels.items():
            ol = labs.get(pk) or labs.get(part_base(pk))
            if ol is None:
                ol = next((v for kk, v in labs.items() if part_base(kk) == part_base(pk)), None)
            if ol is not None and lab_key(ol) != lab_key(lab):
                diffs.append("%s says '%s'" % (tab, ol))
        if diffs and pk not in regroup_of:      # regrouped parts get one group-level flag below
            used = regroup_of[pk][0] if pk in regroup_of else lab
            flag("Bucket Master", "Kelly's tabs disagree on fit", pk,
                 "Attach - Equip lists it under '%s'; %s. Used: '%s'%s." % (lab, "; ".join(diffs), used,
                                                                              " (%s)" % regroup_of[pk][1] if pk in regroup_of else " (Attach - Equip)"))

    # ======================================================================= BUCKET MASTER template (Scott's layout: vendor bands, WB / LP rows)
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
                cur["rows"].append(dict(part=part, desc=s(bm_ws.cell(r, 6).value), srow=r, source="Scott"))   # quantities never read
    # ---- Kubota band = Kelly's groups (in her order); Scott's Kubota rows she doesn't list are kept under her closest group
    if kelly:
        kub_scott = [gr for gr in groups if gr["band"].upper().startswith("KUBOTA")]
        kub_band = kub_scott[0]["band"] if kub_scott else "KUBOTA"
        secs = list(OrderedDict.fromkeys(gr["section"] for gr in kub_scott if gr["section"]))
        EXC_SEC = next((x for x in secs if "EXCAV" in x.upper()), "EXCAVATORS")
        LDR_SEC = next((x for x in secs if "LOADER" in x.upper() or "SKID" in x.upper()), "SKID / TRACK / WHEEL LOADER")
        kgroups = []
        for kg in kelly:
            fams = fams_in_label(kg["label"])
            sec = EXC_SEC if fams and all(re.match(r"^(K0|KX|U)\d", f) for f in fams) else LDR_SEC
            gr = dict(band=kub_band, section=sec, label=re.sub(r",\s*", "\n", kg["label"]), fams=fams, rows=[], srow=None, guide="Kelly",
                      klabel=kg["label"])
            new_rg = []
            for row in kg["rows"]:
                row = dict(row, srow=None, source="Kelly")
                if N(row["part"]) in regroup_of:
                    lab, why = regroup_of[N(row["part"])]
                    ng = next((g_ for g_ in kgroups + new_rg if g_.get("regroup") == lab), None)
                    if ng is None:
                        ng = dict(gr, label=re.sub(r",\s*", "\n", lab), fams=fams_in_label(lab), rows=[], regroup=lab, why=why)
                        new_rg.append(ng)
                    row["regrouped"] = kg["label"]
                    ng["rows"].append(row)
                else:
                    gr["rows"].append(row)
            if gr["rows"]:
                kgroups.append(gr)
            kgroups.extend(new_rg)
        kparts = {N(row["part"]) for kg in kelly for row in kg["rows"]}
        for sg in kub_scott:
            for row in sg["rows"]:
                if N(row["part"]) in kparts:
                    continue
                best = max(kgroups, key=lambda g_: (len(set(g_["fams"]) & set(sg["fams"])), -kgroups.index(g_))) if kgroups else None
                if best is None or not set(best["fams"]) & set(sg["fams"]):
                    best = next((g_ for g_ in kgroups if g_.get("scott_label") == sg["label"]), None)
                    if best is None:
                        best = dict(band=kub_band, section=sg["section"], label=sg["label"], fams=list(sg["fams"]), rows=[], srow=None, scott_label=sg["label"])
                        kgroups.append(best)
                row["not_on_kelly"] = True
                best["rows"].append(row)
                flag("Bucket Master", "Scott part not on Kelly's list (kept)", row["part"],
                     "Scott's BUCKET MASTER row %d lists %s (%s) under '%s'; Kelly's Attach - Equip doesn't. Kept under '%s' so any stock stays visible."
                     % (row["srow"], row["part"], row["desc"] or "no description", s(sg["label"]).replace("\n", " "), s(best["label"]).replace("\n", " ")))
        for g_ in kgroups:
            if g_.get("regroup"):
                flag("Bucket Master", "Kelly's tabs disagree on fit", "Group '%s'" % g_["regroup"],
                     "%s: %s. Rows placed in a '%s' group right after '%s'." % (", ".join(r_["part"] for r_ in g_["rows"]), g_["why"], g_["regroup"], g_["klabel"]))
        first = next((i for i, gr in enumerate(groups) if gr in kub_scott), len(groups))
        groups = [gr for gr in groups[:first] if gr not in kub_scott] + kgroups + [gr for gr in groups[first:] if gr not in kub_scott]
    # a group with a blank label: infer machine families from what our compat data says its parts fit
    for gr in groups:
        if gr["fams"] or gr.get("guide"):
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

    # ======================================================================= vendors
    # A -WB / -08 suffix only means the same part can also be bought from Werk-Brau / Land Pride (Kelly, 09/30/2026): K7876 and K7876-WB are
    # ONE part. So a part's vendor = every vendor that lists that exact part # (suffix stripped) + any vendor our order files / sheet notes name.
    # "Base number matches": K7876 = K7876-WB = K7876A-08 when the lists carry only ONE lettered variant of that base (K7876A). Where they
    # carry two (K7874A 18" TB and K7874C 18" GB) the plain number can't be tied to either, so it stays its own part (flagged).
    raw_list = []                         # (raw key, vendor, source text, row or None)
    for gr in groups:
        for row in gr["rows"]:
            row["group"] = gr
            row["vendor"] = vendor_of_scott(row["part"], gr["band"])
            raw_list.append((N(strip_vendor(row["part"])), row["vendor"], "Kelly's Attach - Equip" if row["source"] == "Kelly" else "Scott's %s band" % row["vendor"], row))
    # Scott's KUBOTA / LAND PRIDE / WERK BRAU tabs: part numbers (column E) only - vendor membership, never their quantities
    for wb0 in [w for w in (lay_wb, src_wb) if w is not None]:
        for ws_ in wb0.worksheets:
            tv = {"KUBOTA": "Kubota", "LAND PRIDE": "Land Pride", "WERK BRAU": "Werk-Brau"}.get(re.sub(r"\s+", " ", ws_.title.strip().upper()))
            if not tv:
                continue
            for r in range(3, ws_.max_row + 1):
                p_ = s(ws_.cell(r, 5).value)
                if p_ and not p_.startswith("="):
                    raw_list.append((N(strip_vendor(p_)), vendor_of_scott(p_, tv.upper()) or tv, "Scott's %s tab" % tv, None))
    lettered = defaultdict(set)           # K-number base -> lettered variants on the lists
    for kk, _, _, _ in raw_list:
        b = part_base(kk)
        if kk != b and re.match(r"^K\d{4}[A-Z]$", kk):
            lettered[b].add(kk)
    CANON = {b: next(iter(v)) for b, v in lettered.items() if len(v) == 1}     # K7876 -> K7876A, K7870 -> K7870A ...
    def rkey(p):
        k0 = N(strip_vendor(p))
        return CANON.get(k0, k0)
    rows_by_key = defaultdict(list)       # part key -> listed rows (all bands / groups)
    listed = defaultdict(set)             # part key -> vendors listing it
    listed_src = defaultdict(set)         # part key -> where the listing came from
    for kk, v_, src_, row in raw_list:
        kk = CANON.get(kk, kk)
        listed[kk].add(v_); listed_src[kk].add(src_)
        if row is not None:
            row["rkey"] = kk; rows_by_key[kk].append(row)
    def match_keys(k):
        """Listed key(s) for our part k: exact, AP-prefixed, else the same base part with another letter (K7874 -> K7874A / K7874C)."""
        for c in (k, "AP" + k):
            if c in listed or c in rows_by_key:
                return [c], "exact"
        b = part_base(k)
        cands = sorted({kk for kk in set(listed) | set(rows_by_key) if part_base(kk) == b and re.match(r"^K\d{4}", kk)})
        return cands, ("base" if cands else None)
    ord_vend = defaultdict(set)          # our part key -> vendors whose order files (any line, any status) list it
    for o in FILE_LINES:
        if o["Item Class"] == "Attachment" and s(o["Part # / Model"]):
            ord_vend[rkey(s(o["Part # / Model"]).split()[0])].add(VENDOR_OF_FILE.get(o["Vendor"], o["Vendor"]))
    def vorder(vs):
        return sorted(vs, key=lambda v: DISPLAY_VEND.index(v) if v in DISPLAY_VEND else 9)
    def key_vendors(k):
        mk, how = match_keys(k)
        vs = set().union(*[listed.get(c, set()) for c in mk]) if mk else set()
        return vs | ord_vend.get(k, set()), mk, how
    TEXT_FIELDS = ("Notes", "Part Notes (header row)", "Customer / SO# (raw)", "Sale Status (raw)", "Description", "Bin / Storage (col A)", "Alt Tag (SN: note)")
    for a in attachments:
        a["Vendor"], a["Vendor Basis"] = "", ""
        a.pop("Vendor Confidence", None)
        if not s(a["Part #"]):
            continue
        k = rkey(s(a["Part #"]).split()[0])
        vs, mk, how = key_vendors(k)
        basis = []
        lv = set().union(*[listed.get(c, set()) for c in mk]) if mk else set()
        if lv:
            basis.append("Listed by %s (%s%s)" % (" / ".join(vorder(lv)), "; ".join(sorted(set().union(*[listed_src[c] for c in mk]))),
                                                  "; our # %s matched to %s" % (k, " / ".join(mk)) if how == "base" else ""))
        if ord_vend.get(k):
            basis.append("our %s order files list it" % " / ".join(vorder(ord_vend[k])))
        txt = " | ".join(s(a.get(f_)) for f_ in TEXT_FIELDS if s(a.get(f_)))
        said = {v for v, rx in VENDOR_TEXT_RX if rx.search(txt)}
        if said:
            vs = vs | said; basis.append("our sheet names %s" % " / ".join(vorder(said)))
        a["Vendor"] = " / ".join(vorder(vs)) or "Not determined"
        a["Vendor Basis"] = "; ".join(basis) or "Not on any vendor list (Kelly's / Scott's), no vendor note on our sheet, not in our order files"
    # put the vendor columns right after Description on every attachment record (Attachments tab)
    for a in attachments:
        vv = (a["Vendor"], a["Vendor Basis"])
        items = [(k_, v_) for k_, v_ in a.items() if k_ not in ("Vendor", "Vendor Basis")]
        a.clear()
        for k_, v_ in items:
            a[k_] = v_
            if k_ == "Description":
                a["Vendor"], a["Vendor Basis"] = vv
    # ---- on-hand / on-order units by our part key (one key per part, whatever vendor(s) sell it)
    att_oh = defaultdict(Counter); att_oo = defaultdict(Counter); oo_vendor = defaultdict(Counter)
    wb_oo = defaultdict(Counter)                  # part key -> loc -> units on Werk Brau order lines (counted on the Werk-Brau row)
    wb_raw = defaultdict(set)                     # part key -> Werk Brau part #s as printed (suffix stripped)
    vend_tot = defaultdict(lambda: [0, 0])        # (vendor list, loc) -> [on hand, on order]; each unit counted once
    rec_by_src = {}
    raw_of = defaultdict(set)                     # part key -> our part #s (as written, normalized) counted under it
    for a in attachments:
        rec_by_src[(a["Source Tab"], a["Source Row"])] = a
        if not s(a["Part #"]) or not a["Qty Counted"]:
            continue
        k = rkey(s(a["Part #"]).split()[0]); raw_of[k].add(N(strip_vendor(s(a["Part #"]).split()[0])))
        att_oh[k][a["Location"]] += a["Qty Counted"]
        if a["Location"] in LOCS:
            vend_tot[(a["Vendor"], a["Location"])][0] += a["Qty Counted"]
    for o in FILE_LINES:
        if o["Item Class"] == "Attachment" and o["Counts as On Order"] == "Yes":
            k = rkey(s(o["Part # / Model"]).split()[0]) if s(o["Part # / Model"]) else ""
            if not k:
                continue
            v = VENDOR_OF_FILE.get(o["Vendor"], o["Vendor"]); raw_of[k].add(N(strip_vendor(s(o["Part # / Model"]).split()[0])))
            att_oo[k][o["Location"]] += o["Qty"] or 0
            oo_vendor[k]["%s order file" % v] += o["Qty"] or 0
            if v == "Werk-Brau":
                wb_oo[k][o["Location"]] += o["Qty"] or 0
                wb_raw[k].add(N(strip_vendor(s(o["Part # / Model"]).split()[0])))
            if o["Location"] in LOCS:
                vend_tot[(" / ".join(vorder(key_vendors(k)[0] | {v})), o["Location"])][1] += o["Qty"] or 0
    for o in on_order:      # QOO rows from the loose-attachment tabs (Quantity on Order): vendors as decided for that sheet row
        if s(o["Type"]).startswith("Quantity on Order") and s(o["Part # / Model"]):
            k = rkey(s(o["Part # / Model"]).split()[0])
            q = o["Qty"] or 0
            src = rec_by_src.get((o["Source Tab"], o["Source Row"]))
            v = src["Vendor"] if src else (" / ".join(vorder(key_vendors(k)[0])) or "Not determined")
            if q and o["Location"] in LOCS:
                att_oo[k][o["Location"]] += q; oo_vendor[k]["QOO (inventory sheet)"] += q
                vend_tot[(v, o["Location"])][1] += q

    # ---- which of our machine families each group covers
    our_fams = OrderedDict()
    for m in our_models:
        f = mach_fam.get(m) or fam_of_token(m)
        our_fams.setdefault(f, []).append(m)
    def fam_in_group(f, gr):
        return any(f == gf or f.startswith(gf) or ("/" in f and any(p.startswith(gf) for p in f.split("/"))) for gf in gr["fams"])

    # ---- place our units: one PRIMARY row per part (Kubota band first, then the group that fits our stock), and the same units repeated
    #      on every other row listing that exact part (its -WB / -08 rows, other groups). Only primary rows count in TOTAL.
    placed = {}
    PREF = {"Kubota": 0, "Land Pride": 1, "Werk-Brau": 2}
    def best_row(cands, k):
        fams_here = set()
        for fam_hdr in set().union(*[att_fams.get(x, set()) for x in raw_of.get(k, {k}) | {k}]):
            fams_here |= set(fams_in_label(fam_hdr))
        for r_ in cands:
            if fams_here & set(r_["group"]["fams"]):
                return r_
        return cands[0]
    all_keys = sorted(set(att_oh) | set(att_oo))
    added_parts = []
    wb_unmatched = []; wb_placed = {}
    for k in all_keys:
        mk, how = match_keys(k)
        cands = [r_ for c in mk for r_ in rows_by_key.get(c, [])]
        if not cands:
            added_parts.append(k); continue
        bv = min(PREF.get(r_["vendor"], 9) for r_ in cands)
        prim = best_row([r_ for r_ in cands if PREF.get(r_["vendor"], 9) == bv], k)
        prim.setdefault("keys", []).append(k); placed[k] = prim
        for r_ in rows_by_key[prim["rkey"]]:
            if r_ is not prim:
                r_.setdefault("mirror", []).append((k, prim))
        # Werk Brau order units are counted on the part's Werk-Brau row (repeated grey on the Kubota row); everything else stays on prim
        if wb_oo.get(k):
            wbr = [r_ for r_ in cands if r_["vendor"] == "Werk-Brau"]
            if not wbr:
                wb_unmatched.append((k, prim)); continue
            exact = [r_ for r_ in wbr if N(strip_vendor(r_["part"])) in wb_raw[k]]     # the -WB row with the printed part # (K7937B-WB, not K7937-WB)
            wbp = best_row(exact or wbr, k)
            if wbp is not prim:
                wbp.setdefault("wbkeys", []).append((k, prim)); prim.setdefault("wbout", []).append((k, wbp)); wb_placed[k] = wbp

    # ---- added parts: put each under the one group whose machines it fits best (Kubota band), else tractor/other sections
    kub_groups = [gr for gr in groups if gr["band"].upper().startswith("KUBOTA") and gr["fams"]]
    extra_groups = OrderedDict()      # label -> group dict (added)
    def fams_fit_by_part(pb):
        fits = set()
        for f in our_fams:
            if part_fits(pb, f):
                fits.add(f)
        return fits
    # tractor / turf series groups (not in Scott's or Kelly's lists)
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
            key = ("TRACTOR / TURF / UTV (ADDED - not on Kelly's or Scott's lists)", lab)
        else:
            key = (None, f)      # a construction machine with no group on either list
        gr = extra_groups.get(key)
        if gr is None:
            gr = dict(band="KUBOTA", section=key[0] or "SKID / TRACK / WHEEL LOADER", label=lab or f, fams=[], rows=[], srow=None, added=True,
                      series=lab)
            extra_groups[key] = gr
        if f not in gr["fams"]:
            gr["fams"].append(f)
    other_rows = []
    for k in added_parts:
        pb = part_base(k)
        fits = fams_fit_by_part(pb)
        tot = sum(att_oh[k].values()) + sum(att_oo[k].values())
        if not tot:
            continue
        best, bscore = None, 0
        for gr in kub_groups + list(extra_groups.values()):
            sc = sum(1 for f in fits if fam_in_group(f, gr))
            if sc > bscore and not (re.search(r"PIN GRABBER", gr["label"]) and not re.match(r"^K6\d", k)):
                best, bscore = gr, sc
        row = dict(part=k, desc=att_desc.get(k) or PART_DESC.get(k, ""), srow=None, source="Added (our data)", vendor="", rkey=k,
                   keys=[k], fitnote="Fits (our compatibility data): %s" % ", ".join(sorted(fits)) if fits else "")
        if best is not None:
            row["group"] = best; best["rows"].append(row); placed[k] = row
        else:
            row["fitnote"] = "Fit not known: %s" % ("; ".join(fit_fams(pb)) or "not in our compatibility data")
            other_rows.append(row); placed[k] = row
    other_group = dict(band="OTHER", section="", label="OTHER - OUR STOCK NOT MATCHED TO A MACHINE\n(fit not known)", fams=[],
                       rows=sorted(other_rows, key=lambda r_: N(r_["part"])), srow=None, added=True)
    for r_ in other_group["rows"]:
        r_["group"] = other_group

    # ---- values + flags for every bucket row
    all_groups = list(groups)
    constr_added = [gr for key, gr in extra_groups.items() if key[0] is None]
    tract_added = sorted([gr for key, gr in extra_groups.items() if key[0] is not None], key=lambda gr: [x[1] for x in SERIES].index(gr["label"]))
    all_groups += constr_added + tract_added + ([other_group] if other_group["rows"] else [])
    def glabel(gr):
        return ("(no label; inferred %s)" % " / ".join(gr["fams"]) if gr.get("inferred") else s(gr["label"]).replace("\n", " ")) + " [%s]" % gr["band"]
    mixed_rows = []
    for gr in all_groups:
        for row in gr["rows"]:
            keys = row.get("keys", []); mir = row.get("mirror", [])
            if keys and mir:
                mixed_rows.append(row)
            show = keys if keys else [k0 for k0, _ in mir]
            oh = Counter(); oo = Counter(); ven = Counter()
            for key in show:
                oh.update(att_oh.get(key, {})); oo.update(att_oo.get(key, {})); ven.update(oo_vendor.get(key, {}))
            row["vals"] = [oh.get("Sandy", 0), oo.get("Sandy", 0), oh.get("Springville", 0), oo.get("Springville", 0), oh.get("St. George", 0), oo.get("St. George", 0)]
            row["primary"] = not (mir and not keys)
            cnt = list(row["vals"]) if row["primary"] else [0] * 6
            LOC6 = ["Sandy", "Sandy", "Springville", "Springville", "St. George", "St. George"]
            for k0, wbp in row.get("wbout", []):          # Werk Brau units shown here but counted on the Werk-Brau row
                for j in (1, 3, 5):
                    cnt[j] -= wb_oo[k0].get(LOC6[j], 0)
            for k0, pr in row.get("wbkeys", []):          # Werk Brau units counted here
                for j in (1, 3, 5):
                    q = wb_oo[k0].get(LOC6[j], 0)
                    if k0 not in show:
                        row["vals"][j] += q
                    cnt[j] += q
            row["counted"] = cnt
            row["count_mark"] = "Y" if cnt == row["vals"] else ("-" if not any(cnt) else "Part")
            vs = set(listed.get(row["rkey"], set())) if row["source"] != "Added (our data)" else set()
            for key in show:
                vs |= key_vendors(key)[0]
            row["vendor_txt"] = " / ".join(vorder(vs)) or "Not determined"
            notes = []
            if row["source"] in ("Scott", "Kelly"):
                own = N(strip_vendor(row["part"]))
                for k0 in keys:
                    for raw in sorted(raw_of.get(k0, {k0})):
                        if raw != own and "AP" + raw != own:
                            notes.append("Our part # %s counted here" % raw)
                if mir and not keys and not row.get("wbkeys"):
                    k0, pr = mir[0]
                    notes.append("Same part as %s on the %s row under '%s' - units repeated here, counted once in TOTAL (on that row)"
                                 % (pr["part"], pr["vendor"], s(pr["group"]["label"]).replace("\n", " ")))
                elif mir:
                    notes.append("Also the same part as %s (counted on that row; not repeated here)" % ", ".join(sorted({pr["part"] for _, pr in mir})))
                for k0, wbp in row.get("wbout", []):
                    notes.append("Werk Brau on-order units (%s) repeated here in grey - counted on the %s Werk-Brau row"
                                 % (", ".join("%s %s" % (l_, num(q_)) for l_, q_ in wb_oo[k0].items() if q_), wbp["part"]))
                for k0, pr in row.get("wbkeys", []):
                    notes.append("Werk Brau on-order units (%s) counted here%s"
                                 % (", ".join("%s %s" % (l_, num(q_)) for l_, q_ in wb_oo[k0].items() if q_),
                                    "; on-hand / other units are repeated from the %s row (counted there)" % pr["part"] if any(row["vals"][j] != row["counted"][j] for j in range(6)) else ""))
                if row.get("pmark"):
                    notes.append("Marked (P) on Kelly's list")
                if row.get("regrouped"):
                    notes.append("Kelly's Attach - Equip has it under '%s'; her AT-A-GLANCE under '%s' (see Masters - Flags)" % (row["regrouped"], row["group"].get("regroup")))
                if row.get("not_on_kelly"):
                    notes.append("Not on Kelly's Attach - Equip list - kept from Scott's master")
                pb = part_base(strip_vendor(row["part"]))
                nk = N(row["part"])
                who = "Kelly's" if row["source"] == "Kelly" else "Scott's"
                if not keys and not mir and nk not in seen_parts and N(strip_vendor(row["part"])) not in seen_parts and pb not in compat_by_pb \
                        and not (nk.startswith("AP") and nk[2:] in seen_parts):
                    notes.append("Part # not in our data")
                    flag("Bucket Master", "Listed part # not in our data", row["part"],
                         "On %s list under '%s': never seen on our loose-attachment tabs, Sold sheet, on-order files or compatibility data." % (who, glabel(gr)))
                if gr["fams"] and not gr.get("inferred"):
                    fit_any = [part_fits(pb, f) for f in gr["fams"]]
                    if all(x is False for x in fit_any):
                        notes.append("Our compat data says it fits %s, not this group" % "; ".join(fit_fams(pb)))
                        flag("Bucket Master", "Listed pairing contradicts our compatibility data", "%s (%s)" % (row["part"], gr["band"]),
                             "%s list has it under '%s' (%s); our data says %s fits: %s." % (who, s(gr["label"]).replace("\n", " "), "/".join(gr["fams"]), pb, "; ".join(fit_fams(pb))))
                src_txt = "Kelly's pairing" + (" (AT-A-GLANCE)" if row.get("regrouped") else "") if row["source"] == "Kelly" else "Scott's pairing"
                row["fitnote"] = src_txt + (" (our compat data agrees)" if gr["fams"] and any(part_fits(pb, f) for f in gr["fams"]) else "")
            else:
                if ven:
                    notes.append("On order from: %s" % ", ".join("%s %s" % (v, num(q)) for v, q in ven.most_common()))
                if row["group"] is not other_group:
                    notes.append("ADDED - not on Kelly's or Scott's list")
            row["notes"] = "; ".join(x for x in notes if x)
    # ---- vendor flags (units on hand only; on-order file lines always carry their vendor)
    vgrp = OrderedDict()
    for a in sorted(attachments, key=lambda a: (s(a["Part #"]), s(a["Location"]))):
        if not s(a["Part #"]) or not a["Qty Counted"] or a["Vendor"] != "Not determined":
            continue
        vgrp.setdefault(rkey(s(a["Part #"]).split()[0]), []).append(a)
    for k, recs in vgrp.items():
        q = sum(r_["Qty Counted"] for r_ in recs)
        row = placed.get(k)
        gr_ = row["group"] if row else None
        per = Counter()
        for r_ in recs:
            per[r_["Location"]] += r_["Qty Counted"]
        flag("Bucket Master", "Attachment vendor not determined", "%s (%s on hand: %s)" % (s(recs[0]["Part #"]).split()[0].upper(), num(q), ", ".join("%s %s" % (l_, num(n_)) for l_, n_ in per.items())),
             "%s. Row under '%s'." % (recs[0]["Vendor Basis"], glabel(gr_) if gr_ else "?"))

    # our plain part #s whose lists carry 2+ lettered variants (e.g. K7874 vs K7874A 18" TB / K7874C 18" GB)
    for k in all_keys:
        if re.match(r"^K\d{4}$", k) and len(lettered.get(k, ())) > 1 and not any(r_["vendor"] == "Kubota" for r_ in rows_by_key.get(k, [])):
            u = sum(att_oh[k].values()) + sum(att_oo[k].values())
            if u:
                vv = sorted(lettered[k])
                descs = ["%s %s" % (x, next((r_["desc"] for r_ in rows_by_key.get(x, []) if r_["desc"]), "")) for x in vv]
                pr = placed.get(k)
                where = "%s row '%s' under '%s'" % (pr.get("vendor") or "added", pr["part"], glabel(pr["group"])) if pr else "?"
                flag("Bucket Master", "Part # letter variant unclear", "%s (%s units)" % (k, num(u)),
                     "Our sheets / order files say %s with no letter; the lists have %s. Counted on the %s (vendors: %s). Which one is it?"
                     % (k, "; ".join(descs), where, " / ".join(vorder(key_vendors(k)[0])) or "not determined"))

    # machine families with no attachment rows / no stock
    fam_rows = {}
    for f, ms in our_fams.items():
        gs = [gr for gr in all_groups if gr is not other_group and fam_in_group(f, gr)]
        rows_f = [row for gr in gs for row in gr["rows"]]
        units = sum(sum(r_["vals"]) for r_ in rows_f)
        fam_rows[f] = (len(rows_f), units, [glabel(gr) for gr in gs])
        if not rows_f:
            flag("Bucket Master", "Machine with no attachments listed", "%s (%s)" % (f, ", ".join(ms)),
                 "No attachment on Kelly's or Scott's lists or in our compatibility data is known to fit this machine.")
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
            for col in (11, 12):      # wrap long model lists / notes so they print inside the page
                ws.cell(r, col).alignment = Alignment(wrap_text=True, vertical="top")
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
    wrap_note(ws, r + 2, 2, 12)      # print setup (landscape / fit width / titles / header+footer) is applied in build_tracker.py

    # ======================================================================= write Bucket Master
    wb_ = out.create_sheet("Bucket Master")
    CNT_COL = 19          # S:X = hidden "COUNTED IN TOTAL" helper columns (TOTAL row sums these)
    widths = {"A": 8.86, "B": 9.14, "C": 9.14, "D": 9.71, "E": 20.5, "F": 55.86, "G": 9.71, "H": 10.86, "I": 9.71, "J": 10.86, "K": 9.71, "L": 10.86,
              "M": 11, "N": 42, "O": 30, "P": 52, "Q": 38}
    for c_, w_ in widths.items():
        wb_.column_dimensions[c_].width = w_
    wb_.merge_cells("A1:F1"); wb_["A1"] = "Bucket Inventory Tracker 2026"
    for rng, txt, c0 in (("G1:H1", "SANDY", "G1"), ("I1:J1", "SPRINGVILLE", "I1"), ("K1:L1", "ST. GEORGE", "K1")):
        wb_.merge_cells(rng); wb_[c0] = txt
    for col in range(1, 13):
        c = wb_.cell(1, col); c.fill = fill(ORANGE); c.font = F(14, True); c.alignment = Alignment(horizontal="center", vertical="center")
    hdr = ["VENDOR", "MACHINE", "", "", "PART NUMBER", "DESCRIPTION", "ON HAND", "ON ORDER", "ON HAND", "ON ORDER", "ON HAND", "ON ORDER",
           "COUNT IN TOTAL", "VENDORS OFFERING THIS PART", "FIT SOURCE", "NOTES / FLAGS", "OUR MACHINES IN THIS GROUP (on hand / on order)"]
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
            return "(not model-specific)"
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
                h = wb_.cell(r, CNT_COL + j, row["counted"][j] if row["counted"][j] else None); h.font = F(9, color="808080"); h.alignment = Alignment(horizontal="center")
            wb_.cell(r, 13, row["count_mark"]).alignment = Alignment(horizontal="center")
            wb_.cell(r, 14, row.get("vendor_txt", "") or None)
            wb_.cell(r, 15, row.get("fitnote", ""))
            wb_.cell(r, 16, row["notes"])
            added = row["source"] not in ("Scott", "Kelly")
            for col in range(5, 17):
                c = wb_.cell(r, col); c.border = BOX
                c.font = F(11 if col < 13 else 10, italic=added and col in (5, 6),
                           color="C00000" if (col == 16 and ("not in our data" in row["notes"] or "not this group" in row["notes"])) else
                           ("808080" if (col in range(7, 13) and row["vals"][col - 7] and not row["counted"][col - 7]) or (col == 13 and row["count_mark"] == "-") else None))
                if added and col in (5, 6):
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
        hc = get_column_letter(CNT_COL + j)
        c = wb_.cell(r, 7 + j, '=SUM(%s3:%s%d)' % (hc, hc, last_b)); c.font = F(11, True, color="FF0000")
        c.alignment = Alignment(horizontal="center"); c.border = BOX
    bm_total_row = r
    bm_tot = [sum(row["counted"][j] for gr in all_groups for row in gr["rows"]) for j in range(6)]
    # helper block: units counted into TOTAL per row (hidden, grouped; expand to audit)
    wb_.cell(1, CNT_COL, "COUNTED IN TOTAL (units added into the TOTAL row from this row)").font = F(9, True)
    for j, lab in enumerate(["SANDY OH", "SANDY OO", "SPV OH", "SPV OO", "ST.G OH", "ST.G OO"]):
        c = wb_.cell(2, CNT_COL + j, lab); c.font = F(9, True)
        wb_.column_dimensions[get_column_letter(CNT_COL + j)].width = 8
    wb_.column_dimensions.group(get_column_letter(CNT_COL), get_column_letter(CNT_COL + 5), hidden=True, outline_level=1)
    for cols, rule in (("G", GREEN_RULE), ("I", GREEN_RULE), ("K", GREEN_RULE), ("H", RED_RULE), ("J", RED_RULE), ("L", RED_RULE)):
        wb_.conditional_formatting.add("%s3:%s%d" % (cols, cols, last_b), CellIsRule(operator="greaterThan", formula=["0"], **rule))
    wb_.freeze_panes = "G3"
    wb_.cell(r + 2, 2, "COUNT IN TOTAL: a -WB / -08 suffix only means the same part can also be bought from Werk-Brau / Land Pride, so K7876 and K7876-WB are one part. "
             "Our units for a part are shown on EVERY row listing that exact part # (its Kubota, Werk-Brau and Land Pride rows, and any other machine group). Units are counted on one row: "
             "the Kubota row, except units on a Werk Brau order, which are counted on the Werk-Brau row. Grey numbers repeat units counted on another row and are left out of TOTAL; "
             "'Y' = every number on the row is counted, '-' = none, 'Part' = some (e.g. on hand counted on the Kubota row, Werk Brau on-order units grey). "
             "TOTAL adds the hidden COUNTED IN TOTAL columns (%s:%s; click + above them to expand), so each unit is counted once." % (get_column_letter(CNT_COL), get_column_letter(CNT_COL + 5))).font = F(10, bold=True)
    wb_.cell(r + 3, 2, "Counts are live from the tracker: ON HAND = loose-attachment units counted on hand (sold / delivered / shipped excluded); ON ORDER = counted attachment "
             "lines from the Kubota / LandPride / Werk Brau order files plus any QOO, past delivery dates excluded. No quantity is taken from Kelly's or Scott's workbooks. KUBOTA band groups "
             "and parts follow Kelly's 'Attach - Equip' list; Werk-Brau / Land Pride bands and layout follow Scott's BUCKET MASTER; blue italic rows / groups were added from our "
             "data. Green = on hand > 0, red = on order > 0.").font = F(10, italic=True)
    wrap_note(wb_, r + 2, 2, 13); wrap_note(wb_, r + 3, 2, 13)

    # ======================================================================= flags tab
    fws = out.create_sheet("Masters - Flags")
    cols = ["Flag ID", "Tab", "Flag Type", "Item", "Detail"]
    for j, t in enumerate(cols, 1):
        c = fws.cell(1, j, t); c.fill = PatternFill("solid", fgColor="1F4E78"); c.font = Font(bold=True, color="FFFFFF")
    order = {"Model added (not in Scott's master)": 1, "Machine with no attachments listed": 2, "Machine with no attachments in stock or on order": 3,
             "Kelly's tabs disagree on fit": 4, "Scott part not on Kelly's list (kept)": 5, "Listed pairing contradicts our compatibility data": 6,
             "Blank machine label in Scott's master": 7, "Part # letter variant unclear": 10, "Listed part # not in our data": 8, "Scott model not in our data": 9, "Attachment vendor not determined": 11}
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
               bm_rows=sum(len(gr["rows"]) for gr in all_groups), bm_scott_rows=sum(1 for gr in groups for row in gr["rows"] if row["source"] in ("Scott", "Kelly")),
               bm_scott_matched=sum(1 for gr in groups for row in gr["rows"] if row["source"] in ("Scott", "Kelly") and row.get("keys")),
               bm_added=sum(1 for gr in all_groups for row in gr["rows"] if row["source"] not in ("Scott", "Kelly")), fam_rows=fam_rows,
               em_total_row=em_total_row, bm_total_row=bm_total_row, vend_tot={k_: list(v_) for k_, v_ in vend_tot.items()},
               mirror_rows=len([r_ for gr in all_groups for r_ in gr["rows"] if r_["count_mark"] == "-"]), mixed_rows=[r_["part"] for r_ in mixed_rows],
               part_rows=[r_["part"] for gr in all_groups for r_ in gr["rows"] if r_["count_mark"] == "Part"],
               wb_oo={k_: dict(v_) for k_, v_ in wb_oo.items()}, wb_placed={k_: (v_["part"], s(v_["group"]["label"]).replace("\n", " ")) for k_, v_ in wb_placed.items()},
               wb_unmatched=[(k_, (p_ or {}).get("part")) for k_, p_ in wb_unmatched],
               kelly_groups=len(kelly), kelly_parts=sum(len(kg["rows"]) for kg in kelly), guide=SCOTT_SRC if kelly else None)
    # live data other tabs reuse (At-A-Glance): our counts keyed by part key / model, and the part-key + family rules used here
    res.update(att_oh={k_: dict(v_) for k_, v_ in att_oh.items()}, att_oo={k_: dict(v_) for k_, v_ in att_oo.items()}, rkey=rkey, raw_of=dict(raw_of),
               att_desc=dict(att_desc), our_fams=OrderedDict(our_fams), mach_oh={k_: dict(v_) for k_, v_ in mach_oh.items()},
               mach_oo={k_: dict(v_) for k_, v_ in mach_oo.items()}, fam_in_fams=lambda f, fams: fam_in_group(f, {"fams": list(fams)}))
    return res
