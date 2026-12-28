p='/workspace/inventory/build_tracker.py'
src=open(p).read()
def rep(old,new,cnt=1):
    global src
    assert src.count(old)==cnt, (src.count(old), old[:90])
    src=src.replace(old,new)

# parser tweaks: blank notes/serial, LOT#-based repeat grouping (issue raised after the arrival check)
rep('''"Qty": qty, "SO Date": parse_date_text(g("ENTERED_DATE")),''','''"Qty": qty, "For Machine / Notes": "", "Serial (raw)": "", "SO Date": parse_date_text(g("ENTERED_DATE")),''')
rep('''"REQUIRED_DATE: %s; DEALER (billing): %s; %s" % (g("REQUIRED_DATE"), g("DEALER"), other),''',
    '''"REQUIRED_DATE: %s; DEALER (billing): %s; %s" % (g("REQUIRED_DATE"), g("DEALER"), other), "_lot": g("LOT#"),''')
rep('''        grp[(norm(o["Part # / Model"]), s(o["Dealer PO#"]))].append(o)
    rep_ = [(k, v) for k, v in grp.items() if len(v) > 1 and len({x["Qty"] for x in v}) == 1 and v[0]["Qty"] > 1]
    for (m_, po_), v in rep_:
        for o in v:
            add_flag(o, "QTY MAY REPEAT ACROSS SPLIT LINES")
    if rep_:
        issue("Low", "LandPride quantity may be repeated on split lines", "", "", "",
              "In %s, QUANTITY_ORDERED repeats on several lines of the same item/PO (%s). It may be the order total shown on each shipment line, which would overstate units. Units are counted as written."
              % (fname, "; ".join("%s PO %s: %d lines x qty %s" % (v[0]["Part # / Model"], po_, len(v), v[0]["Qty"]) for (m_, po_), v in rep_)),
              "Confirm with Land Pride / Kelly whether QUANTITY_ORDERED is per line.", fname)''',
'''        grp[(norm(o["Part # / Model"]), o.get("_lot") or s(o["Dealer PO#"]))].append(o)
    rep_ = [v for k, v in grp.items() if len(v) > 1 and len({x["Qty"] for x in v}) == 1 and v[0]["Qty"] > 1]
    for v in rep_:
        for o in v:
            add_flag(o, "QTY MAY REPEAT ACROSS SPLIT LINES")
    LP_REPEAT.extend((fname, v) for v in rep_)''')
rep('''def parse_csv_order_file(path):''','''LP_REPEAT = []
def parse_csv_order_file(path):''')
# _lot must not be written as a column: pop it after parsing
rep('''FILE_TYPES = ("Kubota order file", "LandPride order file")''','''for o in on_order:
    o["_lot"] = o.pop("_lot", None)
FILE_TYPES = ("Kubota order file", "LandPride order file")''')
# location issue loop only for Kubota (LandPride has its own ship-to message)
rep('''for o in KUBOTA if o["Location"] == UNASSIGNED).items()):''','''for o in KUBOTA if o["Location"] == UNASSIGNED and o["Type"] == "Kubota order file").items()):''')

