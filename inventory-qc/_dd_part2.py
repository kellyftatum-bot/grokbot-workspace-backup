
def iter_sheet_equipment():
    wb = openpyxl.load_workbook(SHEET, data_only=True)
    specs = [
        ("Sandy Equipment", 1, {"model": "Machine Model", "serial": "Serial Number", "branch": "Branch",
            "lot": "Location", "salesman": "Salesman", "status": "Status", "mounted": "Wholegood Attachments"}),
        ("Springville Equipment", 1, {"model": "Model", "serial": "Serial #", "branch": "Location",
            "lot": None, "salesman": "Salesman", "status": "Sale Status", "mounted": "Mounted Attachments"}),
        ("St George  Equipment", 1, {"model": "Model", "serial": "Serial #", "branch": "Location",
            "lot": None, "salesman": "Salesman", "status": "Sale Status", "mounted": None}),
    ]
    tab_branch = {"Sandy Equipment": "Sandy", "Springville Equipment": "Springville", "St George  Equipment": "St. George"}
    for tab, hr, fmap in specs:
        ws = wb[tab]
        headers = {s(c.value).lower(): c.column for c in ws[hr] if s(c.value)}
        def col(*names):
            for n in names:
                if n and n.lower() in headers:
                    return headers[n.lower()]
            return None
        c_model, c_ser = col(fmap["model"]), col(fmap["serial"])
        c_branch, c_sales = col(fmap["branch"]), col(fmap["salesman"])
        c_stat = col(fmap["status"])
        c_mnt = col(fmap["mounted"]) if fmap["mounted"] else None
        c_lot = col(fmap["lot"]) if fmap["lot"] else (c_branch + 1 if c_branch else None)
        if tab.startswith("St George") and c_mnt is None:
            c_mnt = 12
        for r in range(hr + 1, ws.max_row + 1):
            model = s(ws.cell(r, c_model).value) if c_model else ""
            ser = s(ws.cell(r, c_ser).value) if c_ser else ""
            ser_ok = bool(ser) and bool(re.search(r"\d", ser)) and len(ser) >= 4
            if not ser_ok:
                continue
            raw_branch = s(ws.cell(r, c_branch).value) if c_branch else ""
            raw_lot = s(ws.cell(r, c_lot).value) if c_lot else ""
            br = branch_of(raw_branch)
            lot = lot_of(raw_lot)
            if br is None and lot_of(raw_branch):
                lot = lot or lot_of(raw_branch)
                raw_lot = raw_lot or raw_branch
            if br is None:
                br = tab_branch[tab]
            yield {
                "src": "Current sheet – equipment", "tab": tab, "row": r,
                "model": model, "serial": ser, "raw_branch": raw_branch, "branch": br,
                "raw_lot": raw_lot,
                "lot": lot or (tight(raw_lot) if raw_lot and not branch_of(raw_lot) else ""),
                "salesman": s(ws.cell(r, c_sales).value) if c_sales else "",
                "status": s(ws.cell(r, c_stat).value) if c_stat else "",
                "mounted": s(ws.cell(r, c_mnt).value) if c_mnt else "",
            }
    wb.close()

