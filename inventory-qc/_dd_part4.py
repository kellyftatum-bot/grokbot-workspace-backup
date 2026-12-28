
def build_statuses(eq_rows, loose_rows, sold_rows, used_rows, we_owe_rows, tracker_eq, tracker_sold):
    groups = defaultdict(lambda: {"variants": Counter(), "kind": Counter(), "where": set(), "n": 0, "notes": []})
    def kind_of(label, where):
        u = (label or "").upper()
        w = (where or "").upper()
        if "SOLD" in w:
            return "Sold Sheet status"
        if "USED" in w:
            return "Used equipment status"
        if "LOOSE" in w or "ATTACHMENT" in w or "WE OWE" in w:
            return "Attachment / We Owe status"
        if any(x in u for x in ["TRANSFER", "TRANS FROM", "TRANSFERRED"]):
            return "Dealer transfer"
        if any(x in u for x in ["RENTAL"]):
            return "Rental / fleet"
        if any(x in u for x in ["SHIPPED", "DELIVERED", "SOLD", "SIGNATURE", "DOC", "QUOTED", "PENDING", "WAITING", "KTC", "HOLD", "COMPLETE", "SALES ORDER"]):
            return "Sale status"
        return "Other / operational"
    def add(raw, where="", forced=None, note=""):
        raw = tight(raw)
        if not raw or looks_like_date(raw):
            return
        label = forced or core_status(raw)
        if not label:
            return
        g = groups[fold_key(label)]
        g["variants"][raw] += 1
        g["kind"][kind_of(label, where)] += 1
        g["n"] += 1
        if where:
            g["where"].add(where)
        if note:
            g["notes"].append(note)
    for r in eq_rows:
        add(r["status"], r["tab"])
    for r in loose_rows:
        add(r["status"], r["tab"])
    for r in sold_rows:
        for cell, where_extra in ((r["C"], ""), (r["F"], ""), (r["I"], " (notes)")):
            if core_status(cell):
                add(cell, "Sold Sheet" + where_extra)
    for r in used_rows:
        add(r["status"], "Used Equipment")
        if r["rep"] and not looks_like_salesman(r["rep"]):
            add(r["rep"], "Used Equipment (rep column)")
    for r in we_owe_rows:
        add(r["status"], "We Owe")
    for r in tracker_eq:
        for col in ("Status", "Sale Status", "Derived Status", "Desk Status"):
            v = s(r.get(col))
            if v:
                add(v, "Tracker Equipment", note="From the 2026-11-30 tracker (may be derived by the build, not a raw sheet value).")
    for r in tracker_sold:
        for col in ("Status", "Sale Status"):
            v = s(r.get(col))
            if v:
                add(v, "Tracker Sold-Still-Listed", note="From the 2026-11-30 tracker (may be derived by the build).")
    rows = []
    for k, g in groups.items():
        canon = pick_canonical(g["variants"])
        # Prefer the cleaned label if it matches the fold key of any core
        for _rx, lab in STATUS_CORES:
            if fold_key(lab) == k:
                canon = lab
                break
        if k == fold_key("Not listed"):
            canon = "Not listed"
        kind = pick_canonical(g["kind"])
        notes = []
        if any("tracker" in n.lower() for n in g["notes"]):
            notes.append("Seen on the 2026-11-30 tracker; some tracker statuses are derived during the build, not typed on the sheet.")
        rows.append({
            "Suggested dropdown value": canon,
            "Kind": kind,
            "Times seen": g["n"],
            "Where seen": "; ".join(sorted(g["where"])),
            "Raw variants seen": variants_text(g["variants"], canon),
            "Notes": " ".join(notes),
        })
    kind_order = {"Sale status": 0, "Sold Sheet status": 1, "Dealer transfer": 2, "Rental / fleet": 3,
                  "Used equipment status": 4, "Attachment / We Owe status": 5, "Other / operational": 6}
    rows.sort(key=lambda r: (kind_order.get(r["Kind"], 9), -r["Times seen"], r["Suggested dropdown value"].lower()))
    return rows

def part_key(text):
    t = fold_key(text)
    t = re.sub(r"(WB|08)$", "", t)
    return t

