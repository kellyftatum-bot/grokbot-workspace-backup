import re, html, urllib.request, json, sys
B='https://defensestackhq-preview.kelly-f-tatum.workers.dev'
def get(p):
    req=urllib.request.Request(B+p, headers={'User-Agent':'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req, timeout=30) as r: return r.status, r.read().decode('utf-8','replace'), {k.lower():v for k,v in r.headers.items()}
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode('utf-8','replace'), {k.lower():v for k,v in e.headers.items()}
def text(h):
    h=re.sub(r'<script.*?</script>|<style.*?</style>','',h,flags=re.S)
    return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',h)))
s,sm,hd=get('/sitemap.xml')
urls=re.findall(r'<loc>([^<]+)</loc>',sm)
locs=re.findall(r'<url>(.*?)</url>',sm,re.S)
print('sitemap',s,'urls',len(urls),'with lastmod 2026-12-14',sum('<lastmod>2026-12-14' in u for u in locs),'other lastmod',[re.sub(r'\s+',' ',u) for u in locs if '<lastmod>' in u and '2026-12-14' not in u][:3])
bad=[];noidx=[];neutral=[];pages={}
for u in urls:
    p=u.replace('https://defensestackhq.com','')
    st,h,hh=get(p); pages[p]=h
    if st!=200: bad.append((p,st))
    if hh.get('x-robots-tag')!='noindex, nofollow': noidx.append(p)
    if re.search(r'\bneutral\b',h,re.I): neutral.append(p)
print('non-200 sitemap urls',bad); print('missing noindex header',noidx); print("'neutral' pages",neutral)
for p in ['/tools/nope-xyz/','/categories/nope/','/nope/']:
    st,h,hh=get(p); print('404 check',p,st,hh.get('x-robots-tag'))
t=text(pages['/'])
for m in re.finditer(r'[^.]*\b(5\d tools|Data as of[^.]*)',t): print('home:',m.group(0).strip()[:140])
print('tools page count mentions:', re.findall(r'\b\d+ tools\b', text(pages['/tools/']))[:5])
cp_html=pages['/county-prices/']; cp=text(cp_html)
m=re.search(r'(\d+) of (\d+) entries',cp); print('county-prices stats', m.group(0) if m else None)
print('newest rows checked:', re.findall(r'Newest rows checked [^.]*', cp))
for k in ['Bay County, MI','Jacksonville','Allegany County, NY','Schoharie County, NY','St. Clair','Jefferson County, NY']:
    print(' county-prices has',k, bool(re.search(re.escape(k),cp,re.I)))
i=cp.find('Jacksonville'); print(' jax ctx:', cp[i:i+200])
i=cp.find('PO does not name'); print(' jax note:', cp[i-50:i+260])
i=cp.find('Schoharie'); 
for m in re.finditer('Schoharie', cp): print(' sch ctx:', cp[m.start():m.start()+420]); break
i=cp.find('Allegany'); print(' allegany ctx:', cp[i:i+300])
i=cp.find('Bay County'); print(' bay ctx:', cp[i:i+250])
for slug in ['crimson-blaze-texas-trial-strategist','exculpata','passim-ai','deliberately-ai','discorev']:
    p=f'/tools/{slug}/'
    st,h,hh=get(p); tt=text(h)
    print(slug, st, hh.get('x-robots-tag'))
    if slug=='exculpata':
        i=tt.find('Community beta'); print('  caveat:', tt[i:i+200])
    if slug=='crimson-blaze-texas-trial-strategist':
        i=tt.find('Public pricing'); print('  ', tt[i:i+200])
    if slug=='passim-ai':
        print('  46 states:', 'full criminal code text for 46 states (Arkansas, Georgia, Mississippi and Tennessee are directory entries only)' in tt, '| 494,000+:', '494,000+' in tt, '| old 48:', '48 state criminal codes' in tt, '| old 489:', '489,000' in tt, '| library link:', 'passimai.com/library.html' in h)
    if slug=='deliberately-ai':
        i=tt.find('Public pricing'); print('  ', tt[i:i+260])
    if slug=='discorev':
        print('  packs:', '2,500 for $125, 5,000 for $250' in tt)
s,csv,hh=get('/county-prices.csv')
rows=[l for l in csv.strip().split('\n')[2:]]
print('csv',s,'data rows',len(rows),'verified',sum('Verified (primary record)' in l for l in rows), {k:(k in csv) for k in ['Bay County','Jacksonville','Allegany','Schoharie','St. Clair','Jefferson County, NY']}, hh.get('x-robots-tag'))
for p in ['/tools/justicetext/','/tools/lexis-ai/','/categories/ai-drafting/','/categories/ediscovery/','/calculator/']:
    st,h,hh=get(p); print('extra',p,st,hh.get('x-robots-tag'))
