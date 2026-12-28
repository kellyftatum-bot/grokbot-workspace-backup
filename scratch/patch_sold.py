p='/workspace/inventory/build_tracker.py'
src=open(p).read()
def rep(old,new,cnt=1):
    global src
    assert src.count(old)==cnt, (src.count(old), old[:80])
    src=src.replace(old,new)

# per-record sold reasons
rep('''            ("_ticks", ticks), ("_latest", latest), ("_din_raw", din), ("_dout_raw", dout)])''',
    '''            ("_ticks", ticks), ("_latest", latest), ("_din_raw", din), ("_dout_raw", dout), ("_sold", [])])''')
rep('''            ("_ticks", ticks), ("_latest", latest), ("_unknown_sn", unknown_sn),''',
    '''            ("_ticks", ticks), ("_latest", latest), ("_unknown_sn", unknown_sn), ("_sold", []),''')

# equipment: status sold/shipped + serial on Sold Sheet
rep('''    if stt in ("Sold / Delivered", "Shipped (verify)"):
        flags.append("SOLD-ON-HAND")''','''    if stt in ("Sold / Delivered", "Shipped (verify)"):
        rec["_sold"].append(("Status on tab reads %s" % ("SHIPPED" if stt.startswith("Shipped") else "sold/delivered"), None, ""))
        flags.append("SOLD-ON-HAND")''')
rep('''    if strong:
        flags.append("ON-SOLD-SHEET")''','''    if strong:
        rec["_sold"].append(("Serial is on the Sold Sheet", [x["row"] for x in strong[:3]], strong[0]["text"]))
        flags.append("ON-SOLD-SHEET")''')

# attachments: sold standalone / tied to sold machine / marked sold / mounted on a sold machine
rep('''    if rec["Derived Status"] == "Sold" and rec["Qty Counted"]:
        flags.append("SOLD-ON-HAND")''','''    if rec["Derived Status"] == "Sold":
        rec["_sold"].append(("Marked sold on the loose tab (%s)" % " / ".join(x for x in (rec["Customer / SO# (raw)"], rec["Sale Status (raw)"], rec["Notes"]) if x)[:80], None, ""))
    if rec["Derived Status"] == "Sold" and rec["Qty Counted"]:
        flags.append("SOLD-ON-HAND")''')
rep('''    hits = mounted_on(rec)
    if hits and rec["Qty Counted"]:''','''    hits = mounted_on(rec)
    for e in hits:
        if e["_sold"]:
            rec["_sold"].append(("Listed as mounted on %s %s, which is sold (%s!R%d)" % (e["Model"], e["Serial #"], e["Source Tab"], e["Source Row"]),
                                 e["_sold"][0][1], e["_sold"][0][2]))
            break
    if hits and rec["Qty Counted"]:''')
rep('''        standalone = any(f.startswith(rec["_pb"]) or (rec["_core"] and f == rec["_core"]) for f in first if f)
        if standalone:''','''        standalone = any(f.startswith(rec["_pb"]) or (rec["_core"] and f == rec["_core"]) for f in first if f)
        rec["_sold"].append(("Sold on its own (Sold Sheet)" if standalone else "Serial listed with a sold machine on the Sold Sheet",
                             [x["row"]], x["text"]))
    if sh and rec["Qty Counted"]:
        x = sh[0]
        first = [norm(v) for v in x["text"].split(" | ")[:2]]
        standalone = any(f.startswith(rec["_pb"]) or (rec["_core"] and f == rec["_core"]) for f in first if f)
        if standalone:''')
rep('''    sh = sold_hits_attachment(rec)
    if sh and rec["Qty Counted"]:
        flags.append("ON-SOLD-SHEET")
        x = sh[0]''','''    sh = sold_hits_attachment(rec)
    if sh:
        flags.append("ON-SOLD-SHEET")
        x = sh[0]''')

# partition before compatibility
rep('''# ---------------------------------------------------------------- compatibility
compat = OrderedDict()''','''# ---------------------------------------------------------------- sold units still listed -> own tab
ALL_EQUIPMENT = equipment
def sold_row(kind, rec, item, desc, qty):
    reasons = rec["_sold"]
    srows = sorted({r for _, rows, _ in reasons if rows for r in rows})
    stext = next((t for _, rows, t in reasons if rows), "")
    return OrderedDict([
        ("Record ID", ""), ("Type", kind), ("Location", rec["Location"]), ("Model / Part #", item),
        ("Serial", rec.get("Serial #") or rec.get("Serial / ID (raw)") or ""), ("Model Family / Description", desc),
        ("Reason(s)", " ; ".join(dict.fromkeys(r for r, _, _ in reasons))),
        ("Sold Sheet Row(s)", ", ".join(str(r) for r in srows)), ("Sold Sheet Entry", stext[:250]),
        ("Sale Status (raw)", rec["Sale Status (raw)"]), ("Salesman", rec["Salesman"]),
        ("Customer / SO# (raw)", rec["Customer / SO# (raw)"]), ("Notes", rec["Notes"]),
        ("Mounted Attachments", rec.get("Mounted Attachments", "")), ("Qty Counted on Tab", qty),
        ("Last Inventoried", rec["Last Inventoried"]), ("Flags", rec["Flags"]),
        ("Source Tab", rec["Source Tab"]), ("Source Row", rec["Source Row"])])

sold_listed = []
for e in equipment:
    if e["_sold"]:
        sold_listed.append(sold_row("Machine", e, e["Model"], e["Model Family"], 1))
for a in attachments:
    if a["_sold"]:
        sold_listed.append(sold_row("Loose attachment", a, a["Part #"], a["Description"], a["Qty Counted"]))
equipment = [e for e in equipment if not e["_sold"]]
attachments = [a for a in attachments if not a["_sold"]]

# ---------------------------------------------------------------- compatibility
compat = OrderedDict()''')
rep('''KNOWN_PARTS = {part_base(x[4]) for x in LOOSE_PART_HEADERS} | {a["_pb"] for a in attachments if a["_pb"]}
PART_TOKEN_RX = re.compile(r"\\b(AP-[A-Z0-9]+|[A-Z]{1,3}\\d{3,5}[A-Z]?)(?=[-\\s,(:]|$)")
for e in equipment:''','''KNOWN_PARTS = {part_base(x[4]) for x in LOOSE_PART_HEADERS} | {a["_pb"] for a in attachments if a["_pb"]}
PART_TOKEN_RX = re.compile(r"\\b(AP-[A-Z0-9]+|[A-Z]{1,3}\\d{3,5}[A-Z]?)(?=[-\\s,(:]|$)")
for e in ALL_EQUIPMENT:     # sold machines still count as evidence of what fits''')

