#!/usr/bin/env python3
"""Independent re-computation of RIMSS compare tabs 1, 2, 4 (global min-cost matching, separate key code).
usage: indep_check.py RIMSS.xlsx TRACKER.xlsx MAIN_OUT.xlsx"""
import sys, re, collections, warnings, json
warnings.filterwarnings("ignore")
import openpyxl, networkx as nx
RIM, TRK, MAIN = sys.argv[1:4]
TAGS = ("RENTAL", "RETNAL", "STG", "SPR", "SP", "SG")

def clean(v):
    t = "".join(ch for ch in str(v if v is not None else "").upper() if ch.isalnum())
    if t.isdigit():
        t = t.lstrip("0") or "0"
    return t
def untag(t):
    for g in TAGS:
        if t.endswith(g) and len(t) - len(g) >= 6:
            return t[: -len(g)]
    return t
def store(v):
    v = str(v or "").split("/")[-1].strip().lower().replace(".", "")
    return {"sandy": "Sandy", "springville": "Springville", "st george": "St. George"}.get(v, str(v or "").strip())
def partkey(p):
    k = clean(p)
    if len(k) >= 5 and k[0].isalpha() and k[1:5].isdigit() and (k.endswith("WB") or k.endswith("08")):
        k = k[:-2]
    return k
def same_part(a, b):
    a, b = partkey(a), partkey(b)
    return len(a) >= 4 and len(b) >= 4 and (a[:5] == b[:5])
def pinlike(raw):
    raw = str(raw or ""); k = clean(raw)
    return ("-" not in raw and " " not in raw and len(k) >= 14 and any(c.isalpha() for c in k) and any(c.isdigit() for c in k))
def digits(k): return sum(c.isdigit() for c in k)

# ---------- RIMSS
ws = openpyxl.load_workbook(RIM).active
hdr = [c.value for c in ws[1]]
R = []
for row in ws.iter_rows(min_row=2, values_only=True):
    d = dict(zip(hdr, row))
    if not d.get("Wholegood Id"): continue
    ser, stk = clean(d["Serial Number"]), clean(d["Stock Number"])
    ids = {x for x in (ser, stk) if len(x) >= 4}
    for x in list(ids):
        u = untag(x); ids.add(u)
        m = re.match(r"^([A-Z]{1,2}\d{4})[A-Z](\d+)$", u)      # variant letter K7910B9007 -> K79109007
        if m: ids.add(m.group(1) + m.group(2))
    parts = {p for p in (d["Model"], str(d["Description"] or "").split(" ")[0], str(d["Serial Number"] or "").split("-")[0]) if len(clean(p)) >= 4}
    R.append(dict(wg=d["Wholegood Id"], loc=store(d["Company Location"]), ser=ser, rawser=d["Serial Number"], stk=stk, ids=ids, parts=parts,
                  model=d["Model"], desc=d["Description"], pin=pinlike(d["Serial Number"])))

# ---------- tracker
wb = openpyxl.load_workbook(TRK, read_only=True)
def rows(name):
    it = wb[name].iter_rows(values_only=True); h = next(it)
    return [dict(zip(h, r)) for r in it if any(v not in (None, "") for v in r)]
U = []
for e in rows("Equipment"):
    U.append(dict(id=e["Record ID"], kind="M", loc=e["Location"], part=e["Model"], ids={clean(e["Serial #"])} - {""}, weak=set(), qty=1,
                  text=" ".join(str(e.get(c) or "") for c in ("Mounted Attachments", "Notes"))))
for u in rows("Used"):
    U.append(dict(id=u["Record ID"], kind="M", loc=store(u.get("RIMSS Location")) if u.get("RIMSS Location") else "", part=u["Model"],
                  ids={clean(u["Serial #"])} - {""}, weak=set(), qty=1, text=""))
for a in rows("Attachments"):
    raw, sp, alt, notes = (str(a.get(c) or "") for c in ("Serial / ID (raw)", "Serial (parsed)", "Alt Tag (SN: note)", "Notes"))
    vals = [raw, sp, alt] + re.findall(r"(?:serial|s/?n)\s*[:#]?\s*([A-Za-z0-9][A-Za-z0-9-]{3,})", notes + " " + raw, re.I)
    ids, weak = set(), set()
    for v in vals:
        c = clean(v)
        if len(c) >= 4: ids.add(c); ids.add(untag(c))
        if len(c) >= 4 and a["Part #"] and not c.startswith(partkey(a["Part #"])):
            ids.add(partkey(a["Part #"]) + c); ids.add(untag(partkey(a["Part #"]) + c))
        bits = [b for b in re.split(r"[-\s]+", v) if b]
        if len(bits) >= 2:
            tail = clean(bits[-1])
            if len(tail) >= 5 and digits(tail) >= 5:
                ids.add(tail); (weak.add(tail) if len(tail) < 6 else None)
        if re.search(r"\d{4,}-\d{4,}-\d$", v): ids.add(clean(v[:-2]))
    ids = {i for i in ids if len(i) >= 4}
    partonly = not (ids - {clean(a["Part #"]), partkey(a["Part #"])})
    U.append(dict(id=a["Record ID"], kind="A", loc=a["Location"], part=a["Part #"], desc=a["Description"], ids=set() if partonly else ids, weak=weak,
                  qty=int(a["Qty Counted"] or 0), partonly=partonly, text=""))
