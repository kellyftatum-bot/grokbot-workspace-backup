import json, re, collections, os
B = "/workspace/inventory/cleanup_2026-12-02"; O = B + "/out"
d = json.load(open(O + "/stage1.json")); REVIEW = json.load(open(O + "/stage2.json"))["REVIEW"]
EQ_COLS, LA_COLS = d["EQ_COLS"], d["LA_COLS"]
def cellfix(v):
    v = "" if v is None else str(v)
    v = v.replace("\t", " ").replace("\n", " ").replace("\r", " ")
    if v[:1] in ("=", "+") : v = "'" + v
    return v
def write(name, header, rows):
    with open(f"{O}/{name}.tsv", "w") as f:
        for r in [header] + rows: f.write("\t".join(cellfix(x) for x in r) + "\n")
meta = {}
for tab, rows in d["EQ_ROWS"].items():
    write(tab, EQ_COLS, rows); meta[tab] = dict(rows=len(rows), cols=len(EQ_COLS), kind="eq")
for tab, rows in d["LA_ROWS"].items():
    write(tab, LA_COLS, rows); meta[tab] = dict(rows=len(rows), cols=len(LA_COLS), kind="la")
I = {c: i for i, c in enumerate(EQ_COLS)}; J = {c: i for i, c in enumerate(LA_COLS)}
AI_COLS = ["Branch", "Location", "Machine Model", "Serial Number", "Status", "Status Group", "Wholegood Attachments",
           "Salesman", "Customer / Sales Order", "Notes", "Intake Date", "Out Date", "Last Inventory Check", "Model Group", "Source Tab", "Source Row"]
ai = [[u[I[c]] if c in I else u[-1] for c in AI_COLS] for u in d["ALL_UNITS"]]
write("All Inventory", AI_COLS, ai); meta["All Inventory"] = dict(rows=len(ai), cols=len(AI_COLS), kind="ai")
AA_COLS = ["Branch", "Location", "Fits (Machine Group)", "Attachment Part Number", "Description", "Serial / ID", "QTY", "Status", "Status Group",
           "Salesman", "Customer / Sales Order", "Notes", "Last Inventory Check", "Source Tab", "Source Row"]
aa = [[a[J[c]] if c in J else a[-1] for c in AA_COLS] for a in d["ALL_ATT"] if a[J["Status Group"]] != "Not On Hand"]
excluded_att = sum(1 for a in d["ALL_ATT"] if a[J["Status Group"]] == "Not On Hand")
write("All Attachments", AA_COLS, aa); meta["All Attachments"] = dict(rows=len(aa), cols=len(AA_COLS), kind="aa", excluded_qty0=excluded_att)
# Review
RV_COLS = ["#", "Issue Type", "Tab", "Source Row", "Branch", "Model / Part", "Serial / ID", "Detail"]
rv = [[i + 1] + x for i, x in enumerate(REVIEW)]
write("Review", RV_COLS, rv); meta["Review"] = dict(rows=len(rv), cols=len(RV_COLS), kind="rv")
# Counts (static values)
BR = ["Sandy", "Springville", "St. George"]
GRP = ["On Hand", "Pending", "Sold", "Review"]
cnt = collections.Counter((r[0], r[5]) for r in ai)
rows = [["EQUIPMENT UNITS BY BRANCH AND STATUS GROUP (from All Inventory, as of 2026-12-02)", "", "", "", "", ""],
        ["Branch"] + GRP + ["Total"]]
for b in BR:
    rows.append([b] + [cnt[(b, g)] for g in GRP] + [sum(cnt[(b, g)] for g in GRP)])
rows.append(["Total"] + [sum(cnt[(b, g)] for b in BR) for g in GRP] + [len(ai)])
other = [r for r in ai if r[0] not in BR or r[5] not in GRP]
assert not other, other[:3]
rows += [[""], ["EQUIPMENT UNITS BY STATUS AND BRANCH"], ["Status"] + BR + ["Total"]]
sts = collections.OrderedDict()
order = ["On Hand", "Quoted", "Pending - Sales Order", "Pending - Docs Sent to Customer", "Pending - Waiting on Customer Docs", "Pending - Final Signature",
         "Pending - Waiting on Items to Complete Sale", "Pending - Waiting on Attachments", "Pending - Submitted to KTC", "Sold - Not Delivered", "Sold", "Needs Review", "Unclear - See Original Status"]
