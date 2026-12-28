#!/usr/bin/env python3
"""Compare two tracker workbooks and list real user edits, ignoring Excel re-save noise
(color alpha bytes, default font names, pixel-rounded widths, auto-fit row heights, scroll/selection, calcChain).
Usage: python3 xlsx_compare.py BASE.xlsx OTHER.xlsx   -> exit 0 = no edits, 1 = edits found"""
import sys, re, zipfile
from collections import defaultdict
import openpyxl
from openpyxl.utils import get_column_letter

def _col(x):
    if x is None: return None
    if x.type == "rgb": return str(x.rgb)[-6:].upper()
    if x.type == "theme": return None if (x.theme == 1 and not x.tint) else ("theme", x.theme, round(x.tint or 0, 3))
    return ("idx", x.indexed)

def _style(c):
    f, fl, b, al, pr = c.font, c.fill, c.border, c.alignment, c.protection
    return (c.number_format, (f.name or "Calibri", float(f.sz or 11), bool(f.b), bool(f.i), f.u, bool(f.strike), _col(f.color)),
            (fl.fill_type, _col(fl.fgColor) if fl.fill_type else None),
            tuple((getattr(b, s).style if getattr(b, s) else None) for s in ("left", "right", "top", "bottom")),
            (al.horizontal, al.vertical, bool(al.wrap_text), al.text_rotation or 0, al.indent or 0), (pr.locked, pr.hidden))

def _sheet_xml(path):
    z = zipfile.ZipFile(path)
    wbx = z.read("xl/workbook.xml").decode(); rel = z.read("xl/_rels/workbook.xml.rels").decode()
    rid = {}
    for m in re.finditer(r"<Relationship\b[^>]*>", rel):
        t = m.group(0)
        i = re.search(r'Id="([^"]+)"', t).group(1); tg = re.search(r'Target="([^"]+)"', t).group(1)
        rid[i] = re.sub(r"^/?(xl/)?", "xl/", tg)
    out = {}
    for m in re.finditer(r"<sheet\b[^>]*>", wbx):
        t = m.group(0)
        name = re.search(r'name="([^"]+)"', t).group(1); i = re.search(r'r:id="([^"]+)"', t).group(1)
        out[name.replace("&amp;", "&")] = z.read(rid[i]).decode("utf-8")
    return out

def _cols(xml):
    d = {}
    for m in re.finditer(r"<col\b([^>]*)/>", xml):
        a = dict(re.findall(r'(\w+)="([^"]*)"', m.group(1)))
        for i in range(int(a["min"]), int(a["max"]) + 1):
            d[i] = (float(a["width"]) if a.get("customWidth") in ("1", "true") else None, a.get("hidden") in ("1", "true"), int(a.get("outlineLevel", 0)))
    return d

def _rows(xml):
    d = {}
    for m in re.finditer(r"<row\b([^>]*)>", xml):
        a = dict(re.findall(r'(\w+)="([^"]*)"', m.group(1)))
        h = float(a["ht"]) if a.get("customHeight") in ("1", "true") and "ht" in a else None
        hid = a.get("hidden") in ("1", "true")
        if h is not None or hid:
            d[int(a["r"])] = (h, hid)
    return d

