p='/workspace/inventory/build_tracker.py'
src=open(p).read()
def rep(old,new,cnt=1):
    global src
    assert src.count(old)==cnt, (src.count(old), old[:80])
    src=src.replace(old,new)

rep('''    latest_tick = any(t for d, t in rec["_ticks"] if d == rec["_latest"])''',
    '''    latest_tick = any(t for d, t in rec["_ticks"] if rec["_latest"] and d >= rec["_latest"])''')
rep('''    if latest and MISS_RX.search(rec["Notes"] + " " + rec["Customer / SO# (raw)"]) and any(t for d, t in rec["_ticks"] if d == latest):''',
    '''    if latest and MISS_RX.search(rec["Notes"] + " " + rec["Customer / SO# (raw)"]) and any(t for d, t in rec["_ticks"] if d >= latest):''')

# RIMSS: search attachments + mounted text + Sold Sheet before calling a unit "not found"
rep('''for p in paid:
    if not p["used"]:
        issue("Medium", "RIMSS paid unit not found on any tab", loc_of(p["loc"].split("/")[-1]) or "", p["model"], p["serial"],
              "RIMSS paid-inventory report (WGID %s, stock %s, %s, status %s) has no matching row on the equipment or used tabs." % (p["wgid"], p["stock"], p["loc"], p["status"]),
              "Find the unit or reconcile RIMSS (it may be a loader/attachment/implement that's tracked without its serial).", "%s!R%d" % (p["tab"], p["row"]))''',
'''def rimss_attachment_hits(p):
    ids = {x for x in (norm(p["serial"]), norm(p["stock"])) if len(x) >= 4}
    mpb = part_base(p["model"])[:4]
    hits = []
    for a in attachments:
        cands = {norm(a["Serial (parsed)"]), a["_core"]}
        if ids & cands and (not mpb or a["_pb"][:4] == mpb or not a["_pb"]):
            hits.append(a)
    return hits

def rimss_mounted_hits(p):
    ids = {x for x in (norm(p["serial"]), norm(p["stock"])) if len(x) >= 4}
    mp = part_norm(p["model"]).replace("-", "")[:5]
    out_ = []
    for e, blob in mounted_blobs:
        b = blob.replace("-", "")
        if mp and mp in b and any(re.search(re.escape(i) + r"(?![0-9A-Z])", blob) for i in ids):
            out_.append(e)
    return out_

for p in paid:
    if p["used"]:
        continue
    rl = loc_of(p["loc"].split("/")[-1]) or ""
    ref = "%s!R%d" % (p["tab"], p["row"])
    ah = rimss_attachment_hits(p)
    if ah:
        a = ah[0]
        a["WGID (RIMSS)"] = p["wgid"]
        p["used"] = True
        if rl and rl != a["Location"]:
            issue("Medium", "RIMSS location differs", a["Location"], a["Part #"], a["Serial (parsed)"],
                  "Loose attachment on the %s tab; RIMSS paid-inventory report shows '%s' (WGID %s)." % (a["Location"], p["loc"], p["wgid"]),
                  "Confirm where it physically is and correct RIMSS or the tab.", "%s!R%d; %s" % (a["Source Tab"], a["Source Row"], ref))
        continue
    mh = rimss_mounted_hits(p)
    if mh:
        e = mh[0]
        p["used"] = True
        issue("Low", "RIMSS paid attachment tracked only as mounted text", e["Location"], p["model"], p["serial"],
              "RIMSS WGID %s (%s, %s) appears only in the mounted-attachments text of %s %s (%s)%s." % (
                  p["wgid"], p["loc"], p["status"], e["Model"], e["Serial #"], e["Location"],
                  "; RIMSS location differs" if rl and rl != e["Location"] else ""),
              "OK if it's sold as a package; otherwise list it on the loose tab.", "%s; %s!R%d" % (ref, e["Source Tab"], e["Source Row"]))
        continue
    sh_ = [sr for sr in sold_rows if {norm(p["serial"]), norm(p["stock"])} & sr["toks"] and len(norm(p["stock"])) >= 4]
    extra = (" It does appear on Sold Sheet row %d: %s" % (sh_[0]["row"], sh_[0]["text"][:120])) if sh_ else ""
    issue("Medium", "RIMSS paid unit not found on any tab", rl, p["model"], p["serial"],
          "RIMSS paid-inventory report (WGID %s, stock %s, %s, status %s) has no matching row on the equipment, loose-attachment or used tabs.%s" % (
              p["wgid"], p["stock"], p["loc"], p["status"], extra),
          "Find the unit, or update RIMSS if it was sold/transferred.", ref + ("; %s!R%d" % (SOLD_TAB, sh_[0]["row"]) if sh_ else ""))''')