# LandPride arrival check (attachments) after the machine heuristic
rep('''
# ---------------------------------------------------------------- compatibility
compat = OrderedDict()''','''
# LandPride (attachments, no serials): INVOICED lines with a BOL = shipped. Look for loose units of the same part at the
# ship-to location whose first inventory tick is on/after the BOL ship date (i.e. new since it shipped). Each unit used once.
def first_tick(a):
    return min((d for d, t in a["_ticks"] if t), default=None)
loc_complete = {}
for a in attachments:
    lt = loose_latest.get(s(a["Source Tab"]).strip())
    if lt and (a["Location"] not in loc_complete or lt > loc_complete[a["Location"]]):
        loc_complete[a["Location"]] = lt
used_att = defaultdict(float)
LP_ARR = defaultdict(list)
lp_ship = [o for o in KUBOTA if o["Type"] == "LandPride order file" and not o["Possible Arrival Match"]
           and s(o["Order Status (raw)"]).upper().startswith("INVOICED") and as_date(o["Shipment Date (raw)"])]
lp_ship.sort(key=lambda o: (as_date(o["Shipment Date (raw)"]), o["Source Row"]))
for o in lp_ship:
    ship, pb, loc = as_date(o["Shipment Date (raw)"]), part_base(o["Part # / Model"]), o["Location"]
    need = o["Qty"] or 1
    same = [a for a in attachments if a["_pb"] == pb and a["Location"] == loc and a["Qty Counted"]]
    new = sorted([a for a in same if first_tick(a) and first_tick(a) >= ship and used_att[id(a)] < a["Qty Counted"]],
                 key=lambda a: (first_tick(a), a["Source Row"]))
    got, rows_ = 0, []
    for a in new:
        if got >= need:
            break
        take = min(a["Qty Counted"] - used_att[id(a)], need - got)
        used_att[id(a)] += take; got += take
        rows_.append("%s!R%d (first ticked %s)" % (a["Source Tab"].strip(), a["Source Row"], first_tick(a).strftime("%m/%d")))
    lc = loc_complete.get(loc)
    dd = o["Delivery Date"]
    if got >= need:
        kind = "found"
        o["Possible Arrival Match"] = "Likely arrived: %s of %s unit(s) of %s at %s are new since the %s ship date: %s. Part + date match only (no serials in the file)." % (
            num(got), num(need), pb, loc, ship.strftime("%m/%d"), "; ".join(rows_))
    elif got:
        kind = "partial"
        o["Possible Arrival Match"] = "Partly found: %s of %s unit(s) of %s at %s are new since the %s ship date: %s." % (num(got), num(need), pb, loc, ship.strftime("%m/%d"), "; ".join(rows_))
    elif not lc or lc < ship:
        kind = "unverifiable"
        o["Possible Arrival Match"] = "Can't verify: the last complete %s loose-attachment count (%s) is before the %s ship date.%s" % (
            loc, lc.strftime("%m/%d") if lc else "none", ship.strftime("%m/%d"),
            " Same part on hand there: %s." % ", ".join("%s!R%d" % (a["Source Tab"].strip(), a["Source Row"]) for a in same) if same else "")
    elif dd and lc < dd:
        kind = "not yet counted"
        o["Possible Arrival Match"] = "Not found yet: delivery date %s is after the last complete %s count (%s), so it may not have been counted yet.%s" % (
            dd.strftime("%m/%d"), loc, lc.strftime("%m/%d"),
            " Same part on hand but ticked before the ship date (older stock): %s." % ", ".join("%s!R%d" % (a["Source Tab"].strip(), a["Source Row"]) for a in same) if same else "")
    else:
        kind = "not found"
        o["Possible Arrival Match"] = "Delivered per file but not found as new stock at %s (last complete count %s).%s" % (
            loc, lc.strftime("%m/%d"),
            " Same part on hand but ticked before the %s ship date (older stock): %s." % (ship.strftime("%m/%d"), ", ".join("%s!R%d" % (a["Source Tab"].strip(), a["Source Row"]) for a in same)) if same else " No unit of this part on hand there.")
        add_flag(o, "DELIVERED PER FILE, NOT FOUND ON HAND")
    LP_ARR[kind].append(o)
if lp_ship:
    fn = lp_ship[0]["Source File"]
    issue("Low", "LandPride shipped lines checked against on-hand stock", "", "", "",
          "%d INVOICED line(s) with a BOL checked: %s. Match = same part at the ship-to location, first ticked on/after the BOL ship date (part + date only)."
          % (len(lp_ship), "; ".join("%s %d line(s) / %s unit(s)" % (k, len(v), num(sum(o["Qty"] or 0 for o in v))) for k, v in LP_ARR.items())),
          "See 'Possible Arrival Match' on the On Order tab.", "%s rows %s" % (fn, ", ".join(str(o["Source Row"]) for o in lp_ship)))
    for o in LP_ARR["not found"]:
        issue("Medium", "Delivered per on-order file but not found on hand", o["Location"], o["Part # / Model"], "",
              "%s R%d: %s x%s, BOL %s, delivery date %s. %s" % (o["Source File"], o["Source Row"], o["Part # / Model"], num(o["Qty"]), o["BOL # (raw)"],
                                                               o["Delivery Date"].strftime("%m/%d/%Y") if o["Delivery Date"] else "none", o["Possible Arrival Match"]),
              "Check whether it arrived and was added to the loose-attachment tab.", "%s R%d" % (o["Source File"], o["Source Row"]))
for fname, v in LP_REPEAT:
    pass
if LP_REPEAT:
    fname = LP_REPEAT[0][0]
    def _ev(v):
        found = [o for o in v if s(o["Possible Arrival Match"]).startswith("Likely arrived")]
        return "%s lot %s: %d lines x qty %s%s" % (v[0]["Part # / Model"], v[0].get("_lot") or "?", len(v), num(v[0]["Qty"]),
               (" (arrival check found %s new unit(s) for %d of these line(s))" % (num(sum(o["Qty"] for o in found)), len(found))) if found else "")
    issue("Low", "LandPride quantity may be repeated on split lines", "", "", "",
          "In %s, QUANTITY_ORDERED repeats on several lines of the same item/lot: %s. It could be the order total repeated on each line, which would overstate units. Units are counted as written (per line); where the arrival check found new units at the ship-to location, the counts fit a per-line reading."
          % (fname, "; ".join(_ev(v) for f_, v in LP_REPEAT)),
          "Confirm with Land Pride / Kelly whether QUANTITY_ORDERED is per line.", fname)

# ---------------------------------------------------------------- compatibility
compat = OrderedDict()''')

