import re,glob,html,csv
seen=open('seen-businesses.csv',errors='ignore').read().lower()
for f in glob.glob('admin-handoff-*.csv')+['speed-to-lead-seen.csv','skipped-2026-10-12.csv','leads-2026-10-12.csv']: seen+=open(f,errors='ignore').read().lower()
done=set();out=[]
for f in glob.glob('*/*.html'):
    s=f.rsplit('/',1)[1][:-5]
    if s in done: continue
    done.add(s)
    r=open(f,errors='ignore').read()
    if not re.search(r'(salt-lake-city|west-jordan)',s+r[:5000].lower()) : continue
    w=re.search(r'"websiteUrl":(null|"[^"]*")',r)
    if not w or w.group(1)!='null': continue
    em=[e for e in set(re.findall(r'mailto:([^"?]+)',r)) if '@' in e and 'nextdoor' not in e and not e.endswith('png')]
    if not em: continue
    t=re.search(r'<title>([^<]*)',r); t=html.unescape(t.group(1)).split(' - ')[0] if t else s
    if s in seen or t.lower() in seen or any(e.lower() in seen for e in em): continue
    story='Our story' in r
    out.append((s,t,em,story,len(r)))
for o in out: print(o)
print(len(out))
