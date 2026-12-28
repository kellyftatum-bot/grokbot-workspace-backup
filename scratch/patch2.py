p='/workspace/inventory/build_tracker.py'
src=open(p).read()
def rep(old,new,cnt=1):
    global src
    assert src.count(old)==cnt, (src.count(old), old[:80])
    src=src.replace(old,new)

rep('''# ---------------------------------------------------------------- status logic''',
'''# ---------------------------------------------------------------- latest *complete* count per tab
COUNT_INFO = {}
FULL_COUNT_SHARE = 0.5   # a count column is "complete" if it has >= 50% of the ticks of the best column
def settle_counts(recs, latest_map):
    by_tab = defaultdict(list)
    for r in recs:
        by_tab[r["Source Tab"]].append(r)
    for tab, rs in by_tab.items():
        cnt = Counter()
        for r in rs:
            for d, t in r["_ticks"]:
                cnt[d] += 1 if t else 0
        if not cnt:
            continue
        mx = max(cnt.values())
        full = [d for d, n in cnt.items() if mx and n >= FULL_COUNT_SHARE * mx]
        lf = max(full) if full else max(cnt)
        partial = sorted((d, cnt[d]) for d in cnt if d > lf)
        COUNT_INFO[tab] = dict(latest_any=max(cnt), latest_full=lf, partial=partial, rows=len(rs),
                               counts=sorted(cnt.items()))
        latest_map[tab] = lf
        for r in rs:
            r["_latest"] = lf

def partial_note(tab):
    ci = COUNT_INFO.get(tab)
    if not ci or not ci["partial"]:
        return ""
    return " (a later count on %s looks partial: %s)" % (tab, ", ".join("%s = %d of %d rows ticked" % (d.strftime("%m/%d"), n, ci["rows"]) for d, n in ci["partial"]))

settle_counts(equipment, tab_latest_count)

# ---------------------------------------------------------------- status logic''')

rep('''                issue("Low", "Not ticked in latest count", loc, rec["Model"], ser,
                      "Latest count on this tab is %s; unit last ticked %s." % (latest.strftime("%m/%d/%Y"), rec["Last Inventoried"].strftime("%m/%d/%Y")),''',
'''                if rec["Last Inventoried"] > latest:
                    rec["Flags"] += ""
                else:
                  issue("Low", "Not ticked in latest count", loc, rec["Model"], ser,
                      "Latest complete count on this tab is %s; unit last ticked %s.%s" % (latest.strftime("%m/%d/%Y"), rec["Last Inventoried"].strftime("%m/%d/%Y"), partial_note(rec["Source Tab"])),''')

# attachments: settle after parse
rep('''mounted_blobs = []''','''settle_counts(attachments, loose_latest)

mounted_blobs = []''')

# loose rec: canonical group + as-written + RIMSS cols + group confidence
rep('''            ("Record ID", ""), ("Location", loc), ("Compatible Model Family", family),''',
'''            ("Record ID", ""), ("Location", loc), ("Compatible Model Family", canon_group(family)),
            ("Group Header (as written)", family), ("Group Check", ""),''')
rep('''            ("Qty Counted", num(q)), ("Count Basis", basis), ("Derived Status", ""), ("Available Qty", 0),''',
'''            ("Qty Counted", num(q)), ("Count Basis", basis), ("Derived Status", ""), ("Available Qty", 0),
            ("WGID (RIMSS)", ""),''')

# group check after statuses
rep('''for rec in attachments:
    rec["Derived Status"] = attach_status(rec)
    rec["Available Qty"] = rec["Qty Counted"] if rec["Derived Status"] == "Available" else 0
''','''for rec in attachments:
    rec["Derived Status"] = attach_status(rec)
    rec["Available Qty"] = rec["Qty Counted"] if rec["Derived Status"] == "Available" else 0
    pk, gk = part_kind(rec["_pb"]), group_kind(rec["Group Header (as written)"])
    if pk and gk and pk not in gk and not (pk == "excavator" and gk & {"wheel loader"}):
        rec["Group Check"] = "Doubtful: %s part under '%s' header" % (pk, rec["Group Header (as written)"])

# group-header gaps: runs of doubtful rows on the same tab
runs = defaultdict(list)
for rec in attachments:
    if rec["Group Check"].startswith("Doubtful"):
        runs[(rec["Source Tab"], rec["Group Header (as written)"])].append(rec)
for (tab, grp_name), rs in runs.items():
    rows_ = [r["Source Row"] for r in rs]
    issue("Medium", "Attachments under the wrong group header (header likely missing)", rs[0]["Location"], grp_name, "",
          "%d attachment row(s) between rows %d and %d sit under the '%s' header but look like other equipment's parts (e.g. %s). "
          "They are NOT used for compatibility." % (len(rs), min(rows_), max(rows_), grp_name,
          ", ".join(dict.fromkeys("%s %s" % (r["Part #"], r["Description"][:25]) for r in rs[:40]))[:220]),
          "Add the right model-family header rows (e.g. 'Tractor B, BX, L, LX Series', 'RTV') above these parts.",
          "%s rows %d-%d" % (tab, min(rows_), max(rows_)))
''')

