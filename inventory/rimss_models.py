#!/usr/bin/env python3
"""RIMSS Wholegood Count export -> rimss_models_<date>.json (serial -> RIMSS model) for the build's 'RIMSS model is correct' rule (Kelly 10/22).
Usage: python3 rimss_models.py rimss/RIMSS_Wholegood_Count_2026-10-20.xlsx   (writes rimss_models_2026-10-20.json next to this script)"""
import sys, os, re, json, openpyxl, warnings
warnings.filterwarnings("ignore")
src = sys.argv[1]
m = re.search(r"(\d{4}-\d{2}-\d{2})", os.path.basename(src)); date = m.group(1) if m else "undated"
ws = openpyxl.load_workbook(src, read_only=True).active
it = ws.iter_rows(values_only=True); H = list(next(it))
s = lambda x: "" if x is None else str(x).strip()
ents = []
for r in it:
    d = dict(zip(H, r))
    if not d.get("Wholegood Id") or not s(d.get("Serial Number")): continue
    ents.append({"wgid": s(d["Wholegood Id"]), "location": s(d["Company Location"]), "make": s(d["Make"]), "model": s(d["Model"]),
                 "serial": s(d["Serial Number"]), "stock": s(d["Stock Number"]), "new_used": s(d["New Used"]), "description": s(d["Description"])})
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "rimss_models_%s.json" % date)
json.dump({"source": os.path.basename(src), "rule": "Kelly 10/22/2026: when a tracker serial matches a RIMSS serial, RIMSS's model and serial spelling are correct.",
           "entries": ents}, open(out, "w"), indent=0)
print(out, len(ents))
