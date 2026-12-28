"""'At-A-Glance' tab: the layout of Kelly's AT-A-GLANCE tab (her Attachments vs. Equipment workbook) filled with OUR live counts.

Called from build_tracker.py right after scott_masters.build():  at_a_glance.build(out, MASTERS, globals())
Kelly's workbook is REFERENCE ONLY. From her AT-A-GLANCE we read the layout only: attachment part #s (col A), descriptions (col B),
Compatible Equipment labels + merges (col E), header text / colours / widths and the yellow highlights in col A. Her quantity columns
(C, D, F, G, H) and her On Hand / On Order / Raw tabs are never read. A JSON snapshot of the layout is kept so the tab still builds if her
file is missing.

Her formulas, recreated from our data:
  Total OH / Total OO  (hers: SUMIF of her On Hand / On Order tables on 'part*')  -> our loose attachments counted on hand / counted on-order
      lines for that part. Each of our part keys lands on exactly ONE row (exact part, -WB / -08 / single-letter variants folded in by the
      same rule as Bucket Master, else the longest row part # it starts with), so no unit is counted twice.
  Equip OH / Equip OO  (hers: SUMIF / XLOOKUP of her tables on each family in col E) -> all our machines in those families (on hand /
      counted on order), same family matching as Bucket Master; repeated on every row of the group, as in hers.
  Coverage Gap         -> her formula unchanged: (Total OH + Total OO) - (Equip OH + Equip OO), blank when 0.
Per-location breakouts (Kelly, 10/01/2026): attachments OH / OO, the group's machines OH / OO and Coverage Gap for Sandy, Springville and
St. George; Total OH / OO and Equip OH / OO = the sum of the three locations. Row 1 = blue header band, row 2 = location sub-header; panes
frozen at C3. The TOTALS block ties every location to Bucket Master / Equipment Master.
"""
import os, re, json
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
import scott_masters as sm

LAYOUT_SNAPSHOT = "/workspace/inventory-qc/sandbox/at_a_glance_layout.json"
THIN = Side(style="thin", color="000000")
DEFAULT = dict(headers=["Attachment Model", "Description", "Total OH", "Total OO", "Compatible Equipment", "Equip OH", "Equip OO", "Coverage Gap"],
               widths={"A": 20.875, "B": 28.0, "C": 7.5, "D": 7.875, "E": 40.5, "F": 8.25, "G": 8.125, "H": 11.625},
               hdr_fill="FF4472C4", hdr_font_color="FFFFFFFF", body_font="Calibri", row1_height=15.0, default_row_height=14.25)


