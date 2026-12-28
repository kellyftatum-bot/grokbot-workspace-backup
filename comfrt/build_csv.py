import re, html, json, os, csv, glob
from collections import Counter, defaultdict
import extract

NAMES = {
 'signature-fit-unisex-hoodie': 'Signature Hoodie',
 'signature-fit-sweatpants': 'Signature Sweatpants',
 'pastel-collection': 'Pastel Hoodie (Mega)',
 'pastel-sweatpants': 'Pastel Sweatpants',
 'pet-sofa-bed': 'Dream Cloud Pet Sofa Bed',
 'pastel-paw-hoodie': 'Pastel Paw Hoodie',
 'snak-hoodie': 'Snak Hoodie',
 'weighted-hoodie': 'Weighted Hoodie',
 'home': 'Homepage',
}
def text_of(s):
    return extract.text_of(s)

def cdx_counts():
    out = {}
    for h in NAMES:
        tot = 0; first = None; last = None; months = set()
        for suf in ['', 'js']:
            f = f'cdx/{h}{suf}.txt'
            if not os.path.exists(f): continue
            for l in open(f):
                t = l.split()
                if len(t) < 3 or t[2] != '200': continue
                tot += 1; months.add(t[0][:6])
                first = t[0] if first is None or t[0] < first else first
                last = t[0] if last is None or t[0] > last else last
        redir = 0
        for suf in ['', 'js']:
            f = f'cdx/{h}{suf}.txt'
            if os.path.exists(f):
                redir += sum(1 for l in open(f) if len(l.split()) >= 3 and l.split()[2] in ('301','302'))
        out[h] = dict(total=tot, first=first, last=last, months=sorted(months), redirects=redir)
    return out

def orig_urls():
    m = {}
    for fn in ['snap/plan.tsv', 'snap/extra.tsv']:
        if os.path.exists(fn):
            for l in open(fn):
                p = l.rstrip('\n').split('\t')
                if len(p) == 4: m[(p[0], p[1], p[2])] = p[3]
    return m

def label_near(t, pos):
    seg = t[pos:pos+120]
    for lab in ['Comp value', 'Comparable Product Value', 'Traditional retail', 'Compare Price']:
        if lab in seg: return lab
    return 'strikethrough (no label shown)'

def parse_html(path, prod):
    s = open(path, errors='ignore').read()
    if 'Internet Archive: Temporarily Offline' in s[:2000]:
        return dict(status='archive_offline')
    t = text_of(s)
    r = dict(status='ok')
    t = re.sub(r' \| \$[\d.,]+/day on average \| Across 365 days\. \| ', ' | ', t)
    canon = re.search(r'<link rel="canonical" href="([^"]*)"', s)
    r['canonical'] = canon.group(1) if canon else ''
    title = NAMES[prod]
    # candidate hero patterns
    pats = [
      (r'Reviews \| ([^|]+?) \| \$([\d.,]+) \| \$([\d.,]+) \|', 'cmp_first'),
      (r'Reviews \| ([^|]+?) \| \$([\d.,]+) \| Our Price \| \$([\d.,]+) \| Comparable Product Value', 'price_first_cpv'),
      (r'\| ([^|$]+?) \| \1 \| \$([\d.,]+) \| \$([\d.,]+) \|', 'cmp_first'),
      (r'\| ([^|$]+?) \| \1 \| \$([\d.,]+) \| You save \| \d+% \| \$([\d.,]+) \| Traditional retail', 'price_first_tr'),
      (r'\| ([^|$]+?) \| \$([\d.,]+) \| \$([\d.,]+) \| Sale', 'cmp_first'),
    ]
    for pat, kind in pats:
        m = re.search(pat, t)
        if not m: continue
        a, b = extract.money(m.group(2)), extract.money(m.group(3))
        after = t[m.end():m.end()+40]
        if kind == 'cmp_first':
            if 'Comp value' in after: r['price'], r['compare'] = a, b
            else: r['compare'], r['price'] = a, b
        else:
            r['price'], r['compare'] = a, b
        r['hero_title'] = m.group(1).strip()
        r['label'] = label_near(t, m.start())
        if kind == 'price_first_cpv': r['label'] = 'Comparable Product Value*'
        if kind == 'price_first_tr': r['label'] = 'Traditional retail'
        break
    if 'price' not in r:
        m = re.search(r'Reviews \| ([^|]+?) \| \$([\d.,]+) \| Our Price', t)
        if m:
            r['price'] = extract.money(m.group(2)); r['hero_title'] = m.group(1)
    if 'compare' not in r or r.get('compare') is None:
        m = re.search(r'Compare Price: \$([\d.,]+) \| Price: \$([\d.,]+)', t)
        if m:
            r['compare'] = extract.money(m.group(1)); r.setdefault('price', extract.money(m.group(2))); r['label'] = 'Compare Price'
    # embedded variant data
    pairs = Counter(re.findall(r'"compareAtPrice":"([\d.]+)"[^}]{0,400}?"price":"([\d.]+)"', s))
    r['embedded'] = '; '.join(f'{p}/{c}:{n}' for (c, p), n in pairs.most_common(8))
    # banners
    b = set()
    for seg in t.split(' | '):
        seg = seg.strip()
        if len(seg) <= 60 and re.search(r'(sale|% ?off)', seg, re.I) and not re.search(r'(sold out|bundle|save up to 20|extra \d+% off \(final|wholesale|resale|you save)', seg, re.I) and seg not in ('Sale', '← Sale'):
            b.add(seg)
    r['banners'] = '; '.join(sorted(b))
    pol = ''
    if 'Comp. Value represents' in s: pol = 'Comp. Value = previously offered price or estimated market price for comparable items elsewhere'
    elif 'Comparable Product Value' in t: pol = 'Comparable Product Value*'
    elif 'Savings Based on Offering Prices, Not Actual Sales.' in t: pol = 'Savings Based on Offering Prices, Not Actual Sales.'
    r['policy'] = pol
    return r

