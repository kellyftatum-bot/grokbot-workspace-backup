p='/workspace/inventory/build_tracker.py'
src=open(p).read()
def rep(old,new,cnt=1):
    global src
    assert src.count(old)==cnt, (src.count(old), old[:80])
    src=src.replace(old,new)

rep('''import sys, os, glob, re, zipfile, warnings, html, datetime as dt''','''import sys, os, glob, csv, re, zipfile, warnings, html, datetime as dt''')
rep('''UNASSIGNED = "Unassigned"''','''UNASSIGNED = "Unassigned"
# LandPride CSV: the DEALER column is the billing dealer (always Sandy), so location comes from the ship-to city / address.
SHIP_TO_LOCATIONS = [(r"\\bSANDY\\b|9330\\s+S\\.?\\s+300\\s+W", "Sandy"), (r"\\bSPRINGVILLE\\b|215\\s+S\\.?\\s+2200\\s+W", "Springville"),
                     (r"\\bWASHINGTON\\b|\\bST\\.?\\s*GEORGE\\b|1260\\s+W(EST)?\\.?\\s+RED\\s+HILLS", "St. George")]
# LandPride delivery date: PEG_DATE (promised ship/delivery date). REQUIRED_DATE equals ENTERED_DATE on every line
# (the requested/entry date) and the LOAD_BOL date is when it actually shipped; both are kept raw.
LP_DELIVERY_COL = "PEG_DATE"''')

