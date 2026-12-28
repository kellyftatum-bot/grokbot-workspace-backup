import re,html,sys,subprocess,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
def get(u): return subprocess.run(["curl","-skL","-m","15","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
def cfdec(h):
    k=int(h[:2],16); return ''.join(chr(int(h[i:i+2],16)^k) for i in range(2,len(h),2))
def run(u):
    m=re.match(r'https?://[^/]+',u)
    if not m: return u,'BAD',[],0
    base=m.group(0); dom=base.split('//')[1].replace('www.','')
    r=get(u); pages=[u]
    for l in re.findall(r'href="([^"#]+)"',r):
        if l.startswith('/'): l=base+l
        if dom in l and re.search(r'contact|about|book|appoint|schedul|quote|estimate',l,re.I) and l not in pages: pages.append(l)
    em=set();forms=0
    for l in pages[:5]:
        p=r if l==u else get(l)
        t=html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',p,flags=re.S|re.I)))
        em|=set(e for e in re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,6}\b',t) if not re.search(r'sentry|wixpress|example|\.png|\.jpg|domain\.com',e))
        em|={cfdec(h) for h in re.findall(r'data-cfemail="([0-9a-f]+)"',p)}
        forms+=len(re.findall(r'<form|<input[^>]+type="(?:email|tel)"|wpcf7|gform|hsforms|jotform|calendly|vagaro|squareup|booksy|housecall|jobber|leadconnector|msgsndr|podium|janeapp|mindbody|glossgenius|fresha|acuity|setmore',p,re.I))
    return u,len(r),sorted(em),forms,pages[:5]
with cf.ThreadPoolExecutor(12) as ex:
    for x in ex.map(run,sys.argv[1:]): print(*x,sep=' | ',flush=True)