# compatibility: skip doubtful rows, add mounted-on source, filter per-location view
rep('''for (loc, tab, r, fam, part, desc) in LOOSE_PART_HEADERS:
    add_compat(fam, part, "" if is_serial_like(desc, part) else desc, "%s!R%d" % (tab, r), "Loose-attachment tab grouping", loc)
for rec in attachments:
    if rec["Compatible Model Family"] and rec["Part #"]:''',
'''def doubtful(fam, part):
    pk, gk = part_kind(part_base(part)), group_kind(fam)
    return bool(pk and gk and pk not in gk and not (pk == "excavator" and "wheel loader" in gk))

for (loc, tab, r, fam, part, desc) in LOOSE_PART_HEADERS:
    if doubtful(fam, part):
        continue
    add_compat(canon_group(fam), part, "" if is_serial_like(desc, part) else desc, "%s!R%d" % (tab, r), "Loose-attachment tab grouping", loc)
for rec in attachments:
    if rec["Compatible Model Family"] and rec["Part #"] and not rec["Group Check"]:''')

rep('''avail = defaultdict(lambda: defaultdict(float))''',
'''KNOWN_PARTS = {part_base(x[4]) for x in LOOSE_PART_HEADERS} | {a["_pb"] for a in attachments if a["_pb"]}
PART_TOKEN_RX = re.compile(r"\\b(AP-[A-Z0-9]+|[A-Z]{1,3}\\d{3,5}[A-Z]?)(?=[-\\s,(:]|$)")
for e in equipment:
    fam = e["Model Family"]
    if not fam:
        continue
    for m in PART_TOKEN_RX.finditer(e["Mounted Attachments"].upper()):
        pb = part_base(m.group(1))
        if pb in KNOWN_PARTS and not norm(e["Model"]).startswith(pb) and not doubtful(fam, pb):
            add_compat(fam, m.group(1), "", "%s!R%d" % (e["Source Tab"], e["Source Row"]), "Seen mounted on this machine family", e["Location"])

avail = defaultdict(lambda: defaultdict(float))''')

rep('''            if all(re.search(r"tractor", x["fam"], re.I) for x in same) and sum(per.values()) == 0:
                continue   # generic tractor-accessory group: only list parts in stock somewhere''',
'''            strong_src = any(t != "Loose-attachment tab grouping" for x in same for t in x["types"])
            if sum(per.values()) == 0 and not strong_src:
                continue   # listed-only parts with no stock anywhere are on the Compat Map tab instead''')
rep('''                      ("Compat Source", " + ".join(types))])''',
'''                      ("Compat Source", " + ".join(types)),
                      ("Compat Evidence (rows)", "; ".join(sorted({sx for x in same for sx in x["srcs"]}))[:200])])''')
rep('''                      ("Counted @ This Location (incl. sold/mounted)", None), ("Compat Source", "")])''',
'''                      ("Counted @ This Location (incl. sold/mounted)", None), ("Compat Source", ""), ("Compat Evidence (rows)", "")])''')

# summary: groups use canonical names already; update notes
rep('''          "Group names are written differently on each tab (e.g. 'KX057 / U55' vs 'U55, KX057'), so near-duplicates show separately.")''',
'''          "Group names are normalized (e.g. St. George's 'U55, KX057' = 'KX057 / U55'); the as-written header is kept on the Attachments tab. "
          "Sandy's 'SSV65 / SSV75 / SVL65 / SVL75 / SVL97' total includes ~300 tractor/RTV/misc parts from rows 526+ that likely lost their header (see Issues).")''')
rep('''    "Model Family = the group header above the row. If the model doesn't start with the header (e.g. SSV65PHFRC under 'SCL1000'), the family comes from the model and the row is flagged.",''',
'''    "Model Family = the group header above the row, shortened to the model number (e.g. 'BX1880V-1' -> BX1880, 'RTV-X2' -> RTVX2). If the model doesn't start with the header (e.g. SSV65PHFRC under 'SCL1000'), the family comes from the model and the row is flagged. Headers without a model number ('Zero Turn Mower', 'M-Series') use the model. 'KX008-5' is treated as K008.",''')
rep('''    "Compatibility: each loose-attachment group header (e.g. 'KX030 / KX033 / U35 / KX040') is split into machine families, and a machine matches when its family/model starts with one of them. 'Tractor B, BX, L, LX Series' matches B/BX/L/LX models (only parts in stock are listed for that generic group).",''',
'''    "Compatibility sources: (1) loose-attachment group headers (e.g. 'KX030 / KX033 / U35 / KX040' -> KX030, KX033, U35, KX040); (2) part #s written on equipment group-header rows; (3) part #s seen in a machine's Mounted Attachments. A machine matches when its family/model starts with a token. 'Tractor B, BX, L, LX Series' matches B/BX/L/LX models.",
    "Parts that sit under a clearly wrong header (e.g. tractor parts under Sandy's SSV/SVL header) are not used for compatibility. The Compatibility tab lists parts in stock somewhere, or backed by source (2) or (3); the Compat Map tab lists every pairing found.",
    "Latest complete count = newest count column with at least half as many ticks as the best column. Partial counts in progress (Sandy loose 9/30, St. George equipment 9/29) are shown but not used to flag 'not ticked'.",''')
open(p,'w').write(src)
print('ok')
