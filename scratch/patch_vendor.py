p='/workspace/inventory/build_tracker.py'
src=open(p).read()
def rep(old,new,cnt=1):
    global src
    assert src.count(old)==cnt, (src.count(old), old[:90])
    src=src.replace(old,new)

rep('''OO_COLS = ("Record ID", "Type",''','''OO_COLS = ("Record ID", "Vendor", "Type",''')
# vendor signatures (column-based, not file name)
rep('''ORDER_FILES = []
''','''ORDER_FILES = []
# Vendor detection by column signature (not file name), so future batches get labelled too.
VENDOR_SIGNATURES = [
    ("Kubota", "xlsx", {"order#", "dealer po#", "ship to dealer#", "power unit order", "bill material", "order line #", "product description",
                        "mat available- group", "mat available- line", "plant", "est delivery date", "bol no."}, 4),
    ("LandPride", "csv", {"TERRITORY", "MODEL", "CONFIG", "QUANTITY_ORDERED", "PEG_DATE", "LOAD_BOL", "SHIP_INST", "ORDER_NUMBER",
                          "WAREHOUSE", "SHIP_TO", "LOT#"}, 5),
]
def detect_vendor(kind, headers):
    hs = {s(h).strip().lower() if kind == "xlsx" else s(h).strip().upper() for h in headers}
    for vendor, k, sig, need in VENDOR_SIGNATURES:
        if k == kind and len(hs & sig) >= need:
            return vendor
    return "Unknown vendor (%s)" % kind
''')
rep('''        info = dict(file=fname, sheet=ows.title, header_row=hr, columns=[hdr[i] for i in sorted(hdr)], delivery_col=dname,
                    lines=0, skipped=[])''','''        vendor = detect_vendor("xlsx", H.keys())
        info = dict(file=fname, sheet=ows.title, header_row=hr, columns=[hdr[i] for i in sorted(hdr)], delivery_col=dname,
                    lines=0, skipped=[], vendor=vendor)
        if not vendor.startswith("Kubota"):
            issue("Low", "On-order file vendor not recognized", "", "", "", "%s / %s: columns don't match a known vendor export; read with the Kubota layout rules." % (fname, ows.title),
                  "Tell me which vendor this is so its format can be added.", "%s / %s" % (fname, ows.title))''')
rep('''            rec = dict(Type="Kubota order file", **{"Derived Status": st,''','''            rec = dict(Type="%s order file" % vendor, Vendor=vendor, **{"Derived Status": st,''')
rep('''    info = dict(file=fname, sheet="(csv)", header_row=1, columns=hdr, delivery_col=dname, lines=0, skipped=[])''',
    '''    vendor = detect_vendor("csv", hdr)
    info = dict(file=fname, sheet="(csv)", header_row=1, columns=hdr, delivery_col=dname, lines=0, skipped=[], vendor=vendor)
    if vendor != "LandPride":
        issue("Low", "On-order file vendor not recognized", "", "", "", "%s: columns look like an order export but don't match a known vendor; read with the LandPride layout rules." % fname,
              "Tell me which vendor this is so its format can be added.", fname)''')
rep('''        rec = {"Type": "LandPride order file", "Derived Status": st,''','''        rec = {"Type": "%s order file" % vendor, "Vendor": vendor, "Derived Status": st,''')
rep('''FILE_TYPES = ("Kubota order file", "LandPride order file")
KUBOTA = [o for o in on_order if o["Type"] in FILE_TYPES]''','''def is_file_line(o):
    return s(o["Type"]).endswith(" order file")
KUBOTA = [o for o in on_order if is_file_line(o)]''')
rep('''for o in on_order if o["Type"] not in FILE_TYPES)''','''for o in on_order if not is_file_line(o))''')
# internal-source vendor labels + sort, just before IDs
rep('''for i, r in enumerate(on_order, 1): r["Record ID"] = "OO-%04d" % i''','''def internal_vendor(o):
    t, tab = s(o["Type"]), s(o["Source Tab"]).lower()
    if t.startswith("Quantity on Order"): return "QOO (inventory sheet)"
    if t.startswith("Transfer request") or "transfer request" in tab: return "BEC Transfer Request"
    if "order request" in t.lower() or "order request" in tab: return "BEC Order Request"
    if "we owe" in tab: return "BEC We Owe"
    if t.startswith("Noted on equipment row"): return "BEC Equipment Note"
    return "BEC (Google Sheet)"
for o in on_order:
    if not o["Vendor"]:
        o["Vendor"] = internal_vendor(o)
VENDOR_ORDER = ["Kubota", "LandPride"]
def vendor_rank(v):
    return (VENDOR_ORDER.index(v), v) if v in VENDOR_ORDER else (len(VENDOR_ORDER) + (0 if not v.startswith("Unknown") else -0.5), v)
LOC_ORDER = LOCS + [UNASSIGNED]
on_order.sort(key=lambda o: (vendor_rank(o["Vendor"]), LOC_ORDER.index(o["Location"]) if o["Location"] in LOC_ORDER else len(LOC_ORDER),
                             o["Delivery Date"] is None, as_date(o["Delivery Date"]) or dt.date.max, s(o["Source File"]), s(o["Source Tab"]), o["Source Row"] or 0))
for i, r in enumerate(on_order, 1): r["Record ID"] = "OO-%04d" % i''')