for x in rows("Sold - Still Listed"):
    U.append(dict(id=x["Record ID"], kind="S", loc=x["Location"], part=x["Model / Part #"], ids={clean(x["Serial"])} - {""}, weak=set(),
                  qty=max(1, int(x["Qty Counted on Tab"] or 0)), text=""))
byid = collections.defaultdict(list)
for u in U:
    for i in u["ids"]: byid[i].append(u)

# ---------- candidate edges + global min-cost flow
G = nx.DiGraph(); G.add_node("s"); G.add_node("t")
for j, u in enumerate(U):
    cap = (u["qty"] if u.get("partonly") else max(1, u["qty"])) if u["kind"] == "A" else 1   # listed-but-uncounted serialized rows still match (tab 3 reports them)
    if cap > 0: G.add_edge(("u", j), "t", capacity=cap, weight=0)
uidx = {id(u): j for j, u in enumerate(U)}
edges = 0
import os
DEBUG = set(os.environ.get('DBG','').split(','))
amb = set()
for i, r in enumerate(R):
    G.add_edge("s", ("r", i), capacity=1, weight=0)
    G.add_edge(("r", i), "t", capacity=1, weight=1000)          # leave unmatched
    strong = len(r["ser"]) >= 8 or (len(r["ser"]) >= 6 and digits(r["ser"]) >= 6)
    cands = {}
    for k in r["ids"]:
        for u in byid.get(k, []):
            if k in u["weak"] and not any(same_part(u["part"], p) for p in r["parts"]): continue
            if not (strong or u["kind"] == "M" or any(same_part(u["part"], p) for p in r["parts"])) and k in (r["ser"], r["stk"]): continue
            if k not in (r["ser"], r["stk"]) and not any(same_part(u["part"], p) for p in r["parts"]): continue   # variant keys need part agreement
            j0 = uidx[id(u)]
            c0 = 0 if k == r["ser"] else (1 if k == r["stk"] else 5)
            cands[j0] = min(c0, cands.get(j0, 99))
    if any(c == 0 for c in cands.values()): cands = {j: c for j, c in cands.items() if c == 0}   # full serial beats stock-#/variant hits
    if str(r["wg"]) in DEBUG: print("DEBUG", r["wg"], r["ids"], {U[j]["id"]: c for j, c in cands.items()})
    if len(cands) > 1:      # same ID on several of our rows: resolve only if unambiguous, else leave unmatched (flag, don't guess)
        cl = list(cands)
        here = [j for j in cl if U[j]["loc"] == r["loc"]]
        if len(here) == 1: cl = here
        if len(cl) > 1 and all(U[j]["kind"] == "A" for j in cl):
            counted = [j for j in cl if U[j]["qty"] and (U[j]["loc"] == r["loc"] or len({U[x]["loc"] for x in cl}) == 1)]
            if len(counted) == 1: cl = counted
        cands = {j: cands[j] for j in cl} if len(cl) == 1 else {}
        if not cands: amb.add(i)
    in_text = len(r["ser"]) >= 5 and any(re.search(r"(?<![A-Z0-9])(?:%s|%s)(?![A-Z0-9])" % (re.escape(str(r["rawser"]).strip().upper()),
                  re.escape(re.sub(r"^([A-Z]{1,2}\d{4})[A-Z]", r"\1", str(r["rawser"]).strip().upper()))), u["text"].upper()) for u in U if u["kind"] == "M")
    if not in_text and i not in amb:      # serial-less rows of the same part (also a fallback when the ID twin is taken)      # serial-less rows of the same part
        keys = {k for k in (r["ser"], r["stk"], clean(r["model"]), partkey(r["ser"]), partkey(r["stk"]), partkey(r["model"])) if len(k) >= 4}
        for j, u in enumerate(U):
            if u["kind"] == "A" and u.get("partonly") and u["qty"] and (clean(u["part"]) in keys or partkey(u["part"]) in keys):
                cands.setdefault(j, 50)
    for j, c in cands.items():
        if ("u", j) not in G: continue
        magree = 0 if (partkey(U[j]["part"])[:5] and clean(r["model"]).startswith(partkey(U[j]["part"])[:5])) else 2
        G.add_edge(("r", i), ("u", j), capacity=1, weight=c + magree + (0 if U[j]["loc"] == r["loc"] else 20)); edges += 1
