p='/workspace/inventory/build_tracker.py'
src=open(p).read()
def rep(old,new,cnt=1):
    global src
    assert src.count(old)==cnt, (src.count(old), old[:80])
    src=src.replace(old,new)
rep('''for i, r in enumerate(on_order, 1): r["Record ID"] = "OO-%03d" % i''','''for i, r in enumerate(on_order, 1): r["Record ID"] = "OO-%04d" % i''')
rep('''STATUS_FILL = {"Available": "E2EFDA",''','''STATUS_FILL = {"Delivery date passed - not counted": "D9D9D9", "Cancelled - not counted": "D9D9D9",
               "Available": "E2EFDA",''')
rep('''        if status_col and r.get(status_col) in STATUS_FILL:
            ws.cell(i, cols.index(status_col) + 1).fill = PatternFill("solid", fgColor=STATUS_FILL[r[status_col]])''',
'''        if status_col and r.get(status_col) in STATUS_FILL:
            ws.cell(i, cols.index(status_col) + 1).fill = PatternFill("solid", fgColor=STATUS_FILL[r[status_col]])
        elif status_col and s(r.get(status_col)).startswith("On order ("):
            ws.cell(i, cols.index(status_col) + 1).fill = PatternFill("solid", fgColor="DDEBF7")''')

rep('''oc = Counter((o["Type"], o["Derived Status"]) for o in on_order)
data = [[t, st, n] for (t, st), n in sorted(oc.items())] + [["TOTAL", "", len(on_order)]]
sum_table("4. On order / owed", ["Type", "Status", "Lines"], data,''','''def kb_bucket(o):
    d = o["Derived Status"]
    if d.startswith("On order (delivery"): return "On order - has delivery date (today or later)"
    if d.startswith("On order"): return "On order - no delivery date"
    return d
for f in ORDER_FILES:
    L_ = [o for o in KUBOTA if o["Source File"] == f["file"] and o["Source Tab"] == f["sheet"]]
    b = Counter(kb_bucket(o) for o in L_); bu = Counter()
    for o in L_:
        bu[kb_bucket(o)] += o["Qty"] or 0
    order_ = ["On order - has delivery date (today or later)", "On order - no delivery date", "Delivery date passed - not counted", "Cancelled - not counted"]
    data = [[k, b[k], num(bu[k]), "Yes" if k.startswith("On order") else "No"] for k in order_ if b[k]]
    data.append(["TOTAL", len(L_), num(sum(bu.values())), ""])
    sum_table("4a. Kubota on-order file: %s (sheet '%s')" % (f["file"], f["sheet"]), ["Line status", "Lines", "Units (Order Qty)", "Counts as on order?"], data,
              "Delivery date = the '%s' column. Lines whose delivery date is before %s are not counted; a date of today or later, or no date, counts. Cancelled lines are not counted."
              % (f["delivery_col"] or "(none found)", TODAY.strftime("%m/%d/%Y")))
KC = [o for o in KUBOTA if o["Counts as On Order"] == "Yes"]
classes = ["Machine", "Attachment", "Machine option (telematics modem)", "Machine option (tires)"]
classes += sorted({o["Item Class"] for o in KC} - set(classes))
data = []
for L in LOCS + [UNASSIGNED, "TOTAL"]:
    R = [o for o in KC if L == "TOTAL" or o["Location"] == L]
    data.append([L] + [num(sum(o["Qty"] or 0 for o in R if o["Item Class"] == c)) for c in classes] + [len(R)])
sum_table("4b. Counted on-order units by location (Kubota files)", ["Location"] + ["%s units" % c for c in classes] + ["Lines"], data,
          "Location comes from the ship-to dealer #. The mapping isn't in the file, so lines stay Unassigned until DEALER_LOCATIONS is set in build_tracker.py.")
mc = Counter(); mf = {}
for o in KC:
    if o["Item Class"] == "Machine":
        mc[o["Part # / Model"]] += o["Qty"] or 0; mf[o["Part # / Model"]] = o["Model Family"]
fc = Counter()
for o in KC:
    if o["Item Class"] == "Machine":
        fc[o["Model Family"]] += o["Qty"] or 0
data = [[f_, category(f_), num(n)] for f_, n in fc.most_common()] + [["TOTAL", "", num(sum(fc.values()))]]
sum_table("4c. Machines on order by model family (counted)", ["Model Family", "Category", "Units"], data)
ac = Counter(); ad = {}
for o in KC:
    if o["Item Class"] == "Attachment":
        ac[o["Part # / Model"]] += o["Qty"] or 0; ad[o["Part # / Model"]] = o["Description"]
data = [[p_, ad[p_][:70], num(n)] for p_, n in ac.most_common(15)]
sum_table("4d. Top attachments on order (counted, top 15)", ["Part #", "Description", "Units"], data)
oc = Counter((o["Type"], o["Derived Status"]) for o in on_order if o["Type"] != "Kubota order file")
data = [[t, st, n] for (t, st), n in sorted(oc.items())] + [["TOTAL", "", sum(oc.values())]]
sum_table("4e. Other on order / owed (from the Google Sheet)", ["Type", "Status", "Lines"], data,''')
rep('''write_table(out.create_sheet("On Order"), on_order, freeze_col=4)''','''write_table(out.create_sheet("On Order"), on_order, status_col="Derived Status", freeze_col=4)''')
rep('''             "Generic Tractor Attachments Here (fit not specified)", "Reason(s)", "Sold Sheet Entry"}''',
'''             "Generic Tractor Attachments Here (fit not specified)", "Reason(s)", "Sold Sheet Entry", "Possible Arrival Match",
             "Other Columns (raw)", "Compatible Attachments On Order (incoming: part x qty, this location / unassigned)", "Models On Order"}''')
rep('''    "QOO on the loose-attachment tabs = Quantity on Order.''','''    "On-order files: every .xlsx in %s is read (Kubota order exports). Order-level fields (Order#, PO, ship-to...) are filled down from merged cells. Delivery Date = 'Est Delivery Date'; other dates are kept raw. Lines with a delivery date before the run date are shown as 'Delivery date passed - not counted'; no date = still on order; cancelled = not counted. Machines/attachments are classified from the Product Description prefix (CONSTRUCTION / COMPACT UTILITY / UTILITY VEHICLE / AG EQUIPMENT = machine; ATTACHMENT / IMPLEMENT = attachment; TIRE and DCU telematics modems = machine options)." % ON_ORDER_DIR,
    "QOO on the loose-attachment tabs = Quantity on Order.''')
rep('''print("sold-still-listed", len(sold_listed),''','''print("on-order files", [(f["file"], f["sheet"], f["lines"], f["delivery_col"]) for f in ORDER_FILES])
print("kubota status", Counter(kb_bucket(o) for o in KUBOTA))
print("sold-still-listed", len(sold_listed),''')
open(p,'w').write(src); print('ok')
