import csv, json, os, re, collections, sys, openpyxl, datetime as dt, warnings
warnings.filterwarnings("ignore")
O = os.environ["OUT"]
TPL = openpyxl.load_workbook("../cleanup_2026-12-02/copy_after_edit7.xlsx")
def rd(tab): return [r for r in csv.reader(open(f"{O}/{tab}.tsv"), delimiter="\t", quoting=csv.QUOTE_NONE)]
def wr(tab, rows):
    with open(f"{O}/{tab}.tsv", "w") as f:
        for r in rows: f.write("\t".join(r) + "\n")
dl = TPL["Dropdown Lists"]
LISTS = {dl.cell(1, j).value: [str(dl.cell(i, j).value) for i in range(2, 1001) if dl.cell(i, j).value not in (None, "")] for j in range(1, 9)}
SAL = {'CHRIS':'Chris','CORY':'Cory','DAVE':'David','Dave':'David','DAVID':'David','KADEN':'Kaden','KENNY':'Kenny','RANDY':'Randy','randy':'Randy',
       'JORDAN':'Jordan','Jordan?':'Jordan','DO NOT SELL':'','parts missing':'','STG':''}
LOC = {'Assembley':'Assembly','Yd':'Yard','yard':'Yard','repair':'Repair area','repair area':'Repair area','CANOPY':'Canopy','canopy':'Canopy','crate':'Crate','dock':'Dock',
       'Done line':'Done Line','Front lot':'Front Lot','front Lot':'Front Lot','front lot':'Front Lot','i8':'I8','lobby':'Lobby','SHOWROOM':'Showroom','Show Room':'Showroom',
       'Vidmar/parts':'Vidmar/Parts','vidmar/parts':'Vidmar/Parts','buckets':'Bucket Area'}
MOD = {'BX23s':'BX23S','SVL65-2sHCC':'SVL65-2SHCC'}
CI = {k: {v.lower(): v for v in LISTS[k]} for k in LISTS}
def norm(listname, m, v):
    if v in m: return m[v]
    if v and v not in LISTS[listname] and v.lower() in CI[listname]: return CI[listname][v.lower()]
    return v
HOLD_SERIAL = "KBCDZ18CTT3A16206"
cleared = []
def fix(tab, rows):
    h = rows[0]; ix = {c: i for i, c in enumerate(h)}
    for ri, r in enumerate(rows[1:]):
        r += [""] * (len(h) - len(r))
        if "Location" in ix: r[ix["Location"]] = norm("Location", LOC, r[ix["Location"]])
        if "Machine Model" in ix: r[ix["Machine Model"]] = norm("Machine Model", MOD, r[ix["Machine Model"]])
        if "Salesman" in ix:
            old = r[ix["Salesman"]]; new = norm("Salesman", SAL, old)
            if old and not new: cleared.append((tab, str(ri + 2), old, r[ix["Source Row"]] if "Source Row" in ix else ""))
            r[ix["Salesman"]] = new
        if "Serial Number" in ix and r[ix["Serial Number"]] == "KBUM3CDCCS8G18537" and r[ix["Machine Model"]] == "M4": r[ix["Machine Model"]] = "M4D-071HDC12"
        if "PDI Done" in ix and r[ix["PDI Done"]] == "No": r[ix["PDI Done"]] = ""
        if "Serial Number" in ix and r[ix["Serial Number"]] == HOLD_SERIAL and r[ix["Branch"]] == "Sandy":
            r[ix["Status"]] = "Hold - do not sell"; r[ix["Status Group"]] = "On Hand"
    return rows
DATA = ["Sandy Equipment", "Springville Equipment", "St. George Equipment", "Sandy Loose Attachments", "Springville Loose Attachments", "St. George Loose Attachments", "All Inventory", "All Attachments"]
T = {t: fix(t, rd(t)) for t in DATA}
for t in DATA: wr(t, T[t])
# Review edits
rv = rd("Review")
for r in rv[1:]:
    if r[1] == "Hold / do-not-sell note" and r[6] == HOLD_SERIAL:
        r[7] = "DO NOT SELL was written in the Salesman column; Salesman cleared and Status set to Hold - do not sell (Status Group On Hand) on 2026-12-02"
    if r[1] == "Notes in Salesman / Customer columns":
        where = collections.defaultdict(list)
        for tab, srow, old, _ in cleared:
            if not tab.startswith("All "): where[tab].append(srow)
        r[7] = "Several Sandy rows have condition notes (e.g. 'NEEDS THUMB, COUPLER') in the Salesman or Purchasing Customer columns; left in place as entered. On 2026-12-02 the Salesman entries DO NOT SELL, parts missing and STG were cleared (" + "; ".join(f"{t} row{'s' if len(v)>1 else ''} " + (", ".join(v[:-1]) + " and " + v[-1] if len(v) > 1 else v[0]) for t, v in where.items()) + "); Sandy Equipment row 22 is now Status Hold - do not sell"
wr("Review", rv)
json.dump(cleared, open(f"{O}/cleared.json", "w"))
# Counts regenerate (status table with Hold after Quoted)
ai = T["All Inventory"]; h = ai[0]; ix = {c: i for i, c in enumerate(h)}; ai = ai[1:]
ct = rd("Counts")
BR = ["Sandy", "Springville", "St. George"]
c2 = collections.Counter((r[ix["Status"]], r[ix["Branch"]]) for r in ai)
order = ["On Hand", "Quoted", "Hold - do not sell", "Pending - Sales Order", "Pending - Docs Sent to Customer", "Pending - Waiting on Customer Docs", "Pending - Final Signature",
         "Pending - Waiting on Items to Complete Sale", "Pending - Waiting on Attachments", "Pending - Submitted to KTC", "Sold - Not Delivered", "Sold", "Needs Review", "Unclear - See Original Status"]
i0 = [i for i, r in enumerate(ct) if r and r[0] == "Status"][0]
i1 = [i for i, r in enumerate(ct) if i > i0 and (not r or not r[0])][0]
new = []
for st in order + sorted({r[ix["Status"]] for r in ai} - set(order)):
    tot = sum(c2[(st, b)] for b in BR)
    if tot: new.append([st] + [str(c2[(st, b)]) for b in BR] + [str(tot)])
ct = ct[:i0 + 1] + new + ct[i1:]
wr("Counts", ct)
print("cleared", cleared)
