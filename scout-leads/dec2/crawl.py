
import re,subprocess,glob,json,html,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
pat=re.compile(r'/pages/([a-z0-9-]+)/')
cached=set(f.rsplit('/',1)[1][:-5] for f in glob.glob('../*/*.html'))
fr=set()
for f in glob.glob('../dec1/*.html')+glob.glob('../nov2*/*.html')+glob.glob('../wj*/*.html'):
    for s in pat.findall(open(f,errors='ignore').read()):
        if re.search(r'(salt-lake-city|west-jordan)-ut',s): fr.add(s)
fr-=cached
print(len(fr),flush=True)
def g(s):
    r=subprocess.run(["curl","-sL","-m","20","-A",UA,f"https://nextdoor.com/pages/{s}/"],capture_output=True,text=True,errors='ignore').stdout
    open(f"{s}.html","w").write(r)
    t=re.search(r'<title>([^<]*)',r); w=re.search(r'"websiteUrl":(null|"[^"]*")',r)
    return s,(html.unescape(t.group(1)) if t else ''),(w.group(1) if w else '?'),sorted(set(re.findall(r'mailto:([^"?]+)',r))),len(r)
res={}
with cf.ThreadPoolExecutor(12) as ex:
    for s,t,w,em,n in ex.map(g,sorted(fr)[:400]): res[s]=(t,w,em,n)
json.dump(res,open('res.json','w'))
for s,(t,w,em,n) in res.items():
    if w=='null' and em: print(s,'|',t,'|',em)
