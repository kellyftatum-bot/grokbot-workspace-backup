
EMAIL_MAP = {"cory": "Cory", "scottp": "Scott", "dave": "Dave", "kenny": "Kenny",
             "randy": "Randy", "skip": "Skip", "chris": "Chris", "jordan": "Jordan",
             "seaver": "Seaver", "kaden": "Kaden", "victor": "Victor", "david": "David"}

EQUIP_MASTER_SECTIONS = {
    "WALK BEHIND MOWER": "Walk-behind mower",
    "ZERO TURN MOWER": "Zero-Turn Mower",
    "TRACTOR": "Tractor",
    "UTILITY VEHICLES": "Utility Vehicle",
    "EXCAVATORS": "Compact Excavator",
    "FRONT LOADER": "Compact Loader (SCL)",
    "STAND ON": "Compact Loader (SCL)",
    "TRACK": "Compact Track Loader",
    "WHEEL": "Wheel Loader",
    "SKID STEER": "Skid Steer",
}

def normalize_salesman_raw(raw):
    t = tight(raw)
    m = re.match(r"^([A-Za-z0-9._%+-]+)@bec1\.com$", t, re.I)
    if m:
        local = m.group(1).lower()
        return EMAIL_MAP.get(local, title_person(re.sub(r"[._]+", " ", local))), True
    return t, False

def status_is_datey(text):
    t = tight(text)
    t = re.sub(r"^(date|dated)\s*:\s*", "", t, flags=re.I)
    return looks_like_date(t)

def map_eq(r):
    return {
        "Model": s(r.get("Model")),
        "Family": s(r.get("Model Family")),
        "Category": s(r.get("Category")),
        "Salesman": s(r.get("Salesman")),
        "Location": s(r.get("Location")),
        "Lot": s(r.get("Lot / Spot")),
        "Status": s(r.get("Sale Status (raw)")),
        "Sale Status": s(r.get("Sale Status (raw)")),
        "Derived Status": s(r.get("Derived Status")),
        "Mounted": s(r.get("Mounted Attachments")),
        "Serial": s(r.get("Serial #")),
        "Store": s(r.get("Location")),
        "Branch": s(r.get("Location")),
    }

def map_att(r):
    return {
        "Part": s(r.get("Part #")),
        "Part Number": s(r.get("Part #")),
        "Description": s(r.get("Description")),
        "Qty": r.get("Qty Counted"),
        "Quantity": r.get("Qty Counted"),
        "Location": s(r.get("Location")),
        "Branch": s(r.get("Location")),
        "Bin": s(r.get("Bin / Storage (col A)")),
        "Storage": s(r.get("Bin / Storage (col A)")),
        "Salesman": s(r.get("Salesman")),
        "Status": s(r.get("Sale Status (raw)")),
        "Derived Status": s(r.get("Derived Status")),
        "Compatible Model Family": s(r.get("Compatible Model Family")),
    }

def map_oo(r):
    return {
        "Item Class": s(r.get("Item Class")),
        "Model": s(r.get("Part # / Model")),
        "Family": s(r.get("Model Family")),
        "Group": s(r.get("Model Family")),
        "Category": "",
        "Part": s(r.get("Part # / Model")),
        "Part Number": s(r.get("Part # / Model")),
        "Description": s(r.get("Description")),
        "Fits": "" if s(r.get("Model Family")).lower() in {"", "fit not specified"} else s(r.get("Model Family")),
        "Machine": s(r.get("For Machine / Notes")),
        "Location": s(r.get("Location")),
        "Salesman": s(r.get("Salesperson")),
        "Sales person": s(r.get("Salesperson")),
        "Derived Status": s(r.get("Derived Status")),
        "Status": s(r.get("Order Status (raw)")),
    }

def map_compat(r):
    fits = s(r.get("Fits Machine Families")) or s(r.get("Attachment Group (as written)"))
    return {
        "Part": s(r.get("Part # (base)")),
        "Part Number": s(r.get("Part # (base)")),
        "Description": s(r.get("Description")),
        "Fits": fits,
        "Source": s(r.get("Source Type")),
        "Variants": s(r.get("Variants")),
    }

def map_sold_still(r):
    return {
        "Status": s(r.get("Sale Status (raw)")),
        "Sale Status": s(r.get("Sale Status (raw)")),
        "Salesman": s(r.get("Salesman")),
        "Location": s(r.get("Location")),
        "Model": s(r.get("Model / Part #")),
    }

