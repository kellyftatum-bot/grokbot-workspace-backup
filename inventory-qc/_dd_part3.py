
def build_models(eq_rows, sold_rows, used_rows, tracker_eq, on_order_rows):
    groups = defaultdict(lambda: {"variants": Counter(), "family": Counter(), "category": Counter(),
        "seen_on": set(), "n_sheet": 0, "n_tracker": 0, "n_sold": 0, "n_used": 0, "n_order": 0, "notes": []})
    def add(model, family="", category="", where="", kind=""):
        model = tight(model)
        if not model or not looks_like_machine_model(model):
            return
        key = fold_key(model)
        g = groups[key]
        g["variants"][model] += 1
        if family:
            g["family"][tight(family)] += 1
        if category:
            g["category"][tight(category)] += 1
        if where:
            g["seen_on"].add(where)
        if kind == "sheet": g["n_sheet"] += 1
        elif kind == "tracker": g["n_tracker"] += 1
        elif kind == "sold": g["n_sold"] += 1
        elif kind == "used": g["n_used"] += 1
        elif kind == "order": g["n_order"] += 1
    for r in eq_rows:
        add(r["model"], "", "", r["tab"], "sheet")
    for r in tracker_eq:
        add(s(r.get("Model")), s(r.get("Family") or r.get("Group") or r.get("Model family")),
            s(r.get("Category")), "Tracker Equipment", "tracker")
    for r in sold_rows:
        if looks_like_machine_model(r["A"]):
            add(r["A"], "", "", "Sold Sheet", "sold")
    for r in used_rows:
        add(r["model"], "", "", "Used Equipment", "used")
    for r in on_order_rows:
        add(s(r.get("Model")), s(r.get("Family") or r.get("Group")), s(r.get("Category")),
            "Tracker on-order", "order")
    rows = []
    for key, g in groups.items():
        canon = pick_canonical(g["variants"])
        fam = pick_canonical(g["family"]) or family_of(canon)
        cat = pick_canonical(g["category"]) or category_of(canon, fam)
        rows.append({
            "Suggested model": canon,
            "Model family/group": fam,
            "Category": cat,
            "Seen on": "; ".join(sorted(g["seen_on"])),
            "Current sheet units": g["n_sheet"],
            "Tracker Equipment count": g["n_tracker"],
            "Sold Sheet rows": g["n_sold"],
            "Used Equipment rows": g["n_used"],
            "On-order machine lines": g["n_order"],
            "Raw variants seen": variants_text(g["variants"], canon),
            "Notes": "; ".join(g["notes"]),
        })
    rows.sort(key=lambda r: ((r["Category"] or "zzz"), (r["Model family/group"] or "zzz"), r["Suggested model"]))
    return rows

def build_locations(eq_rows, loose_rows, sold_rows, tracker_eq, tracker_att):
    groups = defaultdict(lambda: {"type": "", "at": set(), "variants": Counter(), "n": 0, "notes": []})
    for b in BRANCHES:
        k = "branch:" + fold_key(b)
        groups[k]["type"] = "Branch"
        groups[k]["variants"][b] += 0
        groups[k]["at"].add(b)
    def add_branch(raw, where=""):
        raw = tight(raw)
        if not raw:
            return
        br = branch_of(raw)
        if not br:
            return
        g = groups["branch:" + fold_key(br)]
        g["type"] = "Branch"
        g["variants"][raw] += 1
        g["n"] += 1
        if where:
            g["at"].add(where)
    def add_lot(raw, branch, typ="Lot or spot"):
        raw = tight(raw)
        if not raw or branch_of(raw) and lot_of(raw) is None and alnum(raw) in {alnum(b) for b in BRANCHES} | {"STG","STGEORGE","SV"}:
            return
        if raw in {"215", "215 "} or re.fullmatch(r"\d{2,5}", raw):
            return
        canon = lot_of(raw) or raw
        key = typ + ":" + fold_key(canon)
        g = groups[key]
        g["type"] = typ
        g["variants"][raw] += 1
        g["n"] += 1
        if branch:
            g["at"].add(branch)
    for r in eq_rows:
        add_branch(r["raw_branch"], r["tab"])
        add_branch(r["branch"], r["tab"])
        if r["raw_lot"]:
            add_lot(r["raw_lot"], r["branch"])
    for r in loose_rows:
        if r.get("bin"):
            add_lot(r["bin"], r["branch"], typ="Attachment storage or bin")
    for r in sold_rows:
        add_branch(r["C"]); add_branch(r["D"])
        if lot_of(r["C"]): add_lot(r["C"], branch_of(r["D"]) or branch_of(r["C"]) or "")
        if lot_of(r["D"]): add_lot(r["D"], branch_of(r["C"]) or branch_of(r["D"]) or "")
    for r in tracker_eq:
        add_branch(s(r.get("Location") or r.get("Store") or r.get("Branch")))
        add_lot(s(r.get("Lot") or r.get("Spot") or r.get("Yard location") or r.get("Physical location")),
                branch_of(s(r.get("Location") or r.get("Store") or r.get("Branch"))) or "")
    for r in tracker_att:
        add_branch(s(r.get("Location") or r.get("Store") or r.get("Branch")))
        bin_ = s(r.get("Bin") or r.get("Storage") or r.get("Location detail"))
        if bin_:
            add_lot(bin_, branch_of(s(r.get("Location") or r.get("Store") or r.get("Branch"))) or "", typ="Attachment storage or bin")
    rows = []
    for k, g in groups.items():
        typ = g["type"]
        pref = None
        if typ == "Branch":
            pref = next((b for b in BRANCHES if fold_key(b) == k.split(":",1)[1]), None)
        else:
            pref = next((v for v in LOT_CANON.values() if fold_key(v) == k.split(":",1)[1]), None)
        canon = pick_canonical(g["variants"], pref)
        notes = []
        if typ == "Branch":
            notes.append("Use this spelling as the branch dropdown value.")
        at = [b for b in BRANCHES if b in g["at"]] + sorted(g["at"] - set(BRANCHES))
        rows.append({
            "Suggested name": canon,
            "Type": typ,
            "Used at (branch)": "; ".join(at),
            "Times seen": g["n"],
            "Raw variants seen": variants_text(g["variants"], canon),
            "Notes": " ".join(notes + g["notes"]),
        })
    order = {"Branch": 0, "Lot or spot": 1, "Attachment storage or bin": 2}
    rows.sort(key=lambda r: (order.get(r["Type"], 9), r["Suggested name"].lower()))
    return rows