def compare(base, other, max_list=25):
    wa, wb = openpyxl.load_workbook(base), openpyxl.load_workbook(other)
    xa, xb = _sheet_xml(base), _sheet_xml(other)
    edits = []
    if wa.sheetnames != wb.sheetnames:
        edits.append(("workbook", "tabs", "tab list/order changed: %s -> %s" % (wa.sheetnames, wb.sheetnames)))
    for name in wb.sheetnames:
        if name not in wa.sheetnames:
            continue
        a, b = wa[name], wb[name]
        n0 = len(edits)
        if a.sheet_state != b.sheet_state: edits.append((name, "tab", "visibility %s -> %s" % (a.sheet_state, b.sheet_state)))
        R, C = max(a.max_row, b.max_row), max(a.max_column, b.max_column)
        for r in range(1, R + 1):
            for c in range(1, C + 1):
                ca, cb = a.cell(r, c), b.cell(r, c)
                if ca.value != cb.value and not (isinstance(ca.value, (int, float)) and isinstance(cb.value, (int, float)) and abs(ca.value - cb.value) < 1e-9):
                    edits.append((name, ca.coordinate, "value %r -> %r" % (ca.value, cb.value)))
                if _style(ca) != _style(cb):
                    edits.append((name, ca.coordinate, "format %s -> %s" % (_style(ca), _style(cb))))
                ta, tb = (ca.comment.text if ca.comment else None), (cb.comment.text if cb.comment else None)
                if ta != tb: edits.append((name, ca.coordinate, "note %r -> %r" % (ta, tb)))
        ma, mb = {str(m) for m in a.merged_cells.ranges}, {str(m) for m in b.merged_cells.ranges}
        for m in sorted(mb - ma): edits.append((name, m, "cells merged"))
        for m in sorted(ma - mb): edits.append((name, m, "cells unmerged"))
        ka, kb = _cols(xa[name]), _cols(xb[name])
        for i in sorted(set(ka) | set(kb)):
            p, q = ka.get(i, (None, False, 0)), kb.get(i, (None, False, 0))
            wdiff = (p[0] is None) != (q[0] is None) and (q[0] or p[0] or 0) and abs((q[0] or 8.43) - (p[0] or 8.43)) > 0.6 or \
                    (p[0] is not None and q[0] is not None and abs(p[0] - q[0]) > 0.6)
            if wdiff or p[1] != q[1] or p[2] != q[2]:
                edits.append((name, "column " + get_column_letter(i), "width/hidden/outline %s -> %s" % (p, q)))
        ra, rb = _rows(xa[name]), _rows(xb[name])
        for i in sorted(set(ra) | set(rb)):
            p, q = ra.get(i, (None, False)), rb.get(i, (None, False))
            if p[1] != q[1] or (p[0] is None) != (q[0] is None) or (p[0] and q[0] and abs(p[0] - q[0]) > 0.6):
                edits.append((name, "row %d" % i, "height/hidden %s -> %s" % (p, q)))
        pa, pb = a.sheet_view.pane, b.sheet_view.pane
        fa = (pa.xSplit, pa.ySplit) if pa and pa.state in ("frozen", "frozenSplit") else None
        fb = (pb.xSplit, pb.ySplit) if pb and pb.state in ("frozen", "frozenSplit") else None
        if fa != fb: edits.append((name, "view", "freeze panes %s -> %s" % (fa, fb)))
        if a.auto_filter.ref != b.auto_filter.ref: edits.append((name, "filter", "autofilter %s -> %s" % (a.auto_filter.ref, b.auto_filter.ref)))
        if b.auto_filter.filterColumn or b.auto_filter.sortState: edits.append((name, "filter", "filter/sort applied"))
        cf = lambda ws: sorted((str(r.sqref), rr.type, rr.operator, tuple(rr.formula or ())) for r in ws.conditional_formatting for rr in r.rules)
        if cf(a) != cf(b): edits.append((name, "conditional formatting", "rules changed"))
        dv = lambda ws: sorted((str(d.sqref), d.type, d.formula1) for d in ws.data_validations.dataValidation)
        if dv(a) != dv(b): edits.append((name, "data validation", "rules changed"))
        if (len(a._images), len(a._charts)) != (len(b._images), len(b._charts)): edits.append((name, "objects", "images/charts added or removed"))
        if a.protection.sheet != b.protection.sheet: edits.append((name, "protection", "sheet protection changed"))
    for name in wa.sheetnames:
        if name not in wb.sheetnames: edits.append(("workbook", name, "tab removed"))
    for name in wb.sheetnames:
        if name not in wa.sheetnames: edits.append(("workbook", name, "tab added"))
    return edits

if __name__ == "__main__":
    e = compare(sys.argv[1], sys.argv[2])
    if not e:
        print("NO EDITS: %s matches %s (values, formats, notes, layout)" % (sys.argv[2], sys.argv[1])); sys.exit(0)
    by = defaultdict(list)
    for s_, where, what in e: by[s_].append((where, what))
    print("EDITS FOUND: %d difference(s)" % len(e))
    for s_, L in by.items():
        print("== %s (%d)" % (s_, len(L)))
        for where, what in L[:25]: print("   %s: %s" % (where, what[:300]))
        if len(L) > 25: print("   ... %d more" % (len(L) - 25))
    sys.exit(1)
