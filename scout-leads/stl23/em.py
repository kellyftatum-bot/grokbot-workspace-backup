import re,html,sys,subprocess
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
def get(u): return subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
for u in sys.argv[1:]:
    base=re.match(r'https?://[^/]+',u).group(0); dom=base.split('//')[1].replace('www.','')
    r=get(u); pages=[u]
    for l in re.findall(r'href="([^"#]+)"',r):
        if l.startswith('/'): l=base+l
        if dom in l and re.search(r'contact|about|book|appoint|schedul',l,re.I) and l not in pages: pages.append(l)
    print("#####",u,len(r),pages[:6])
    for l in pages[:6]:
        p=r if l==u else get(l)
        t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',p,flags=re.S|re.I))))
        em=sorted(set(re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,6}\b',t)))|set() if False else sorted(set(re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,6}\b',t)))
        mt=sorted(set(re.findall(r'mailto:([^"?]+)',p)))
        bk=sorted(set(m.lower() for m in re.findall(r'<form|vagaro|mindbody|janeapp|square|glossgenius|boulevard|acuity|book now|book online|calendly|massagebook|schedulicity|fresha|zenoti',p,re.I)))
        print("  --",l,"em=",em,"mailto=",mt,"book=",bk)
