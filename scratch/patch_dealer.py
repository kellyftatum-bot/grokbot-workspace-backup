p='/workspace/inventory/build_tracker.py'
src=open(p).read()
def rep(old,new,cnt=1):
    global src
    assert src.count(old)==cnt, (src.count(old), old[:80])
    src=src.replace(old,new)
rep('''# Ship-to dealer # -> location. The Kubota export only shows dealer numbers (57205 / 57210 / 57215), not
# location names, so lines stay "Unassigned" until Kelly confirms the mapping, e.g.
#   DEALER_LOCATIONS = {"57205": "Sandy", "57210": "Springville", "57215": "St. George"}
DEALER_LOCATIONS = {}''','''# Ship-to dealer # -> location (confirmed by Kelly 09/30/2026). Any other dealer # is left "Unassigned" and flagged.
DEALER_LOCATIONS = {"57205": "Sandy", "57210": "Springville", "57215": "St. George"}''')
# Flags column on On Order
rep('''OO_COLS = ("Record ID", "Type", "Derived Status", "Counts as On Order", "Delivery Date",''',
    '''OO_COLS = ("Record ID", "Type", "Derived Status", "Counts as On Order", "Flags", "Delivery Date",''')
rep('''    base["Counts as On Order"] = "Yes"''','''    base["Counts as On Order"] = "Yes"
    base["Flags"] = ""''')
# retail flag + early-arrival flag
rep('''KUBOTA = [o for o in on_order if o["Type"] == "Kubota order file"]
''','''KUBOTA = [o for o in on_order if o["Type"] == "Kubota order file"]
def add_flag(o, f):
    o["Flags"] = ", ".join(x for x in (o["Flags"], f) if x)
retail = [o for o in KUBOTA if s(o["Order Type / Reason"]).lower().startswith("retail") and o["Counts as On Order"] == "Yes"]
for o in retail:
    add_flag(o, "RETAIL ORDER (customer-sold)")
if retail:
    issue("Low", "Retail (customer-sold) orders counted as on order", "", "", "",
          "%d counted line(s) / %s unit(s) are Retail Orders (already sold to a customer), incl. %s machine unit(s): %s. Counted as on order for now."
          % (len(retail), num(sum(o["Qty"] or 0 for o in retail)), num(sum(o["Qty"] or 0 for o in retail if o["Item Class"] == "Machine")),
             ", ".join("%s (%s)" % (o["Part # / Model"], o["Location"]) for o in retail if o["Item Class"] == "Machine")),
          "Decide whether customer-sold orders should count as available incoming stock.",
          "%s rows %s" % (retail[0]["Source File"], ", ".join(str(o["Source Row"]) for o in retail)))
''')
rep('''nodate_hits = [o for o in arrival_hits if o["Counts as On Order"] == "Yes" and not o["Delivery Date"]]''',
'''for o in arrival_hits:
    if o["Counts as On Order"] == "Yes":
        add_flag(o, "MAY HAVE ARRIVED (model + date match)")
nodate_hits = [o for o in arrival_hits if o["Counts as On Order"] == "Yes" and not o["Delivery Date"]]''')
rep('''          "Check them; if they've arrived they shouldn't count as on order.",''','''          "Check them. They still count as on order for now (Kelly's default); if they've arrived they shouldn't.",''')

# Summary table 1: on-order next to on-hand
rep('''               len([i for i in issues if (L == "TOTAL" or L in i["Location"]) and i["Severity"] == "High"])])
sum_table("1. On hand by location",''','''               len([i for i in issues if (L == "TOTAL" or L in i["Location"]) and i["Severity"] == "High"])])
    KCL = [o for o in KUBOTA if o["Counts as On Order"] == "Yes" and (L == "TOTAL" or o["Location"] == L)]
    ov[-1][10:10] = []
    ov[-1] += [num(sum(o["Qty"] or 0 for o in KCL if o["Item Class"] == "Machine")),
               num(sum(o["Qty"] or 0 for o in KCL if o["Item Class"] == "Attachment"))]
sum_table("1. On hand by location",''')
rep('''           "High-severity issues"], ov,''','''           "High-severity issues", "Machines on order (incoming, counted)", "Attachments on order (incoming, counted)"], ov,''')
# 4b title + unassigned note; top-5 per location table
rep('''sum_table("4b. Counted on-order units by location (Kubota files)", ["Location"] + ["%s units" % c for c in classes] + ["Lines"], data,
          "Location comes from the ship-to dealer #. The mapping isn't in the file, so lines stay Unassigned until DEALER_LOCATIONS is set in build_tracker.py.")''',
'''sum_table("4b. Counted on-order units by location (Kubota files)", ["Location"] + ["%s units" % c for c in classes] + ["Lines"], data,
          "Location comes from the ship-to dealer # (%s). Any other dealer # shows as Unassigned. Retail (customer-sold) orders and possible early arrivals are counted but flagged on the On Order tab."
          % ", ".join("%s = %s" % kv for kv in sorted(DEALER_LOCATIONS.items())))
data = []
for L in LOCS + ([UNASSIGNED] if any(o["Location"] == UNASSIGNED for o in KC) else []):
    mcl = Counter()
    for o in KC:
        if o["Item Class"] == "Machine" and o["Location"] == L:
            mcl[o["Part # / Model"]] += o["Qty"] or 0
    for rank, (m_, n_) in enumerate(mcl.most_common(5), 1):
        data.append([L if rank == 1 else "", rank, m_, category(m_), num(n_)])
sum_table("4b2. Top 5 machine models on order per location (counted units)", ["Location", "Rank", "Model", "Category", "Units"], data)''')
open(p,'w').write(src); print('ok')