c2 = collections.Counter((r[4], r[0]) for r in ai)
for st in order + sorted({r[4] for r in ai} - set(order)):
    tot = sum(c2[(st, b)] for b in BR)
    if tot: rows.append([st] + [c2[(st, b)] for b in BR] + [tot])
rows += [[""], ["EQUIPMENT NOT YET SOLD BY MODEL GROUP (On Hand + Pending + Review)"], ["Model Group"] + BR + ["Total"]]
c3 = collections.Counter((r[13], r[0]) for r in ai if r[5] != "Sold")
groups = []
for r in ai:
    if r[13] not in groups: groups.append(r[13])
for g in groups:
    tot = sum(c3[(g, b)] for b in BR)
    if tot: rows.append([g or "(no model group)"] + [c3[(g, b)] for b in BR] + [tot])
rows += [[""], ["LOOSE ATTACHMENTS BY BRANCH AND STATUS GROUP (serial/ID lines, count lines and single-line items; QTY not summed)"], ["Branch", "On Hand", "Pending", "Sold", "Review", "Not On Hand (QTY 0)", "Total"]]
c4 = collections.Counter((a[J["Branch"]], a[J["Status Group"]]) for a in d["ALL_ATT"])
G4 = ["On Hand", "Pending", "Sold", "Review", "Not On Hand"]
for b in BR: rows.append([b] + [c4[(b, g)] for g in G4] + [sum(c4[(b, g)] for g in G4)])
rows.append(["Total"] + [sum(c4[(b, g)] for b in BR) for g in G4] + [len(d["ALL_ATT"])])
write("Counts", [], rows[0:0]) if False else None
with open(f"{O}/Counts.tsv", "w") as f:
    for r in rows: f.write("\t".join(cellfix(x) for x in r) + "\n")
meta["Counts"] = dict(rows=len(rows) - 1, cols=7, kind="ct", section_rows=[i for i, r in enumerate(rows) if r and str(r[0]).startswith(("EQUIPMENT", "LOOSE"))],
                      header_rows=[i for i, r in enumerate(rows) if r and r[0] in ("Branch", "Status", "Model Group")])
# Legend
SM = d["STATUS_MAP"]
leg = [["ABOUT THIS COPY", "", ""],
       ["Made", "2026-12-02 as a copy of 'BEC wholegoods inventory'. The original file was not changed.", ""],
       ["Updates", "This copy does not update from the original. All Inventory, All Attachments and Counts are values taken from this copy's cleaned store tabs on 2026-12-02 and do not recalculate when store tabs are edited.", ""],
       ["Store tabs", "Sandy / Springville / St. George Equipment and Loose Attachments tabs were rebuilt with one column set per tab type. Every inventory row from the original is kept; only completely empty rows were left out (listed on Review). Source Row = the row number on the original tab.", ""],
       ["Original layout", "The original-layout store tabs are kept at the end of this file (hidden, named '... (original layout)') for reference.", ""],
       ["Dates", "All dates are YYYY-MM-DD. Inventory headers without a year (e.g. 'Inventoried 11/5') are read as 2026.", ""],
       ["", "", ""],
       ["EQUIPMENT TAB COLUMN MAPPING", "", ""], ["Clean column", "Sandy Equipment (original)", "Springville / St. George Equipment (original)"]]
