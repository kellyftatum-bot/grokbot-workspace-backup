import json,glob,re,html,csv
res=json.load(open('res.json'))
# Build skip corpus
parts=[]
parts.append(open('../seen-businesses.csv',errors='ignore').read().lower())
for f in glob.glob('../admin-handoff-*.csv')+glob.glob('../speed-to-lead*.csv'):
    parts.append(open(f,errors='ignore').read().lower())
for f in ['../send-schedule-2026-10-20.md','../leads-2026-10-12.csv','../skipped-2026-10-12.csv','../offer-leads-2026-10-19.csv']:
    try: parts.append(open(f,errors='ignore').read().lower())
    except: pass
seen=''.join(parts)
# Also extract exact emails and name fragments from handoffs
skip_emails=set(re.findall(r'[\w.+-]+@[\w.-]+\.\w+',seen))
# Nov 5 taken explicitly
taken_slugs={
'paul-wade-salt-lake-city-ut',
'handy-home-professionals-salt-lake-city-ut',
'diggz-detailing-salt-lake-city-ut',
'home-helpers-handyman-service-llc-salt-lake-city-ut',
'rockhard-construction-handyman-services-west-jordan-ut',
}
builder_kw=re.compile(r'web\s*design|website\s*design|seo\s*agency|digital\s*marketing|lead\s*gen|web\s*developer|square\s*space|wix\s*expert|wordpress\s*agency',re.I)

cands=[]
for s,info in res.items():
    em=info.get('emails') or []
    w=info.get('website')
    t=info.get('title') or ''
    nbytes=info.get('nbytes') or 0
    if not em: continue
    if s in taken_slugs: continue
    if nbytes < 5000: continue  # likely blocked/empty
    # parse page for richer fields
    try: r=open(f'{s}.html',errors='ignore').read()
    except: continue
    m=re.search(r'og:title" content="([^"]*)',r)
    name=html.unescape(m.group(1)) if m else t
    name_clean=name.split(' - ')[0].strip()
    # websiteUrl null check
    null_w = '"websiteUrl":null' in r or re.search(r'"websiteUrl":\s*null',r)
    wmatch=re.search(r'"websiteUrl":"([^"]*)"',r)
    website=wmatch.group(1) if wmatch else (None if null_w else w)
    # faves
    fm=re.search(r'"favoriteCount":(\d+)',r) or re.search(r'(\d+)\s*neighbors?\s*favorited',r,re.I)
    faves=int(fm.group(1)) if fm else 0
    # category
    cm=re.search(r'"categoryName":"([^"]*)"',r) or re.search(r'"primaryCategory":"([^"]*)"',r)
    cat=cm.group(1) if cm else ''
    # city
    loc='Salt Lake City' if 'salt-lake-city' in s else ('West Jordan' if 'west-jordan' in s else '')
    phone=re.findall(r'"phoneNumber":"([^"]*)"',r)
    # dup check
    reasons=[]
    for e in em:
        if e.lower() in skip_emails or e.lower() in seen:
            reasons.append(f'email_seen:{e}')
    # name substring ~15 chars
    nl=name_clean.lower()
    if len(nl)>=10 and nl[:15] in seen:
        reasons.append('name_prefix_seen')
    # also check full name in seen
    if nl and nl in seen:
        reasons.append('name_in_seen')
    if website:
        host=re.sub(r'https?://(www\.)?','',website.lower()).strip('/')[:25]
        if host and host in seen:
            reasons.append('site_seen')
    if builder_kw.search(name) or builder_kw.search(cat) or builder_kw.search(r[:5000]):
        reasons.append('builder_kw')
    # only keep null/empty website for now (broken check later)
    empty_sel = null_w or website in (None,'','null')
    cands.append({
        'slug':s,'name':name,'name_clean':name_clean,'emails':em,'website':website,
        'null_w':bool(null_w),'empty_sel':bool(empty_sel),'faves':faves,'cat':cat,'loc':loc,
        'phone':phone,'dup':bool(reasons),'reasons':reasons,
        'url':f'https://nextdoor.com/pages/{s}/','nbytes':nbytes
    })

news=[c for c in cands if not c['dup'] and c['empty_sel']]
dups=[c for c in cands if c['dup'] and c['empty_sel']]
with_site=[c for c in cands if not c['dup'] and not c['empty_sel']]
news.sort(key=lambda x:(-x['faves'],x['name_clean']))
print('=== NEW null-website with email ===')
for c in news:
    print(f"{c['faves']:4d} | {c['name_clean'][:50]:50s} | {c['emails']} | {c['cat'][:30]} | {c['slug']}")
print('\n=== WITH SITE (non-dup) ===')
for c in with_site[:20]:
    print(f"{c['faves']:4d} | {c['name_clean'][:40]:40s} | {c['website'][:40] if c['website'] else ''} | {c['emails']}")
print('\n=== DUPS null-web ===',len(dups))
json.dump({'new':news,'dups':dups,'with_site':with_site},open('filtered_pool.json','w'),indent=2)
print('counts new',len(news),'dups',len(dups),'with_site',len(with_site))
