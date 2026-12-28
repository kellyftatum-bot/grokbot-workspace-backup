import sys, openpyxl
from collections import Counter, defaultdict
A, B = sys.argv[1], sys.argv[2]
wa, wb = openpyxl.load_workbook(A), openpyxl.load_workbook(B)
print("sheets A:", wa.sheetnames); print("sheets B:", wb.sheetnames)
print("defined names A:", list(wa.defined_names.keys()) if hasattr(wa.defined_names,'keys') else wa.defined_names)
print("defined names B:", list(wb.defined_names.keys()) if hasattr(wb.defined_names,'keys') else wb.defined_names)
def sty(c):
    f, fl, b, al = c.font, c.fill, c.border, c.alignment
    col = lambda x: (str(x.rgb)[-6:] if x is not None and x.type == "rgb" else (("theme", x.theme, round(x.tint or 0, 3)) if x is not None and x.type == "theme" else (("idx", x.indexed) if x is not None else None)))
    return (c.number_format, (f.name or "Calibri", float(f.sz or 11), bool(f.b), bool(f.i), f.u, bool(f.strike), col(f.color) if not (f.color is not None and f.color.type == "theme" and f.color.theme == 1 and not f.color.tint) else None),
            (fl.fill_type, col(fl.fgColor) if fl.fill_type else None),
            tuple((getattr(b, s).style if getattr(b, s) else None) for s in ("left", "right", "top", "bottom")),
            (al.horizontal, al.vertical, bool(al.wrap_text), al.text_rotation or 0, al.indent or 0))
tot = Counter()
for name in wa.sheetnames:
    if name not in wb.sheetnames:
        print("MISSING in B:", name); continue
    a, b = wa[name], wb[name]
    out = defaultdict(list)
    if a.sheet_state != b.sheet_state: out["state"].append((a.sheet_state, b.sheet_state))
    if a.max_row != b.max_row or a.max_column != b.max_column: out["dims"].append(((a.max_row, a.max_column), (b.max_row, b.max_column)))
    R, C = max(a.max_row, b.max_row), max(a.max_column, b.max_column)
    for r in range(1, R + 1):
        for c in range(1, C + 1):
            ca, cb = a.cell(r, c), b.cell(r, c)
            va, vb = ca.value, cb.value
            if va != vb and not (isinstance(va, (int, float)) and isinstance(vb, (int, float)) and abs(va - vb) < 1e-9):
                out["value"].append((ca.coordinate, va, vb))
            sa, sb = sty(ca), sty(cb)
            if sa != sb:
                out["style"].append((ca.coordinate, sa, sb))
            if (ca.comment.text if ca.comment else None) != (cb.comment.text if cb.comment else None):
                out["comment"].append((ca.coordinate, ca.comment.text if ca.comment else None, cb.comment.text if cb.comment else None))
            if (ca.hyperlink.target if ca.hyperlink else None) != (cb.hyperlink.target if cb.hyperlink else None):
                out["link"].append(ca.coordinate)
    ma, mb = {str(m) for m in a.merged_cells.ranges}, {str(m) for m in b.merged_cells.ranges}
    if ma != mb: out["merged"].append((sorted(ma - mb)[:10], sorted(mb - ma)[:10]))
    from openpyxl.utils import column_index_from_string as ci, get_column_letter as gl
    def cols(ws):
        d = {}
        for k, cd in ws.column_dimensions.items():
            lo = cd.min or ci(k); hi = cd.max or lo
            for i in range(lo, hi + 1):
                d[i] = (round(cd.width or 13.0, 0) if cd.customWidth or cd.width else None, bool(cd.hidden), cd.outline_level or 0)
        return d
    ca_, cb_ = cols(a), cols(b)
    for i in sorted(set(ca_) | set(cb_)):
        x, y = ca_.get(i, (None, False, 0)), cb_.get(i, (None, False, 0))
        if x != y and not (x[0] in (None, 13.0) and y[0] in (None, 13.0) and x[1:] == y[1:]):
            out["col"].append((gl(i), x, y))
    for k in sorted(set(a.row_dimensions) | set(b.row_dimensions)):
        da, db = a.row_dimensions[k], b.row_dimensions[k]
        if ((round(da.height or 0, 1) if da.customHeight else None), bool(da.hidden)) != ((round(db.height or 0, 1) if db.customHeight else None), bool(db.hidden)):
            out["row"].append((k, (da.height, da.hidden), (db.height, db.hidden)))
    pa, pb = a.sheet_view.pane, b.sheet_view.pane
    fa = (pa.xSplit, pa.ySplit, pa.state) if pa else None; fb = (pb.xSplit, pb.ySplit, pb.state) if pb else None
    if fa != fb: out["freeze"].append((fa, fb))
    if (b.sheet_view.zoomScale or 100) != (a.sheet_view.zoomScale or 100): out["zoom"].append((a.sheet_view.zoomScale, b.sheet_view.zoomScale))
    if a.auto_filter.ref != b.auto_filter.ref: out["filter"].append((a.auto_filter.ref, b.auto_filter.ref))
    if (b.auto_filter.filterColumn or b.auto_filter.sortState): out["filter_active"].append(str(b.auto_filter.filterColumn)[:300] + str(b.auto_filter.sortState)[:200])
    cfa = sorted((str(r.sqref), rr.type, rr.operator, tuple(rr.formula or ())) for r in a.conditional_formatting for rr in r.rules)
    cfb = sorted((str(r.sqref), rr.type, rr.operator, tuple(rr.formula or ())) for r in b.conditional_formatting for rr in r.rules)
    if cfa != cfb: out["condfmt"].append((cfa[:5], cfb[:5]))
    dva = sorted((str(d.sqref), d.type, d.formula1) for d in a.data_validations.dataValidation)
    dvb = sorted((str(d.sqref), d.type, d.formula1) for d in b.data_validations.dataValidation)
    if dva != dvb: out["validation"].append((dva, dvb))
    if (a.sheet_properties.tabColor and a.sheet_properties.tabColor.rgb) != (b.sheet_properties.tabColor and b.sheet_properties.tabColor.rgb): out["tabcolor"].append(1)
    if a.protection.sheet != b.protection.sheet: out["protect"].append((a.protection.sheet, b.protection.sheet))
    if len(a._images) != len(b._images) or len(a._charts) != len(b._charts): out["objects"].append(((len(a._images), len(a._charts)), (len(b._images), len(b._charts))))
    if a.print_title_rows != b.print_title_rows or a.print_area != b.print_area: out["print"].append(((a.print_title_rows, a.print_area), (b.print_title_rows, b.print_area)))
    print("==", name, {k: len(v) for k, v in out.items()} or "IDENTICAL")
    for k, v in out.items():
        for x in v[:8]:
            print("   ", k, str(x)[:400])
for name in wb.sheetnames:
    if name not in wa.sheetnames: print("EXTRA in B:", name)
