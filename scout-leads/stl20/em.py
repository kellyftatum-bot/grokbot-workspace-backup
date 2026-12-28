import re,html,sys,subprocess,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
BAD=r'sentry|wixpress|example|\.(png|jpg|webp|gif|svg)|@2x|domain\.com|yourname|email@|user@'
def get(u): return subprocess.run(["curl","-skL","-m","15","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
def f(u):
    r=get(u); base=re.match(r'https?://[^/]+',u).group(0); out={}
    pages={u:r}
    for l in list(dict.fromkeys(re.findall(r'href="([^"#]*(?:contact|about)[^"#]*)"',r,re.I)))[:3]:
        if l.startswith('/'): l=base+l
        if l.startswith('http') and base.split('//')[1].replace('www.','') in l: pages[l]=get(l)
    res=[]
    for p,raw in pages.items():
        t=html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',raw,flags=re.S|re.I)))
        vis=set(e for e in re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,6}\b',t) if not re.search(BAD,e,re.I))
        mt=set(e for e in re.findall(r'mailto:([^"?&]+)',raw) if not re.search(BAD,e,re.I))
        allem=set(e for e in re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,6}\b',raw) if not re.search(BAD,e,re.I))
        forms=len(re.findall(r'<form',raw,re.I))
        res.append(f"   {p} bytes={len(raw)} forms={forms} vis={vis} mailto={mt} raw={allem-vis-mt}")
    return u+"\n"+"\n".join(res)
with cf.ThreadPoolExecutor(10) as ex:
    for x in ex.map(f,sys.argv[1:]): print(x)
