import re,subprocess,glob,json,html,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
pat=re.compile(r'/pages/([a-z0-9-]+-(?:salt-lake-city|west-jordan)-ut(?:-\d+)?)/')
used=set()
for f in glob.glob('../*.csv')+glob.glob('../*.md'):
    used|=set(pat.findall(open(f,errors='ignore').read()))
fetched=set()
frontier=set()
for f in glob.glob('../wj[0-9]*/*.html')+glob.glob('../stl*/*.html')+glob.glob('../raw*/*.html')+glob.glob('../nov9/*.html'):
    fetched.add(f.rsplit('/',1)[1][:-5]); frontier|=set(pat.findall(open(f,errors='ignore').read()))
cand=sorted(s for s in frontier if s not in used)
print(len(frontier),len(used),len(cand))
def g(s):
    r=subprocess.run(["curl","-sL","-m","20","-A",UA,f"https://nextdoor.com/pages/{s}/"],capture_output=True,text=True,errors='ignore').stdout
    open(f"{s}.html","w").write(r)
    t=re.search(r'<title>([^<]*)',r); w=re.search(r'"websiteUrl":"([^"]*)"',r); wn=re.search(r'"websiteUrl":null',r)
    em=sorted(set(html.unescape(e) for e in re.findall(r'mailto:([^"?&]+)',r,flags=re.I)))
    return s,{"title":html.unescape(t.group(1)) if t else '',"website":w.group(1) if w else ('' if wn else None),"emails":em,"n":len(r)}
res={}
with cf.ThreadPoolExecutor(12) as ex:
    for s,v in ex.map(g,cand[:300]): res[s]=v
json.dump(res,open('res.json','w'),indent=0)
for s,v in res.items():
    if v['emails'] and not v['website']: print(s,v)
