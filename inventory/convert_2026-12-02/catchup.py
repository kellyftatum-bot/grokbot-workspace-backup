# usage: python3 catchup.py export.xlsx prevdir newdir  -> rebuilds from old-layout tabs, prints cell patches for new tabs
import sys, os, subprocess, openpyxl, csv, json, warnings, datetime as dt
warnings.filterwarnings("ignore")
src, prev, new = sys.argv[1:4]
wb = openpyxl.load_workbook(src)
ren = {}
for ws in wb.worksheets:
    t = ws.title
    if "(old la" in t or t.endswith("(") or "(old layou" in t:
        pass
names = {"Sandy Equipment (old layout)": "Sandy Equipment", "Sandy Loose Attachments (old la": "Sandy Loose Attachments", "Springville Equipment (old layo": "Springville Equipment",
         "Springville Loose Attachments (": "Springville Loose Attachments", "St George  Equipment (old layou": "St George  Equipment", "St. George  Loose Attachments (": "St. George  Loose Attachments"}
for t in list(wb.sheetnames):
    if t in ("Sandy Equipment", "Sandy Loose Attachments", "Springville Equipment", "Springville Loose Attachments"): wb[t].title = "NEW " + t
for k, v in names.items(): wb[k].title = v
wb.save(f"{new}_src.xlsx")
os.makedirs(new, exist_ok=True)
env = dict(os.environ, SRC=f"{new}_src.xlsx", OUT=new)
for s in ["clean_build.py", "stage2.py", "stage3.py", "post.py"]: subprocess.run(["python3", s], env=env, stdout=subprocess.DEVNULL, check=True)
subprocess.run(["python3", "check.py", new], env=env, stdout=subprocess.DEVNULL, check=True)
subprocess.run(["python3", "finalize.py"], env=env, stdout=subprocess.DEVNULL, check=True)
def rd(d, t): return list(csv.reader(open(f"{d}/{t}.tsv"), delimiter="\t", quoting=csv.QUOTE_NONE))
out = {}
for t in ["Sandy Equipment", "Springville Equipment", "St. George Equipment", "Sandy Loose Attachments", "Springville Loose Attachments", "St. George Loose Attachments", "All Inventory", "All Attachments", "Review", "Counts", "Legend"]:
    a, b = rd(prev, t), rd(new, t)
    if len(a) != len(b): out[t] = "ROWCOUNT %d->%d" % (len(a), len(b)); continue
    p = []
    for i, (ra, rb) in enumerate(zip(a, b)):
        L = max(len(ra), len(rb)); ra += [""] * (L - len(ra)); rb += [""] * (L - len(rb))
        for j in range(L):
            if ra[j] != rb[j]: p.append((i, j, ra[j], rb[j]))
    if p: out[t] = p
json.dump(out, open(f"{new}_patch.json", "w"))
for t, p in out.items(): print(t, p if isinstance(p, str) else (len(p), p[:6]))
