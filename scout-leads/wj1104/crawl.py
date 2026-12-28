import re,subprocess,glob,json,concurrent.futures as cf,html
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
pat=re.compile(r'/pages/([a-z0-9-]+-(?:salt-lake-city|west-jordan)-ut(?:-\d+)?)/')
seen_slugs=set()
for f in glob.glob('../wj[0-9]*/*.html')+glob.glob('../stl*/*.html'):
    seen_slugs.add(f.rsplit('/',1)[1][:-5])
frontier=set()
for f in glob.glob('../wj[0-9]*/*.html')+glob.glob('../stl*/*.html')+glob.glob('../raw*/*.html'):
    frontier|=set(pat.findall(open(f,errors='ignore').read()))
done=set();res={}
def g(s):
    r=subprocess.run(["curl","-sL","-m","20","-A",UA,f"https://nextdoor.com/pages/{s}/"],capture_output=True,text=True,errors='ignore').stdout
    open(f"{s}.html","w").write(r)
    t=re.search(r'<title>([^<]*)',r); w=re.search(r'"websiteUrl":"([^"]*)"',r)
    em=sorted(set(re.findall(r'mailto:([^"?]+)',r)))
    return s,(html.unescape(t.group(1)) if t else ''),(w.group(1) if w else ''),em,set(pat.findall(r))
for rnd in range(2):
    todo=[s for s in frontier if s not in done][:400]
    if not todo: break
    with cf.ThreadPoolExecutor(12) as ex:
        for s,t,w,em,links in ex.map(g,todo):
            done.add(s);res[s]=(t,w,em);frontier|=links
json.dump(res,open('res.json','w'),indent=0)
print(len(done),len(frontier))