# vendor-aware incoming quantities for compat tabs
rep('''        incoming_att[part_base(o["Part # / Model"])][o["Location"]] += o["Qty"] or 0''','''        incoming_att[part_base(o["Part # / Model"])][o["Location"]] += o["Qty"] or 0
        incoming_att_v[part_base(o["Part # / Model"])][o["Location"]][o["Vendor"]] += o["Qty"] or 0''')
rep('''INC_LOC = "Unassigned (on order)"''','''INC_LOC = "Unassigned (on order)"
def vend_label(cnt):
    """Counter(vendor -> qty) -> 'LandPride' or 'Kubota 2 + LandPride 1'."""
    cnt = {v: q for v, q in cnt.items() if q}
    if len(cnt) <= 1:
        return next(iter(cnt), "")
    return " + ".join("%s %s" % (v, num(q)) for v, q in sorted(cnt.items(), key=lambda kv: vendor_rank(kv[0])))
def inc_vendors(pb, loc=None):
    d = incoming_att_v.get(pb, {})
    if loc is not None:
        return vend_label(d.get(UNASSIGNED if loc == INC_LOC else loc, Counter()))
    tot = Counter()
    for c_ in d.values():
        tot.update(c_)
    return vend_label(tot)''')
rep('''incoming_att = defaultdict(lambda: defaultdict(float))''','''incoming_att = defaultdict(lambda: defaultdict(float))
incoming_att_v = defaultdict(lambda: defaultdict(Counter))''')
rep('''        inc_models = Counter()
        for o in inc:
            inc_models[o["Part # / Model"]] += o["Qty"] or 0''','''        inc_models = Counter(); inc_mv = defaultdict(Counter)
        for o in inc:
            inc_models[o["Part # / Model"]] += o["Qty"] or 0
            inc_mv[o["Part # / Model"]][o["Vendor"]] += o["Qty"] or 0''')
rep('''("Models On Order", ", ".join("%s x%s" % (m, num(q)) for m, q in inc_models.most_common()))])''',
    '''("Models On Order", ", ".join("%s x%s (%s)" % (m, num(q), vend_label(inc_mv[m])) for m, q in inc_models.most_common()))])''')
rep('''                      ("On Order @ This Location (incoming)", inc_here(c["pb"], loc) if loc != INC_LOC else None),
                      ("On Order - Unassigned (incoming)", num(incoming_att[c["pb"]].get(UNASSIGNED, 0))),
                      ("On Order - All (incoming)", inc_tot),''','''                      ("On Order @ This Location (incoming)", inc_here(c["pb"], loc) if loc != INC_LOC else None),
                      ("On Order Vendor @ This Location", inc_vendors(c["pb"], loc) if loc != INC_LOC else None),
                      ("On Order - Unassigned (incoming)", num(incoming_att[c["pb"]].get(UNASSIGNED, 0))),
                      ("On Order - All (incoming)", inc_tot), ("On Order Vendor - All", inc_vendors(c["pb"])),''')
rep('''                      ("Counted @ This Location (incl. sold/mounted)", None), ("On Order @ This Location (incoming)", None),
                      ("On Order - Unassigned (incoming)", None), ("On Order - All (incoming)", None),''','''                      ("Counted @ This Location (incl. sold/mounted)", None), ("On Order @ This Location (incoming)", None),
                      ("On Order Vendor @ This Location", None),
                      ("On Order - Unassigned (incoming)", None), ("On Order - All (incoming)", None), ("On Order Vendor - All", None),''')
