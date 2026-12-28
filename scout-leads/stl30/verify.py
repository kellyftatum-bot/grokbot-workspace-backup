import re,html,sys,subprocess
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
BOOK=r'calendly|housecall|getjobber|jobber|square\.site|squareup|booksy|vagaro|acuity|setmore|servicetitan|leadconnector|msgsndr|podium|tidio|livechat|intercom|hsforms|typeform|jotform|wpforms|wpcf7|gform|formspree|docs\.google\.com/forms|elfsight|wix-forms|form-block|mindbody|fresha|janeapp|wsite-form|ninja-forms|fluentform|formidable|hubspot|shopmonkey|tekmetric|mechanicnet|autoops|book online|schedule online|request an appointment|<input|<textarea'
def get(u): return subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
for u in sys.argv[1:]:
    base=re.match(r'https?://[^/]+',u).group(0);dom=base.split('//')[1].replace('www.','')
    r=get(u);pages=[u]
    for l in re.findall(r'href="([^"#]+)"',r):
        if l.startswith('/'): l=base+l
        if dom in l and re.search(r'contact|schedul|book|appoint|quote|estimate',l,re.I) and l not in pages: pages.append(l)
    print("=====",u,"pages:",pages[:6])
    for p in pages[:6]:
        x=r if p==u else get(p)
        t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',x,flags=re.S|re.I))))
        w=sorted(set(m.lower() for m in re.findall(BOOK,x,re.I)))
        em=sorted(set(re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-zA-Z]{2,6}\b',t)))
        print(" --",p,"| forms",len(re.findall('<form',x,re.I)),"| widgets",w,"| emails",em,"| len",len(x))