def read_layout(issue):
    """Layout of Kelly's AT-A-GLANCE (labels / formatting only). Falls back to the last snapshot."""
    src = sm.SCOTT_SRC
    try:
        wb = openpyxl.load_workbook(src)
        ws = sm.sheet(wb, "AT-A-GLANCE")
        if ws is None:
            raise ValueError("no AT-A-GLANCE tab in %s" % src)
        lay = dict(DEFAULT)
        lay["headers"] = [str(ws.cell(1, c).value or "") for c in range(1, 9)]
        lay["widths"] = {k: v.width for k, v in ws.column_dimensions.items() if k in "ABCDEFGH" and v.width}
        h = ws.cell(1, 1)
        if h.fill.fill_type == "solid" and isinstance(h.fill.fgColor.rgb, str):
            lay["hdr_fill"] = h.fill.fgColor.rgb
        if h.font.color is not None and isinstance(h.font.color.rgb, str):
            lay["hdr_font_color"] = h.font.color.rgb
        lay["row1_height"] = ws.row_dimensions[1].height or 15.0
        lay["default_row_height"] = ws.sheet_format.defaultRowHeight or 14.25
        merges = {mr.min_row: mr.max_row for mr in ws.merged_cells.ranges if mr.min_col == 5 and mr.max_col == 5}
        rows, groups, end = [], [], 0
        for r in range(2, ws.max_row + 1):
            part = str(ws.cell(r, 1).value or "").strip()
            lab = ws.cell(r, 5).value
            if r in merges or (lab not in (None, "") and r > end):
                end = merges.get(r, r)
                groups.append(dict(label=str(lab or ""), first=len(rows), rows=end - r + 1, merged=r in merges))
            if not part:
                continue
            f = ws.cell(r, 1).fill
            yellow = f.fill_type == "solid" and isinstance(f.fgColor.rgb, str) and f.fgColor.rgb.upper().endswith("FFFF00")
            rows.append(dict(part=sm.strip_p(part), desc=str(ws.cell(r, 2).value or "").strip(), yellow=yellow,
                             fill=f.fgColor.rgb if f.fill_type == "solid" and isinstance(f.fgColor.rgb, str) else None))
        lay["rows"], lay["groups"], lay["source"] = rows, groups, src
        with open(LAYOUT_SNAPSHOT, "w") as fh:
            json.dump(lay, fh, indent=1)
        return lay
    except Exception as ex:      # noqa: BLE001 - any problem reading her file -> use the snapshot
        if os.path.exists(LAYOUT_SNAPSHOT):
            issue("Low", "At-A-Glance layout from snapshot", "", "", "", "Couldn't read Kelly's AT-A-GLANCE (%s); used the saved layout snapshot." % ex,
                  "Check %s." % src, LAYOUT_SNAPSHOT)
            return json.load(open(LAYOUT_SNAPSHOT))
        issue("Low", "At-A-Glance not built", "", "", "", "Couldn't read Kelly's AT-A-GLANCE (%s) and there is no layout snapshot." % ex,
              "Put her workbook at %s." % src, src)
        return None