def iter_equipment_master():
    wb = openpyxl.load_workbook(TRACKER, data_only=True)
    ws = wb["Equipment Master"]
    section = ""
    for r in range(3, ws.max_row + 1):
        b = s(ws.cell(r, 2).value)
        a = s(ws.cell(r, 1).value)
        if a.upper().startswith("TOTAL"):
            continue
        key = fold_key(b)
        if b and (b.upper() in EQUIP_MASTER_SECTIONS or a.upper() in {"CONSTRUCTION EQUIPMENT", "TRACTOR / TURFF EQUIPMENT"}):
            section = b if b.upper() in EQUIP_MASTER_SECTIONS else section
            if a.upper() == "CONSTRUCTION EQUIPMENT" and b.upper() in EQUIP_MASTER_SECTIONS:
                section = b
            continue
        if not b or b.upper() == "MODEL":
            continue
        if not looks_like_machine_model(b) and not re.search(r"\d", b):
            if b.upper() in EQUIP_MASTER_SECTIONS:
                section = b
            continue
        cat = EQUIP_MASTER_SECTIONS.get(section.upper(), "") or category_of(b)
        yield {"Model": b, "Family": family_of(b), "Category": cat, "Section": section}
    wb.close()

def write_workbook(tabs):
    from openpyxl import Workbook
    from openpyxl.styles import Font, Fill, PatternFill, Alignment, Border, Side
    from openpyxl.utils import get_column_letter
    from openpyxl.worksheet.table import Table, TableStyleInfo
    import csv

    navy = "1B365D"
    gold = "C5781A"
    header_fill = PatternFill("solid", fgColor=navy)
    header_font = Font(name="Calibri", bold=True, color="FFFFFF", size=11)
    title_font = Font(name="Calibri", bold=True, color=navy, size=16)
    sub_font = Font(name="Calibri", bold=True, color=navy, size=12)
    body_font = Font(name="Calibri", size=10)
    wrap = Alignment(wrap_text=True, vertical="top")
    thin = Border(
        left=Side(style="thin", color="D0D5DD"),
        right=Side(style="thin", color="D0D5DD"),
        top=Side(style="thin", color="D0D5DD"),
        bottom=Side(style="thin", color="D0D5DD"),
    )
    alt_fill = PatternFill("solid", fgColor="F4F6F8")
    note_fill = PatternFill("solid", fgColor="FFF4E5")

    wb = Workbook()
    # README first
    ws = wb.active
    ws.title = "README"
    readme_lines = tabs["README"]
    ws["A1"] = "BEC Wholegoods — Dropdown reference lists"
    ws["A1"].font = title_font
    ws.merge_cells("A1:B1")
    ws["A2"] = "Prepared 2026-12-02 for Penny (BEC Admin). America/Denver times."
    ws["A2"].font = Font(name="Calibri", italic=True, size=10, color="555555")
    ws.merge_cells("A2:B2")
    row = 4
    for block in readme_lines:
        if block.get("heading"):
            ws.cell(row, 1, block["heading"]).font = sub_font
            ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=2)
            row += 1
        for para in block.get("paras", []):
            c = ws.cell(row, 1, para)
            c.font = body_font
            c.alignment = Alignment(wrap_text=True, vertical="top")
            ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=2)
            ws.row_dimensions[row].height = 15 + 12 * (1 + para.count("\n") + len(para)//110)
            row += 1
        row += 1
    ws.column_dimensions["A"].width = 28
    ws.column_dimensions["B"].width = 90
    ws.row_dimensions[1].height = 22
    ws.freeze_panes = "A4"
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.oddFooter.left.text = "Not taken from the live Desk — built from the 2026-11-30 tracker and the 2026-12-01 sheet export."
    ws.oddFooter.left.fontSize = 8

    col_widths = {
        "Models": {"Suggested model": 22, "Model family/group": 20, "Category": 24, "Seen on": 42,
                   "Current sheet units": 18, "Tracker Equipment count": 22, "Sold Sheet rows": 16,
                   "Used Equipment rows": 20, "On-order machine lines": 22, "Raw variants seen": 40, "Notes": 44},
        "Locations": {"Suggested name": 26, "Type": 28, "Used at (branch)": 28, "Times seen": 14,
                      "Raw variants seen": 50, "Notes": 50},
        "Salesmen": {"Suggested name": 20, "Store(s)": 28, "Times seen": 14, "Where seen": 50,
                     "Raw variants seen": 40, "Notes": 55},
        "Statuses": {"Suggested dropdown value": 32, "Kind": 28, "Times seen": 14, "Where seen": 50,
                     "Raw variants seen": 50, "Notes": 55},
        "Attachments": {"Suggested part #": 22, "Description": 36, "Fits (machine models / families)": 36,
                        "Source of fit information": 48, "Observed mounted on": 50,
                        "Loose rows on current sheet": 40, "Qty counted in tracker": 20,
                        "Raw variants seen": 36, "Notes": 50},
    }

    order = ["Models", "Locations", "Salesmen", "Statuses", "Attachments"]
    for tab in order:
        rows = tabs[tab]
        headers = list(rows[0].keys()) if rows else list(col_widths[tab].keys())
        ws = wb.create_sheet(tab)
        for j, h in enumerate(headers, 1):
            cell = ws.cell(1, j, h)
            cell.font = header_font
            cell.fill = header_fill
            cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        for i, rec in enumerate(rows, 2):
            for j, h in enumerate(headers, 1):
                val = rec.get(h, "")
                cell = ws.cell(i, j, val if val not in (None,) else "")
                cell.font = body_font
                cell.alignment = wrap
                cell.border = thin
                if i % 2 == 0:
                    cell.fill = alt_fill
                if h == "Notes" and val:
                    cell.fill = note_fill
        ws.auto_filter.ref = f"A1:{get_column_letter(len(headers))}{max(1, len(rows)+1)}"
        ws.freeze_panes = "A2"
        ws.auto_filter.ref = f"A1:{get_column_letter(len(headers))}{max(2, len(rows)+1)}"
        ws.row_dimensions[1].height = 30
        for j, h in enumerate(headers, 1):
            ws.column_dimensions[get_column_letter(j)].width = col_widths[tab].get(h, 22)
        ws.sheet_view.showGridLines = False
        ws.page_setup.orientation = "landscape"
        ws.page_setup.fitToPage = True
        ws.page_setup.fitToWidth = 1
        ws.page_setup.fitToHeight = 0
        ws.sheet_properties.pageSetUpPr.fitToPage = True
        ws.oddFooter.left.text = "BEC dropdown reference lists — 2026-12-02 — from tracker + sheet export, not the Desk"
        ws.oddFooter.left.fontSize = 8
        ws.oddFooter.right.text = "Page &P"
        ws.oddFooter.right.fontSize = 8

        csv_path = OUT_DIR / f"BEC_Dropdown_Lists_2026-12-02_{tab}.csv"
        with csv_path.open("w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=headers, extrasaction="ignore")
            w.writeheader()
            for rec in rows:
                w.writerow({k: rec.get(k, "") for k in headers})

    # README csv
    csv_path = OUT_DIR / "BEC_Dropdown_Lists_2026-12-02_README.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Section", "Text"])
        for block in readme_lines:
            heading = block.get("heading", "")
            paras = block.get("paras", []) or [""]
            for i, para in enumerate(paras):
                w.writerow([heading if i == 0 else "", para])

    out = OUT_DIR / "BEC_Dropdown_Lists_2026-12-02.xlsx"
    wb.save(out)
    return out

