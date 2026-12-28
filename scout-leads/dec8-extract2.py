import re, csv, glob
seen_urls=set()
seen_blob=''
for f in ['/workspace/scout-leads/seen-businesses.csv']+glob.glob('/workspace/scout-leads/admin-handoff-*.csv')+glob.glob('/workspace/scout-leads/speed-to-lead*.csv'):
    txt=open(f, errors='ignore').read()
    seen_blob += '\n'+txt.lower()
    for u in re.findall(r'nextdoor\.com/pages/([a-z0-9-]+)', txt, re.I):
        seen_urls.add(u.lower())

# all slugs mentioned anywhere in scout-leads text files
all_text_urls=set()
for f in glob.glob('/workspace/scout-leads/**/*.txt', recursive=True)+glob.glob('/workspace/scout-leads/**/*.json', recursive=True)+glob.glob('/workspace/scout-leads/**/*.md', recursive=True)+glob.glob('/workspace/scout-leads/**/*.csv', recursive=True):
    try:
        txt=open(f, errors='ignore').read()
    except: continue
    for u in re.findall(r'nextdoor\.com/pages/([a-z0-9-]+)', txt, re.I):
        all_text_urls.add(u.lower())
    # summary lines start with slug
print('seen nextdoor slugs', len(seen_urls))
print('all referenced slugs', len(all_text_urls))

# parse summaries: no website
rows=[]
for path in ['/workspace/scout-leads/nov30/summary.txt','/workspace/scout-leads/nov30/summary2.txt']:
    for line in open(path, errors='ignore'):
        parts=line.rstrip('\n').split(' | ')
        slug=parts[0].strip()
        website=parts[1].strip() if len(parts)>1 else ''
        emails=re.findall(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}', line)
        emails=[e for e in emails if not e.endswith('.png') and 'mood-like' not in e]
        loc=''
        m=re.search(r'"addressLocality":"([^"]+)"', line)
        if m: loc=m.group(1)
        has_site = 'websiteUrl":"' in website
        area = bool(re.search(r'(salt-lake-city|west-jordan)', slug)) or loc in ('Salt Lake City','West Jordan')
        if (not has_site) and area:
            rows.append((slug, emails, loc, slug.lower() in seen_urls, 'story=1' in line))

print('no-site area rows', len(rows))
new=[r for r in rows if not r[3]]
print('of which slug not in seen', len(new))
for r0 in new:
    print(r0[0], '| email:', ','.join(r0[2-1:2]) if False else ','.join(r0[1]), '| loc:', r0[2], '| story', r0[4])