# fit for LandPride lines (and Kubota attachments with no family) from the compat map
rep('''
# incoming (counted on-order) quantities, kept separate from on-hand stock''','''
compat_by_pb = defaultdict(list)
for c in compat.values():
    compat_by_pb[c["pb"]].append(c)
def known_fit(pb):
    """Groups that list this part, excluding generic tractor groups whose fit isn't specified for this part #."""
    cs = compat_by_pb.get(pb, [])
    real = [c for c in cs if not (re.search(r"tractor", c["fam"], re.I) and generic_tractor_fit(pb, "") == "unspecified")]
    return sorted({c["fam"] for c in real}), sorted({c["fam"] for c in cs if c not in real})
for o in KUBOTA:
    if o["Item Class"] != "Attachment" or (o["Type"] == "Kubota order file" and o["Model Family"]):
        continue
    real, gen = known_fit(part_base(o["Part # / Model"]))
    if real:
        o["Model Family"] = " ; ".join(real)
        note = "Fit per compat map: %s" % " ; ".join(real)
    elif gen:
        o["Model Family"] = "fit not specified"
        note = "Fit not specified (the sheet lists it only under the generic '%s' group)" % " ; ".join(gen)
    else:
        o["Model Family"] = "fit not specified"
        note = "Fit not specified (part not in the compat map)"
    o["For Machine / Notes"] = ", ".join(x for x in (o["For Machine / Notes"], note) if x)

# incoming (counted on-order) quantities, kept separate from on-hand stock''')

# fit-not-specified rows in Compat Detail (per location) -> compact tab picks them up
rep('''
compact_rows = []
for loc in LOCS + [INC_LOC]:''','''
NOFIT = "(fit not specified)"
inc_desc = {}
for o in KUBOTA:
    inc_desc.setdefault(part_base(o["Part # / Model"]), o["Description"])
for loc in LOCS + [INC_LOC]:
    inc_key = UNASSIGNED if loc == INC_LOC else loc
    for pb in sorted(pb for pb in incoming_att if incoming_att[pb].get(inc_key) and not known_fit(pb)[0]
                     and not any(r["Compatible Part #"] == pb and r["Location"] == loc for r in compat_rows)):
        _, gen = known_fit(pb)
        compat_rows.append(OrderedDict([("Location", loc), ("Machine Family", NOFIT), ("Models On Hand", ""), ("Machines On Hand", 0),
            ("Machines Available", 0), ("Machines On Order (incoming)", 0), ("Models On Order", ""),
            ("Compatible Part #", pb), ("Part Variants Seen", ", ".join(sorted(variants_seen.get(pb, set())))),
            ("Description", inc_desc.get(pb, "") or PART_DESC.get(pb, "")), ("Attachment Group(s)", " ; ".join(gen)),
            ("Avail Qty @ This Location", None), ("Avail @ Sandy", None), ("Avail @ Springville", None), ("Avail @ St. George", None),
            ("Avail @ Other Locations", None), ("Counted @ This Location (incl. sold/mounted)", None),
            ("On Order @ This Location (incoming)", inc_here(pb, loc) if loc != INC_LOC else None),
            ("On Order - Unassigned (incoming)", num(incoming_att[pb].get(UNASSIGNED, 0))),
            ("On Order - All (incoming)", num(sum(incoming_att[pb].values()))),
            ("Compat Source", "On-order file only"),
            ("Fit Note", "Incoming attachment, fit not specified" + (" (generic tractor group only)" if gen else " (not in compat map)")),
            ("Compat Evidence (rows)", "; ".join("%s R%d" % (o["Source File"], o["Source Row"]) for o in KUBOTA
                                                 if part_base(o["Part # / Model"]) == pb and o["Counts as On Order"] == "Yes" and o["Location"] == inc_key)[:200])]))

compact_rows = []
for loc in LOCS + [INC_LOC]:''')
rep('''            ("Location", loc), ("Machine Family", fam), ("Category", category(fam)),''','''            ("Location", loc), ("Machine Family", fam), ("Category", "Incoming attachments - fit unknown" if fam == NOFIT else category(fam)),''')

