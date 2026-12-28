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
    stripe = 0
    for r in range(1, ws.max_row + 1):
        is_band = r in band_rows
        if 2 < r < tot and not is_band: stripe ^= 1
        for c in range(1, last_col + 1):
            cell = ws.cell(r, c); f = cell.font
            if r <= 2:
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
             {"A": 6, "B": 26, "C": 1.5, "D": 1.5, "E": 10, "F": 10, "G": 11, "H": 10, "I": 11, "J": 10, "K": 30, "L": 50}, text_cols={11, 12})
_tidy_master(out["Bucket Master"], 17,
             {"A": 6, "B": 22, "C": 1.5, "D": 1.5, "E": 16, "F": 40, "G": 9, "H": 9, "I": 9, "J": 9, "K": 9, "L": 9, "M": 9,
              "N": 30, "O": 28, "P": 50, "Q": 34, "R": 2}, text_cols={6, 14, 15, 16, 17}, hide_cols=("R", "S", "T", "U", "V", "W", "X"))