def main():
    # Patch status date filter and salesman emails by wrapping adders via pre-clean
    eq_rows = list(iter_sheet_equipment())
    loose_rows = list(iter_sheet_loose())
    sold_rows = list(iter_sold_sheet())
    used_rows = list(iter_used())
    we_owe_rows = list(iter_we_owe())

    tracker_eq_raw = load_tracker_tab("Equipment")
    tracker_att_raw = load_tracker_tab("Attachments")
    tracker_oo_raw = load_tracker_tab("On Order")
    tracker_compat_raw = load_tracker_tab("Compat Map")
    tracker_bucket_raw = load_tracker_tab("Bucket Master")
    tracker_sold_raw = load_tracker_tab("Sold - Still Listed")
    tracker_used_raw = load_tracker_tab("Used")

    tracker_eq = [map_eq(r) for r in tracker_eq_raw]
    tracker_att = [map_att(r) for r in tracker_att_raw]
    oo = [map_oo(r) for r in tracker_oo_raw]
    on_order_mach = [r for r in oo if r["Item Class"] == "Machine"]
    on_order_att = [r for r in oo if r["Item Class"].startswith("Attachment")]
    compat = [map_compat(r) for r in tracker_compat_raw]
    # Bucket Master headers are already VENDOR / MACHINE / PART NUMBER / DESCRIPTION
    bucket = tracker_bucket_raw
    tracker_sold = [map_sold_still(r) for r in tracker_sold_raw]

    # Normalize salesman emails on tracker / on-order / we owe / loose before counting
    def tidy_sales(rows, key="salesman"):
        for r in rows:
            raw = r.get(key) or r.get("Salesman") or r.get("Sales person") or ""
            name, is_email = normalize_salesman_raw(raw)
            if is_email:
                if "salesman" in r:
                    r["salesman"] = name
                    r["_salesman_raw"] = raw
                if "Salesman" in r:
                    r["Salesman"] = name
                if "Sales person" in r:
                    r["Sales person"] = name
            elif key in r:
                r[key] = name
    tidy_sales(eq_rows); tidy_sales(loose_rows); tidy_sales(we_owe_rows)
    tidy_sales(tracker_eq, "Salesman"); tidy_sales(tracker_att, "Salesman")
    tidy_sales(on_order_mach, "Salesman"); tidy_sales(on_order_att, "Salesman")
    tidy_sales(used_rows, "rep")

    # Skip date-like loose / attachment statuses
    for r in loose_rows + tracker_att:
        st = r.get("status") or r.get("Status") or ""
        if status_is_datey(st):
            if "status" in r: r["status"] = ""
            if "Status" in r: r["Status"] = ""

    models = build_models(eq_rows, sold_rows, used_rows, tracker_eq, on_order_mach)
    # Add Equipment Master catalog models
    seen = {fold_key(m["Suggested model"]) for m in models}
    for r in iter_equipment_master():
        key = fold_key(r["Model"])
        if key in seen:
            for m in models:
                if fold_key(m["Suggested model"]) == key:
                    if "Tracker Equipment Master" not in m["Seen on"]:
                        m["Seen on"] = (m["Seen on"] + "; " if m["Seen on"] else "") + "Tracker Equipment Master (catalog)"
                    if r["Category"] and not m["Category"]:
                        m["Category"] = r["Category"]
                    break
        else:
            if not looks_like_machine_model(r["Model"]) and not re.search(r"\d", r["Model"]):
                continue
            models.append({
                "Suggested model": tight(r["Model"]),
                "Model family/group": r["Family"] or family_of(r["Model"]),
                "Category": r["Category"] or category_of(r["Model"]),
                "Seen on": "Tracker Equipment Master (catalog)",
                "Current sheet units": 0,
                "Tracker Equipment count": 0,
                "Sold Sheet rows": 0,
                "Used Equipment rows": 0,
                "On-order machine lines": 0,
                "Raw variants seen": "",
                "Notes": "Listed in the tracker Equipment Master catalog; not seen as an on-hand unit on the current sheet or tracker Equipment tab.",
            })
            seen.add(key)
    models.sort(key=lambda r: ((r["Category"] or "zzz"), (r["Model family/group"] or "zzz"), r["Suggested model"]))

    locations = build_locations(eq_rows, loose_rows, sold_rows, tracker_eq, tracker_att)
    salesmen = build_salesmen(eq_rows, loose_rows, used_rows, we_owe_rows, tracker_eq)
    # Also fold in attachment + on-order salespeople
    extra_sales = []
    for r in tracker_att:
        extra_sales.append((s(r.get("Salesman")), s(r.get("Location")), "Tracker Attachments"))
    for r in on_order_mach + on_order_att:
        extra_sales.append((s(r.get("Salesman") or r.get("Sales person")), s(r.get("Location")), "Tracker On Order"))
    if extra_sales:
        # rebuild with a synthetic loose-like pass by mutating via a tiny helper
        from collections import defaultdict as _dd
        idx = {fold_key(r["Suggested name"]): r for r in salesmen}
        for raw, loc, where in extra_sales:
            raw = tight(raw)
            if not raw:
                continue
            name, _ = normalize_salesman_raw(raw)
            if not looks_like_salesman(name) and fold_key(name) not in {fold_key(x) for x in NOT_SALESMEN}:
                if not looks_like_salesman(name):
                    continue
            if fold_key(name) in {fold_key(x) for x in NOT_SALESMEN}:
                continue
            pref = title_person(name)
            if fold_key(pref) == "KADEN":
                pref = "Kaden"
            key = fold_key(pref)
            br = branch_of(loc) or ""
            if key in idx:
                rec = idx[key]
                rec["Times seen"] += 1
                if br:
                    stores = set(x.strip() for x in rec["Store(s)"].split(";") if x.strip())
                    stores.add(br)
                    rec["Store(s)"] = "; ".join([b for b in BRANCHES if b in stores] + sorted(stores - set(BRANCHES)))
                if where not in rec["Where seen"]:
                    rec["Where seen"] = (rec["Where seen"] + "; " if rec["Where seen"] else "") + where
                if tight(raw) != tight(pref) and raw not in rec["Raw variants seen"]:
                    rec["Raw variants seen"] = (rec["Raw variants seen"] + "; " if rec["Raw variants seen"] else "") + raw
            else:
                rec = {
                    "Suggested name": pref,
                    "Store(s)": br,
                    "Times seen": 1,
                    "Where seen": where,
                    "Raw variants seen": raw if tight(raw) != tight(pref) else "",
                    "Notes": "Seen on the tracker (attachments or on-order file). On-order salesperson is often an email; mapped to a name when it was a bec1.com address.",
                }
                salesmen.append(rec)
                idx[key] = rec
        salesmen.sort(key=lambda r: (1 if r["Notes"].startswith("Not a salesman") else 0, r["Suggested name"].lower()))

    statuses = build_statuses(eq_rows, loose_rows, sold_rows, used_rows, we_owe_rows, tracker_eq, tracker_sold)
    # Attachments: also feed Compatible Model Family as a compat-like source
    extra_compat = []
    for r in tracker_att:
        fam = s(r.get("Compatible Model Family"))
        if fam and fam.lower() not in {"", "fit not specified"}:
            extra_compat.append({"Part": r["Part"], "Description": r.get("Description",""), "Fits": fam,
                                 "Source": "Tracker Attachments (Compatible Model Family column)"})
    attachments = build_attachments(eq_rows, loose_rows, we_owe_rows, sold_rows, tracker_att, tracker_eq,
                                    compat + extra_compat, bucket, on_order_att)

    # Flag loose-grouping-only fitment
    for rec in attachments:
        src = rec.get("Source of fit information") or ""
        if src.startswith("Tracker Compat Map") and "Loose-attachment tab grouping" in src and "Seen mounted" not in src and "Werk-Brau" not in src and "Kubota order" not in src and "Equipment tab header" not in src:
            note = "Fit comes only from a loose-attachment tab grouping; those group headers can be misplaced — verify before using in a dropdown."
            rec["Notes"] = (rec["Notes"] + " " if rec["Notes"] else "") + note

    readme = [
        {"heading": "What this is", "paras": [
            "Reference lists for dropdowns on Kelly’s cleaned copy of the BEC Wholegoods Google Sheet. One tab each for machine models, locations, salesmen, statuses, and attachments, plus this README.",
            "These lists were built from the inventory tracker workbook and from a live export of the Wholegoods sheet. They were NOT taken from the live Desk at bonnevilleinventorytracker.grok.me. That site requires a sign-in we do not have, so Desk dropdowns (if any) are not reflected here.",
        ]},
        {"heading": "Sources and dates", "paras": [
            "1) BEC_Inventory_Tracker_2026-11-30.xlsx — the tracker file that feeds the Desk. Built 2026-11-30 08:36 AM MT, uploaded about 08:40 AM MT. The copy used here is /workspace/inventory-qc/report_drive_2026-11-30.xlsx (byte-identical to the Drive / local tracker file). Tabs used include Equipment, Attachments, On Order, Compat Map, Bucket Master, Equipment Master, Used, and Sold - Still Listed.",
            "2) Live Wholegoods Google Sheet export saved as /workspace/inventory-qc/sheet_live_2026-12-01.xlsx. The sheet (id 1UIWPQ3MTNoFvee9KtKDzQ36tyD4H0WEz-2nnWEXW4dY) was last modified 2026-12-01 3:23 PM MT by Seaver Mounarath. Tabs used: Sandy / Springville / St. George Equipment and Loose Attachments, Sold Sheet, Used Equipment, and We Owe.",
            "3) Read-only review of the build scripts and config in /workspace/inventory/ (model-family and category rules, status patterns, location lists, attachment fit tables, and on-order files). Those files were not edited. On-order detail already in the tracker (Kubota 2026-11-02, LandPride 2026-11-02, Werk Brau 2026-11-09) was used through the tracker On Order and Compat Map tabs.",
        ]},
        {"heading": "How to use the tabs", "paras": [
            "Suggested values are the recommended dropdown spelling. “Raw variants seen” keeps typos, capitalization, and punctuation differences so you can decide what to accept. Counts are how often that value was seen in the sources above, not a promise of current on-hand quantity unless the column says so.",
            "Models — every distinct machine model, with the tracker’s model family/group and category when available, plus counts on the current sheet, tracker Equipment tab, Sold Sheet, Used Equipment, and on-order machine lines. Catalog-only models from the tracker Equipment Master are included and marked.",
            "Locations — branches (Sandy, Springville, St. George) and the lot/spot names used at each, plus attachment storage bins (TENT, Vidmar/Parts, canopy, SC##, and similar).",
            "Salesmen — distinct people from dedicated salesman / rep / salesperson columns (equipment, loose attachments, Used rep, We Owe, and the tracker). Store(s) is where they appeared. Text that is not a person’s name (for example DO NOT SELL or STG) is listed at the bottom and flagged to leave out of a people dropdown.",
            "Statuses — distinct status values in use, including sale statuses, Sold Sheet values (Delivered, Final signature, Shipped, and so on), dealer transfers, rental/fleet, and tracker-derived statuses such as Available. Tracker-derived values are noted as such.",
            "Attachments — part numbers with description, what they fit, and the source of that fit information. Official fitment comes first from the tracker Compat Map, then Bucket Master, then on-order pairing. If none of those exist, the machines they were observed mounted on are listed instead, and the source column says so.",
        ]},
        {"heading": "Normalization", "paras": [
            "Obvious variants were grouped: extra spaces, punctuation, and capitalization (Front lot / FRONT LOT / front Lot → Front Lot; STG / St George / st. George → St. George; Yard / Yd / yard → Yard; Show Room → Showroom; Done line → Done Line; Assembley → Assembly; Yard-Crated kept distinct from Yard). Attachment suffixes -WB and -08 were treated as the same base part (K7967-WB with K7967). Letter suffixes that change the part (K7875 vs K7875A) were kept separate. AP-HD74LLC (long floor) was not merged with AP-HD74LC. Close typo suspects such as AP-HD74CL or AP-68LC, if present, stay as their own rows with a raw-variant column — they were not auto-merged.",
            "Dave and David are listed separately. Confirm whether they are the same person before combining. Kaden/KADEN is shown as Kaden. Emails on on-order rows (for example cory@bec1.com) were mapped to the person’s name and the email is kept under raw variants.",
        ]},
        {"heading": "Caveats", "paras": [
            "Fitment coverage is partial. Many attachments have a Compat Map or Bucket Master row; others only have an observed mounted-on machine; some have no fit information at all. Loose-attachment tab groupings can be misplaced, so a fit that comes only from those groupings should be verified.",
            "The Sold Sheet is often misaligned (sale status, location, customer, and notes sometimes sit in the wrong columns). Only clear branch, lot, and status phrases were taken from it. Salesman names were not mined from Sold Sheet prose, so people who appear only there (for example Skip, Rus, or Mike J, if they are only in notes) may be under-counted.",
            "St. George Equipment column L is currently labeled 2522422 instead of Mounted Attachments; mounted text in that column was still read. Sandy Date-Out in column O has a blank header; that does not affect these lists.",
            "Street-number leftovers such as “215” were not treated as lot names. On-order “machine option” lines (telematics modems, tires) were not added as machine models.",
            "This workbook is a reference for dropdowns. It does not change the live sheet, the tracker, the Desk, or the build scripts. Nothing was sent to Penny or anyone else from this step — the files are saved under /workspace/inventory-qc/ only.",
        ]},
        {"heading": "Files saved alongside this workbook", "paras": [
            "/workspace/inventory-qc/BEC_Dropdown_Lists_2026-12-02.xlsx (this file)",
            "CSV copies of each tab: BEC_Dropdown_Lists_2026-12-02_README.csv, _Models.csv, _Locations.csv, _Salesmen.csv, _Statuses.csv, and _Attachments.csv in the same folder.",
        ]},
    ]

    paths = write_workbook({
        "README": readme,
        "Models": models,
        "Locations": locations,
        "Salesmen": salesmen,
        "Statuses": statuses,
        "Attachments": attachments,
    })
    print("WROTE", paths)
    print("COUNTS", {k: len(v) if k != "README" else len(v) for k,v in {
        "README": readme, "Models": models, "Locations": locations,
        "Salesmen": salesmen, "Statuses": statuses, "Attachments": attachments
    }.items()})
    return paths

if __name__ == "__main__":
    main()