# summary retitles
rep('''    sum_table("4a. Kubota on-order file: %s (sheet '%s')" % (f["file"], f["sheet"]), ["Line status", "Lines", "Units (Order Qty)", "Counts as on order?"], data,
              "Delivery date = the '%s' column. Lines whose delivery date is before %s are not counted; a date of today or later, or no date, counts. Cancelled lines are not counted."
              % (f["delivery_col"] or "(none found)", TODAY.strftime("%m/%d/%Y")))''','''    lp_ = f["sheet"] == "(csv)"
    sum_table("4a. %s on-order file: %s%s" % ("LandPride" if lp_ else "Kubota", f["file"], "" if lp_ else " (sheet '%s')" % f["sheet"]),
              ["Line status", "Lines", "Units (%s)" % ("QUANTITY_ORDERED" if lp_ else "Order Qty"), "Counts as on order?"], data,
              "Delivery date = the '%s' column. Lines whose delivery date is before %s are not counted; a date of today or later, or no date, counts. Cancelled lines are not counted.%s"
              % (f["delivery_col"] or "(none found)", TODAY.strftime("%m/%d/%Y"),
                 " PEG_DATE = promised ship/delivery date; REQUIRED_DATE equals ENTERED_DATE on every line (request/entry date) and the LOAD_BOL date is the actual ship date, so both are kept raw. Location = ship-to city/address (DEALER is the billing dealer). All items are Land Pride implements (attachments)." if lp_ else ""))''')
rep('''for L in LOCS + [UNASSIGNED, "TOTAL"]:
    R = [o for o in KC if L == "TOTAL" or o["Location"] == L]''','''for L in LOCS + ([UNASSIGNED] if any(o["Location"] == UNASSIGNED for o in KC) else []) + ["TOTAL"]:
    R = [o for o in KC if L == "TOTAL" or o["Location"] == L]''')
rep('''sum_table("4b. Counted on-order units by location (Kubota files)", ["Location"] + ["%s units" % c for c in classes] + ["Lines"], data,
          "Location comes from the ship-to dealer # (%s). Any other dealer # shows as Unassigned. Retail (customer-sold) orders and possible early arrivals are counted but flagged on the On Order tab."
          % ", ".join("%s = %s" % kv for kv in sorted(DEALER_LOCATIONS.items())))''','''data_lp = []
for L in LOCS + ["TOTAL"]:
    R = [o for o in KC if (L == "TOTAL" or o["Location"] == L) and o["Type"] == "LandPride order file"]
    data_lp.append([L + " (of which LandPride)", "", num(sum(o["Qty"] or 0 for o in R))] + [""] * (len(classes) - 2) + [len(R)])
sum_table("4b. Counted on-order units by location (all on-order files: Kubota + LandPride)", ["Location"] + ["%s units" % c for c in classes] + ["Lines"], data + data_lp,
          "Kubota location = ship-to dealer # (%s); LandPride location = ship-to city/address. Retail (customer-sold) orders, non-stock POs and possible early arrivals are counted but flagged on the On Order tab."
          % ", ".join("%s = %s" % kv for kv in sorted(DEALER_LOCATIONS.items())))''')
rep('''oc = Counter((o["Type"], o["Derived Status"]) for o in on_order if o["Type"] != "Kubota order file")''','''oc = Counter((o["Type"], o["Derived Status"]) for o in on_order if o["Type"] not in FILE_TYPES)''')
rep('''    "On-order files: every .xlsx in %s is read (Kubota order exports).''','''    "On-order files: every .xlsx and .csv in %s is read (Kubota order exports; LandPride CSV recognised by its MODEL / ORDER_NUMBER / SHIP_TO columns, location from the ship-to city, delivery date = PEG_DATE).''')
rep('''print("kubota status", Counter(kb_bucket(o) for o in KUBOTA))''','''print("file-line status", Counter((o["Type"], kb_bucket(o)) for o in KUBOTA))''')
open(p,'w').write(src); print('ok')