rep('''for path in sorted(glob.glob(os.path.join(ON_ORDER_DIR, "*.xlsx")) + glob.glob(os.path.join(ON_ORDER_DIR, "*.xlsm"))):
    if not os.path.basename(path).startswith("~$"):
        parse_order_file(path)

KUBOTA = [o for o in on_order if o["Type"] == "Kubota order file"]''','''def parse_date_text(t):
    t = s(t)
    for fmt in ("%Y-%m-%d", "%m/%d/%Y", "%m/%d/%y"):
        try:
            return dt.datetime.strptime(t, fmt).date()
        except ValueError:
            pass
    return None

def ship_to_location(*texts):
    t = " ".join(s(x) for x in texts).upper()
    for rx, loc in SHIP_TO_LOCATIONS:
        if re.search(rx, t, re.I):
            return loc
    return None

def parse_csv_order_file(path):
    fname = os.path.basename(path)
    with open(path, newline="", encoding="utf-8-sig") as fh:
        rows = list(csv.reader(fh))
    if not rows:
        return
    hdr = [h.strip() for h in rows[0]]
    H = {h.upper(): i for i, h in enumerate(hdr)}
    if not all(k in H for k in ("MODEL", "ORDER_NUMBER")) or not ("SHIP_TO" in H or "CITY" in H):
        issue("Low", "On-order file not recognized", "", "", "", "%s: header %s doesn't match a known on-order format." % (fname, hdr[:8]),
              "Check the export format.", fname)
        return
    dname = LP_DELIVERY_COL if LP_DELIVERY_COL in H else ""
    info = dict(file=fname, sheet="(csv)", header_row=1, columns=hdr, delivery_col=dname, lines=0, skipped=[])
    ORDER_FILES.append(info)
    for rn, row in enumerate(rows[1:], 2):
        g = lambda k: row[H[k]].strip() if k in H and H[k] < len(row) else ""
        model = g("MODEL")
        if not model:
            if any(x.strip() for x in row):
                info["skipped"].append("R%d" % rn)
            continue
        info["lines"] += 1
        ddate = parse_date_text(g(dname)) if dname else None
        stat = g("STATUS")
        qty_t = g("QUANTITY_ORDERED")
        qty = num(float(qty_t)) if re.fullmatch(r"\\d+(\\.\\d+)?", qty_t) else 1
        bol = g("LOAD_BOL")
        mb = re.search(r"(\\d{4}-\\d{2}-\\d{2})\\s*$", bol)
        ship = parse_date_text(mb.group(1)) if mb else None
        loc = ship_to_location(g("CITY"), g("SHIP_TO")) or UNASSIGNED
        if re.search(r"cancel", stat, re.I) and not COUNT_CANCELLED_AS_ON_ORDER:
            st, counts = "Cancelled - not counted", "No"
        elif ddate and ddate < TODAY:
            st, counts = "Delivery date passed - not counted", "No"
        elif ddate:
            st, counts = "On order (delivery %s)" % ddate.strftime("%m/%d/%Y"), "Yes"
        else:
            st, counts = "On order (no delivery date)", "Yes"
        if ship and counts == "Yes" and not ddate:
            st = "On order (no delivery date; shipped %s)" % ship.strftime("%m/%d/%Y")
        known = {"TERRITORY", "MODEL", "QUANTITY_ORDERED", "STATUS", "ENTERED_DATE", "REQUIRED_DATE", "PEG_DATE", "LOAD_BOL",
                 "ORDER_NUMBER", "ITEM", "PO", "SHIP_TO", "CITY", "STATE", "DEALER"}
        other = "; ".join("%s: %s" % (h, row[i].strip()) for i, h in enumerate(hdr) if h.upper() not in known and i < len(row) and row[i].strip())
        po = g("PO")
        rec = {"Type": "LandPride order file", "Derived Status": st, "Counts as On Order": counts, "Delivery Date": ddate,
               "Delivery Date Source": dname or "(no delivery-date column)", "Location": loc, "Item Class": "Attachment",
               "Model Family": "", "Part # / Model": model, "Description": "Land Pride %s" % model + (" (config %s)" % g("CONFIG") if g("CONFIG") else ""),
               "Qty": qty, "SO Date": parse_date_text(g("ENTERED_DATE")), "SO #": g("ORDER_NUMBER"), "Order Line #": g("ITEM"),
               "Dealer PO#": po, "Order Type / Reason": "Land Pride / priority %s" % g("PRIORITY") if g("PRIORITY") else "Land Pride",
               "Order Status (raw)": stat, "Ship-To Dealer # (raw)": "%s, %s %s" % (g("SHIP_TO"), g("CITY"), g("STATE")),
               "Shipment Date (raw)": ship, "BOL # (raw)": bol, "Create Date (raw)": parse_date_text(g("ENTERED_DATE")),
               "First Date (raw)": None, "Mat Available - Group (raw)": None, "Mat Available - Line (raw)": None,
               "Other Columns (raw)": "REQUIRED_DATE: %s; DEALER (billing): %s; %s" % (g("REQUIRED_DATE"), g("DEALER"), other),
               "Source File": fname, "Source Tab": "(csv)", "Source Row": rn}
        oo(**rec)
        o = on_order[-1]
        if counts == "Yes" and po and not re.match(r"^(STOCK|\\d{1,2}/\\d{1,2}/\\d{2,4}$)", po, re.I):
            add_flag(o, "NON-STOCK PO (possible customer order): '%s'" % po)
    lp = [o for o in on_order if o["Source File"] == fname]
    grp = defaultdict(list)
    for o in lp:
        grp[(norm(o["Part # / Model"]), s(o["Dealer PO#"]))].append(o)
    rep_ = [(k, v) for k, v in grp.items() if len(v) > 1 and len({x["Qty"] for x in v}) == 1 and v[0]["Qty"] > 1]
    for (m_, po_), v in rep_:
        for o in v:
            add_flag(o, "QTY MAY REPEAT ACROSS SPLIT LINES")
    if rep_:
        issue("Low", "LandPride quantity may be repeated on split lines", "", "", "",
              "In %s, QUANTITY_ORDERED repeats on several lines of the same item/PO (%s). It may be the order total shown on each shipment line, which would overstate units. Units are counted as written."
              % (fname, "; ".join("%s PO %s: %d lines x qty %s" % (v[0]["Part # / Model"], po_, len(v), v[0]["Qty"]) for (m_, po_), v in rep_)),
              "Confirm with Land Pride / Kelly whether QUANTITY_ORDERED is per line.", fname)
    un = [o for o in lp if o["Location"] == UNASSIGNED]
    if un:
        issue("Medium", "On-order lines without a location", UNASSIGNED, "", "", "%d line(s) in %s have a ship-to that doesn't match a BEC location." % (len(un), fname),
              "Add the ship-to to SHIP_TO_LOCATIONS.", "%s rows %s" % (fname, ", ".join(str(o["Source Row"]) for o in un)))

def add_flag(o, f):
    o["Flags"] = ", ".join(x for x in (o["Flags"], f) if x)

for path in sorted(glob.glob(os.path.join(ON_ORDER_DIR, "*.xlsx")) + glob.glob(os.path.join(ON_ORDER_DIR, "*.xlsm"))
                   + glob.glob(os.path.join(ON_ORDER_DIR, "*.csv"))):
    if os.path.basename(path).startswith("~$"):
        continue
    if path.lower().endswith(".csv"):
        parse_csv_order_file(path)
    else:
        parse_order_file(path)

FILE_TYPES = ("Kubota order file", "LandPride order file")
KUBOTA = [o for o in on_order if o["Type"] in FILE_TYPES]     # all lines from on-order files (Kubota + LandPride)''')
rep('''def add_flag(o, f):
    o["Flags"] = ", ".join(x for x in (o["Flags"], f) if x)
retail = [o for o in KUBOTA if''','''retail = [o for o in KUBOTA if''')
open(p,'w').write(src); print('ok')