flow = nx.max_flow_min_cost(G, "s", "t")
match = {}
for i in range(len(R)):
    for n, f in flow[("r", i)].items():
        if f and n != "t": match[i] = n[1]
used = collections.Counter(match.values())

# ---------- recompute categories
mounted = {}
for i, r in enumerate(R):
    if i in match or len(r["ser"]) < 5: continue
    pat = re.compile(r"(?<![A-Z0-9])" + re.escape(str(r["rawser"]).strip().upper()) + r"(?![A-Z0-9])")
    pat2 = re.compile(r"(?<![A-Z0-9])" + re.escape(re.sub(r"^([A-Z]{1,2}\d{4})[A-Z]", r"\1", str(r["rawser"]).strip().upper())) + r"(?![A-Z0-9])")
    for u in U:
        if u["kind"] == "M" and (pat.search(u["text"].upper()) or pat2.search(u["text"].upper())): mounted[i] = u["id"]; break
tab1 = {r["wg"]: r for i, r in enumerate(R) if i not in match}
tab2 = {u["id"]: u for j, u in enumerate(U) if not used[j] and u["kind"] in ("M", "A") and (u["kind"] == "M" or (u["ids"] and u["qty"]))}
# tab 4: per (part, loc) unit counts; RIMSS part = matched tracker part, else model/desc/serial head
rc, tc = collections.Counter(), collections.Counter()
for i, r in enumerate(R):
    j = match.get(i)
    if j is not None and U[j]["kind"] == "M": continue
    if j is None and r["pin"]: continue
    if j is not None and U[j]["part"]:
        p = partkey(U[j]["part"])
    else:
        d0 = clean(str(r["desc"] or "").split(" ")[0])
        p = next((partkey(c) for c in (clean(r["model"]), d0 if any(ch.isdigit() for ch in d0) else "", clean(str(r["rawser"] or "").split("-")[0])) if len(c) >= 4), clean(r["desc"])[:12] or "?")
    rc[(p, r["loc"])] += 1
for u in U:
    if u["kind"] == "A" and u["qty"]: tc[(partkey(u["part"]) or clean(u.get("desc"))[:12], u["loc"])] += u["qty"]
ks = sorted({k for k, _ in set(rc) | set(tc)}, key=len)
canon = {k: next((c for c in ks if 6 <= len(c) < len(k) and k.startswith(c)), k) for k in ks}
def fold(c):
    o = collections.Counter()
    for (k, L), v in c.items(): o[(canon[k], L)] += v
    return o
rc, tc = fold(rc), fold(tc)
tab4 = {k: (rc[k], tc[k]) for k in set(rc) | set(tc) if rc[k] != tc[k]}

# ---------- diff against the main output
mw = openpyxl.load_workbook(MAIN, read_only=True)
def mrows(n): return list(mw[n].iter_rows(values_only=True))[1:]
m1 = {r[2]: r for r in mrows("1 In RIMSS not tracker")}
m2 = {r[2]: r for r in mrows("2 In tracker not RIMSS")}
m4 = {(r[1], r[0]): (r[4], r[5]) for r in mrows("4 Attachment count diffs")}
res = dict(
    counts=dict(tab1=(len(m1), len(tab1)), tab2=(len(m2), len(tab2)), tab4=(len(m4), len(tab4)), edges=edges, matched=len(match)),
    tab1_only_main=sorted(set(m1) - set(tab1)), tab1_only_indep=sorted(set(tab1) - set(m1)),
    tab2_only_main=sorted(set(m2) - set(tab2)), tab2_only_indep=sorted(set(tab2) - set(m2)),
    tab4_only_main=sorted(map(str, set(m4) - set(tab4))), tab4_only_indep=sorted(map(str, set(tab4) - set(m4))),
    tab4_value_diff=sorted(str((k, m4[k], tab4[k])) for k in set(m4) & set(tab4) if tuple(m4[k]) != tab4[k]),
    by_loc_tab1=dict(collections.Counter(r["loc"] for r in tab1.values())),
    by_loc_tab2=dict(collections.Counter(u["loc"] or "blank" for u in tab2.values())),
)
res["match_detail"] = {str(R[i]["wg"]): U[j]["id"] for i, j in match.items()}
res["mounted"] = {str(R[i]["wg"]): v for i, v in mounted.items()}
json.dump(res, open(MAIN + ".indep.json", "w"), indent=1, default=str)
for k, v in res.items():
    if k not in ("match_detail", "mounted"): print(k, v if not isinstance(v, list) else (len(v), v[:40]))
