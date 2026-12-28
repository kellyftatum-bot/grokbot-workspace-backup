import re, csv, glob, os
seen_urls=set()
seen_names=set()
for f in ['/workspace/scout-leads/seen-businesses.csv']+glob.glob('/workspace/scout-leads/admin-handoff-*.csv'):
    with open(f, newline='') as fh:
        for row in csv.reader(fh):
            if not row: continue
            seen_names.add(row[0].strip().lower())
            for cell in row:
                for u in re.findall(r'nextdoor\.com/pages/([a-z0-9-]+)', cell, re.I):
                    seen_urls.add(u.lower())
print('seen urls', len(seen_urls), 'seen names', len(seen_names))

cands=[]
for path in ['/workspace/scout-leads/nov30/summary.txt','/workspace/scout-leads/nov30/summary2.txt']:
    for line in open(path, errors='ignore'):
        parts=line.rstrip('\n').split(' | ')
        slug=parts[0].strip()
        website=parts[1].strip() if len(parts)>1 else ''
        emails=re.findall(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}', line)
        emails=[e for e in emails if 'mood-like' not in e and not e.endswith('.png')]
        loc=''
        m=re.search(r'"addressLocality":"([^"]+)"', line)
        if m: loc=m.group(1)
        story='story=1' in line
        no_site = not ('websiteUrl":"' in website)
        area = bool(re.search(r'(salt-lake-city|west-jordan)', slug)) or loc in ('Salt Lake City','West Jordan')
        if no_site and emails and area and slug.lower() not in seen_urls:
            cands.append((slug, emails, loc, story))

print('candidates', len(cands))
for c in cands:
    print(c[0], '|', ','.join(c[1]), '|', c[2], '| story', c[3])
