import re
p='/workspace/inventory/build_tracker.py'
src=open(p).read()
def rep(old,new,cnt=1):
    global src
    assert src.count(old)==cnt, (src.count(old), old[:80])
    src=src.replace(old,new)

# --- family helpers
rep('''def category(model, family=""):''','''FAMILY_ALIASES = {"KX008": "K008"}   # Kubota's model is K008-5; 'KX008-5' treated as a typo (flagged)

def fam_of_token(tok):
    """'BX1880V-1' -> BX1880, 'RTV-X2' -> RTVX2, 'ZD1211-3-60' -> ZD1211, 'R630' -> R630."""
    t = norm(tok)
    m = re.match(r"^([A-Z]+-?[A-Z]*\\d+)", t)
    f = (m.group(1) if m else t).replace("-", "")
    return FAMILY_ALIASES.get(f, f)

def header_family(group):
    """Equipment group header -> canonical family ('' if the header has no model number)."""
    if not re.search(r"\\d", s(group)):
        return ""
    return "/".join(fam_of_token(t) for t in re.split(r"[/,]", s(group)) if norm(t))

def model_matches_header(model, group):
    md = norm(model).replace("-", "")
    return any(md.startswith(fam_of_token(t)) or FAMILY_ALIASES.get(fam_of_token(md), None) == fam_of_token(t)
               for t in re.split(r"[/,]", s(group)) if norm(t))

def canon_group(h):
    """Loose-attachment group header -> canonical name (sorted tokens), e.g. 'U55, KX057' -> 'KX057 / U55'."""
    h = re.sub(r"\\s+", " ", s(h)).strip()
    if re.search(r"tractor", h, re.I) or not re.search(r"\\d", h):
        return h
    toks = [re.sub(r"\\s+", "", t).upper() for t in re.split(r"[/,]", h) if t.strip()]
    return " / ".join(sorted(dict.fromkeys(toks)))

TRACTOR_PART_RX = re.compile(r"^(B\\d{4}|BB\\d|BH\\d|BL\\d|BT\\d|BX\\d|E\\d{4}|F\\d{4}|FH\\d|L\\d{4}|LA\\d|LR\\d|LX\\d|M\\d{4}|TL\\d|V\\d{4}|WC\\d|SD-|TPR-|RB\\d|SP-)")
def part_kind(pb):
    t = norm(pb)
    if TRACTOR_PART_RX.match(t):
        return "tractor/RTV/mower accessory"
    if re.match(r"^K\\d{4}", t):
        return "excavator"
    if re.match(r"^S\\d{4}", t):
        return "skid steer/CTL"
    return ""

def group_kind(group):
    toks = fam_tokens(group)
    kinds = set()
    for t in toks:
        t = t.rstrip("*")
        if re.match(r"^(KX|K0|U\\d)", t): kinds.add("excavator")
        elif re.match(r"^(SSV|SVL|SCL)", t): kinds.add("skid steer/CTL")
        elif re.match(r"^R\\d", t): kinds.add("wheel loader")
        elif re.match(r"^(B|BX|L|LX|M|RTV|Z|F)", t): kinds.add("tractor/RTV/mower accessory")
    return kinds

def category(model, family=""):''')

# --- equipment family assignment (fix: family_matches(t, t, ...) always matched)
rep('''        fam = group
        if model and group and not any(family_matches(t, t, model) for t in fam_tokens(group)) \\
                and not re.search(r"series|zero turn|mower", group, re.I):
            fam = model_family(model) or group
            issue("Low", "Model doesn't match group header", loc, model, ser,
                  "Model '%s' is listed under group header '%s'. Grouped as '%s' in tracker." % (model, group, fam),
                  "Check for a model typo or move the row under the right header.", "%s!R%d" % (tab, r))''',
'''        hfam = header_family(group)
        mfam = fam_of_token(model) if re.search(r"\\d", model) else ""
        if not hfam:
            fam = mfam or norm(group)          # header like 'Zero Turn Mower' / 'M-Series': use the model
        elif not model or model_matches_header(model, group):
            fam = hfam
        else:
            fam = mfam or hfam
            issue("Low", "Model doesn't match group header", loc, model, ser,
                  "Model '%s' is listed under group header '%s'. Grouped as '%s' in tracker." % (model, group, fam),
                  "Check for a model typo or move the row under the right header.", "%s!R%d" % (tab, r))''')
rep('''("Model Family", norm(fam) if fam else ""), ("Model", model), ("Serial #", ser),''',
    '''("Model Family", fam), ("Group Header (as written)", group), ("Model", model), ("Serial #", ser),''')
# bools in date columns = blank
rep('''        din, dout, pv = g(c_in), g(c_out), g(c_pdi)''',
    '''        din, dout, pv = g(c_in), g(c_out), g(c_pdi)
        din = None if isinstance(din, bool) else din      # checkbox FALSE in a date column = blank
        dout = None if isinstance(dout, bool) else dout''')
open(p,'w').write(src)
print("ok")
