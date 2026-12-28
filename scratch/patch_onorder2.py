p='/workspace/inventory/build_tracker.py'
src=open(p).read()
def rep(old,new,cnt=1):
    global src
    assert src.count(old)==cnt, (src.count(old), old[:80])
    src=src.replace(old,new)

rep('''def oo(**kw):
    base = OrderedDict([(k, None) for k in ("Record ID", "Type", "Part # / Model", "Description", "SO Date", "SO #", "Salesperson",
                                            "Customer", "For Machine / Notes", "Service Notes", "Status Notes (raw)", "Row Colour -> Key",
                                            "Derived Status", "Qty", "Location", "Source Tab", "Source Row")])
    base.update(kw)
    on_order.append(base)''','''OO_COLS = ("Record ID", "Type", "Derived Status", "Counts as On Order", "Delivery Date", "Delivery Date Source", "Location",
           "Item Class", "Model Family", "Part # / Model", "Description", "Qty", "SO Date", "SO #", "Order Line #", "Dealer PO#",
           "Order Type / Reason", "Order Status (raw)", "Ship-To Dealer # (raw)", "Salesperson", "Customer", "For Machine / Notes",
           "Service Notes", "Status Notes (raw)", "Row Colour -> Key", "Shipment Date (raw)", "Delivery Qty (raw)", "BOL # (raw)",
           "Create Date (raw)", "First Date (raw)", "Mat Available - Group (raw)", "Mat Available - Line (raw)", "Plant (raw)",
           "Bill Material (raw)", "Serial (raw)", "Other Columns (raw)", "Possible Arrival Match", "Source File", "Source Tab", "Source Row")
def oo(**kw):
    base = OrderedDict([(k, None) for k in OO_COLS])
    base["Counts as On Order"] = "Yes"
    base["Source File"] = os.path.basename(SRC)
    base.update(kw)
    on_order.append(base)''')

# legacy sources: item class
rep('''                            "Derived Status": ds, "Qty": 1, "Location": "", "Source Tab": ws_owe.title.strip(), "Source Row": row[0].row})''',
    '''                            "Derived Status": ds, "Qty": 1, "Location": "", "Item Class": "Attachment (owed with a sold wholegood)" if section.lower().startswith("wholegood") else "Attachment",
                            "Source Tab": ws_owe.title.strip(), "Source Row": row[0].row})''')
rep('''           "Derived Status": "On order: QOO = %s" % s(rec["Qty on Order (QOO)"]), "Qty": rec["Qty on Order (QOO)"], "Location": rec["Location"],''',
    '''           "Derived Status": "On order: QOO = %s" % s(rec["Qty on Order (QOO)"]), "Qty": rec["Qty on Order (QOO)"], "Location": rec["Location"],
           "Item Class": "Attachment", "Model Family": rec["Compatible Model Family"],''')

