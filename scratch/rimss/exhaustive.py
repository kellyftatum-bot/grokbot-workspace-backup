import openpyxl, re, sys, collections, warnings, json
warnings.filterwarnings("ignore")
OUT, TRK, RIM = sys.argv[1:4]
def N(x):
    k = re.sub(r"[^A-Z0-9]", "", str(x if x is not None else "").upper()); return (k.lstrip("0") or k) if k.isdigit() else k
TAG = re.compile(r"(RENTAL|RETNAL|STG|SPR|SP|SG)$")
def toks(v):
    t = str(v if v is not None else "").upper(); out = set()
    for a in re.split(r"[^A-Z0-9-]+", t):
        if not a: continue
        out.add(N(a)); bits = [b for b in a.split("-") if b]
        for i in range(len(bits)):
            for j in range(i + 1, len(bits) + 1): out.add(N("".join(bits[i:j])))
    out |= {TAG.sub("", x) for x in list(out)}
    whole = N(t); out.add(whole)
    return {x for x in out if len(x) >= 4}
def cells(path, skip=()):
    wb = openpyxl.load_workbook(path, read_only=True); idx = collections.defaultdict(set)
    for ws in wb.worksheets:
        if ws.title in skip: continue
        rows = ws.iter_rows(values_only=True); hdr = next(rows, None)
        for r in rows:
            rid = r[0] if r else None
            for v in r:
                if v in (None, "") or isinstance(v, (bool, float)) : continue
                for k in toks(v): idx[k].add((ws.title, str(rid)))
    return idx
o = openpyxl.load_workbook(OUT, read_only=True)
t1 = list(o["1 In RIMSS not tracker"].iter_rows(values_only=True)); h1 = t1[0]
t2 = list(o["2 In tracker not RIMSS"].iter_rows(values_only=True)); h2 = t2[0]
TI = cells(TRK); RI = cells(RIM)
def keys(*vals):
    ks = set()
    for v in vals:
        k = N(v)
        if len(k) >= 4: ks.add(k); ks.add(TAG.sub("", k))
    return {k for k in ks if len(k) >= 4}
res = {"tab1": [], "tab2": []}
for r in t1[1:]:
    d = dict(zip(h1, r)); ks = keys(d["Serial"], d["Stock #"])
    hits = sorted({h for k in ks for h in TI.get(k, ())})
    res["tab1"].append(dict(wg=d["Wholegood Id"], loc=d["RIMSS Location"], model=d["Model"], ser=d["Serial"], stk=d["Stock #"], note=d["Notes / flags"] or "", hits=hits))
for r in t2[1:]:
    d = dict(zip(h2, r)); ks = keys(d["Serial"])
    hits = sorted({h for k in ks for h in RI.get(k, ())})
    res["tab2"].append(dict(id=d[h2[2]], loc=d[h2[0]], part=d[h2[3]], ser=d["Serial"], note=d[h2[-1]] or "", hits=hits))
json.dump(res, open(OUT + ".exh.json", "w"), indent=0, default=str)
for tab in ("tab1", "tab2"):
    hit = [x for x in res[tab] if x["hits"]]
    print(tab, "rows", len(res[tab]), "with any hit", len(hit), "| hit & no note", sum(1 for x in hit if not x["note"]))
    print(collections.Counter(h[0] for x in hit for h in x["hits"]))