# Sold Sheet split
rep('''    sh = sold_hits_attachment(rec)
    if sh and rec["Qty Counted"]:
        flags.append("ON-SOLD-SHEET")
        issue("High", "Attachment serial also on Sold Sheet", loc, rec["Part #"], rec["Serial (parsed)"],
              "Also on Sold Sheet row %d: %s" % (sh[0]["row"], sh[0]["text"][:160]),
              "Confirm whether it was sold; remove from on-hand if so.", ref + "; %s!R%d" % (SOLD_TAB, sh[0]["row"]))''',
'''    sh = sold_hits_attachment(rec)
    if sh and rec["Qty Counted"]:
        flags.append("ON-SOLD-SHEET")
        x = sh[0]
        first = [norm(v) for v in x["text"].split(" | ")[:2]]
        standalone = any(f.startswith(rec["_pb"]) or (rec["_core"] and f == rec["_core"]) for f in first if f)
        if standalone:
            issue("High", "Attachment sold on its own but still counted on hand", loc, rec["Part #"], rec["Serial (parsed)"],
                  "Sold Sheet row %d lists this attachment: %s" % (x["row"], x["text"][:160]),
                  "Confirm it was sold/delivered; remove from on-hand if so.", ref + "; %s!R%d" % (SOLD_TAB, x["row"]))
        else:
            issue("Medium", "Attachment serial listed on a sold machine", loc, rec["Part #"], rec["Serial (parsed)"],
                  "Counted loose here, but Sold Sheet row %d lists it with a sold machine: %s" % (x["row"], x["text"][:160]),
                  "Check whether it went out with that machine (then remove it here) or was swapped off before delivery.",
                  ref + "; %s!R%d" % (SOLD_TAB, x["row"]))''')

# serial-prefix check: only explicit PART-serial style ids of a different part
rep('''    if rec["Part # Source"].startswith("from header") and rec["Serial (parsed)"] and re.match(r"^[A-Z]{1,3}\\d{3,5}", norm(rec["Serial (parsed)"])) \\
            and not norm(rec["Serial (parsed)"]).startswith(rec["_pb"][:5]):
        flags.append("PART-MISMATCH")
        issue("Low", "Serial prefix doesn't match part header", loc, rec["Part #"], rec["Serial (parsed)"],
              "Row sits under part %s but its ID starts with a different part number." % rec["Part #"],
              "Check whether the row is under the right part.", ref)''',
'''    mpre = re.match(r"^((?:K|AP-|[A-Z]{1,3})\\d{3,5}[A-Z]?)-", norm(rec["Serial / ID (raw)"]))
    if mpre and rec["_pb"] and part_base(mpre.group(1)) != rec["_pb"] and not mpre.group(1).startswith(rec["_pb"]) \\
            and not rec["_pb"].startswith(part_base(mpre.group(1))):
        flags.append("PART-MISMATCH")
        issue("Low", "ID starts with a different part number", loc, rec["Part #"], rec["Serial / ID (raw)"],
              "Row is counted as part %s but its ID starts with %s (typo, or row under the wrong part)." % (rec["Part #"], mpre.group(1)),
              "Check the part plate and fix the part # or the ID.", ref)''')

rep('''    d = recs[0]["_latest"].strftime("%m/%d/%Y") if recs[0]["_latest"] else "?"''',
    '''    d = (recs[0]["_latest"].strftime("%m/%d/%Y") if recs[0]["_latest"] else "?") + partial_note(recs[0]["Source Tab"])''')
rep('''"Attachment not ticked in latest count": ("{n} counted row(s) not ticked in the tab's latest count ({d}). IDs: {ids}", "Physically verify.")}''',
    '''"Attachment not ticked in latest count": ("{n} counted row(s) not ticked in the tab's latest complete count ({d}). IDs: {ids}", "Physically verify.")}''')
rep('''    if latest and rec["Qty Counted"] and not any(t for d, t in rec["_ticks"] if d == latest):''',
    '''    if latest and rec["Qty Counted"] and not any(t for d, t in rec["_ticks"] if d >= latest):''')

# staleness
rep('''    elif (TODAY - latest).days > STALE_DAYS:
        issue("Medium", "Tab not inventoried recently", loc_of(tab.split()[0]) or ("St. George" if "george" in tab.lower() else ""), "", "",
              "Latest count column on '%s' is %s (%d days ago)." % (tab, latest.strftime("%m/%d/%Y"), (TODAY - latest).days),
              "Do a fresh count at this location.", tab)''',
'''    elif (TODAY - latest).days > STALE_DAYS:
        issue("Medium", "Tab not inventoried recently", loc_of(tab.split()[0]) or ("St. George" if "george" in tab.lower() else ""), "", "",
              "Latest complete count on '%s' is %s (%d days ago)%s." % (tab, latest.strftime("%m/%d/%Y"), (TODAY - latest).days, partial_note(tab)),
              "Finish / do a fresh count at this location.", tab)
    elif COUNT_INFO.get(tab, {}).get("partial"):
        issue("Low", "Latest count looks partial", loc_of(tab.split()[0]) or ("St. George" if "george" in tab.lower() else ""), "", "",
              "Latest complete count on '%s' is %s%s. The partial column is not used for 'not ticked' checks." % (tab, latest.strftime("%m/%d/%Y"), partial_note(tab)),
              "Finish the count, then re-run the tracker.", tab)''')
open(p,'w').write(src)
print("ok")
