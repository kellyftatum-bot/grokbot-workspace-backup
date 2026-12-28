import csv, collections
def rd(d, tab):
    rows = list(csv.reader(open(f"{d}/{tab}.tsv"), delimiter="\t", quoting=csv.QUOTE_NONE)); h = rows[0]
    return [dict(zip(h, r + [""] * (len(h) - len(r)))) for r in rows[1:]]
IGN = {"Source Row", "Inventory Check History", "Last Inventory Check"}
out = []
for tab, kind in [("Sandy Equipment", "eq"), ("Springville Equipment", "eq"), ("St. George Equipment", "eq"), ("Sandy Loose Attachments", "la"), ("Springville Loose Attachments", "la"), ("St. George Loose Attachments", "la")]:
    A, B = rd("base", tab), rd("live", tab)
    def items(rows):
        d = collections.defaultdict(list)
        for i, r in enumerate(rows):
            if kind == "eq" and r["Row Type"] != "Unit": continue
            if kind == "la" and r["Row Type"] not in ("Unit", "Count Line", "Single-Line Item"): continue
            if kind == "eq": k = (r["Serial Number"] or "?") + "|" + r["Machine Model"]
            else:
                grp = r["Fits (Machine Group)"]; k = f'{r["Attachment Part Number"]}|{r["Serial / ID"]}|{r["Row Type"]}'
            d[k].append((i + 2, r))
        return d
    a, b = items(A), items(B)
    for k in sorted(set(a) | set(b)):
        la, lb = a.get(k, []), b.get(k, [])
        for j in range(max(len(la), len(lb))):
            if j >= len(la): out.append((tab, "ADDED", k, f"new tab row {lb[j][0]}", lb[j][1])); continue
            if j >= len(lb): out.append((tab, "REMOVED", k, f"was tab row {la[j][0]} (source row {la[j][1]['Source Row']})", la[j][1])); continue
            ra, rb = la[j][1], lb[j][1]
            ch = [(c, ra[c], rb[c]) for c in ra if c not in IGN and ra[c] != rb.get(c)]
            if ch: out.append((tab, "CHANGED", k, f"tab row {lb[j][0]}", ch))
import json
json.dump(out, open("unit_diff.json", "w"), indent=0)
cnt = collections.Counter((o[0], o[1]) for o in out)
for k, v in sorted(cnt.items()): print(k, v)
for o in out:
    if o[1] != "CHANGED" or o[0].endswith("Equipment"): print(o[0], o[1], o[2], o[3], o[4] if o[1] == "CHANGED" else {k: v for k, v in o[4].items() if v and k in ("Branch","Location","Machine Model","Serial Number","Status","Salesman","Customer / Sales Order","QTY","Description","Source Row")})
