import re, html, urllib.request, sys
B = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:3121'
def get(p):
    req = urllib.request.Request(B + p, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.read().decode('utf-8', 'replace'), {k.lower(): v for k, v in r.headers.items()}
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode('utf-8', 'replace'), {k.lower(): v for k, v in e.headers.items()}
def text(h):
    h = re.sub(r'<script.*?<\/script>|<style.*?</style>', '', h, flags=re.S)
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h)))
def has(t, s): return s in t
s, sm, hd = get('/sitemap.xml')
urls = re.findall(r'<loc>([^<]+)</loc>', sm)
locs = re.findall(r'<url>(.*?)</url>', sm, re.S)
print('sitemap', s, 'urls', len(urls), 'with lastmod 2026-12-21', sum('<lastmod>2026-12-21' in u for u in locs))
bad = []; noidx = []; neutral = []; pages = {}
for u in urls:
    p = u.replace('https://defensestackhq.com', '')
    st, h, hh = get(p); pages[p] = h
    if st != 200: bad.append((p, st))
    if hh.get('x-robots-tag') != 'noindex, nofollow': noidx.append(p)
    if re.search(r'\bneutral\b', h, re.I): neutral.append(p)
print('non-200 sitemap urls', bad)
print('pages without x-robots-tag noindex, nofollow:', len(noidx), noidx[:5])
print("'neutral' pages", neutral)
meta_noindex = [p for p, h in pages.items() if re.search(r'<meta name="robots" content="[^"]*noindex', h)]
print('pages with meta robots noindex', len(meta_noindex))
for p in ['/tools/nope-xyz/', '/categories/nope/', '/nope/']:
    st, h, hh = get(p); print('404 check', p, st)
home = text(pages['/'])
print('home mentions:', sorted(set(re.findall(r'\b\d+ tools\b', home))), re.findall(r'Data as of [A-Za-z]+ \d+, \d+', home)[:2])
print('tools page mentions:', sorted(set(re.findall(r'\b\d+ tools\b', text(pages['/tools/'])))))
print('footer data as of:', re.findall(r'Data as of [A-Za-z]+ \d+, \d+', home)[:1])
cp = text(pages['/county-prices/'])
m = re.search(r'(\d+) of (\d+) entries', cp); print('county-prices stats:', m.group(0) if m else None)
print('newest rows checked:', re.findall(r'Newest rows checked [^.]*', cp))
for k in ['Allegany County, NY', 'Humboldt County, CA', 'St. Clair', 'Jefferson County, NY', 'Allegan County, MI', 'Otsego']:
    print('  county-prices has', k, bool(re.search(re.escape(k), cp, re.I)))
for key in ['PDCMS Pro (upgrade)', 'Humboldt']:
    i = cp.find(key); print('  ctx', key, ':', cp[max(0, i-60):i+700] if i >= 0 else None)
print('  humboldt caveat present:', 'Caveat: AB109 realignment funding approval by the Community Corrections Partnership Executive Committee, not a Board of Supervisors contract award.' in cp)
checks = {
 'saruman-legal-ai': ['Not published (access by request and short call; no self-service sign-up)', 'Ohio only at launch'],
 'first-chair': ['Solo Practitioner $149/mo', 'Law Practice $299/mo', '$39.98/mo or $350/yr per case', 'CAVEAT: Terms Section 4 and FAQ state user inputs may not be covered by attorney-client privilege'],
 'acquittify': ['Explore $0', 'Standard $19.99/mo', 'Pro $199/mo', 'Enterprise custom'],
 'sonix': ['($250/yr)', '($500/yr)', '($800/yr)', '(+$250/yr)', '2 months free'],
 'evidence-copilot': ['(60 media hrs)', '(200 hrs)', '(100 hrs)'],
 'brady': ['up to 15 videos / 20 hrs, 15 Ask Wilson credits, 150 doc pages/mo', 'up to 30 videos / 40 hrs, 30 Ask Wilson credits, 400 doc pages/mo'],
 'casemark': ['deposition bundle $69 (up to 3 hrs) or $99 (up to 7 hrs)', 'transcription $5 + $5/hr', 'translation $5 + $0.10/page'],
 'conseal': ['after 14-day free trial'],
 'casesuite-ai-casecam': ['Practice $629/mo'],
 'deliberately-ai': ['Pricing page and security page both list SOC 2 (report via Vanta Trust Center). CJIS not stated'],
 'otter-ai': ['Pro $16.99/user/mo'],
}
absent = {'sonix': ['$275/yr', '$550/yr', '$880/yr'], 'casemark': ['Para plans'], 'conseal': ['7-day'], 'casesuite-ai-casecam': ['older plan names'],
          'deliberately-ai': ['Security page links a Vanta trust center'], 'otter-ai': ['Head Start', '40% off'], 'evidence-copilot': ['(15 media hrs)']}
for slug, wants in checks.items():
    p = f'/tools/{slug}/'
    st, h, hh = get(p); tt = text(h)
    src = re.search(r'Pricing source:(.*?)(CJIS|$)', tt)
    print(slug, st, hh.get('x-robots-tag'), 'sitemap:', any(u.endswith(p) for u in urls))
    for w in wants: print('    ', 'OK ' if has(tt, w) else 'MISSING ', w)
    for w in absent.get(slug, []): print('    ', 'OK absent ' if not has(tt, w) else 'STILL PRESENT ', w)
    if src: print('     source:', src.group(1).strip()[:220])
st, csv, hh = get('/county-prices.csv')
rows = [l for l in csv.strip().split('\n')[2:]]
print('csv', s and st, 'data rows', len(rows), 'verified', sum('Verified (primary record)' in l for l in rows),
      {k: (k in csv) for k in ['Allegany County, NY', 'PDCMS Pro (upgrade)', 'Humboldt', 'AB109', 'St. Clair', 'Jefferson County, NY', 'Allegan County, MI', 'Otsego']}, hh.get('x-robots-tag'))
