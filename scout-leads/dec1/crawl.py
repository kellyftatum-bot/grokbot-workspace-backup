import re,subprocess,glob,json,concurrent.futures as cf,html
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
pat=re.compile(r'/pages/([a-z0-9-]+)/')
cached=set()
for f in glob.glob('../*/*.html'): cached.add(f.rsplit('/',1)[1][:-5])
frontier=set()
for f in glob.glob('../nov30/*.html')+glob.glob('../wj30/*.html')+glob.glob('../nov2*/*.html'):
    for s in pat.findall(open(f,errors='ignore').read()):
        if re.search(r'(salt-lake-city|west-jordan)-ut',s): frontier.add(s)
frontier-=cached
print(len(frontier),flush=True)
def g(s):
    r=subprocess.run(["curl","-sL","-m","20","-A",UA,f"https://nextdoor.com/pages/{s}/"],capture_output=True,text=True,errors='ignore').stdout
    open(f"{s}.html","w").write(r)
    t=re.search(r'<title>([^<]*)',r); w=re.search(r'"websiteUrl":(null|"[^"]*")',r)
    em=sorted(set(re.findall(r'mailto:([^"?]+)',r)))
    return s,(html.unescape(t.group(1)) if t else ''),(w.group(1) if w else '?'),em,len(r)
res={}
todo=sorted(frontier)[:600]
with cf.ThreadPoolExecutor(12) as ex:
    for s,t,w,em,n in ex.map(g,todo):
        res[s]=(t,w,em,n)
json.dump(res,open('res.json','w'),indent=0)
for s,(t,w,em,n) in res.items():
    if w=='null' and em: print(s,t,em)
