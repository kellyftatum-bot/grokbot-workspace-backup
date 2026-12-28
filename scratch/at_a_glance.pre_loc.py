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
"""
import os, re, json
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
import scott_masters as sm

LAYOUT_SNAPSHOT = "/workspace/inventory/at_a_glance_layout.json"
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

    def units(d, keys):
        return sum(sum(d.get(k, {}).get(L, 0) for L in LOCS) for k in keys)
    keys_of = [[k for k, i in assign.items() if i == j] for j in range(len(rows))]
    oh = [units(att_oh, ks) for ks in keys_of]
    oo = [units(att_oo, ks) for ks in keys_of]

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
    def m_units(d, models):
        return sum(sum(d.get(m, {}).get(L, 0) for L in LOCS) for m in models)

    # ---- write
    ws = out.create_sheet("At-A-Glance", index)
    for col, w in lay["widths"].items():
        ws.column_dimensions[col].width = w
    ws.sheet_format.defaultRowHeight = lay["default_row_height"]
    ws.row_dimensions[1].height = lay["row1_height"]
    BODY = lambda **kw: Font(name=lay["body_font"], size=11, **kw)
    box = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
    hdr_fill = PatternFill("solid", fgColor=lay["hdr_fill"])
    for c, t in enumerate(lay["headers"], 1):
        cell = ws.cell(1, c, t)
        cell.font = Font(name="Calibri", size=11, bold=True, color=lay["hdr_font_color"]); cell.fill = hdr_fill; cell.border = box
        if c == 2:
            cell.alignment = Alignment(horizontal="center")
    for j, r_ in enumerate(rows):
        R = j + 2
        ws.cell(R, 1, r_["part"]); ws.cell(R, 2, r_["desc"] or None)
        ws.cell(R, 3, oh[j] or None); ws.cell(R, 4, oo[j] or None)
        gi = row_group.get(j)
        if gi is not None:
            fams, models = grp_models[gi]
            if fams:
                ws.cell(R, 6, m_units(mach_oh, models)); ws.cell(R, 7, m_units(mach_oo, models))
        ws.cell(R, 8, '=IF(SUM(C{0}:D{0})-SUM(F{0}:G{0})=0,"",SUM(C{0}:D{0})-SUM(F{0}:G{0}))'.format(R))
        for c in range(1, 9):
            cell = ws.cell(R, c); cell.font = BODY()
            if c != 5:
                cell.border = box
        if r_.get("yellow"):
            ws.cell(R, 1).fill = PatternFill("solid", fgColor="FFFFFF00")
    for gr in groups:
        a = gr["first"] + 2; b = min(gr["first"] + gr["rows"], len(rows)) + 1
        ws.cell(a, 5, gr["label"] or None)
        ws.cell(a, 5).alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)   # wrap so 'PALLET\nFORKS' shows its line break
        if b > a:
            ws.merge_cells(start_row=a, start_column=5, end_row=b, end_column=5)
        for R in range(a, b + 1):
            ws.cell(R, 5).border = Border(left=THIN, right=THIN, top=THIN if R == a else None, bottom=THIN if R == b else None)
            ws.cell(R, 5).font = BODY()
    last = len(rows) + 1

    # ---- totals block (not in Kelly's tab): proves every unit is counted once and ties to Equipment Master / Bucket Master
    listed_keys = set(assign)
    all_keys = set(att_oh) | set(att_oo)
    oth_oh, oth_oo = units(att_oh, all_keys - listed_keys), units(att_oo, all_keys - listed_keys)
    lst_oh, lst_oo = sum(oh), sum(oo)
    bm, em = M["bm_tot"], M["em_tot"]
    bm_oh, bm_oo = bm[0] + bm[2] + bm[4], bm[1] + bm[3] + bm[5]
    em_oh, em_oo = em[0] + em[2] + em[4], em[1] + em[3] + em[5]
    in_grp = []
    for fams, models in grp_models:
        for m in models:
            if m not in in_grp:
                in_grp.append(m)
    all_models = list(dict.fromkeys(list(mach_oh) + list(mach_oo)))
    out_grp = [m for m in all_models if m not in in_grp]
    g_oh, g_oo = m_units(mach_oh, in_grp), m_units(mach_oo, in_grp)
    o_oh, o_oo = m_units(mach_oh, out_grp), m_units(mach_oo, out_grp)
    T = last + 2
    hdr = ["TOTALS (each unit counted once)", "", "Total OH", "Total OO", "Check", "Equip OH", "Equip OO", ""]
    for c, t in enumerate(hdr, 1):
        cell = ws.cell(T, c, t or None); cell.font = Font(name="Calibri", size=11, bold=True, color=lay["hdr_font_color"]); cell.fill = hdr_fill; cell.border = box
    ws.merge_cells(start_row=T, start_column=1, end_row=T, end_column=2)
    ok = lambda a_, b_: "matches" if a_ == b_ else "DIFFERS"
    lines = [
        ("Attachments on this list", "=SUM(C2:C%d)" % last, "=SUM(D2:D%d)" % last, "", None, None),
        ("Other attachments (not on this list)", oth_oh, oth_oo, "", None, None),
        ("All attachments", "=C%d+C%d" % (T + 1, T + 2), "=D%d+D%d" % (T + 1, T + 2),
         "%s Bucket Master TOTAL (%s / %s)" % (ok(lst_oh + oth_oh, bm_oh) if lst_oo + oth_oo == bm_oo else "DIFFERS", num(bm_oh), num(bm_oo)), None, None),
        ("Machines in the groups above", None, None, "", g_oh, g_oo),
        ("Other machines (no group above)", None, None, "", o_oh, o_oo),
        ("All machines", None, None, "%s Equipment Master TOTAL (%s / %s)" % (ok(g_oh + o_oh, em_oh) if g_oo + o_oo == em_oo else "DIFFERS", num(em_oh), num(em_oo)),
         "=F%d+F%d" % (T + 4, T + 5), "=G%d+G%d" % (T + 4, T + 5)),
    ]
    for i, (lab, c3, c4, chk, c6, c7) in enumerate(lines, 1):
        R = T + i
        ws.cell(R, 1, lab); ws.merge_cells(start_row=R, start_column=1, end_row=R, end_column=2)
        for c, v in ((3, c3), (4, c4), (5, chk or None), (6, c6), (7, c7)):
            ws.cell(R, c, v)
        bold = lab.startswith("All ")
        for c in range(1, 9):
            cell = ws.cell(R, c); cell.border = box; cell.font = BODY(bold=bold, color="C00000" if (c == 5 and "DIFFERS" in str(chk)) else None)
    note = ("Live counts from BEC Wholegoods + the Kubota / LandPride order files (sold / delivered / shipped units not on hand; past delivery dates not on "
            "order; SSVPHRC counted as SSV65PHRC). Layout copied from Kelly's AT-A-GLANCE, which is reference only - none of its numbers are used. "
            "Total OH / OO: one row per part; -WB / -08 and single-letter variants count on the same row, so each unit appears once. Equip OH / OO: all "
            "our machines in the Compatible Equipment families (same number on every row of a group). Coverage Gap = (Total OH + OO) - (Equip OH + OO), "
            "blank when 0, as in Kelly's tab.")
    R = T + len(lines) + 2
    ws.cell(R, 1, note).font = Font(name=lay["body_font"], size=10, italic=True)
    ws.merge_cells(start_row=R, start_column=1, end_row=R + 5, end_column=8)
    ws.cell(R, 1).alignment = Alignment(wrap_text=True, vertical="top")
    ws.page_setup.orientation = "portrait"; ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True

    variants = sorted((k, rows[i]["part"]) for k, i in assign.items() if how[k] == "variant")
    return dict(rows=len(rows), groups=len(groups), listed=(lst_oh, lst_oo), other=(oth_oh, oth_oo), bm=(bm_oh, bm_oo), em=(em_oh, em_oo),
                mach_groups=(g_oh, g_oo), mach_other=(o_oh, o_oo), variants=variants, layout_source=lay.get("source"),
                per_row=[(r_["part"], oh[j], oo[j], keys_of[j]) for j, r_ in enumerate(rows)],
                group_models=[(gr["label"], grp_models[i][1]) for i, gr in enumerate(groups)], out_models=out_grp)
