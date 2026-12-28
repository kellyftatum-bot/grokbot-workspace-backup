p='/workspace/inventory/build_tracker.py'
src=open(p).read()
start=src.index('arrival_hits = []\nfor o in KUBOTA:')
end=src.index('# ---------------------------------------------------------------- compatibility\ncompat = OrderedDict()')
new='''arrival_hits = []
used_units = set()
shipped_mach = [o for o in KUBOTA if o["Item Class"] == "Machine" and not o["Possible Arrival Match"]
                and not o["Derived Status"].startswith("Cancelled") and isinstance(o["Shipment Date (raw)"], (dt.date, dt.datetime))]
shipped_mach.sort(key=lambda o: (as_date(o["Shipment Date (raw)"]), o["Source Row"]))
for o in shipped_mach:           # one on-hand unit can explain at most one shipped line (earliest shipment first)
    ship = as_date(o["Shipment Date (raw)"])
    cands = sorted([e for e in equipment if id(e) not in used_units and norm(e["Model"]) == norm(o["Part # / Model"])
                    and as_date(e["Date-In"]) and ship <= as_date(e["Date-In"]) <= ship + dt.timedelta(days=30)
                    and (o["Location"] == UNASSIGNED or e["Location"] == o["Location"])], key=lambda e: as_date(e["Date-In"]))
    if cands:
        e = cands[0]
        used_units.add(id(e))
        o["Possible Arrival Match"] = "Shipped %s; same model came in %s at %s: %s (%s!R%d). Model + date match only (no serial in the file)." % (
            ship.strftime("%m/%d"), as_date(e["Date-In"]).strftime("%m/%d"), e["Location"], e["Serial #"], e["Source Tab"], e["Source Row"])
        arrival_hits.append(o)
nodate_hits = [o for o in arrival_hits if o["Counts as On Order"] == "Yes" and not o["Delivery Date"]]
early_hits = [o for o in arrival_hits if o["Counts as On Order"] == "Yes" and o["Delivery Date"]]
passed_hits = [o for o in arrival_hits if o["Counts as On Order"] != "Yes"]
for o in nodate_hits:
    issue("Medium", "Counted as on order but may have arrived", o["Location"], o["Part # / Model"], "",
          "%s R%d is invoiced/shipped with no delivery date, so it still counts as on order. %s" % (o["Source File"], o["Source Row"], o["Possible Arrival Match"]),
          "Confirm whether it arrived.", "%s R%d" % (o["Source File"], o["Source Row"]))
if early_hits:
    issue("Low", "Shipped machine may have arrived before its Est Delivery Date", "", "", "",
          "%d shipped machine line(s) with a future Est Delivery Date have a same-model unit that already came in after the ship date (e.g. %s). They still count as on order."
          % (len(early_hits), "; ".join("R%d %s ETA %s -> %s" % (o["Source Row"], o["Part # / Model"], o["Delivery Date"].strftime("%m/%d"),
                                                                    o["Possible Arrival Match"].split(": ")[1].split(" (")[0]) for o in early_hits[:4])),
          "Check them; if they've arrived they shouldn't count as on order.",
          "%s rows %s" % (early_hits[0]["Source File"], ", ".join(str(o["Source Row"]) for o in early_hits)))
if passed_hits:
    issue("Low", "Delivered machine lines matched to on-hand units", "", "", "",
          "%d machine line(s) with a passed delivery date match a same-model unit that came in after the ship date (model + date only). Useful for confirming the dealer # -> location mapping."
          % len(passed_hits), "No action needed unless the match looks wrong.",
          "%s rows %s" % (passed_hits[0]["Source File"], ", ".join(str(o["Source Row"]) for o in passed_hits)))

'''
src=src[:start]+new+src[end:]
open(p,'w').write(src); print('ok')
