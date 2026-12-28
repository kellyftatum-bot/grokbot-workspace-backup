p='/workspace/inventory/build_tracker.py'
src=open(p).read()
def rep(old,new,cnt=1):
    global src
    assert src.count(old)==cnt, (src.count(old), old[:80])
    src=src.replace(old,new)

# compat evidence from Kubota orders: attachment ordered together with a machine
rep('''avail = defaultdict(lambda: defaultdict(float))
counted = defaultdict(lambda: defaultdict(float))''','''for o in KUBOTA:
    if o["Item Class"] == "Attachment" and o["Model Family"] and not o["Derived Status"].startswith("Cancelled"):
        for f in o["Model Family"].split("/"):
            add_compat(f, o["Part # / Model"], o["Description"], "%s R%d" % (o["Source File"], o["Source Row"]),
                       "Ordered with this machine family (Kubota order)", o["Location"])

# incoming (counted on-order) quantities, kept separate from on-hand stock
incoming_att = defaultdict(lambda: defaultdict(float))
incoming_mach = defaultdict(lambda: defaultdict(list))
for o in KUBOTA:
    if o["Counts as On Order"] != "Yes":
        continue
    if o["Item Class"] == "Attachment":
        incoming_att[part_base(o["Part # / Model"])][o["Location"]] += o["Qty"] or 0
    elif o["Item Class"] == "Machine":
        incoming_mach[o["Location"]][o["Model Family"]].append(o)
INC_LOC = "Unassigned (on order)"

avail = defaultdict(lambda: defaultdict(float))
counted = defaultdict(lambda: defaultdict(float))''')

rep('''compat_rows = []
for loc in LOCS:
    for fam in sorted(mach[loc]):
        units = mach[loc][fam]
        models = Counter(u["Model"] or "(blank)" for u in units)
        n_av = sum(1 for u in units if u["Derived Status"] == "Available")
        entries = [c for c in compat.values() if any(family_matches(t, fam, u["Model"]) for t in c["tokens"] for u in units[:1])]
        base = OrderedDict([("Location", loc), ("Machine Family", fam),
                            ("Models On Hand", ", ".join("%s x%d" % kv for kv in models.most_common())),
                            ("Machines On Hand", len(units)), ("Machines Available", n_av)])''',
'''def inc_here(pb, loc):
    return num(incoming_att[pb].get(UNASSIGNED if loc == INC_LOC else loc, 0))

compat_rows = []
for loc in LOCS + [INC_LOC]:
    inc_key = UNASSIGNED if loc == INC_LOC else loc
    fams = set(mach[loc]) | set(incoming_mach[inc_key])
    for fam in sorted(fams):
        units = mach[loc][fam] if loc in mach and fam in mach[loc] else []
        inc = incoming_mach[inc_key].get(fam, [])
        models = Counter(u["Model"] or "(blank)" for u in units)
        inc_models = Counter()
        for o in inc:
            inc_models[o["Part # / Model"]] += o["Qty"] or 0
        n_av = sum(1 for u in units if u["Derived Status"] == "Available")
        sample = units[0]["Model"] if units else inc[0]["Part # / Model"]
        entries = [c for c in compat.values() if any(family_matches(t, fam, sample) for t in c["tokens"])]
        base = OrderedDict([("Location", loc), ("Machine Family", fam),
                            ("Models On Hand", ", ".join("%s x%d" % kv for kv in models.most_common())),
                            ("Machines On Hand", len(units)), ("Machines Available", n_av),
                            ("Machines On Order (incoming)", num(sum(inc_models.values()))),
                            ("Models On Order", ", ".join("%s x%s" % (m, num(q)) for m, q in inc_models.most_common()))])''')
rep('''            if sum(per.values()) == 0 and not strong_src:
                continue   # listed-only parts with no stock anywhere are on the Compat Map tab instead''',
'''            inc_tot = num(sum(incoming_att[c["pb"]].values()))
            if sum(per.values()) == 0 and not strong_src and not inc_tot:
                continue   # listed-only parts with no stock anywhere are on the Compat Map tab instead''')
