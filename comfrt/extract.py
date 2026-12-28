import re, html, json, sys

def text_of(s):
    t = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', s, flags=re.S)
    t = html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' | ', t)))
    return re.sub(r'(\s*\|\s*)+', ' | ', t)

def money(x):
    try: return float(str(x).replace('$','').replace(',',''))
    except: return None

def fmt(v):
    if v is None: return ''
    return ('%.2f' % v).rstrip('0').rstrip('.')

def extract_html(path):
    s = open(path, errors='ignore').read()
    t = text_of(s)
    out = {}
    m = re.search(r'<title>(.*?)</title>', s, re.S)
    out['page_title'] = html.unescape(m.group(1).strip()) if m else ''
    # hero: find "Reviews | <title> | $A | $B"
    hero = None
    for mm in re.finditer(r'Reviews \| ([^|]+?) \| \$([\d.,]+) \| \$([\d.,]+) \|', t):
        hero = ('reviews', mm); break
    if not hero:
        for mm in re.finditer(r'\| ([^|$]+?) \| \1 \| \$([\d.,]+) \| \$([\d.,]+) \|', t):
            hero = ('dup', mm); break
    if not hero:
        for mm in re.finditer(r'Reviews \| ([^|]+?) \| \$([\d.,]+) \|', t):
            hero = ('single', mm); break
    if hero:
        kind, mm = hero
        out['hero_title'] = mm.group(1).strip()
        if kind == 'single':
            out['hero_price'] = money(mm.group(2)); out['hero_compare'] = None
        else:
            a, b = money(mm.group(2)), money(mm.group(3))
            after = t[mm.end():mm.end()+40]
            if 'Comp value' in after:   # live layout: sale price first, then comp value
                out['hero_price'], out['hero_compare'] = a, b
            else:                        # older layout: strikethrough first, then sale price
                out['hero_compare'], out['hero_price'] = a, b
    # comp value label
    cv = re.search(r'pricingStackedCompValuePrice[^>]*>\$([\d.,]+)</span><span class="[^"]*pricingStackedCaption[^"]*"[^>]*>Comp value', s)
    out['comp_value_label'] = bool(cv)
    if cv and out.get('hero_compare') is None:
        out['hero_compare'] = money(cv.group(1))
    # label used for compare
    if 'Compare Price:' in t: out['compare_label'] = 'Compare Price'
    elif cv: out['compare_label'] = 'Comp value'
    elif out.get('hero_compare') is not None: out['compare_label'] = 'strikethrough (unlabeled)'
    else: out['compare_label'] = ''
    pol = re.search(r'"pricingPolicy":\{.*?"pricing_policy":"(.*?)","pricing_policy_title"', s)
    out['policy'] = pol.group(1)[:80] if pol else ''
    if 'Savings Based on Offering Prices, Not Actual Sales.' in t: out['policy'] = out['policy'] or 'Savings Based on Offering Prices, Not Actual Sales.'
    if 'Comp. Value represents' in s: out['policy'] = 'Comp. Value represents the price that was previously offered for the product or the estimated market price for comparable items elsewhere.'
    # banners
    b = set()
    for seg in t.split(' | '):
        seg = seg.strip()
        if len(seg) <= 45 and re.search(r'(sale|% ?off|off sitewide)', seg, re.I) and not re.search(r'(sold out|save up to 20|extra \d+% off|wholesale|resale)', seg, re.I):
            b.add(seg)
    for seg in re.findall(r'Up to \d+% Off[^|<"]{0,20}', t, re.I):
        b.add(seg.strip())
    out['banners'] = sorted(b)
    # bundle
    bd = re.search(r'\| (Signature Fit Bundle|Pastel Bundle[^|]*|[^|]{0,30}Bundle) \| \$([\d.,]+) \| \$([\d.,]+)(?: \| \$([\d.,]+))?', t)
    out['bundle'] = ' / '.join('$' + x for x in bd.groups()[1:] if x) if bd else ''
    out['text_len'] = len(t)
    return out

def extract_js(path):
    d = json.load(open(path))
    from collections import Counter
    c = Counter((v['price'], v.get('compare_at_price')) for v in d['variants'])
    return {'title': d.get('title'), 'price': d['price']/100, 'compare': (d.get('compare_at_price') or 0)/100 or None,
            'variant_pairs': '; '.join(f"{fmt(p/100)}/{fmt(cp/100) if cp else '-'}:{n}" for (p, cp), n in sorted(c.items(), key=lambda x: -x[1])),
            'variant_prices': sorted(set(v['price']/100 for v in d['variants'])),
            'variant_compares': sorted(set((v.get('compare_at_price') or 0)/100 for v in d['variants']))}

if __name__ == '__main__':
    for p in sys.argv[1:]:
        try:
            r = extract_js(p) if p.endswith('.js') else extract_html(p)
        except Exception as e:
            r = {'error': repr(e)}
        print(p, json.dumps(r, default=str))