# IDs
rep('''for i, r in enumerate(used_rows, 1): r["Record ID"] = "US-%03d" % i''',
    '''for i, r in enumerate(used_rows, 1): r["Record ID"] = "US-%03d" % i
sold_listed.sort(key=lambda r: (r["Type"], r["Location"], r["Source Tab"], r["Source Row"]))
for i, r in enumerate(sold_listed, 1): r["Record ID"] = "SL-%03d" % i''')

# Summary table 1
rep('''    st = Counter(e["Derived Status"] for e in E)
    ov.append([L, len(E), st["Available"], st["Sale in progress"] + st["Customer assigned (status blank)"],
               st["Sold / Delivered"] + st["Shipped (verify)"],
               st["Hold - do not sell"] + st["Rental"] + st["Transfer out noted (verify)"],
               num(sum(a["Qty Counted"] for a in A)), num(sum(a["Available Qty"] for a in A)),
               len({a["_pb"] for a in A if a["Qty Counted"]}),
               len([i for i in issues if (L == "TOTAL" or L in i["Location"]) and i["Severity"] == "High"])])
sum_table("1. On hand by location",
          ["Location", "Machines on hand (rows)", "Machines available", "Sale in progress / customer assigned",
           "Sold / shipped but still listed", "Hold / rental / transfer-out", "Loose attachment units counted",
           "Loose attachment units available", "Distinct attachment part #s in stock", "High-severity issues"], ov,
          "Machines = one row per unit on the three Equipment tabs. Attachments = loose-attachment tabs only (mounted attachments ride with the machine).")''',
'''    st = Counter(e["Derived Status"] for e in E)
    SL = [x for x in sold_listed if L == "TOTAL" or x["Location"] == L]
    ov.append([L, len(E), st["Available"], st["Sale in progress"], st["Customer assigned (status blank)"],
               st["Hold - do not sell"] + st["Rental"] + st["Transfer out noted (verify)"],
               num(sum(a["Qty Counted"] for a in A)), num(sum(a["Available Qty"] for a in A)),
               len({a["_pb"] for a in A if a["Qty Counted"]}),
               sum(1 for x in SL if x["Type"] == "Machine"),
               sum(1 for x in SL if x["Type"] != "Machine"), num(sum(x["Qty Counted on Tab"] or 0 for x in SL if x["Type"] != "Machine")),
               len([i for i in issues if (L == "TOTAL" or L in i["Location"]) and i["Severity"] == "High"])])
sum_table("1. On hand by location",
          ["Location", "Machines on hand", "Machines available", "Sale in progress (flagged, still on hand)", "Customer assigned, status blank",
           "Hold / rental / transfer-out", "Loose attachment units on hand",
           "Loose attachment units available", "Distinct attachment part #s on hand",
           "Machines moved to 'Sold - Still Listed'", "Attachment rows moved to 'Sold - Still Listed'", "Attachment units moved (were counted)",
           "High-severity issues"], ov,
          "Machines = one row per unit on the three Equipment tabs. Attachments = loose-attachment tabs only (mounted attachments ride with the machine). "
          "Sold, delivered or shipped units, machines whose serial is on the Sold Sheet, and loose attachments sold on their own or tied to a sold machine are NOT counted; they are on the 'Sold - Still Listed' tab.")''')
rep('''for j in range(3, 13):
    S.column_dimensions[get_column_letter(j)].width = 14''','''for j in range(3, 15):
    S.column_dimensions[get_column_letter(j)].width = 14''')
rep('''    "The Google Sheet is the source of truth.''','''    "Kelly confirmed that delivered, shipped and sold units are not on hand. They are left out of every count, the Compatibility availability and this Summary, and listed on the 'Sold - Still Listed' tab with the reason and the matching Sold Sheet row so they can be removed from the Google Sheet. Sale-in-progress units (Quoted, Submitted to KTC, etc.) stay on hand and are flagged.",
    "The Google Sheet is the source of truth.''')

# write tab
rep('''write_table(out.create_sheet("Used"), used_rows, freeze_col=5)''',
    '''write_table(out.create_sheet("Used"), used_rows, freeze_col=5)
write_table(out.create_sheet("Sold - Still Listed"), sold_listed, freeze_col=5)''')
rep('''             "Generic Tractor Attachments Here (fit not specified)"}''',
    '''             "Generic Tractor Attachments Here (fit not specified)", "Reason(s)", "Sold Sheet Entry"}''')
rep('''print("Wrote", OUT)''','''print("Wrote", OUT)
print("sold-still-listed", len(sold_listed), Counter((r["Type"], r["Location"]) for r in sold_listed))''')
open(p,'w').write(src)
print('ok')