rep('''            ("On Order @ This Location (incoming)", inc_here(pb, loc) if loc != INC_LOC else None),
            ("On Order - Unassigned (incoming)", num(incoming_att[pb].get(UNASSIGNED, 0))),
            ("On Order - All (incoming)", num(sum(incoming_att[pb].values()))),''','''            ("On Order @ This Location (incoming)", inc_here(pb, loc) if loc != INC_LOC else None),
            ("On Order Vendor @ This Location", inc_vendors(pb, loc) if loc != INC_LOC else None),
            ("On Order - Unassigned (incoming)", num(incoming_att[pb].get(UNASSIGNED, 0))),
            ("On Order - All (incoming)", num(sum(incoming_att[pb].values()))), ("On Order Vendor - All", inc_vendors(pb)),''')
rep('''             ", ".join("%s x%s%s" % (r["Compatible Part #"], r["On Order @ This Location (incoming)"] or r["On Order - Unassigned (incoming)"],
                                     "" if r["On Order @ This Location (incoming)"] else " (unassigned)")''','''             ", ".join("%s x%s (%s%s)" % (r["Compatible Part #"], r["On Order @ This Location (incoming)"] or r["On Order - Unassigned (incoming)"],
                                         r["On Order Vendor @ This Location"] if r["On Order @ This Location (incoming)"] else inc_vendors(r["Compatible Part #"], INC_LOC),
                                         "" if r["On Order @ This Location (incoming)"] else ", unassigned")''')
rep('''        ("On Order (incoming, all)", num(sum(incoming_att[c["pb"]].values()))),''','''        ("On Order (incoming, all)", num(sum(incoming_att[c["pb"]].values()))), ("On Order Vendor", inc_vendors(c["pb"])),''')

# Summary: Vendor x Location table, inserted before 4b2
rep('''data = []
for L in LOCS + ([UNASSIGNED] if any(o["Location"] == UNASSIGNED for o in KC) else []):
    mcl = Counter()''','''data = []
vl = defaultdict(list)
for o in on_order:
    vl[(o["Vendor"], o["Location"] or "(no location)")].append(o)
def _vrow(label, loc, R, internal):
    cnt = [o for o in R if o["Counts as On Order"] == "Yes"]
    if internal:
        return [label, loc, None, None, None, None, None, None, len(R), "Google Sheet list: shown on On Order, not added to incoming counts"]
    u = lambda cls: num(sum(o["Qty"] or 0 for o in cnt if o["Item Class"] == cls))
    other = num(sum(o["Qty"] or 0 for o in cnt if o["Item Class"] not in ("Machine", "Attachment")))
    return [label, loc, u("Machine"), u("Attachment"), other, len(cnt),
            sum(1 for o in R if o["Derived Status"].startswith("Delivery date passed")),
            sum(1 for o in R if o["Derived Status"].startswith("Cancelled")), len(R), ""]
vendors_ = sorted({v for v, _ in vl}, key=vendor_rank)
for v in vendors_:
    internal = not any(is_file_line(o) for (vv, _), R in vl.items() if vv == v for o in R)
    locs_ = sorted({L for vv, L in vl if vv == v}, key=lambda L: LOC_ORDER.index(L) if L in LOC_ORDER else 99)
    for i_, L in enumerate(locs_):
        data.append(_vrow(v if i_ == 0 else "", L, vl[(v, L)], internal))
    if len(locs_) > 1:
        data.append(_vrow("", "%s total" % v, [o for (vv, _), R in vl.items() if vv == v for o in R], internal))
data.append(_vrow("TOTAL (vendor files)", "", KUBOTA, False))
sum_table("4b1. On order by Vendor x Location", ["Vendor", "Location", "Machine units (counted)", "Attachment units (counted)",
          "Machine option / other units (counted)", "Lines counted", "Lines not counted - delivery date passed", "Lines not counted - cancelled",
          "Total lines", "Note"], data,
          "Vendor comes from each file's column signature, not its name (Kubota export / LandPride CSV), so new batches are labelled automatically. "
          "BEC We Owe / Transfer Request / Order Request / QOO / Equipment Note rows come from the Google Sheet and are listed only (same as before).")

data = []
for L in LOCS + ([UNASSIGNED] if any(o["Location"] == UNASSIGNED for o in KC) else []):
    mcl = Counter()''')
rep('''    "On-order files: every .xlsx and .csv in %s is read''','''    "On-order Vendor column: detected from each file's column signature (VENDOR_SIGNATURES), not the file name; Google Sheet rows are labelled by source (BEC We Owe, BEC Transfer Request, BEC Order Request, QOO (inventory sheet), BEC Equipment Note). The On Order tab is sorted by Vendor, then Location, then Delivery Date (blank dates last).",
    "On-order files: every .xlsx and .csv in %s is read''')
open(p,'w').write(src); print('ok')