rep('''                      ("Counted @ This Location (incl. sold/mounted)", num(counted[c["pb"]].get(loc, 0))),
                      ("Compat Source", " + ".join(types)), ("Fit Note", fit_note),''','''                      ("Counted @ This Location (incl. sold/mounted)", num(counted[c["pb"]].get(loc, 0))),
                      ("On Order @ This Location (incoming)", inc_here(c["pb"], loc) if loc != INC_LOC else None),
                      ("On Order - Unassigned (incoming)", num(incoming_att[c["pb"]].get(UNASSIGNED, 0))),
                      ("On Order - All (incoming)", inc_tot),
                      ("Compat Source", " + ".join(types)), ("Fit Note", fit_note),''')
rep('''                      ("Counted @ This Location (incl. sold/mounted)", None), ("Compat Source", ""), ("Fit Note", ""), ("Compat Evidence (rows)", "")])''',
'''                      ("Counted @ This Location (incl. sold/mounted)", None), ("On Order @ This Location (incoming)", None),
                      ("On Order - Unassigned (incoming)", None), ("On Order - All (incoming)", None),
                      ("Compat Source", ""), ("Fit Note", ""), ("Compat Evidence (rows)", "")])''')

# compact view
rep('''compact_rows = []
for loc in LOCS:
    for fam in sorted(mach[loc]):
        rs = [r for r in compat_rows if r["Location"] == loc and r["Machine Family"] == fam]
        units = mach[loc][fam]''','''compact_rows = []
for loc in LOCS + [INC_LOC]:
    for fam in sorted({r["Machine Family"] for r in compat_rows if r["Location"] == loc}):
        rs = [r for r in compat_rows if r["Location"] == loc and r["Machine Family"] == fam]
        units = mach[loc][fam] if loc in mach and fam in mach[loc] else []''')
rep('''            ("Models On Hand", rs[0]["Models On Hand"] if rs else ""), ("Machines On Hand", len(units)),
            ("Machines Available", sum(1 for u in units if u["Derived Status"] == "Available")),''','''            ("Models On Hand", rs[0]["Models On Hand"] if rs else ""), ("Machines On Hand", len(units)),
            ("Machines Available", sum(1 for u in units if u["Derived Status"] == "Available")),
            ("Machines On Order (incoming)", rs[0]["Machines On Order (incoming)"] if rs else 0),
            ("Models On Order", rs[0]["Models On Order"] if rs else ""),''')
rep('''            ("Generic Tractor Attachments Here (fit not specified)", ", ".join("%s x%s" % (r["Compatible Part #"], r["Avail Qty @ This Location"]) for r in gen if r["Avail Qty @ This Location"])),
        ]))''','''            ("Generic Tractor Attachments Here (fit not specified)", ", ".join("%s x%s" % (r["Compatible Part #"], r["Avail Qty @ This Location"]) for r in gen if r["Avail Qty @ This Location"])),
            ("Compatible Attachments On Order (incoming: part x qty, this location / unassigned)",
             ", ".join("%s x%s%s" % (r["Compatible Part #"], r["On Order @ This Location (incoming)"] or r["On Order - Unassigned (incoming)"],
                                     "" if r["On Order @ This Location (incoming)"] else " (unassigned)")
                       for r in real + gen if (r["On Order @ This Location (incoming)"] or r["On Order - Unassigned (incoming)"]))),
        ]))''')
rep('''        ("Avail @ St. George", num(avail[c["pb"]].get("St. George", 0))),
        ("Source Type", " + ".join(sorted(c["types"]))),''','''        ("Avail @ St. George", num(avail[c["pb"]].get("St. George", 0))),
        ("On Order (incoming, all)", num(sum(incoming_att[c["pb"]].values()))),
        ("Source Type", " + ".join(sorted(c["types"]))),''')
open(p,'w').write(src); print('ok')
