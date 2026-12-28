    # ======================================================================= pairing guide: Kelly's workbook (SCOTT_SRC) 'Attach - Equip'
    # Kelly's list replaces Scott's KUBOTA band as the main guide to which attachment fits which machine. Only part #s, descriptions and
    # machine labels are read; her AT-A-GLANCE / Package Coverage / On Hand / On Order quantity cells are never used.
    def read_guide(ws, pcol, lcol, dcol):
        starts = {mr.min_row: mr.max_row for mr in ws.merged_cells.ranges if mr.min_col == lcol}
        out_, cur_ = [], None
        for r in range(2, ws.max_row + 1):
            lab = s(ws.cell(r, lcol).value)
            if r in starts or lab:
                cur_ = dict(label=re.sub(r"\s*\n\s*", " ", lab), rows=[], srow=r); out_.append(cur_)
            raw = s(ws.cell(r, pcol).value)
            if not raw:
                continue
            if cur_ is None:
                cur_ = dict(label="", rows=[], srow=r); out_.append(cur_)
            cur_["rows"].append(dict(part=strip_p(raw), desc=s(ws.cell(r, dcol).value) if dcol else "", krow=r, pmark=bool(re.search(r"\(P\)", raw, re.I))))
        return out_
    k_ae = sheet(src_wb, "ATTACH - EQUIP") if src_wb is not None else None
    kelly = read_guide(k_ae, 1, 3, 2) if k_ae is not None else []
    k_label = {}                     # N(part) -> Kelly's Attach - Equip label
    for kg in kelly:
        for row in kg["rows"]:
            k_label.setdefault(N(row["part"]), kg["label"])
    # cross-check her other tabs (labels only) so disagreements between her own tabs are visible
    other_labels = OrderedDict()
    k_ag = sheet(src_wb, "AT-A-GLANCE") if src_wb is not None else None
    if k_ag is not None:
        other_labels["AT-A-GLANCE"] = {N(row["part"]): kg["label"] for kg in read_guide(k_ag, 1, 5, 2) for row in kg["rows"]}
    k_pc = sheet(src_wb, "PACKAGE COVERAGE") if src_wb is not None else None
    if k_pc is not None:
        mA = {mr.min_row: mr.max_row for mr in k_pc.merged_cells.ranges if mr.min_col == 1}
        pcl, lastlab = {}, ""
        for r in range(2, k_pc.max_row + 1):
            p_ = strip_p(k_pc.cell(r, 1).value)
            if p_:
                eqs = [re.sub(r"\s*\n\s*", " ", s(k_pc.cell(x, 9).value)) for x in range(r, mA.get(r, r) + 1) if s(k_pc.cell(x, 9).value)]
                lastlab = ", ".join(eqs) or lastlab
                pcl[N(p_)] = lastlab
        other_labels["Package Coverage"] = pcl
    def lab_key(lab):
        return tuple(sorted(fams_in_label(lab))) or (N(lab),)
    regroup_of = {N(p_): (lab, why) for lab, (parts, why) in KELLY_REGROUP.items() for p_ in parts}
    for pk, lab in k_label.items():
        diffs = []
        for tab, labs in other_labels.items():
            ol = labs.get(pk) or labs.get(part_base(pk))
            if ol is None:
                ol = next((v for kk, v in labs.items() if part_base(kk) == part_base(pk)), None)
            if ol is not None and lab_key(ol) != lab_key(lab):
                diffs.append("%s says '%s'" % (tab, ol))
        if diffs:
            used = regroup_of[pk][0] if pk in regroup_of else lab
            flag("Bucket Master", "Kelly's tabs disagree on fit", pk,
                 "Attach - Equip lists it under '%s'; %s. Used: '%s'%s." % (lab, "; ".join(diffs), used,
                                                                              " (%s)" % regroup_of[pk][1] if pk in regroup_of else " (Attach - Equip)"))

    # ======================================================================= BUCKET MASTER template (Scott's layout: vendor bands, WB / LP rows)
    groups = []     # dict(band, section, label, fams, rows=[...], srow)
    if bm_ws is not None:
        bands = sorted((mr.min_row, mr.max_row, s(bm_ws.cell(mr.min_row, 1).value)) for mr in bm_ws.merged_cells.ranges
                       if mr.min_col == 1 and mr.max_col == 1 and mr.max_row > mr.min_row)
        labels = {mr.min_row: (mr.max_row, s(bm_ws.cell(mr.min_row, 2).value)) for mr in bm_ws.merged_cells.ranges
                  if mr.min_col == 2 and mr.max_col == 4}
        wide = {mr.min_row: s(bm_ws.cell(mr.min_row, 2).value) for mr in bm_ws.merged_cells.ranges if mr.min_col == 2 and mr.max_col >= 12}
        last = max((b[1] for b in bands), default=bm_ws.max_row)
        section, cur, prev_band = "", None, ""
        for r in range(3, last + 1):
            band = next((b[2] for b in bands if b[0] <= r <= b[1]), "") or prev_band
            prev_band = band
            if r in wide:
                section = wide[r]; cur = None; continue
            part = s(bm_ws.cell(r, 5).value)
            if r in labels or cur is None or cur["band"] != band:
                lab = labels[r][1] if r in labels else ""
                cur = dict(band=band, section=section if band.upper().startswith("KUBOTA") else "", label=lab, fams=fams_in_label(lab), rows=[], srow=r,
                           label_blank=not lab)
                groups.append(cur)
            if part:
                cur["rows"].append(dict(part=part, desc=s(bm_ws.cell(r, 6).value), srow=r, source="Scott"))   # quantities never read
    # ---- Kubota band = Kelly's groups (in her order); Scott's Kubota rows she doesn't list are kept under her closest group
    if kelly:
        kub_scott = [gr for gr in groups if gr["band"].upper().startswith("KUBOTA")]
        kub_band = kub_scott[0]["band"] if kub_scott else "KUBOTA"
        secs = list(OrderedDict.fromkeys(gr["section"] for gr in kub_scott if gr["section"]))
        EXC_SEC = next((x for x in secs if "EXCAV" in x.upper()), "EXCAVATORS")
        LDR_SEC = next((x for x in secs if "LOADER" in x.upper() or "SKID" in x.upper()), "SKID / TRACK / WHEEL LOADER")
        kgroups = []
        for kg in kelly:
            fams = fams_in_label(kg["label"])
            sec = EXC_SEC if fams and all(re.match(r"^(K0|KX|U)\d", f) for f in fams) else LDR_SEC
            gr = dict(band=kub_band, section=sec, label=re.sub(r",\s*", "\n", kg["label"]), fams=fams, rows=[], srow=None, guide="Kelly",
                      klabel=kg["label"])
            new_rg = []
            for row in kg["rows"]:
                row = dict(row, srow=None, source="Kelly")
                if N(row["part"]) in regroup_of:
                    lab, why = regroup_of[N(row["part"])]
                    ng = next((g_ for g_ in kgroups + new_rg if g_.get("regroup") == lab), None)
                    if ng is None:
                        ng = dict(gr, label=re.sub(r",\s*", "\n", lab), fams=fams_in_label(lab), rows=[], regroup=lab, why=why)
                        new_rg.append(ng)
                    row["regrouped"] = kg["label"]
                    ng["rows"].append(row)
                else:
                    gr["rows"].append(row)
            if gr["rows"]:
                kgroups.append(gr)
            kgroups.extend(new_rg)
        kparts = {N(row["part"]) for kg in kelly for row in kg["rows"]}
        for sg in kub_scott:
            for row in sg["rows"]:
                if N(row["part"]) in kparts:
                    continue
                best = max(kgroups, key=lambda g_: (len(set(g_["fams"]) & set(sg["fams"])), -kgroups.index(g_))) if kgroups else None
                if best is None or not set(best["fams"]) & set(sg["fams"]):
                    best = next((g_ for g_ in kgroups if g_.get("scott_label") == sg["label"]), None)
                    if best is None:
                        best = dict(band=kub_band, section=sg["section"], label=sg["label"], fams=list(sg["fams"]), rows=[], srow=None, scott_label=sg["label"])
                        kgroups.append(best)
                row["not_on_kelly"] = True
                best["rows"].append(row)
                flag("Bucket Master", "Scott part not on Kelly's list (kept)", row["part"],
                     "Scott's BUCKET MASTER row %d lists %s (%s) under '%s'; Kelly's Attach - Equip doesn't. Kept under '%s' so any stock stays visible."
                     % (row["srow"], row["part"], row["desc"] or "no description", s(sg["label"]).replace("\n", " "), s(best["label"]).replace("\n", " ")))
        for g_ in kgroups:
            if g_.get("regroup"):
                flag("Bucket Master", "Kelly's tabs disagree on fit", "Group '%s'" % g_["regroup"],
                     "%s: %s. Rows placed in a '%s' group right after '%s'." % (", ".join(r_["part"] for r_ in g_["rows"]), g_["why"], g_["regroup"], g_["klabel"]))
        first = next((i for i, gr in enumerate(groups) if gr in kub_scott), len(groups))
        groups = [gr for gr in groups[:first] if gr not in kub_scott] + kgroups + [gr for gr in groups[first:] if gr not in kub_scott]
    # a group with a blank label: infer machine families from what our compat data says its parts fit
    for gr in groups:
        if gr["fams"] or gr.get("guide"):
            continue
        votes = Counter()
        for row in gr["rows"]:
            for c in compat_by_pb.get(part_base(strip_vendor(row["part"])), []):
                for t in c["tokens"]:
                    if re.match(r"^(KX|K0|U\d|SSV|SVL|SCL|R\d)", t):
                        votes[t] += 1
        if votes and not re.search(r"FORK", gr["label"], re.I):
            top = [t for t, n in votes.most_common() if n >= max(2, votes.most_common(1)[0][1] // 2)]
            gr["fams"] = top[:4]; gr["inferred"] = True
            flag("Bucket Master", "Blank machine label in Scott's master", ", ".join(r_["part"] for r_ in gr["rows"][:3]) + " ...",
                 "Scott's rows %d-%d have no machine label; our compatibility data points to %s, so that's used (marked 'inferred')."
                 % (gr["rows"][0]["srow"], gr["rows"][-1]["srow"], " / ".join(gr["fams"])))
        elif gr["rows"] and not gr["label"]:
            flag("Bucket Master", "Blank machine label in Scott's master", ", ".join(r_["part"] for r_ in gr["rows"]),
                 "Scott's rows %d-%d have no machine label and our data doesn't say what they fit." % (gr["rows"][0]["srow"], gr["rows"][-1]["srow"]))

    # ======================================================================= vendors
    # A -WB / -08 suffix only means the same part can also be bought from Werk-Brau / Land Pride (Kelly, 09/30/2026): K7876 and K7876-WB are
    # ONE part. So a part's vendor = every vendor that lists that exact part # (suffix stripped) + any vendor our order files / sheet notes name.
    def rkey(p):
        return N(strip_vendor(p))
    rows_by_key = defaultdict(list)       # exact part key (suffix stripped) -> listed rows (all bands / groups)
    listed = defaultdict(set)             # exact part key -> vendors listing it
    listed_src = defaultdict(set)         # exact part key -> where the listing came from
    for gr in groups:
        for row in gr["rows"]:
            row["group"] = gr
            row["vendor"] = vendor_of_scott(row["part"], gr["band"])
            row["rkey"] = rkey(row["part"])
            rows_by_key[row["rkey"]].append(row)
            listed[row["rkey"]].add(row["vendor"])
            listed_src[row["rkey"]].add("Kelly's Attach - Equip" if row["source"] == "Kelly" else "Scott's %s band" % row["vendor"])
    # Scott's KUBOTA / LAND PRIDE / WERK BRAU tabs: part numbers (column E) only - vendor membership, never their quantities
    for wb0 in [w for w in (lay_wb, src_wb) if w is not None]:
        for ws_ in wb0.worksheets:
            tv = {"KUBOTA": "Kubota", "LAND PRIDE": "Land Pride", "WERK BRAU": "Werk-Brau"}.get(re.sub(r"\s+", " ", ws_.title.strip().upper()))
            if not tv:
                continue
            for r in range(3, ws_.max_row + 1):
                p_ = s(ws_.cell(r, 5).value)
                if p_ and not p_.startswith("="):
                    v_ = vendor_of_scott(p_, tv.upper()) or tv
                    listed[rkey(p_)].add(v_); listed_src[rkey(p_)].add("Scott's %s tab" % tv)
    def match_keys(k):
        """Listed key(s) for our part k: exact, AP-prefixed, else the same base part with another letter (K7874 -> K7874A / K7874C)."""
        for c in (k, "AP" + k):
            if c in listed or c in rows_by_key:
                return [c], "exact"
        b = part_base(k)
        cands = sorted({kk for kk in set(listed) | set(rows_by_key) if part_base(kk) == b and re.match(r"^K\d{4}", kk)})
        return cands, ("base" if cands else None)
    ord_vend = defaultdict(set)          # our part key -> vendors whose order files (any line, any status) list it
    for o in FILE_LINES:
        if o["Item Class"] == "Attachment" and s(o["Part # / Model"]):
            ord_vend[rkey(s(o["Part # / Model"]).split()[0])].add(VENDOR_OF_FILE.get(o["Vendor"], o["Vendor"]))
    def vorder(vs):
        return sorted(vs, key=lambda v: DISPLAY_VEND.index(v) if v in DISPLAY_VEND else 9)
    def key_vendors(k):
        mk, how = match_keys(k)
        vs = set().union(*[listed.get(c, set()) for c in mk]) if mk else set()
        return vs | ord_vend.get(k, set()), mk, how
    TEXT_FIELDS = ("Notes", "Part Notes (header row)", "Customer / SO# (raw)", "Sale Status (raw)", "Description", "Bin / Storage (col A)", "Alt Tag (SN: note)")
    for a in attachments:
        a["Vendor"], a["Vendor Basis"] = "", ""
        a.pop("Vendor Confidence", None)
        if not s(a["Part #"]):
            continue
        k = rkey(s(a["Part #"]).split()[0])
        vs, mk, how = key_vendors(k)
        basis = []
        lv = set().union(*[listed.get(c, set()) for c in mk]) if mk else set()
        if lv:
            basis.append("Listed by %s (%s%s)" % (" / ".join(vorder(lv)), "; ".join(sorted(set().union(*[listed_src[c] for c in mk]))),
                                                  "; our # %s matched to %s" % (k, " / ".join(mk)) if how == "base" else ""))
        if ord_vend.get(k):
            basis.append("our %s order files list it" % " / ".join(vorder(ord_vend[k])))
        txt = " | ".join(s(a.get(f_)) for f_ in TEXT_FIELDS if s(a.get(f_)))
        said = {v for v, rx in VENDOR_TEXT_RX if rx.search(txt)}
        if said:
            vs = vs | said; basis.append("our sheet names %s" % " / ".join(vorder(said)))
        a["Vendor"] = " / ".join(vorder(vs)) or "Not determined"
        a["Vendor Basis"] = "; ".join(basis) or "Not on any vendor list (Kelly's / Scott's), no vendor note on our sheet, not in our order files"
    # put the vendor columns right after Description on every attachment record (Attachments tab)
    for a in attachments:
        vv = (a["Vendor"], a["Vendor Basis"])
        items = [(k_, v_) for k_, v_ in a.items() if k_ not in ("Vendor", "Vendor Basis")]
        a.clear()
        for k_, v_ in items:
            a[k_] = v_
            if k_ == "Description":
                a["Vendor"], a["Vendor Basis"] = vv
    # ---- on-hand / on-order units by our part key (one key per part, whatever vendor(s) sell it)
    att_oh = defaultdict(Counter); att_oo = defaultdict(Counter); oo_vendor = defaultdict(Counter)
    vend_tot = defaultdict(lambda: [0, 0])        # (vendor list, loc) -> [on hand, on order]; each unit counted once
    rec_by_src = {}
    for a in attachments:
        rec_by_src[(a["Source Tab"], a["Source Row"])] = a
        if not s(a["Part #"]) or not a["Qty Counted"]:
            continue
        k = rkey(s(a["Part #"]).split()[0])
        att_oh[k][a["Location"]] += a["Qty Counted"]
        if a["Location"] in LOCS:
            vend_tot[(a["Vendor"], a["Location"])][0] += a["Qty Counted"]
    for o in FILE_LINES:
        if o["Item Class"] == "Attachment" and o["Counts as On Order"] == "Yes":
            k = rkey(s(o["Part # / Model"]).split()[0]) if s(o["Part # / Model"]) else ""
            if not k:
                continue
            v = VENDOR_OF_FILE.get(o["Vendor"], o["Vendor"])
            att_oo[k][o["Location"]] += o["Qty"] or 0
            oo_vendor[k]["%s order file" % v] += o["Qty"] or 0
            if o["Location"] in LOCS:
                vend_tot[(" / ".join(vorder(key_vendors(k)[0] | {v})), o["Location"])][1] += o["Qty"] or 0
    for o in on_order:      # QOO rows from the loose-attachment tabs (Quantity on Order): vendors as decided for that sheet row
        if s(o["Type"]).startswith("Quantity on Order") and s(o["Part # / Model"]):
            k = rkey(s(o["Part # / Model"]).split()[0])
            q = o["Qty"] or 0
            src = rec_by_src.get((o["Source Tab"], o["Source Row"]))
            v = src["Vendor"] if src else (" / ".join(vorder(key_vendors(k)[0])) or "Not determined")
            if q and o["Location"] in LOCS:
                att_oo[k][o["Location"]] += q; oo_vendor[k]["QOO (inventory sheet)"] += q
                vend_tot[(v, o["Location"])][1] += q

    # ---- which of our machine families each group covers
    our_fams = OrderedDict()
    for m in our_models:
        f = mach_fam.get(m) or fam_of_token(m)
        our_fams.setdefault(f, []).append(m)
    def fam_in_group(f, gr):
        return any(f == gf or f.startswith(gf) or ("/" in f and any(p.startswith(gf) for p in f.split("/"))) for gf in gr["fams"])

    # ---- place our units: one PRIMARY row per part (Kubota band first, then the group that fits our stock), and the same units repeated
    #      on every other row listing that exact part (its -WB / -08 rows, other groups). Only primary rows count in TOTAL.
    placed = {}
    PREF = {"Kubota": 0, "Land Pride": 1, "Werk-Brau": 2}
    def best_row(cands, k):
        fams_here = set()
        for fam_hdr in att_fams.get(k, ()):
            fams_here |= set(fams_in_label(fam_hdr))
        for r_ in cands:
            if fams_here & set(r_["group"]["fams"]):
                return r_
        return cands[0]
    all_keys = sorted(set(att_oh) | set(att_oo))
    added_parts = []
    for k in all_keys:
        mk, how = match_keys(k)
        cands = [r_ for c in mk for r_ in rows_by_key.get(c, [])]
        if not cands:
            added_parts.append(k); continue
        bv = min(PREF.get(r_["vendor"], 9) for r_ in cands)
        prim = best_row([r_ for r_ in cands if PREF.get(r_["vendor"], 9) == bv], k)
        prim.setdefault("keys", []).append(k); placed[k] = prim
        for r_ in rows_by_key[prim["rkey"]]:
            if r_ is not prim:
                r_.setdefault("mirror", []).append((k, prim))

    # ---- added parts: put each under the one group whose machines it fits best (Kubota band), else tractor/other sections
    kub_groups = [gr for gr in groups if gr["band"].upper().startswith("KUBOTA") and gr["fams"]]
    extra_groups = OrderedDict()      # label -> group dict (added)
    def fams_fit_by_part(pb):
        fits = set()
        for f in our_fams:
            if part_fits(pb, f):
                fits.add(f)
        return fits
    # tractor / turf series groups (not in Scott's or Kelly's lists)
    SERIES = [("BX", "BX SERIES (SUB-COMPACT)"), ("B", "B SERIES"), ("LX", "LX SERIES"), ("L", "L SERIES"), ("MX", "MX SERIES"),
              ("M", "M SERIES"), ("F", "F FRONT MOWERS"), ("ZD", "ZERO TURN MOWERS"), ("Z", "ZERO TURN MOWERS"), ("RTV", "UTILITY VEHICLES (RTV)")]
    def series_of(f):
        t = N(f)
        for p, lab in SERIES:
            if re.match(r"^%s\d" % p, t) or (p == "RTV" and t.startswith("RTV")):
                return lab
        return None
    for f, ms in our_fams.items():
        if any(fam_in_group(f, gr) for gr in groups):
            continue
        lab = series_of(f)
        if lab:
            key = ("TRACTOR / TURF / UTV (ADDED - not on Kelly's or Scott's lists)", lab)
        else:
            key = (None, f)      # a construction machine with no group on either list
        gr = extra_groups.get(key)
        if gr is None:
            gr = dict(band="KUBOTA", section=key[0] or "SKID / TRACK / WHEEL LOADER", label=lab or f, fams=[], rows=[], srow=None, added=True,
                      series=lab)
            extra_groups[key] = gr
        if f not in gr["fams"]:
            gr["fams"].append(f)
    other_rows = []
    for k in added_parts:
        pb = part_base(k)
        fits = fams_fit_by_part(pb)
        tot = sum(att_oh[k].values()) + sum(att_oo[k].values())
        if not tot:
            continue
        best, bscore = None, 0
        for gr in kub_groups + list(extra_groups.values()):
            sc = sum(1 for f in fits if fam_in_group(f, gr))
            if sc > bscore and not (re.search(r"PIN GRABBER", gr["label"]) and not re.match(r"^K6\d", k)):
                best, bscore = gr, sc
        row = dict(part=k, desc=att_desc.get(k) or PART_DESC.get(k, ""), srow=None, source="Added (our data)", vendor="", rkey=k,
                   keys=[k], fitnote="Fits (our compatibility data): %s" % ", ".join(sorted(fits)) if fits else "")
        if best is not None:
            row["group"] = best; best["rows"].append(row); placed[k] = row
        else:
            row["fitnote"] = "Fit not known: %s" % ("; ".join(fit_fams(pb)) or "not in our compatibility data")
            other_rows.append(row); placed[k] = row
    other_group = dict(band="OTHER", section="", label="OTHER - OUR STOCK NOT MATCHED TO A MACHINE\n(fit not known)", fams=[],
                       rows=sorted(other_rows, key=lambda r_: N(r_["part"])), srow=None, added=True)
    for r_ in other_group["rows"]:
        r_["group"] = other_group

    # ---- values + flags for every bucket row
    all_groups = list(groups)
    constr_added = [gr for key, gr in extra_groups.items() if key[0] is None]
    tract_added = sorted([gr for key, gr in extra_groups.items() if key[0] is not None], key=lambda gr: [x[1] for x in SERIES].index(gr["label"]))
    all_groups += constr_added + tract_added + ([other_group] if other_group["rows"] else [])
    def glabel(gr):
        return ("(no label; inferred %s)" % " / ".join(gr["fams"]) if gr.get("inferred") else s(gr["label"]).replace("\n", " ")) + " [%s]" % gr["band"]
    mixed_rows = []
    for gr in all_groups:
        for row in gr["rows"]:
            keys = row.get("keys", []); mir = row.get("mirror", [])
            if keys and mir:
                mixed_rows.append(row)
            show = keys if keys else [k0 for k0, _ in mir]
            oh = Counter(); oo = Counter(); ven = Counter()
            for key in show:
                oh.update(att_oh.get(key, {})); oo.update(att_oo.get(key, {})); ven.update(oo_vendor.get(key, {}))
            row["vals"] = [oh.get("Sandy", 0), oo.get("Sandy", 0), oh.get("Springville", 0), oo.get("Springville", 0), oh.get("St. George", 0), oo.get("St. George", 0)]
            row["primary"] = not (mir and not keys)
            vs = set(listed.get(row["rkey"], set())) if row["source"] != "Added (our data)" else set()
            for key in show:
                vs |= key_vendors(key)[0]
            row["vendor_txt"] = " / ".join(vorder(vs)) or "Not determined"
            notes = []
            if row["source"] in ("Scott", "Kelly"):
                for k0 in keys:
                    if row["rkey"] != k0 and "AP" + k0 != row["rkey"]:
                        notes.append("Our part # %s counted here" % k0)
                if mir and not keys:
                    k0, pr = mir[0]
                    notes.append("Same part as %s on the %s row under '%s' - units repeated here, counted once in TOTAL (on that row)"
                                 % (pr["part"], pr["vendor"], s(pr["group"]["label"]).replace("\n", " ")))
                elif mir:
                    notes.append("Also the same part as %s (counted on that row; not repeated here)" % ", ".join(sorted({pr["part"] for _, pr in mir})))
                if row.get("pmark"):
                    notes.append("Marked (P) on Kelly's list")
                if row.get("regrouped"):
                    notes.append("Kelly's Attach - Equip has it under '%s'; her AT-A-GLANCE under '%s' (see Masters - Flags)" % (row["regrouped"], row["group"].get("regroup")))
                if row.get("not_on_kelly"):
                    notes.append("Not on Kelly's Attach - Equip list - kept from Scott's master")
                pb = part_base(strip_vendor(row["part"]))
                nk = N(row["part"])
                who = "Kelly's" if row["source"] == "Kelly" else "Scott's"
                if not keys and not mir and nk not in seen_parts and N(strip_vendor(row["part"])) not in seen_parts and pb not in compat_by_pb \
                        and not (nk.startswith("AP") and nk[2:] in seen_parts):
                    notes.append("Part # not in our data")
                    flag("Bucket Master", "Listed part # not in our data", row["part"],
                         "On %s list under '%s': never seen on our loose-attachment tabs, Sold sheet, on-order files or compatibility data." % (who, glabel(gr)))
                if gr["fams"] and not gr.get("inferred"):
                    fit_any = [part_fits(pb, f) for f in gr["fams"]]
                    if all(x is False for x in fit_any):
                        notes.append("Our compat data says it fits %s, not this group" % "; ".join(fit_fams(pb)))
                        flag("Bucket Master", "Listed pairing contradicts our compatibility data", "%s (%s)" % (row["part"], gr["band"]),
                             "%s list has it under '%s' (%s); our data says %s fits: %s." % (who, s(gr["label"]).replace("\n", " "), "/".join(gr["fams"]), pb, "; ".join(fit_fams(pb))))
                src_txt = "Kelly's pairing" + (" (AT-A-GLANCE)" if row.get("regrouped") else "") if row["source"] == "Kelly" else "Scott's pairing"
                row["fitnote"] = src_txt + (" (our compat data agrees)" if gr["fams"] and any(part_fits(pb, f) for f in gr["fams"]) else "")
            else:
                if ven:
                    notes.append("On order from: %s" % ", ".join("%s %s" % (v, num(q)) for v, q in ven.most_common()))
                if row["group"] is not other_group:
                    notes.append("ADDED - not on Kelly's or Scott's list")
            row["notes"] = "; ".join(x for x in notes if x)
    # ---- vendor flags (units on hand only; on-order file lines always carry their vendor)
    vgrp = OrderedDict()
    for a in sorted(attachments, key=lambda a: (s(a["Part #"]), s(a["Location"]))):
        if not s(a["Part #"]) or not a["Qty Counted"] or a["Vendor"] != "Not determined":
            continue
        vgrp.setdefault(rkey(s(a["Part #"]).split()[0]), []).append(a)
    for k, recs in vgrp.items():
        q = sum(r_["Qty Counted"] for r_ in recs)
        row = placed.get(k)
        gr_ = row["group"] if row else None
        per = Counter()
        for r_ in recs:
            per[r_["Location"]] += r_["Qty Counted"]
        flag("Bucket Master", "Attachment vendor not determined", "%s (%s on hand: %s)" % (s(recs[0]["Part #"]).split()[0].upper(), num(q), ", ".join("%s %s" % (l_, num(n_)) for l_, n_ in per.items())),
             "%s. Row under '%s'." % (recs[0]["Vendor Basis"], glabel(gr_) if gr_ else "?"))

    # machine families with no attachment rows / no stock
    fam_rows = {}
    for f, ms in our_fams.items():
        gs = [gr for gr in all_groups if gr is not other_group and fam_in_group(f, gr)]
        rows_f = [row for gr in gs for row in gr["rows"]]
        units = sum(sum(r_["vals"]) for r_ in rows_f)
        fam_rows[f] = (len(rows_f), units, [glabel(gr) for gr in gs])
        if not rows_f:
            flag("Bucket Master", "Machine with no attachments listed", "%s (%s)" % (f, ", ".join(ms)),
                 "No attachment on Kelly's or Scott's lists or in our compatibility data is known to fit this machine.")
        elif not units:
            flag("Bucket Master", "Machine with no attachments in stock or on order", "%s (%s)" % (f, ", ".join(ms)),
                 "%d attachment row(s) listed for it, but none on hand or on order at any location." % len(rows_f))
