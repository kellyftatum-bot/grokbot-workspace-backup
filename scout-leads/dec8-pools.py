import json, glob, re, csv

seen_urls=set()
seen_names=set()
seen_emails=set()
for f in ['/workspace/scout-leads/seen-businesses.csv']+glob.glob('/workspace/scout-leads/admin-handoff-*.csv'):
    txt=open(f, errors='ignore').read()
    for u in re.findall(r'nextdoor\.com/pages/([a-z0-9-]+)', txt, re.I):
        seen_urls.add(u.lower().rstrip('/'))
    for row in csv.reader(open(f, newline='')):
        if row:
            seen_names.add(re.sub(r'[^a-z0-9]+',' ', row[0].lower()).strip())
    for e in re.findall(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}', txt):
        seen_emails.add(e.lower())

def norm(s):
    return re.sub(r'[^a-z0-9]+',' ', s.lower()).strip()

found={}
for f in glob.glob('/workspace/scout-leads/**/*.json', recursive=True):
    try:
        data=json.load(open(f))
    except Exception as e:
        continue
    items=[]
    if isinstance(data, dict):
        for k,v in data.items():
            items.append((k,v))
    elif isinstance(data, list):
        for v in data:
            if isinstance(v, dict):
                k=v.get('slug') or v.get('url') or v.get('name') or ''
                items.append((str(k), v))
    for k,v in items:
        slug=str(k)
        m=re.search(r'pages/([a-z0-9-]+)', slug)
        if m: slug=m.group(1)
        title=''; website=''; emails=[]
        if isinstance(v, list):
            # [title, website, emails, bytes] or similar
            if len(v)>=1 and isinstance(v[0], str): title=v[0]
            if len(v)>=2: website=str(v[1])
            if len(v)>=3 and isinstance(v[2], list): emails=[str(x) for x in v[2]]
            elif len(v)>=3 and isinstance(v[2], str): emails=[v[2]]
        elif isinstance(v, dict):
            title=str(v.get('title') or v.get('name') or '')
            website=str(v.get('website') or v.get('websiteUrl') or '')
            em=v.get('emails') or v.get('email') or []
            if isinstance(em, list): emails=[str(x) for x in em]
            elif isinstance(em, str): emails=[em]
        found.setdefault(slug, {'title':title,'website':website,'emails':set(),'src':set()})
        found[slug]['emails'].update(emails)
        if title and not found[slug]['title']:
            found[slug]['title']=title
        if website and (not found[slug]['website'] or found[slug]['website'] in ('?','null')):
            found[slug]['website']=website
        found[slug]['src'].add(f.split('/')[-2]+'/'+f.split('/')[-1])

print('pool slugs', len(found))

def is_no_site(w):
    w=(w or '').strip().lower()
    if w in ('','null','"null"','?','none'):
        return True
    # directory sites
    return False

cands=[]
for slug,d in found.items():
    if not re.search(r'(salt-lake-city|west-jordan)', slug):
        continue
    if not is_no_site(d['website']):
        continue
    if not d['emails']:
        continue
    if slug.lower() in seen_urls:
        continue
    # name seen?
    tn=norm(d['title'])
    name_hit = tn and tn in seen_names
    email_hit = any(e.lower() in seen_emails for e in d['emails'])
    cands.append((slug, d['title'], sorted(d['emails']), d['website'], name_hit, email_hit))

print('area + no site + email + slug unseen', len(cands))
for c in sorted(cands):
    flags=[]
    if c[4]: flags.append('NAME_SEEN')
    if c[5]: flags.append('EMAIL_SEEN')
    print(c[0], '|', c[1][:80], '|', ','.join(c[2]), '|', c[3][:60], '|', ','.join(flags))
