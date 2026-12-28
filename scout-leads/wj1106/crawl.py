import re,subprocess,glob,json,concurrent.futures as cf,html,os
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
pat=re.compile(r'/pages/([a-z0-9-]+-(?:salt-lake-city|west-jordan)-ut(?:-\d+)?)/')
seen_slugs=set()
for f in glob.glob('../wj[0-9]*/*.html')+glob.glob('../stl*/*.html'):
    seen_slugs.add(f.rsplit('/',1)[1][:-5])
# Priority leftovers from Nov 5 "new" not handed off
priority=[
"dans-massage-therapy-salt-lake-city-ut",
"candelaria-services-handyman-and-home-remodel-salt-lake-city-ut",
"no-slack-contruction-salt-lake-city-ut",
"intimacy-institute-slc-salt-lake-city-ut",
"slc-salt-lake-city-ut",
"ar-landscaping-west-jordan-ut",
"elite-cleaning-utah-salt-lake-city-ut",
"fast-lane-detailing-salt-lake-city-salt-lake-city-ut",
"handytees-services-and-repair-llc-salt-lake-city-ut",
"handy-home-repair-salt-lake-city-ut",
"laundry-love-by-heather-west-jordan-ut",
"racars-west-jordan-ut",
"stranges-garbage-and-junk-removal-west-jordan-ut",
"handyman-howard-salt-lake-city-ut",
]
frontier=set(priority)
for f in glob.glob('../wj[0-9]*/*.html')+glob.glob('../stl*/*.html')+glob.glob('../raw*/*.html'):
    try:
        frontier|=set(pat.findall(open(f,errors='ignore').read()))
    except Exception:
        pass
# Prefer new slugs not already saved as html elsewhere; still re-fetch priority
new_frontier=[s for s in frontier if s not in seen_slugs]
# Also include priority even if already have html (re-verify today)
todo_set=set(priority)|set(new_frontier)
# Cap total fetches
todo=list(priority)+[s for s in sorted(new_frontier) if s not in priority]
print('priority',len(priority),'new_frontier',len(new_frontier),'todo_cap',min(len(todo),450))
done=set();res={}
def g(s):
    r=subprocess.run(["curl","-sL","-m","20","-A",UA,f"https://nextdoor.com/pages/{s}/"],capture_output=True,text=True,errors='ignore').stdout
    open(f"{s}.html","w").write(r)
    t=re.search(r'<title>([^<]*)',r); w=re.search(r'"websiteUrl":"([^"]*)"',r)
    # also null websiteUrl
    wn=re.search(r'"websiteUrl":null',r)
    em=sorted(set(re.findall(r'mailto:([^"?&]+)',r,flags=re.I)))
    em=[html.unescape(e) for e in em]
    return s,(html.unescape(t.group(1)) if t else ''),(w.group(1) if w else ('' if wn else None)),em,set(pat.findall(r)),len(r)
# Round 1: priority + up to 400 new
batch=todo[:420]
with cf.ThreadPoolExecutor(12) as ex:
    for s,t,w,em,links,nbytes in ex.map(g,batch):
        done.add(s);res[s]=(t,w,em,nbytes);frontier|=links
# Round 2: newly discovered not yet done / not in seen
more=[s for s in frontier if s not in done and s not in seen_slugs][:200]
with cf.ThreadPoolExecutor(12) as ex:
    for s,t,w,em,links,nbytes in ex.map(g,more):
        done.add(s);res[s]=(t,w,em,nbytes);frontier|=links
json.dump({k:{"title":v[0],"website":v[1],"emails":v[2],"nbytes":v[3]} for k,v in res.items()},open('res.json','w'),indent=0)
print('done',len(done),'frontier',len(frontier),'with_email',sum(1 for v in res.values() if v[2]))
