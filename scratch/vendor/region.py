    # ======================================================================= our attachment data (descriptions / families / compat)
    att_desc = {}; att_fams = defaultdict(set)
    for a in attachments:
        if not s(a["Part #"]):
            continue
        k = N(s(a["Part #"]).split()[0])
        att_desc.setdefault(k, s(a["Description"]))
        if a["Compatible Model Family"] and a["Qty Counted"]:
            att_fams[k].add(a["Compatible Model Family"])
    for o in FILE_LINES:
        if o["Item Class"] == "Attachment" and s(o["Part # / Model"]):
            att_desc.setdefault(N(s(o["Part # / Model"]).split()[0]), s(o["Description"]))
    seen_parts = {N(s(a["Part #"]).split()[0]) for a in list(attachments) + [x for x in sold_listed if s(x.get("Part #"))] if s(a.get("Part #"))}
    seen_parts |= {N(s(o["Part # / Model"]).split()[0]) for o in on_order if s(o["Part # / Model"])}
    seen_pb = {part_base(k) for k in seen_parts}
    compat_by_pb = defaultdict(list)
    for c in compat.values():
        compat_by_pb[c["pb"]].append(c)

    def part_fits(pb, fam):
        """True / False / None(no data) - does our compatibility data say part base pb fits machine family fam?"""
        cs = [c for c in compat_by_pb.get(pb, []) if re.search(r"\d", c["fam"]) or re.search(r"tractor", c["fam"], re.I)]
        if not cs:
            return None      # no data, or only non-machine groups such as 'MISC'
        for c in cs:
            if re.search(r"tractor", c["fam"], re.I) and not any(t for t in c["types"] if t != "Loose-attachment tab grouping"):
                if generic_tractor_fit(pb, fam) == "match":
                    return True
                continue
            if any(family_matches(t, fam, fam) for t in c["tokens"]):
                return True
        return False

    def fit_fams(pb):
        cs = [c for c in compat_by_pb.get(pb, []) if re.search(r"\d", c["fam"]) or re.search(r"tractor", c["fam"], re.I)]
        return sorted({c["fam"] for c in cs})

    # ======================================================================= BUCKET MASTER template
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
                cur["rows"].append(dict(part=part, desc=s(bm_ws.cell(r, 6).value), srow=r, source="Scott",
                                        scott=[bm_ws.cell(r, c).value for c in range(7, 13)]))
        # a group with a blank label: infer machine families from what our compat data says its parts fit
        for gr in groups:
            if gr["fams"]:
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

    # ======================================================================= vendor assignment
    # Scott's vendor = the -WB / -08 suffix on his part #, else the vendor band the row sits in (his KUBOTA / LAND PRIDE / WERK BRAU
    # tabs are formula views of exactly these BUCKET MASTER bands). His hard-coded ON HAND / ON ORDER cells are the last vendor-level count.
    vcat = defaultdict(lambda: defaultdict(list))        # part base -> vendor -> Scott rows
    for gr in groups:
        for row in gr["rows"]:
            row["group"] = gr
            row["vendor"] = vendor_of_scott(row["part"], gr["band"])
            vcat[vkey(row["part"], part_base)][row["vendor"]].append(row)
    def our_vkey(k):
        b = part_base(k)
        return b if b in vcat else ("AP" + b if "AP" + b in vcat else b)
    ord_vend = defaultdict(set)          # part base -> vendors whose order files (any line, any status) list it
    for o in FILE_LINES:
        if o["Item Class"] == "Attachment" and s(o["Part # / Model"]):
            ord_vend[our_vkey(N(s(o["Part # / Model"]).split()[0]))].add(VENDOR_OF_FILE.get(o["Vendor"], o["Vendor"]))
    LOC_I = {"Sandy": 0, "Springville": 2, "St. George": 4}
    def scott_count(vk, vendor, loc):
        i = LOC_I.get(loc)
        if i is None:
            return 0, 0
        oh = sum(x for row in vcat[vk].get(vendor, []) for x in [row["scott"][i]] if isinstance(x, (int, float)))
        oo = sum(x for row in vcat[vk].get(vendor, []) for x in [row["scott"][i + 1]] if isinstance(x, (int, float)))
        return oh, oo
    TEXT_FIELDS = ("Notes", "Part Notes (header row)", "Customer / SO# (raw)", "Sale Status (raw)", "Description", "Bin / Storage (col A)", "Alt Tag (SN: note)")
    pending = defaultdict(list)          # (vkey, loc) -> records still undecided after the confirmed rules
    for a in attachments:
        a["Vendor"], a["Vendor Confidence"], a["Vendor Basis"] = "", "", ""
        if not s(a["Part #"]):
            continue
        k = N(s(a["Part #"]).split()[0]); vk = our_vkey(k)
        txt = " | ".join(s(a.get(f_)) for f_ in TEXT_FIELDS if s(a.get(f_)))
        said = [(v, m.group(0)) for v, rx in VENDOR_TEXT_RX for m in [rx.search(txt)] if m]
        sfx = re.search(r"(-?WB|-08)$", s(a["Part #"]).split()[0].upper())
        scott_v = sorted(vcat[vk].keys()) if vk in vcat else []
        if len({v for v, _ in said}) == 1:
            v, hit = said[0]
            src = next(f_ for f_ in TEXT_FIELDS if s(a.get(f_)) and VENDOR_TEXT_RX[[x[0] for x in VENDOR_TEXT_RX].index(v)][1].search(s(a.get(f_))))
            a["Vendor"], a["Vendor Confidence"], a["Vendor Basis"] = v, "Confirmed", "Our sheet says so (%s: '%s')" % (src, s(a.get(src))[:60])
        elif sfx:
            v = "Werk-Brau" if "WB" in sfx.group(1) else "Land Pride"
            a["Vendor"], a["Vendor Confidence"], a["Vendor Basis"] = v, "Confirmed", "Vendor suffix on our part # (%s)" % s(a["Part #"])
        elif len(scott_v) == 1:
            v = scott_v[0]; ov = ord_vend.get(vk, set())
            if ov and v not in ov:
                a["Vendor"], a["Vendor Confidence"] = "Ambiguous (%s / %s)" % (v, " / ".join(sorted(ov))), "Ambiguous"
                a["Vendor Basis"] = "Scott lists %s only under %s, but our order files buy it from %s" % (s(a["Part #"]), v, ", ".join(sorted(ov)))
            else:
                a["Vendor"], a["Vendor Confidence"] = v, "Confirmed"
                a["Vendor Basis"] = "Only on Scott's %s list (%s)" % (v, ", ".join(dict.fromkeys(r_["part"] for r_ in vcat[vk][v])))
        elif not scott_v:
            ov = ord_vend.get(vk, set())
            if len(ov) == 1:
                v = next(iter(ov))
                a["Vendor"], a["Vendor Confidence"], a["Vendor Basis"] = v, "Confirmed", "Not on Scott's vendor tabs; our %s order files list this part" % v
            else:
                a["Vendor"], a["Vendor Confidence"] = "Not determined", "Not determined"
                a["Vendor Basis"] = "Not on Scott's vendor tabs, no vendor note on our sheet, not in our order files" if not ov else \
                    "Not on Scott's vendor tabs; ordered from more than one vendor (%s)" % ", ".join(sorted(ov))
        else:
            pending[(vk, a["Location"])].append(a)
    # multi-vendor parts: use Scott's own count at the same location when it names exactly one vendor and covers all our units
    vendor_evidence = {}
    for (vk, loc), recs in pending.items():
        qty = sum(r_["Qty Counted"] or 0 for r_ in recs)
        cand = sorted(vcat[vk].keys(), key=lambda v: VEND_ORDER.index(v))
        cnt = {v: scott_count(vk, v, loc) for v in cand}
        pos = [v for v in cand if sum(cnt[v]) > 0]
        ev = "; ".join("%s %s OH / %s OO" % (v, num(cnt[v][0]), num(cnt[v][1])) for v in cand)
        vendor_evidence[(vk, loc)] = ev
        if len(pos) == 1 and qty <= sum(cnt[pos[0]]):
            for r_ in recs:
                r_["Vendor"], r_["Vendor Confidence"] = pos[0], "Inferred"
                r_["Vendor Basis"] = "Part is on Scott's %s lists; his %s count shows only %s (%s)" % (" / ".join(cand), loc, pos[0], ev)
        else:
            why = ("his %s count shows %s" % (loc, "no units for any of them" if not pos else "units for more than one" if len(pos) > 1
                   else "only %s, but fewer (%s) than our %s" % (pos[0], num(sum(cnt[pos[0]])), num(qty))))
            for r_ in recs:
                r_["Vendor"], r_["Vendor Confidence"] = "Ambiguous (%s)" % " / ".join(cand), "Ambiguous"
                r_["Vendor Basis"] = "Part is on Scott's %s lists and our sheet has no vendor note; %s (%s)" % (" / ".join(cand), why, ev)
    # put the three vendor columns right after Description on every attachment record (Attachments tab)
    for a in attachments:
        items = [(k_, v_) for k_, v_ in a.items() if k_ not in ("Vendor", "Vendor Confidence", "Vendor Basis")]
        a.clear()
        for k_, v_ in items:
            a[k_] = v_
            if k_ == "Description":
                a["Vendor"], a["Vendor Confidence"], a["Vendor Basis"] = vend_tmp.pop(id(a)) if id(a) in vend_tmp else ("", "", "")
    # ---- on-hand / on-order units by (part key, vendor)
    att_oh = defaultdict(Counter); att_oo = defaultdict(Counter); oo_vendor = defaultdict(Counter)
    tiers = defaultdict(Counter)          # (k, vendor) -> confidence -> units (on hand + on order)
    vend_tot = defaultdict(lambda: [0, 0])        # (vendor bucket, loc) -> [on hand, on order]
    tier_tot = defaultdict(Counter)       # vendor bucket -> confidence -> units
    def vbucket(v):
        return v if v in VEND_ORDER else ("Ambiguous" if v.startswith("Ambiguous") else "Not determined")
    rec_by_src = {}
    for a in attachments:
        rec_by_src[(a["Source Tab"], a["Source Row"])] = a
        if not s(a["Part #"]) or not a["Qty Counted"]:
            continue
        k = N(s(a["Part #"]).split()[0]); key = (k, a["Vendor"])
        att_oh[key][a["Location"]] += a["Qty Counted"]
        tiers[key][a["Vendor Confidence"]] += a["Qty Counted"]
        if a["Location"] in LOCS:
            vend_tot[(vbucket(a["Vendor"]), a["Location"])][0] += a["Qty Counted"]
        tier_tot[vbucket(a["Vendor"])][a["Vendor Confidence"]] += a["Qty Counted"]
    for o in FILE_LINES:
        if o["Item Class"] == "Attachment" and o["Counts as On Order"] == "Yes":
            k = N(s(o["Part # / Model"]).split()[0]) if s(o["Part # / Model"]) else ""
            if not k:
                continue
            v = VENDOR_OF_FILE.get(o["Vendor"], o["Vendor"]); key = (k, v)
            att_oo[key][o["Location"]] += o["Qty"] or 0
            oo_vendor[key]["%s order file" % v] += o["Qty"] or 0
            tiers[key]["Confirmed"] += o["Qty"] or 0
            if o["Location"] in LOCS:
                vend_tot[(vbucket(v), o["Location"])][1] += o["Qty"] or 0
            tier_tot[vbucket(v)]["Confirmed (order file)"] += o["Qty"] or 0
    for o in on_order:      # QOO rows from the loose-attachment tabs (Quantity on Order): vendor as decided for that sheet row
        if s(o["Type"]).startswith("Quantity on Order") and s(o["Part # / Model"]):
            k = N(s(o["Part # / Model"]).split()[0])
            q = o["Qty"] or 0
            src = rec_by_src.get((o["Source Tab"], o["Source Row"]))
            v = src["Vendor"] if src else "Not determined"
            if q and o["Location"] in LOCS:
                key = (k, v)
                att_oo[key][o["Location"]] += q; oo_vendor[key]["QOO (inventory sheet)"] += q
                tiers[key][src["Vendor Confidence"] if src else "Not determined"] += q
                vend_tot[(vbucket(v), o["Location"])][1] += q
                tier_tot[vbucket(v)][src["Vendor Confidence"] if src else "Not determined"] += q

    # ---- which of our machine families each group covers
    our_fams = OrderedDict()
    for m in our_models:
        f = mach_fam.get(m) or fam_of_token(m)
        our_fams.setdefault(f, []).append(m)
    def fam_in_group(f, gr):
        return any(f == gf or f.startswith(gf) or ("/" in f and any(p.startswith(gf) for p in f.split("/"))) for gf in gr["fams"])

    # ---- place our units on rows: each (part, vendor) lands on exactly one row of that vendor
    placed = {}
    def best_row(cands, k):
        fams_here = set()
        for fam_hdr in att_fams.get(k, ()):
            fams_here |= set(fams_in_label(fam_hdr))
        for r_ in cands:
            if fams_here & set(r_["group"]["fams"]):
                return r_
        return cands[0]
    BAND_OF_VENDOR = {}
    for gr in groups:
        BAND_OF_VENDOR.setdefault(vendor_of_scott("", gr["band"]), gr["band"])
    vendor_groups_added = []          # groups created inside a vendor band for a part Scott only lists under another vendor
    def vendor_group_for(vend, src_gr):
        band = BAND_OF_VENDOR.get(vend, vend.upper())
        for gr in groups + vendor_groups_added:
            if gr["band"] == band and set(gr["fams"]) & set(src_gr["fams"]) and (gr["section"] == src_gr["section"] or not gr["section"]):
                return gr
        gr = dict(band=band, section=src_gr["section"] if vend == "Kubota" else "", label=src_gr["label"], fams=list(src_gr["fams"]), rows=[],
                  srow=None, added=True, vendor_added=True)
        vendor_groups_added.append(gr)
        return gr
    ambig_after = defaultdict(list)       # anchor row id -> ambiguous rows to insert right after it
    all_keys = sorted(set(att_oh) | set(att_oo))
    added_parts = []
    for k, vend in all_keys:
        vk = our_vkey(k)
        rows_all = [r_ for v_ in VEND_ORDER for r_ in vcat.get(vk, {}).get(v_, [])]
        if not rows_all:
            added_parts.append((k, vend)); continue
        exact = lambda rs: [r_ for r_ in rs if N(strip_vendor(r_["part"])) == k or N(r_["part"]) == k or N(r_["part"]) == "AP" + k]
        if vend in VEND_ORDER:
            vr = [r_ for r_ in rows_all if r_["vendor"] == vend]
            if vr:
                prim = best_row(exact(vr) or vr, k)
                prim.setdefault("keys", []).append((k, vend))
                placed[(k, vend)] = prim
                for r_ in exact(vr) or []:
                    if r_ is not prim:
                        r_.setdefault("dup_of", []).append(prim)
            else:
                src = best_row(exact(rows_all) or rows_all, k)
                gr = vendor_group_for(vend, src["group"])
                row = dict(part=k if not k.startswith("AP") else src["part"], desc=src["desc"] or att_desc.get(k, ""), srow=None, source="Added vendor row",
                           vendor=vend, scott=None, keys=[(k, vend)], group=gr,
                           fitnote="Scott lists this part only under %s (%s)" % (src["vendor"], src["part"]))
                gr["rows"].append(row); placed[(k, vend)] = row
                flag("Bucket Master", "Vendor row added (Scott has the part under another vendor)", "%s (%s)" % (k, vend),
                     "Our data has %s units from %s, but Scott lists %s only under %s ('%s'). Added a %s row under '%s'."
                     % (num(sum(att_oh[(k, vend)].values()) + sum(att_oo[(k, vend)].values())), vend, k, src["vendor"],
                        s(src["group"]["label"]).replace("\n", " "), vend, s(gr["label"]).replace("\n", " ")))
        else:
            kub = [r_ for r_ in rows_all if r_["vendor"] == "Kubota"]
            anchor = best_row(exact(kub) or kub or exact(rows_all) or rows_all, k)
            row = dict(part=k if not k.startswith("AP") else anchor["part"], desc=anchor["desc"], srow=None, source="Ambiguous", vendor=vend, scott=None,
                       keys=[(k, vend)], group=anchor["group"], amb=True,
                       fitnote="Same machines as %s (Scott's %s row)" % (anchor["part"], anchor["vendor"]))
            ambig_after[id(anchor)].append(row); placed[(k, vend)] = row
    for gr in groups:
        new = []
        for r_ in gr["rows"]:
            new.append(r_)
            new.extend(ambig_after.get(id(r_), []))
        gr["rows"] = new

    # ---- added parts: put each under the one group whose machines it fits best (Kubota band), else tractor/other sections
    kub_groups = [gr for gr in groups if gr["band"].upper().startswith("KUBOTA") and gr["fams"]]
    extra_groups = OrderedDict()      # label -> group dict (added)
    def fams_fit_by_part(pb):
        fits = set()
        for f in our_fams:
            if part_fits(pb, f):
                fits.add(f)
        return fits
    # tractor / turf series groups (not in Scott's Bucket Master)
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
            key = ("TRACTOR / TURF / UTV (ADDED - not in Scott's Bucket Master)", lab)
        else:
            key = (None, f)      # a construction machine with no group in Scott's sheet (e.g. R640)
        gr = extra_groups.get(key)
        if gr is None:
            gr = dict(band="KUBOTA", section=key[0] or "SKID / TRACK / WHEEL LOADER", label=lab or f, fams=[], rows=[], srow=None, added=True,
                      series=lab)
            extra_groups[key] = gr
        if f not in gr["fams"]:
            gr["fams"].append(f)
    other_rows = []
    for k, vend in added_parts:
        pb = part_base(k)
        fits = fams_fit_by_part(pb)
        tot = sum(att_oh[(k, vend)].values()) + sum(att_oo[(k, vend)].values())
        if not tot:
            continue
        best, bscore = None, 0
        for gr in kub_groups + list(extra_groups.values()):
            sc = sum(1 for f in fits if fam_in_group(f, gr))
            if sc > bscore and not (re.search(r"PIN GRABBER", gr["label"]) and not re.match(r"^K6\d", k)):
                best, bscore = gr, sc
        row = dict(part=k, desc=att_desc.get(k) or PART_DESC.get(k, ""), srow=None, source="Added (our data)", scott=None, vendor=vend,
                   keys=[(k, vend)], fitnote="Fits (our compatibility data): %s" % ", ".join(sorted(fits)) if fits else "")
        if best is not None:
            row["group"] = best; best["rows"].append(row); placed[(k, vend)] = row
        else:
            row["fitnote"] = "Fit not known: %s" % ("; ".join(fit_fams(pb)) or "not in our compatibility data")
            other_rows.append(row); placed[(k, vend)] = row
    other_group = dict(band="OTHER", section="", label="OTHER - OUR STOCK NOT MATCHED TO A MACHINE\n(fit not known)", fams=[],
                       rows=sorted(other_rows, key=lambda r_: (N(r_["part"]), r_["vendor"])), srow=None, added=True)
    for r_ in other_group["rows"]:
        r_["group"] = other_group

    # ---- values + flags for every bucket row
    all_groups = []
    for gr in groups:         # vendor groups added for a band go right after that band's last Scott group
        all_groups.append(gr)
        nxt = groups[groups.index(gr) + 1] if groups.index(gr) + 1 < len(groups) else None
        if nxt is None or nxt["band"] != gr["band"]:
            all_groups += [vg for vg in vendor_groups_added if vg["band"] == gr["band"]]
    all_groups += [vg for vg in vendor_groups_added if vg not in all_groups]
    constr_added = [gr for key, gr in extra_groups.items() if key[0] is None]
    tract_added = sorted([gr for key, gr in extra_groups.items() if key[0] is not None], key=lambda gr: [x[1] for x in SERIES].index(gr["label"]))
    all_groups += constr_added + tract_added + ([other_group] if other_group["rows"] else [])
    def conf_txt(keys):
        t = Counter()
        for key in keys:
            t.update(tiers.get(key, {}))
        return ", ".join("%s %s" % (num(n), c.lower()) for c, n in sorted(t.items(), key=lambda x: ["Confirmed", "Inferred", "Ambiguous", "Not determined"].index(x[0]) if x[0] in ["Confirmed", "Inferred", "Ambiguous", "Not determined"] else 9) if n)
    for gr in all_groups:
        for row in gr["rows"]:
            oh = Counter(); oo = Counter(); ven = Counter()
            for key in row.get("keys", []):
                oh.update(att_oh.get(key, {})); oo.update(att_oo.get(key, {})); ven.update(oo_vendor.get(key, {}))
            row["vals"] = [oh.get("Sandy", 0), oo.get("Sandy", 0), oh.get("Springville", 0), oo.get("Springville", 0), oh.get("St. George", 0), oo.get("St. George", 0)]
            row["primary"] = True
            units = sum(row["vals"])
            if row.get("amb"):
                row["vendor_txt"] = "NOT CONFIRMED: %s" % row["vendor"].replace("Ambiguous (", "").rstrip(")").replace(" / ", " or ")
            elif row["vendor"] in VEND_ORDER:
                row["vendor_txt"] = row["vendor"] + (" (%s)" % conf_txt(row.get("keys", [])) if units else "")
            else:
                row["vendor_txt"] = row["vendor"] or ""
            notes = []
            if row["source"] == "Scott":
                keys = row.get("keys", [])
                for k0, v0 in keys:
                    if N(strip_vendor(row["part"])) != k0 and N(row["part"]) != k0:
                        notes.append("Our part # %s counted here" % k0)
                for pr in row.get("dup_of", []):
                    notes.append("Same part also listed under %s - counted there" % s(pr["group"]["label"]).replace("\n", " "))
                pb = part_base(strip_vendor(row["part"]))
                nk = N(row["part"])
                if not keys and nk not in seen_parts and N(strip_vendor(row["part"])) not in seen_parts and pb not in compat_by_pb \
                        and not (nk.startswith("AP") and nk[2:] in seen_parts) and part_base(nk) not in seen_pb:
                    notes.append("Part # not in our data")
                    flag("Bucket Master", "Scott part # not in our data", row["part"],
                         "Under '%s': never seen on our loose-attachment tabs, Sold sheet, on-order files or compatibility data." % s(gr["label"]).replace("\n", " "))
                if gr["fams"] and not gr.get("inferred"):
                    fit_any = [part_fits(pb, f) for f in gr["fams"]]
                    if all(x is False for x in fit_any):
                        notes.append("Our compat data says it fits %s, not this group" % "; ".join(fit_fams(pb)))
                        flag("Bucket Master", "Scott pairing contradicts our compatibility data", row["part"],
                             "Scott lists it under '%s' (%s); our data says %s fits: %s." % (s(gr["label"]).replace("\n", " "), "/".join(gr["fams"]), pb, "; ".join(fit_fams(pb))))
                row["fitnote"] = "Scott's pairing" + (" (our compat data agrees)" if gr["fams"] and any(part_fits(pb, f) for f in gr["fams"]) else "")
            elif row["source"] == "Ambiguous":
                notes.append("Vendor not confirmed - kept off Scott's vendor rows (see Masters - Flags)")
            else:
                if ven:
                    notes.append("On order from: %s" % ", ".join("%s %s" % (v, num(q)) for v, q in ven.most_common()))
                if row["source"] == "Added vendor row":
                    notes.append("ADDED %s row - Scott lists this part under another vendor" % row["vendor"])
                elif row["group"] is not other_group:
                    notes.append("ADDED - not on Scott's list")
            row["notes"] = "; ".join(x for x in notes if x)
