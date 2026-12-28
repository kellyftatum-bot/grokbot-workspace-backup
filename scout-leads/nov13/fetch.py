import re,subprocess,html,glob,csv,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
seen=set()
for f in ['../seen-businesses.csv','../speed-to-lead-seen.csv']+glob.glob('../admin-handoff-*.csv'):
    seen.add(open(f,errors='ignore').read().lower())
seen=" ".join(seen)
slugs=[l.strip() for l in open('slugs.txt') if l.strip()]
def g(s):
    r=subprocess.run(["curl","-sL","-m","25","-A",UA,f"https://nextdoor.com/pages/{s}/"],capture_output=True,text=True,errors='ignore').stdout
    open(f"p_{s}.html","w").write(r)
    t=re.search(r'<title>([^<]*)',r); w=re.search(r'"websiteUrl":("[^"]*"|null)',r)
    em=sorted(set(html.unescape(e) for e in re.findall(r'mailto:([^"?&]+)',r,flags=re.I)))
    return s,(html.unescape(t.group(1)) if t else ''),(w.group(1) if w else 'NA'),em
with cf.ThreadPoolExecutor(12) as ex:
    for s,t,w,em in ex.map(g,slugs):
        if not em: continue
        if w not in('null','NA') : 
            if not any(x in w for x in ('facebook','yellowpages','instagram','docs.google','linktr','dexknows','yelp','wixsite','business.site','godaddysites','weebly')): continue
        if s in seen or any(e.lower() in seen for e in em): continue
        print(s,'|',t,'|',w,'|',em)
