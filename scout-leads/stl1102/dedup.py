import csv,re,sys
def norm(s): return re.sub(r'[^a-z0-9]','',s.lower())[:14]
seen=set()
for f in ['speed-to-lead-seen.csv','seen-businesses.csv']:
    for r in csv.reader(open(f)):
        if r: seen.add(norm(r[0]))
        for c in r:
            m=re.search(r'birdeye\.com/([a-z0-9-]+)',c)
            if m: seen.add(m.group(1))
for l in sys.stdin:
    if l.startswith('##'):
        p=[x.strip() for x in l[3:].split('|')]
        nm=p[0].split(' - ')[0]; slug=p[2].rsplit('/',1)[1]
        if norm(nm) in seen or slug in seen: continue
        print(l.rstrip()); cur=True
    elif l.startswith('   >') and 'cur' in dir(): pass
