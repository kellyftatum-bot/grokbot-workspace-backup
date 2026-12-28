import re,html,sys,subprocess
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
def get(u): return subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
MARK=r'<form|<textarea|type="email"|wpforms|wpcf7|gform|ninja|fluentform|formidable|hsforms|jotform|typeform|calendly|housecall|jobber|servicetitan|leadconnector|msgsndr|podium|square\.site|squareup|vagaro|booksy|setmore|acuity|schedulicity|fresha|mangomint|wixui-form|form-block|contact-form|book online|book now|schedule online|request (?:a )?(?:quote|estimate|service)'
for u in sys.argv[1:]:
    base=re.match(r'https?://[^/]+',u).group(0); dom=base.split('//')[1].replace('www.','')
    r=get(u); pages=[u]
    for l in re.findall(r'href="([^"#]+)"',r):
        if l.startswith('/'): l=base+l
        if dom in l and re.search(r'contact|schedul|book|appoint|quote|estimate',l,re.I) and l not in pages: pages.append(l)
    print("#####",u,len(r))
    for i,l in enumerate(pages[:4]):
        p=r if i==0 else get(l)
        t=html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',p,flags=re.S|re.I)));t=re.sub(r'\s+',' ',t)
        mk=sorted(set(m.lower() for m in re.findall(MARK,p,re.I)))
        em=sorted(set(re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,6}\b',t)))
        addr=re.findall(r'[^.]{0,60}(?:Salt Lake|West Jordan|Murray|Sandy|Draper|Midvale|Taylorsville|West Valley|Utah|UT \d{5})[^.]{0,40}',t)[:2]
        print("  --",l,"marks=",mk,"em=",em,"addr=",addr)