def build_salesmen(eq_rows, loose_rows, used_rows, we_owe_rows, tracker_eq):
    groups = defaultdict(lambda: {"variants": Counter(), "stores": set(), "where": set(), "n": 0, "notes": []})
    def add(raw, store="", where=""):
        raw = tight(raw)
        if not raw:
            return
        folded = fold_key(raw)
        if folded in {fold_key(x) for x in NOT_SALESMEN} or not looks_like_salesman(raw):
            if folded in {fold_key(x) for x in NOT_SALESMEN} or raw.upper() in {"DO NOT SELL", "PARTS MISSING", "STG"}:
                key = "flag:" + folded
                g = groups[key]
                g["variants"][raw] += 1
                g["n"] += 1
                if store: g["stores"].add(store)
                if where: g["where"].add(where)
                g["notes"].append("Not a salesman name — this text appeared in a salesman column. Leave it out of a people dropdown.")
            return
        canon = title_person(raw)
        key = fold_key(canon)
        if key == "KADEN":
            canon = "Kaden"
        g = groups[key]
        g["variants"][raw] += 1
        g["n"] += 1
        if store: g["stores"].add(store)
        if where: g["where"].add(where)
    for r in eq_rows:
        add(r["salesman"], r["branch"], r["tab"])
    for r in loose_rows:
        add(r["salesman"], r["branch"], r["tab"])
    for r in used_rows:
        add(r["rep"], "", r["tab"])
    for r in we_owe_rows:
        add(r["salesman"], "", r["tab"])
    for r in tracker_eq:
        add(s(r.get("Salesman") or r.get("Rep") or r.get("Sales person")),
            branch_of(s(r.get("Location") or r.get("Store") or r.get("Branch"))) or "",
            "Tracker Equipment")
    rows = []
    for k, g in groups.items():
        pref = title_person(pick_canonical(g["variants"]))
        if fold_key(pref) == "KADEN":
            pref = "Kaden"
        stores = [b for b in BRANCHES if b in g["stores"]] + sorted(g["stores"] - set(BRANCHES))
        notes = []
        if any("Not a salesman" in n for n in g["notes"]):
            notes.append("Not a salesman name — this text appeared in a salesman column. Leave it out of a people dropdown.")
        if pref in {"Dave", "David"}:
            notes.append("Dave and David appear as separate spellings. Confirm whether they are the same person before combining.")
        rows.append({
            "Suggested name": pref,
            "Store(s)": "; ".join(stores),
            "Times seen": g["n"],
            "Where seen": "; ".join(sorted(g["where"])),
            "Raw variants seen": variants_text(g["variants"], pref),
            "Notes": " ".join(notes),
        })
    rows.sort(key=lambda r: (1 if r["Notes"].startswith("Not a salesman") else 0, r["Suggested name"].lower()))
    return rows