eqmap = [("Branch", "F Branch", "G Location (store name)"), ("Location", "G Location", "H (unlabeled lot spot)"), ("Machine Model", "D Machine Model", "E Model"),
         ("Serial Number", "E Serial Number", "F Serial #"), ("Status / Status Group", "J Status (standardized)", "K Sale Status (standardized)"),
         ("Wholegood Attachments", "K Wholegood Attachments", "L Mounted Attachments (St. George header read '2522422')"), ("Salesman", "H Salesman", "I Salesman"),
         ("Customer / Sales Order", "I Purchasing Customer", "J Customer and Sale Order Number"), ("Notes", "M Notes", "N Notes"), ("KEY", "L (unlabeled)", "M KEY"),
         ("Intake Date", "N Intake Date", "O Date-In"), ("Out Date", "O (unlabeled Date-Out)", "P Date-Out"), ("PDI Done", "P PDI", "Q PDI'd"),
         ("Hours at Last Inventory", "(none)", "Springville D Hours at last Inventory; St. George (none)"),
         ("Last Inventory Check / Inventory Check History", "A-C Inventoried 11/5, 11/16, 11/20", "Springville A-C Date Inventoried 11/10/26, 11/19/26, 10/16/26; St. George A-D 2026-09-29, 2026-07-15, 2026-08-14, 2026-10-26"),
         ("Highlight in Source", "Red / green / yellow row fill in the original", "same"), ("Model Group", "Gray model header rows", "same"),
         ("Other Data (unlabeled columns)", "Q-AH unlabeled checkboxes (only checked values kept)", "(none)"),
         ("Original Status Text", "J as entered", "K as entered")]
leg += [list(x) for x in eqmap]
leg += [["", "", ""], ["LOOSE ATTACHMENT TAB COLUMN MAPPING", "", ""], ["Clean column", "Sandy (original)", "Springville / St. George (original)"]]
lamap = [("Fits (Machine Group)", "A group heading (e.g. 'K008 / U10')", "A group heading"), ("Location", "(none)", "Springville A LOCATION (e.g. TENT); St. George (none)"),
         ("Attachment Part Number", "D Attachments", "E Attachments"), ("Description", "E on part rows", "F on part rows"),
         ("Serial / ID", "E on serial lines", "F on serial lines"), ("QTY / QOO", "G QTY / F QOO", "Springville G QTY; St. George H QTY / G QOO"),
         ("Salesman / Customer / Status / Notes", "H / I / J / K", "Springville H / I / J / K; St. George I / J / K / L"),
         ("Inventory checks", "B-C Inventoried 11/13, 11/18", "Springville B-D 9/17/26, 10/5/26, 11/11/26; St. George B-D 2026-07-15, 2026-08-27, 2026-11-11"),
         ("Row Type", "Fits Group = machine heading; Part = part-number heading line (its serial/count lines follow); Single-Line Item = part-number line with no lines under it that carries its own QTY, check marks or sale info (the line is the item); Unit = serial/ID line; Count Line = QTY line without a serial", "same")]
leg += [list(x) for x in lamap]
leg += [["", "", ""], ["STATUS MAPPING", "", ""], ["Original value", "Status (clean)", "Status Group"]]
seen = set()
for raw, st, g, k in sorted(SM, key=lambda x: (["On Hand", "Pending", "Sold", "Not On Hand", "Review"].index(x[2]) if x[2] in ["On Hand", "Pending", "Sold", "Not On Hand", "Review"] else 9, x[1])):
    if k <= 0 or (raw, st) in seen: continue
    seen.add((raw, st)); leg.append([raw, st, g])
leg += [["", "", ""], ["ROW TYPES", "", ""], ["Model Group", "Gray heading row for a machine family; attachments listed on it are the family's attachment part numbers", ""],
        ["Unit", "One machine (equipment tabs) or one serial/ID line (attachment tabs)", ""], ["Single-Line Item", "Attachment part-number line with nothing listed under it but with its own QTY, check marks or sale info; counted as one line in All Attachments and Counts", ""], ["Incomplete Row", "Row with some data but no model/serial; kept and listed on Review", ""]]
with open(f"{O}/Legend.tsv", "w") as f:
    for r in leg: f.write("\t".join(cellfix(x) for x in r) + "\n")
meta["Legend"] = dict(rows=len(leg) - 1, cols=3, kind="lg", section_rows=[i for i, r in enumerate(leg) if r[0].isupper() and len(r[0]) > 8],
                      header_rows=[i for i, r in enumerate(leg) if r[0] in ("Clean column", "Original value")])
json.dump(meta, open(O + "/meta.json", "w"), indent=1)
for k, v in meta.items(): print(k, {a: b for a, b in v.items() if a not in ("section_rows", "header_rows")})
print(rows[:8])