def fmt(v):
    if v is None or v == '': return ''
    return ('%.2f' % float(v)).rstrip('0').rstrip('.')

def tsfmt(ts):
    return f'{ts[0:4]}-{ts[4:6]}-{ts[6:8]} {ts[8:10]}:{ts[10:12]}:{ts[12:14]} UTC'

rows = []
urls = orig_urls()
files = sorted(glob.glob('snap/*.html') + glob.glob('snap/*.js'))
for f in files:
    base = os.path.basename(f)
    if base.startswith('test'): continue
    m = re.match(r'(.+)_(\d{14})\.(html|js)$', base)
    if not m: continue
    prod, ts, kind = m.groups()
    orig = urls.get((prod, ts, kind)) or ('https://comfrt.com/' if prod == 'home' else f'https://comfrt.com/products/{prod}' + ('.js' if kind == 'js' else ''))
    row = dict(product=NAMES.get(prod, prod), handle=prod, timestamp_utc=ts, capture_datetime_utc=tsfmt(ts), source=kind,
               snapshot_url=f'https://web.archive.org/web/{ts}/{orig}', raw_url=f'https://web.archive.org/web/{ts}id_/{orig}', local_file=f)
    if kind == 'js':
        try:
            d = extract.extract_js(f)
            row.update(page_title=d['title'], price_shown=fmt(d['price']), compare_shown=fmt(d['compare']),
                       variant_price_compare_counts=d['variant_pairs'], status='ok',
                       notes='Shopify product JSON: product-level price/compare_at_price; variants listed as price/compare:count')
        except Exception as e:
            row.update(status='archive_offline' if 'Internet Archive' in open(f, errors='ignore').read()[:2000] else 'error', notes=repr(e)[:80])
    else:
        d = parse_html(f, prod)
        row['status'] = d['status']
        if prod == 'home':
            row.update(banner=d.get('banners',''), notes='homepage: banner text only')
        else:
            row.update(page_title=d.get('hero_title',''), price_shown=fmt(d.get('price')), compare_shown=fmt(d.get('compare')),
                       compare_label=d.get('label',''), banner=d.get('banners',''), pricing_disclosure=d.get('policy',''),
                       embedded_variant_compare=d.get('embedded',''))
            if d.get('canonical','').find('/en-ca/') >= 0:
                row['notes'] = 'Canadian (en-ca) version of the page; displayed prices not used'
                row['price_shown'] = ''; row['compare_shown'] = ''
            if not row.get('price_shown') and not row.get('notes'):
                row['notes'] = 'price not shown in archived HTML'
    rows.append(row)

# live pages fetched Dec 16, 2026 ~15:43-15:44 MT
for h in NAMES:
    if h == 'home': continue
    f = f'live/{h}.html'
    if not os.path.exists(f): continue
    d = parse_html(f, h)
    row = dict(product=NAMES[h], handle=h, timestamp_utc='20261216-live', capture_datetime_utc='2026-12-16 ~15:43 MT (live fetch)', source='live html',
               snapshot_url=f'https://comfrt.com/products/{h}', raw_url='', local_file=f, status=d['status'], page_title=d.get('hero_title',''),
               price_shown=fmt(d.get('price')), compare_shown=fmt(d.get('compare')), compare_label=d.get('label',''), banner=d.get('banners',''),
               pricing_disclosure=d.get('policy',''), embedded_variant_compare=d.get('embedded',''))
    rows.append(row)
    fj = f'live/{h}.js'
    if os.path.exists(fj):
        try:
            d = extract.extract_js(fj)
            rows.append(dict(product=NAMES[h], handle=h, timestamp_utc='20261216-live', capture_datetime_utc='2026-12-16 ~15:43 MT (live fetch)', source='live js',
               snapshot_url=f'https://comfrt.com/products/{h}.js', local_file=fj, status='ok', page_title=d['title'], price_shown=fmt(d['price']), compare_shown=fmt(d['compare']),
               variant_price_compare_counts=d['variant_pairs'], notes='Shopify product JSON'))
        except Exception as e:
            pass

cols = ['product','handle','timestamp_utc','capture_datetime_utc','source','status','page_title','price_shown','compare_shown','compare_label','banner','pricing_disclosure','variant_price_compare_counts','embedded_variant_compare','snapshot_url','raw_url','local_file','notes']
rows.sort(key=lambda r: (r['handle'], r['timestamp_utc'], r['source']))
with open('snapshots.csv','w',newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=cols); w.writeheader()
    for r in rows: w.writerow({c: r.get(c,'') for c in cols})
json.dump(cdx_counts(), open('cdx_counts.json','w'), indent=1)
print(len(rows))
for r in rows:
    if r['handle']=='home': continue
    print(r['handle'][:22], r['timestamp_utc'], r['source'], r['status'], '|', r.get('price_shown',''), r.get('compare_shown',''), '|', r.get('compare_label',''), '|', r.get('banner',''), '|', (r.get('variant_price_compare_counts') or '')[:90], '|', r.get('notes','')[:50])