def build_attachments(eq_rows, loose_rows, we_owe_rows, sold_rows, tracker_att, tracker_eq, compat, bucket, on_order_att):
    groups = defaultdict(lambda: {"variants": Counter(), "desc": Counter(), "fits": {}, "fit_src": set(),
        "mounted_on": set(), "loose": [], "qty": 0, "notes": []})
    def add_part(part, desc="", where=""):
        part = tight(part)
        if not part or looks_like_date(part) or not re.search(r"\d", part):
            return None
        if looks_like_machine_model(part) and not looks_like_part(part):
            return None
        key = part_key(part)
        if not key:
            return None
        g = groups[key]
        g["variants"][part] += 1
        if desc:
            g["desc"][tight(desc)] += 1
        return g
    def add_fit(g, machines, source):
        if not g or not machines:
            return
        for m in machines:
            m = tight(m)
            if not m:
                continue
            g["fits"][m] = g["fits"].get(m, set())
            g["fits"][m].add(source)
            g["fit_src"].add(source)

    # Compat Map
    for r in compat:
        part = s(r.get("Part") or r.get("Part Number") or r.get("Attachment") or r.get("PN"))
        desc = s(r.get("Description") or r.get("Desc"))
        fits = s(r.get("Fits") or r.get("Machine") or r.get("Compatible") or r.get("Models") or r.get("Family"))
        src = s(r.get("Source") or r.get("Source of fit") or r.get("Fit source") or r.get("How known"))
        machines = []
        if fits:
            machines = [tight(x) for x in re.split(r"[;,\n/]+", fits) if tight(x) and len(tight(x)) > 1]
        g = add_part(part, desc, "Compat Map")
        if g and machines:
            label = "Tracker Compat Map"
            if src:
                label = f"Tracker Compat Map ({src})"
            add_fit(g, machines, label)

    # Bucket Master
    last_machine = ""
    for r in bucket:
        vendor = s(r.get("VENDOR") or r.get("Vendor"))
        machine = s(r.get("MACHINE") or r.get("Machine") or r.get("Models"))
        if machine:
            last_machine = machine
        else:
            machine = last_machine
        part = s(r.get("PART NUMBER") or r.get("Part Number") or r.get("Part"))
        desc = s(r.get("DESCRIPTION") or r.get("Description"))
        g = add_part(part, desc, "Bucket Master")
        machines = []
        if machine:
            for line in re.split(r"[\n;]+", machine):
                line = tight(line)
                if line and not re.fullmatch(r"(MINI|MINI \d+ CLASS|SKID|CTL|TRACTOR|LOADER).*", line, re.I):
                    machines.append(line)
                elif line and re.search(r"(KX|U\d|SVL|SSV|SCL|L\d|B\d|RTV|K008)", line, re.I):
                    machines.append(line)
        if g and machines:
            add_fit(g, machines, "Tracker Bucket Master")

    # Observed mounted
    for r in eq_rows:
        for p in parse_mounted_parts(r["mounted"]):
            g = add_part(p, "", r["tab"])
            if g:
                label = f"{r['model']} ({r['serial']}) at {r['branch']}"
                g["mounted_on"].add(label)
        # also pull tracker equipment mounted if present
    for r in tracker_eq:
        mounted = s(r.get("Mounted") or r.get("Mounted Attachments") or r.get("Attachments") or r.get("Wholegood Attachments"))
        model = s(r.get("Model"))
        ser = s(r.get("Serial") or r.get("Serial Number") or r.get("Serial #"))
        loc = s(r.get("Location") or r.get("Store") or r.get("Branch"))
        for p in parse_mounted_parts(mounted):
            g = add_part(p, "", "Tracker Equipment")
            if g and model:
                g["mounted_on"].add(f"{model} ({ser}) at {loc}" if ser else f"{model} at {loc}")

    for r in sold_rows:
        for p in parse_mounted_parts(r["G"]):
            add_part(p, "", "Sold Sheet")

    for r in loose_rows:
        g = add_part(r["part"], r["desc"], r["tab"])
        if g:
            g["loose"].append(f"{r['tab']} R{r['row']}")
            if r.get("family"):
                # family grouping is a hint but Sandy headers can be misplaced
                pass
    for r in we_owe_rows:
        add_part(r["part"], r["desc"], "We Owe")
    for r in tracker_att:
        part = s(r.get("Part") or r.get("Part Number") or r.get("Attachment") or r.get("Model"))
        desc = s(r.get("Description") or r.get("Desc"))
        qty = r.get("Qty") or r.get("QTY") or r.get("Quantity") or r.get("Count")
        g = add_part(part, desc, "Tracker Attachments")
        if g:
            try:
                g["qty"] += float(qty or 0)
            except (TypeError, ValueError):
                g["qty"] += 1
    for r in on_order_att:
        part = s(r.get("Part") or r.get("Part Number") or r.get("Attachment") or r.get("Model"))
        desc = s(r.get("Description"))
        fits = s(r.get("Fits") or r.get("Machine") or r.get("Compatible"))
        g = add_part(part, desc, "Tracker on-order attachments")
        if g and fits:
            add_fit(g, [tight(x) for x in re.split(r"[;,\n/]+", fits) if tight(x)], "Tracker on-order")

    rows = []
    for k, g in groups.items():
        canon = pick_canonical(g["variants"])
        desc = pick_canonical(g["desc"])
        # Prefer formal fit over observed
        formal = []
        observed_only = []
        sources = []
        for mach, srcs in sorted(g["fits"].items(), key=lambda kv: kv[0].lower()):
            formal.append(mach)
            sources.extend(sorted(srcs))
        if formal:
            fits = "; ".join(dict.fromkeys(formal))
            src = "; ".join(dict.fromkeys(sources))
        elif g["mounted_on"]:
            # extract machine models from observed
            models = []
            for lab in g["mounted_on"]:
                m = re.match(r"^(\S+)", lab)
                if m:
                    models.append(m.group(1))
            fits = "; ".join(dict.fromkeys(models)) if models else ""
            src = "Observed mounted on current sheet / tracker (no official fit table row found)"
        else:
            fits, src = "", "No fitment found in Compat Map, Bucket Master, order files, or mounted observations"
        rows.append({
            "Suggested part #": canon,
            "Description": desc,
            "Fits (machine models / families)": fits,
            "Source of fit information": src,
            "Observed mounted on": "; ".join(sorted(g["mounted_on"])[:12]) + (f"; … +{len(g['mounted_on'])-12} more" if len(g["mounted_on"]) > 12 else ""),
            "Loose rows on current sheet": "; ".join(g["loose"][:8]) + (f"; … +{len(g['loose'])-8} more" if len(g["loose"]) > 8 else ""),
            "Qty counted in tracker": int(g["qty"]) if g["qty"] == int(g["qty"]) else g["qty"],
            "Raw variants seen": variants_text(g["variants"], canon),
            "Notes": " ".join(g["notes"]),
        })
    rows.sort(key=lambda r: r["Suggested part #"].upper())
    return rows