def iter_sheet_loose():
    wb = openpyxl.load_workbook(SHEET, data_only=True)
    specs = [
        ("Sandy Loose Attachments", 1, "Sandy"),
        ("Springville Loose Attachments", 2, "Springville"),
        ("St. George  Loose Attachments", 1, "St. George"),
    ]
    for tab, hr, branch in specs:
        ws = wb[tab]
        headers = {s(c.value).lower(): c.column for c in ws[hr] if s(c.value)}
        def col(*names):
            for n in names:
                if n.lower() in headers:
                    return headers[n.lower()]
            return None
        c_part, c_desc = col("Attachments"), col("Description")
        c_sales, c_stat, c_qty = col("Salesman"), col("Sale Status"), col("QTY")
        cur_part, cur_desc, family = "", "", ""
        for r in range(hr + 1, ws.max_row + 1):
            part = s(ws.cell(r, c_part).value) if c_part else ""
            desc = s(ws.cell(r, c_desc).value) if c_desc else ""
            bin_ = s(ws.cell(r, 1).value)
            sales = s(ws.cell(r, c_sales).value) if c_sales else ""
            stat = s(ws.cell(r, c_stat).value) if c_stat else ""
            qty = ws.cell(r, c_qty).value if c_qty else None
            if bin_ and not part and not desc and not sales:
                family = bin_
                continue
            if part and not re.search(r"\d", desc or "") and qty in (None, "") and not sales:
                cur_part, cur_desc = part, desc
                continue
            use_part = part or cur_part
            if not use_part and not desc and not sales and not stat:
                continue
            is_header_bin = bin_ and (bin_ == family or re.search(r"[/,]", bin_) or re.search(r"tractor", bin_, re.I))
            yield {
                "src": "Current sheet – loose attachments", "tab": tab, "row": r, "branch": branch,
                "part": use_part, "desc": desc or cur_desc, "family": family,
                "salesman": sales, "status": stat, "qty": qty,
                "bin": "" if is_header_bin else bin_,
            }
    wb.close()

def iter_sold_sheet():
    wb = openpyxl.load_workbook(SHEET, data_only=True)
    ws = wb["Sold Sheet "]
    for r in range(4, ws.max_row + 1):
        vals = [s(ws.cell(r, c).value) for c in range(1, 10)]
        if not any(vals):
            continue
        yield {"src": "Current sheet – Sold Sheet", "tab": "Sold Sheet", "row": r,
               "A": vals[0], "B": vals[1], "C": vals[2], "D": vals[3], "E": vals[4],
               "F": vals[5], "G": vals[6], "H": vals[7], "I": vals[8]}
    wb.close()

def iter_used():
    wb = openpyxl.load_workbook(SHEET, data_only=True)
    ws = wb["Used Equipment"]
    section = ""
    for r in range(1, min(ws.max_row, 40) + 1):
        a = s(ws.cell(r, 1).value)
        b = s(ws.cell(r, 2).value)
        if a and a.isupper() and not b and a not in {"MAKE"}:
            section = "Trade-Ins" if a == "TRADE-INS" else a.title()
            continue
        if a.upper() == "MAKE":
            continue
        if not (a or b):
            continue
        yield {
            "src": "Current sheet – Used Equipment", "tab": "Used Equipment", "row": r,
            "section": section, "make": a, "model": b, "serial": s(ws.cell(r, 3).value),
            "status": s(ws.cell(r, 8).value), "rep": s(ws.cell(r, 9).value),
            "notes": s(ws.cell(r, 10).value),
        }
    wb.close()

def iter_we_owe():
    wb = openpyxl.load_workbook(SHEET, data_only=True)
    ws = wb["We Owe "]
    for r in range(3, ws.max_row + 1):
        part, desc = s(ws.cell(r, 1).value), s(ws.cell(r, 2).value)
        sales, stat = s(ws.cell(r, 5).value), s(ws.cell(r, 9).value)
        if not (part or sales or stat):
            continue
        yield {"src": "Current sheet – We Owe", "tab": "We Owe", "row": r,
               "part": part, "desc": desc, "salesman": sales, "status": stat}
    wb.close()

def load_tracker_tab(name):
    return load_sheet_dicts(TRACKER, name, 1)

def parse_mounted_parts(text):
    parts = []
    t = s(text)
    if not t:
        return parts
    for m in re.finditer(
        r"\b([A-Z]{1,3}-?[A-Z]*\d{2,5}[A-Z]{0,3})(?:\s*[-:]\s*|\s+)[A-Z0-9]|\b([A-Z]{1,3}-?[A-Z]*\d{2,5}[A-Z]{0,3})\b",
        t, re.I,
    ):
        tok = (m.group(1) or m.group(2) or "").upper().replace(" ", "")
        if looks_like_part(tok) or re.match(r"^(K\d{4}|AP-|S\d{4}|LA\d|BB\d|BT\d|BH\d|QH\d|PFL|DCU)", tok):
            parts.append(re.sub(r"-(WB|08)$", "", tok))
    return list(dict.fromkeys(parts))
