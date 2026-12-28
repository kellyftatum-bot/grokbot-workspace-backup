import openpyxl, sys
from collections import Counter, defaultdict
def tab(p, name):
    ws = openpyxl.load_workbook(p, read_only=True)[name]
    rows = list(ws.iter_rows(values_only=True)); h = rows[0]
    return [dict(zip(h, r)) for r in rows[1:]]
A, B = sys.argv[1], sys.argv[2]
ea, eb = tab(A, "Equipment"), tab(B, "Equipment")
ka = {(r["Location"], r["Model"], str(r["Serial #"])): r for r in ea}; kb = {(r["Location"], r["Model"], str(r["Serial #"])): r for r in eb}
print("MACHINES added:"); [print("  +", k, "|", kb[k]["Sale Status (raw)"], "|", kb[k]["Date-In"], "|", kb[k]["Source Tab"]) for k in sorted(set(kb) - set(ka), key=str)]
print("MACHINES removed:"); [print("  -", k, "|", ka[k]["Sale Status (raw)"]) for k in sorted(set(ka) - set(kb), key=str)]
ch = [(k, f, ka[k][f], kb[k][f]) for k in set(ka) & set(kb) for f in ("Derived Status", "Sale Status (raw)", "Customer / SO# (raw)", "Lot / Spot", "Salesman") if ka[k][f] != kb[k][f]]
print("MACHINE field changes:", len(ch)); [print("  ~", c) for c in sorted(ch, key=str)[:40]]
aa, ab = tab(A, "Attachments"), tab(B, "Attachments")
def agg(rows):
    d = Counter()
    for r in rows: d[(r["Location"], str(r["Part #"]).upper())] += r["Qty Counted"] or 0
    return d
ga, gb = agg(aa), agg(ab)
dl = {k: gb[k] - ga[k] for k in set(ga) | set(gb) if gb[k] != ga[k]}
print("ATTACHMENT qty changes (location, part): delta"); [print("  ", k, ("+" if v > 0 else "") + str(v), "(%s -> %s)" % (ga[k], gb[k])) for k, v in sorted(dl.items(), key=str)]
loc = defaultdict(int)
for (l, p), v in dl.items(): loc[l] += v
print("attachment delta by location", dict(loc))
sa = Counter((r["Location"], r["Derived Status"]) for r in aa); sb = Counter((r["Location"], r["Derived Status"]) for r in ab)
print("attachment row status changes", {k: sb[k] - sa[k] for k in set(sa) | set(sb) if sb[k] != sa[k]})
oa, ob = tab(A, "On Order"), tab(B, "On Order")
c = lambda rows: Counter((r["Vendor"], r["Location"], r["Item Class"], r["Derived Status"].split(" (")[0]) for r in rows if r["Counts as On Order"] == "Yes")
ca, cb = c(oa), c(ob)
print("ON ORDER counted line changes", {k: cb[k] - ca[k] for k in set(ca) | set(cb) if cb[k] != ca[k]})
pa = {(r["Source File"], r["Source Row"]): r for r in oa}; pb = {(r["Source File"], r["Source Row"]): r for r in ob}
for k in pa:
    if k in pb and pa[k]["Counts as On Order"] != pb[k]["Counts as On Order"]:
        print("  on-order line now", pb[k]["Derived Status"], "|", pb[k]["Part # / Model"], pb[k]["Location"], pb[k]["Qty"], pb[k]["Delivery Date"])