def build(out, M, g, index=1):
    if not M:
        return None
    lay = read_layout(g["issue"])
    if not lay:
        return None
    LOCS, num = g["LOCS"], g["num"]
    N, rkey = sm.N, M["rkey"]
    att_oh, att_oo = M["att_oh"], M["att_oo"]
    rows, groups = lay["rows"], lay["groups"]

    # ---- assign each of our part keys to at most one row
    ck = [rkey(r_["part"]) for r_ in rows]
    raw = [N(r_["part"]) for r_ in rows]
    assign = {}                     # our part key -> row index
    how = {}
    for k in sorted(set(att_oh) | set(att_oo)):
        hit = [i for i in range(len(rows)) if ck[i] == k] or [i for i in range(len(rows)) if ck[i] == "AP" + k]
        if hit:
            assign[k], how[k] = hit[0], "exact"
            continue
        best, blen = None, 0
        for i in range(len(rows)):
            for p in {raw[i], ck[i]}:
                for kk in (k, "AP" + k):
                    if kk.startswith(p) and re.fullmatch(r"[A-Z]*", kk[len(p):]) and len(p) > blen:
                        best, blen = i, len(p)
        if best is not None:
            assign[k], how[k] = best, "variant"

    def units_loc(d, keys, L):
        return sum(d.get(k, {}).get(L, 0) for k in keys)
    def units(d, keys):
        return sum(units_loc(d, keys, L) for L in LOCS)
    keys_of = [[k for k, i in assign.items() if i == j] for j in range(len(rows))]
    oh_loc = [{L: units_loc(att_oh, ks, L) for L in LOCS} for ks in keys_of]
    oo_loc = [{L: units_loc(att_oo, ks, L) for L in LOCS} for ks in keys_of]
    oh = [sum(x.values()) for x in oh_loc]
    oo = [sum(x.values()) for x in oo_loc]

    # ---- machines per group (our families matched exactly as Bucket Master does)
    our_fams, mach_oh, mach_oo = M["our_fams"], M["mach_oh"], M["mach_oo"]
    row_group = {}
    grp_models = []
    for gi, gr in enumerate(groups):
        fams = sm.fams_in_label(gr["label"])
        models = [m for f, ms in our_fams.items() if fams and M["fam_in_fams"](f, fams) for m in ms]
        grp_models.append((fams, models))
        for j in range(gr["first"], min(gr["first"] + gr["rows"], len(rows))):
            row_group[j] = gi
    def m_loc(d, models, L):
        return sum(d.get(m, {}).get(L, 0) for m in models)
    def m_units(d, models):
        return sum(m_loc(d, models, L) for L in LOCS)

    # ---- write
    # Columns: A part | B description | C:D total OH/OO | E:J attachments OH/OO per location | K Compatible Equipment (merged per group) |
    #          L:M equip OH/OO | N:S equip OH/OO per location | T Coverage Gap (total, her formula) | U:W Coverage Gap per location
    # Row 1 = blue header band (Kelly's colours), row 2 = location sub-header.
    ws = out.create_sheet("At-A-Glance", index)
    W = lay["widths"]
    widths = {"A": W.get("A", 20.875), "B": W.get("B", 28.0), "C": W.get("C", 7.5), "D": W.get("D", 7.875), "K": W.get("E", 40.5),
              "L": W.get("F", 8.25), "M": W.get("G", 8.125), "T": W.get("H", 11.625)}
    # Print fit (letter landscape, one page wide): Kelly's part / description / compatible-equipment columns had lots of spare
    # room, so they're narrowed (her values: A 20.9, B 28, K 40.5); per-location OH / OO columns (our additions) are narrow.
    widths.update({"A": 14.0, "B": 18.0, "K": 30.0})
    for col in "EFGHIJNOPQRS":
        widths[col] = 6.5
    for col in "UVW":
        widths[col] = 8.5
    for col, w in widths.items():
        ws.column_dimensions[col].width = w
    ws.sheet_format.defaultRowHeight = lay["default_row_height"]
    ws.row_dimensions[1].height = lay["row1_height"]; ws.row_dimensions[2].height = lay["row1_height"]
    BODY = lambda **kw: Font(name=lay["body_font"], size=11, **kw)
    box = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
    hdr_fill = PatternFill("solid", fgColor=lay["hdr_fill"])
    sub_fill = PatternFill("solid", fgColor="FF8EA9DB")          # lighter blue for the location sub-header row
    HF = Font(name="Calibri", size=11, bold=True, color=lay["hdr_font_color"])
    H = lay["headers"] + [""] * 8
    LOC_LABEL = {"Sandy": "Sandy", "Springville": "Springville", "St. George": "St. George"}
    att_cols = {L: (5 + 2 * i, 6 + 2 * i) for i, L in enumerate(LOCS)}           # E/F, G/H, I/J
    eq_cols = {L: (14 + 2 * i, 15 + 2 * i) for i, L in enumerate(LOCS)}          # N/O, P/Q, R/S
    gap_cols = {L: 21 + i for i, L in enumerate(LOCS)}                            # U, V, W
    LASTC = 23
    def hcell(r, c, t, fill_=hdr_fill):
        cell = ws.cell(r, c, t or None); cell.font = HF; cell.fill = fill_; cell.border = box
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    for c in range(1, LASTC + 1):
        hcell(1, c, None); hcell(2, c, None, sub_fill)
    # single headers spanning both rows (Kelly's names)
    for c, t in ((1, H[0]), (2, H[1]), (3, H[2]), (4, H[3]), (11, H[4]), (12, H[5]), (13, H[6]), (20, H[7])):
        hcell(1, c, t); ws.cell(2, c).fill = hdr_fill
        ws.merge_cells(start_row=1, start_column=c, end_row=2, end_column=c)
    for L in LOCS:
        a, b = att_cols[L]
        hcell(1, a, LOC_LABEL.get(L, L)); ws.merge_cells(start_row=1, start_column=a, end_row=1, end_column=b)
        hcell(2, a, "OH", sub_fill); hcell(2, b, "OO", sub_fill)
        a, b = eq_cols[L]
        hcell(1, a, "Equip %s" % LOC_LABEL.get(L, L)); ws.merge_cells(start_row=1, start_column=a, end_row=1, end_column=b)
        hcell(2, a, "OH", sub_fill); hcell(2, b, "OO", sub_fill)
        hcell(2, gap_cols[L], LOC_LABEL.get(L, L), sub_fill); ws.cell(2, gap_cols[L]).font = Font(name="Calibri", size=9, bold=True, color=lay["hdr_font_color"])
    hcell(1, gap_cols[LOCS[0]], "Coverage Gap by Location")
    ws.merge_cells(start_row=1, start_column=gap_cols[LOCS[0]], end_row=1, end_column=gap_cols[LOCS[-1]])
    ws.row_dimensions[1].height = 30
    def gap_formula(R, a_cols, e_cols):
        A_ = "+".join("SUM(%s%d:%s%d)" % (get_column_letter(x), R, get_column_letter(y), R) for x, y in a_cols)
        E_ = "+".join("SUM(%s%d:%s%d)" % (get_column_letter(x), R, get_column_letter(y), R) for x, y in e_cols)
        return '=IF(({0})-({1})=0,"",({0})-({1}))'.format(A_, E_)
    FIRST = 3
    for j, r_ in enumerate(rows):
        R = j + FIRST
        ws.cell(R, 1, r_["part"]); ws.cell(R, 2, r_["desc"] or None)
        ws.cell(R, 3, oh[j] or None); ws.cell(R, 4, oo[j] or None)
        for L in LOCS:
            a, b = att_cols[L]
            ws.cell(R, a, oh_loc[j][L] or None); ws.cell(R, b, oo_loc[j][L] or None)
        gi = row_group.get(j)
        if gi is not None:
            fams, models = grp_models[gi]
            if fams:
                ws.cell(R, 12, m_units(mach_oh, models)); ws.cell(R, 13, m_units(mach_oo, models))
                for L in LOCS:
                    a, b = eq_cols[L]
                    ws.cell(R, a, m_loc(mach_oh, models, L)); ws.cell(R, b, m_loc(mach_oo, models, L))
        ws.cell(R, 20, '=IF(SUM(C{0}:D{0})-SUM(L{0}:M{0})=0,"",SUM(C{0}:D{0})-SUM(L{0}:M{0}))'.format(R))     # her formula
        for L in LOCS:
            ws.cell(R, gap_cols[L], gap_formula(R, [att_cols[L]], [eq_cols[L]]))
        for c in range(1, LASTC + 1):
            cell = ws.cell(R, c); cell.font = BODY()
            if c != 11:
                cell.border = box
            if c >= 3 and c != 11:
                cell.alignment = Alignment(horizontal="center")
        if r_.get("yellow"):
            ws.cell(R, 1).fill = PatternFill("solid", fgColor="FFFFFF00")
    for gr in groups:
        a = gr["first"] + FIRST; b = min(gr["first"] + gr["rows"], len(rows)) + FIRST - 1
        ws.cell(a, 11, gr["label"] or None)
        ws.cell(a, 11).alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)   # wrap so 'PALLET\nFORKS' shows its line break
        if b > a:
            ws.merge_cells(start_row=a, start_column=11, end_row=b, end_column=11)
        for R in range(a, b + 1):
            ws.cell(R, 11).border = Border(left=THIN, right=THIN, top=THIN if R == a else None, bottom=THIN if R == b else None)
            ws.cell(R, 11).font = BODY()
    last = len(rows) + FIRST - 1
    ws.freeze_panes = "C3"

    # ---- totals block (not in Kelly's tab): proves every unit is counted once and ties to Equipment Master / Bucket Master, per location
    listed_keys = set(assign)
    all_keys = set(att_oh) | set(att_oo)
    other_keys = all_keys - listed_keys
    bm, em = M["bm_tot"], M["em_tot"]          # [Sandy OH, OO, Springville OH, OO, St. George OH, OO]
    in_grp = []
    for fams, models in grp_models:
        for m in models:
            if m not in in_grp:
                in_grp.append(m)
    all_models = list(dict.fromkeys(list(mach_oh) + list(mach_oo)))
    out_grp = [m for m in all_models if m not in in_grp]
    def loc_pairs(fn):
        return {L: (fn(L, 0), fn(L, 1)) for L in LOCS}
    lst = loc_pairs(lambda L, t: sum((oh_loc if t == 0 else oo_loc)[j][L] for j in range(len(rows))))
    oth = loc_pairs(lambda L, t: units_loc(att_oh if t == 0 else att_oo, other_keys, L))
    gin = loc_pairs(lambda L, t: m_loc(mach_oh if t == 0 else mach_oo, in_grp, L))
    gout = loc_pairs(lambda L, t: m_loc(mach_oh if t == 0 else mach_oo, out_grp, L))
    bm_l = {L: (bm[2 * i], bm[2 * i + 1]) for i, L in enumerate(LOCS)}
    em_l = {L: (em[2 * i], em[2 * i + 1]) for i, L in enumerate(LOCS)}
    att_ok = all(lst[L][t] + oth[L][t] == bm_l[L][t] for L in LOCS for t in (0, 1))
    mach_ok = all(gin[L][t] + gout[L][t] == em_l[L][t] for L in LOCS for t in (0, 1))
    tot = lambda d, t: sum(d[L][t] for L in LOCS)
    T = last + 2
    for c in range(1, LASTC + 1):
        hcell(T, c, None)
    hcell(T, 1, "TOTALS (each unit counted once)"); ws.merge_cells(start_row=T, start_column=1, end_row=T, end_column=2)
    for c, t in ((3, "Total OH"), (4, "Total OO"), (11, "Check"), (12, "Equip OH"), (13, "Equip OO")):
        hcell(T, c, t)
    SHORT = {"Sandy": "Sandy", "Springville": "SV", "St. George": "St.G"}      # short labels so they fit the narrow print columns
    for L in LOCS:
        a, b = att_cols[L]; hcell(T, a, "%s\nOH" % SHORT.get(L, L)); hcell(T, b, "%s\nOO" % SHORT.get(L, L))
        a, b = eq_cols[L]; hcell(T, a, "%s\nOH" % SHORT.get(L, L)); hcell(T, b, "%s\nOO" % SHORT.get(L, L))
    ws.row_dimensions[T].height = 30
    def put(R, label, att=None, mach=None, chk="", bold=False, att_formula=None, mach_formula=None):
        ws.cell(R, 1, label); ws.merge_cells(start_row=R, start_column=1, end_row=R, end_column=2)
        if att:
            for L in LOCS:
                a, b = att_cols[L]
                ws.cell(R, a, att_formula(a) if att_formula else att[L][0]); ws.cell(R, b, att_formula(b) if att_formula else att[L][1])
            ws.cell(R, 3, "=E{0}+G{0}+I{0}".format(R)); ws.cell(R, 4, "=F{0}+H{0}+J{0}".format(R))
        if mach:
            for L in LOCS:
                a, b = eq_cols[L]
                ws.cell(R, a, mach_formula(a) if mach_formula else mach[L][0]); ws.cell(R, b, mach_formula(b) if mach_formula else mach[L][1])
            ws.cell(R, 12, "=N{0}+P{0}+R{0}".format(R)); ws.cell(R, 13, "=O{0}+Q{0}+S{0}".format(R))
        ws.cell(R, 11, chk or None)
        for c in range(1, LASTC + 1):
            cell = ws.cell(R, c); cell.border = box
            cell.font = BODY(bold=bold, color="C00000" if (c == 11 and "DIFFERS" in str(chk)) else None)
            if c >= 3 and c != 11:
                cell.alignment = Alignment(horizontal="center")
            elif c == 11:
                cell.alignment = Alignment(wrap_text=True, vertical="center")
    colL = get_column_letter
    put(T + 1, "Attachments on this list", lst, att_formula=lambda c: "=SUM(%s%d:%s%d)" % (colL(c), FIRST, colL(c), last))
    put(T + 2, "Other attachments (not on this list)", oth)
    put(T + 3, "All attachments", lst, bold=True, att_formula=lambda c: "=%s%d+%s%d" % (colL(c), T + 1, colL(c), T + 2),
        chk="%s Bucket Master (%s / %s)" % ("matches" if att_ok else "DIFFERS from", num(sum(bm[0::2])), num(sum(bm[1::2]))))
    put(T + 4, "Machines in the groups above", mach=gin)
    put(T + 5, "Other machines (no group above)", mach=gout)
    put(T + 6, "All machines", mach=gin, bold=True, mach_formula=lambda c: "=%s%d+%s%d" % (colL(c), T + 4, colL(c), T + 5),
        chk="%s Equipment Master (%s / %s)" % ("matches" if mach_ok else "DIFFERS from", num(sum(em[0::2])), num(sum(em[1::2]))))
    note = ("Live counts from BEC Wholegoods + the Kubota / LandPride / Werk Brau order files (sold / delivered / shipped units not on hand; past delivery dates not on "
            "order; SSVPHRC counted as SSV65PHRC). Layout copied from Kelly's AT-A-GLANCE, which is reference only - none of its numbers are used. "
            "Total OH / OO = Sandy + Springville + St. George; one row per part (-WB / -08 and single-letter variants count on the same row), so each unit appears "
            "once. Equip OH / OO: all our machines in the Compatible Equipment families (same numbers on every row of a group). Coverage Gap = (attachments OH + OO) "
            "- (equipment OH + OO), blank when 0 - Kelly's formula, for the totals and for each location. Check column: every location ties to the "
            "Bucket Master / Equipment Master TOTAL row.")
    R = T + 8
    ws.cell(R, 1, note).font = Font(name=lay["body_font"], size=10, italic=True)
    ws.merge_cells(start_row=R, start_column=1, end_row=R + 3, end_column=LASTC)
    ws.cell(R, 1).alignment = Alignment(wrap_text=True, vertical="top")
    # Kelly: zero counts show blank (values / formulas stay, so totals still work) - positive;negative;zero(blank);text
    for row_ in ws.iter_rows(min_row=3, max_row=R - 1, max_col=LASTC):
        for c_ in row_:
            v_ = c_.value
            if not isinstance(v_, bool) and (isinstance(v_, (int, float)) or (isinstance(v_, str) and v_.startswith("="))):
                c_.number_format = "0;-0;;@"
    ws.print_title_rows = "1:2"
    ws.page_setup.orientation = "landscape"; ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True

    lst_oh, lst_oo = tot(lst, 0), tot(lst, 1); oth_oh, oth_oo = tot(oth, 0), tot(oth, 1)
    g_oh, g_oo = tot(gin, 0), tot(gin, 1); o_oh, o_oo = tot(gout, 0), tot(gout, 1)
    bm_oh, bm_oo = sum(bm[0::2]), sum(bm[1::2]); em_oh, em_oo = sum(em[0::2]), sum(em[1::2])

    variants = sorted((k, rows[i]["part"]) for k, i in assign.items() if how[k] == "variant")
    return dict(rows=len(rows), groups=len(groups), listed=(lst_oh, lst_oo), other=(oth_oh, oth_oo), bm=(bm_oh, bm_oo), em=(em_oh, em_oo),
                mach_groups=(g_oh, g_oo), mach_other=(o_oh, o_oo), variants=variants, layout_source=lay.get("source"),
                loc=dict(listed=lst, other=oth, mach_groups=gin, mach_other=gout, att_ok=att_ok, mach_ok=mach_ok),
                per_row=[(r_["part"], oh[j], oo[j], keys_of[j]) for j, r_ in enumerate(rows)],
                group_models=[(gr["label"], grp_models[i][1]) for i, gr in enumerate(groups)], out_models=out_grp)