# Kubota files: after sold partition, before compatibility
rep('''# ---------------------------------------------------------------- compatibility
compat = OrderedDict()''','''# ---------------------------------------------------------------- on-order files (Kubota exports)
MACHINE_PREFIXES = ("CONSTRUCTION", "COMPACT UTILITY", "UTILITY VEHICLE", "AG EQUIPMENT", "TRACTOR", "TURF", "MOWER", "ZERO TURN")
def order_item_class(desc, model):
    pre = s(desc).split("-")[0].strip().upper()
    if re.match(r"^DCU\\d", norm(model)):
        return "Machine option (telematics modem)"
    if pre in MACHINE_PREFIXES:
        return "Machine"
    if pre == "TIRE":
        return "Machine option (tires)"
    if pre in ("ATTACHMENT", "IMPLEMENT"):
        return "Attachment"
    return "Other (%s)" % (pre.title() if pre else "no description")

ORDER_LEVEL_KEYS = ("order#", "order #", "order number", "dealer po#", "dealer po #", "order type", "order reason",
                    "ship to dealer#", "ship to dealer #", "ship-to", "ship to", "power unit order")
KNOWN_RAW = {"order#": "SO #", "order #": "SO #", "order number": "SO #", "dealer po#": "Dealer PO#", "dealer po #": "Dealer PO#",
             "order line #": "Order Line #", "model": "Part # / Model", "product description": "Description", "description": "Description",
             "order status": "Order Status (raw)", "create date": "Create Date (raw)", "first date": "First Date (raw)",
             "mat available- group": "Mat Available - Group (raw)", "mat available- line": "Mat Available - Line (raw)",
             "plant": "Plant (raw)", "order qty": "Qty", "delivery qty": "Delivery Qty (raw)", "shipment date": "Shipment Date (raw)",
             "bol no": "BOL # (raw)", "bill material": "Bill Material (raw)", "ship to dealer#": "Ship-To Dealer # (raw)",
             "ship to dealer #": "Ship-To Dealer # (raw)", "order type": None, "order reason": None, "power unit order": None}
ORDER_FILES = []

def parse_order_file(path):
    fname = os.path.basename(path)
    try:
        owb = openpyxl.load_workbook(path)
    except Exception as ex:
        issue("Medium", "On-order file could not be read", "", "", "", "%s: %s" % (fname, ex), "Re-save it as .xlsx.", fname)
        return
    for ows in owb.worksheets:
        hr, H = None, {}
        for r in range(1, min(ows.max_row, 15) + 1):
            vals = [s(c.value).lower() for c in ows[r]]
            if "model" in vals and any(v in vals for v in ("order#", "order #", "order number", "order line #")):
                hr, H = r, {v: i for i, v in enumerate(vals) if v}
                break
        if hr is None:
            if ows.max_row > 1:
                issue("Low", "On-order sheet not recognized", "", "", "", "%s / %s: no header row with 'Model' and 'Order#' found." % (fname, ows.title),
                      "Check the export format.", "%s / %s" % (fname, ows.title))
            continue
        hdr = {i: s(ows.cell(hr, i + 1).value) for i in H.values()}
        dcol, dname = None, ""
        for pat in DELIVERY_COL_PATTERNS:
            hit = [(i, n) for n, i in H.items() if re.search(pat, n) and "qty" not in n]
            if hit:
                dcol, dname = hit[0][0], hdr[hit[0][0]]
                break
        ser_col = next((i for n, i in H.items() if re.search(r"serial|\\bpin\\b|\\bvin\\b", n)), None)
        merged = {}
        for m in ows.merged_cells.ranges:
            v = ows.cell(m.min_row, m.min_col).value
            for rr in range(m.min_row, m.max_row + 1):
                for cc in range(m.min_col, m.max_col + 1):
                    merged[(rr, cc)] = v
        order_cols = [i for n, i in H.items() if n in ORDER_LEVEL_KEYS]
        c_order = next((H[k] for k in ("order#", "order #", "order number") if k in H), None)
        c_model = H.get("model"); c_desc = H.get("product description", H.get("description"))
        info = dict(file=fname, sheet=ows.title, header_row=hr, columns=[hdr[i] for i in sorted(hdr)], delivery_col=dname,
                    lines=0, skipped=[])
        ORDER_FILES.append(info)
        last = {}
        lines = []
        for row in ows.iter_rows(min_row=hr + 1):
            r = row[0].row
            v = {}
            for i in hdr:
                x = row[i].value if i < len(row) else None
                if x is None:
                    x = merged.get((r, i + 1))
                v[i] = x
            if c_order is not None and s(v.get(c_order)):
                last = {i: v[i] for i in order_cols}
            elif c_order is not None:
                for i in order_cols:
                    if v.get(i) in (None, ""):
                        v[i] = last.get(i)
            model = s(v.get(c_model))
            if not model:
                txt = " ".join(s(x) for x in v.values() if s(x))
                if txt:
                    info["skipped"].append("R%d: %s" % (r, txt[:60].replace("\\n", " ")))
                continue
            lines.append((r, v, model))
        # machine model(s) per order, for "ordered with" attachments
        order_machines = defaultdict(list)
        for r, v, model in lines:
            if order_item_class(v.get(c_desc), model) == "Machine":
                order_machines[s(v.get(c_order))].append(model)
        for r, v, model in lines:
            info["lines"] += 1
            desc = s(v.get(c_desc))
            cls = order_item_class(desc, model)
            g = lambda key: v.get(H[key]) if key in H else None
            dealer = s(g("ship to dealer#") or g("ship to dealer #") or g("ship-to") or g("ship to"))
            loc = DEALER_LOCATIONS.get(dealer) or loc_of(dealer) or UNASSIGNED
            ddate = as_date(v.get(dcol)) if dcol is not None else None
            ostat = s(g("order status"))
            qty = v.get(H["order qty"]) if "order qty" in H else None
            qty = num(qty) if isinstance(qty, (int, float)) and not isinstance(qty, bool) else 1
            ship = as_date(g("shipment date"))
            if re.search(r"cancel", ostat, re.I) and not COUNT_CANCELLED_AS_ON_ORDER:
                st, counts = "Cancelled - not counted", "No"
            elif ddate and ddate < TODAY:
                st, counts = "Delivery date passed - not counted", "No"
            elif ddate:
                st, counts = "On order (delivery %s)" % ddate.strftime("%m/%d/%Y"), "Yes"
            else:
                st, counts = "On order (no delivery date)", "Yes"
            mach_here = order_machines.get(s(v.get(c_order)), [])
            fam = fam_of_token(model) if cls == "Machine" else ""
            fits = "/".join(dict.fromkeys(fam_of_token(m) for m in mach_here)) if cls != "Machine" else ""
            rec = dict(Type="Kubota order file", **{"Derived Status": st, "Counts as On Order": counts,
                       "Delivery Date": ddate, "Delivery Date Source": dname or "(no delivery-date column)",
                       "Location": loc, "Item Class": cls, "Model Family": fam or fits,
                       "Order Type / Reason": " / ".join(x for x in (s(g("order type")), s(g("order reason"))) if x),
                       "For Machine / Notes": ("Ordered with %s" % ", ".join(dict.fromkeys(mach_here))) if (mach_here and cls != "Machine") else "",
                       "Serial (raw)": s(v.get(ser_col)) if ser_col is not None else "",
                       "Source File": fname, "Source Tab": ows.title, "Source Row": r})
            other = []
            for i, name in hdr.items():
                key = name.lower()
                val = v.get(i)
                if i == dcol or i == ser_col:
                    continue
                if key in KNOWN_RAW:
                    tgt = KNOWN_RAW[key]
                    if tgt and tgt not in rec:
                        rec[tgt] = (as_date(val) or s(val) or None) if tgt != "Qty" else qty
                elif val not in (None, ""):
                    other.append("%s: %s" % (name, s(val)))
            rec["Other Columns (raw)"] = "; ".join(other)
            rec["Qty"] = qty
            rec["Part # / Model"] = model
            rec["Description"] = desc
            if ship and not ddate and counts == "Yes":
                rec["Derived Status"] = "On order (no delivery date; shipped %s)" % ship.strftime("%m/%d/%Y")
            oo(**rec)

for path in sorted(glob.glob(os.path.join(ON_ORDER_DIR, "*.xlsx")) + glob.glob(os.path.join(ON_ORDER_DIR, "*.xlsm"))):
    if not os.path.basename(path).startswith("~$"):
        parse_order_file(path)

KUBOTA = [o for o in on_order if o["Type"] == "Kubota order file"]
# location issues
for (f, dealer), rows_ in sorted(Counter((o["Source File"], s(o["Ship-To Dealer # (raw)"])) for o in KUBOTA if o["Location"] == UNASSIGNED).items()):
    issue("Medium", "On-order lines without a location", UNASSIGNED, "", "",
          "%d line(s) in %s ship to dealer #%s. The file doesn't say which BEC location that is, so they're left Unassigned."
          % (rows_, f, dealer or "(blank)"),
          "Confirm which location dealer #%s is; then set DEALER_LOCATIONS in build_tracker.py." % (dealer or "?"), f)
shipped_nodate = [o for o in KUBOTA if "shipped" in o["Derived Status"]]
if shipped_nodate:
    issue("Low", "Shipped but no delivery date (still counted as on order)", "", "", "",
          "%d line(s) are Invoiced with a Shipment Date and BOL but no Est Delivery Date, so they count as on order per the rule. They may already have arrived (e.g. %s)."
          % (len(shipped_nodate), "; ".join("%s ship %s" % (o["Part # / Model"], s(o["Shipment Date (raw)"])) for o in shipped_nodate[:4])),
          "Check whether they've arrived.", "%s rows %s" % (shipped_nodate[0]["Source File"], ", ".join(str(o["Source Row"]) for o in shipped_nodate)))

# possible arrivals: exact ID / serial match against on-hand stock, then model + Date-In heuristic
onhand_tokens = defaultdict(list)
for rec in equipment + attachments:
    for k, val in rec.items():
        if k.startswith("_") or not isinstance(val, str):
            continue
        for t in re.findall(r"[A-Z0-9][A-Z0-9-]{4,}", val.upper()):
            onhand_tokens[t].append(rec)
for o in KUBOTA:
    ids = [("Order#", s(o["SO #"])), ("Dealer PO#", s(o["Dealer PO#"])), ("BOL", s(o["BOL # (raw)"])), ("Serial", s(o["Serial (raw)"]))]
    for label, val in ids:
        if val and norm(val) in onhand_tokens:
            e = onhand_tokens[norm(val)][0]
            o["Possible Arrival Match"] = "%s %s found on %s!R%d" % (label, val, e["Source Tab"], e["Source Row"])
            issue("Medium", "On-order line may already be on hand (ID match)", e["Location"], o["Part # / Model"], val,
                  "%s %s from %s R%d also appears on on-hand row %s!R%d." % (label, val, o["Source File"], o["Source Row"], e["Source Tab"], e["Source Row"]),
                  "If it has arrived, it shouldn't count as on order.", "%s R%d; %s!R%d" % (o["Source File"], o["Source Row"], e["Source Tab"], e["Source Row"]))
            break
arrival_hits = []
for o in KUBOTA:
    if o["Item Class"] != "Machine" or o["Possible Arrival Match"] or o["Derived Status"].startswith("Cancelled"):
        continue
    ship = as_date(o["Shipment Date (raw)"]) if isinstance(o["Shipment Date (raw)"], (dt.date, dt.datetime)) else None
    start = ship or (o["Delivery Date"] - dt.timedelta(days=14) if o["Delivery Date"] else None)
    if not start:
        continue
    cands = [e for e in equipment if norm(e["Model"]) == norm(o["Part # / Model"]) and as_date(e["Date-In"]) and
             start <= as_date(e["Date-In"]) <= start + dt.timedelta(days=30) and
             (o["Location"] == UNASSIGNED or e["Location"] == o["Location"])]
    if cands:
        o["Possible Arrival Match"] = "Same model with Date-In %s-%s: %s" % (start.strftime("%m/%d"), (start + dt.timedelta(days=30)).strftime("%m/%d"),
            "; ".join("%s %s (Date-In %s, %s!R%d)" % (e["Location"], e["Serial #"], as_date(e["Date-In"]).strftime("%m/%d"), e["Source Tab"], e["Source Row"]) for e in cands[:3])
            + (" +%d more" % (len(cands) - 3) if len(cands) > 3 else ""))
        arrival_hits.append(o)
still_counted = [o for o in arrival_hits if o["Counts as On Order"] == "Yes"]
if arrival_hits:
    issue("Low", "Shipped/delivered machine lines with matching on-hand units", "", "", "",
          "%d shipped or delivered machine line(s) have on-hand units of the same model that came in within 30 days of the ship date (see 'Possible Arrival Match' on the On Order tab). "
          "The file has no serials, so this is model + date only." % len(arrival_hits),
          "Useful for checking arrivals / the dealer # mapping.", "On Order tab")
for o in still_counted:
    issue("Medium", "Counted as on order but may have arrived", o["Location"], o["Part # / Model"], "",
          "%s R%d (%s) still counts as on order, but %s" % (o["Source File"], o["Source Row"], o["Derived Status"], o["Possible Arrival Match"][:200]),
          "Confirm whether it arrived; Kubota's file has no delivery date for it.", "%s R%d" % (o["Source File"], o["Source Row"]))

# ---------------------------------------------------------------- compatibility
compat = OrderedDict()''')
open(p,'w').write(src); print('ok')
