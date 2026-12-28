import re,html,sys,subprocess,glob,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
def get(u): return subprocess.run(["curl","-skL","-m","15","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
BOOK=r'calendly|housecall|getjobber|jobber|squareup|square\.site|booksy|vagaro|acuity|setmore|servicetitan|leadconnector|msgsndr|podium|tidio|livechat|intercom|hsforms|typeform|jotform|wpforms|wpcf7|gform|gravityforms|formspree|docs\.google\.com/forms|forms\.gle|elfsight|getform|wix-forms|form-block|contact-form|mindbody|schedulicity|glossgenius|fresha|booker|zenoti|boulevard|janeapp|weebly-form|wsite-form|forms\.|ninja-forms|fluentform|formidable|hubspot|book now|book online|book an appointment|request an appointment|schedule online|request a quote|get a quote|free estimate|shopify|woocommerce|add to cart|checkout'
def info(fn):
    r=open(fn).read()
    name=html.unescape((re.findall(r'<title>(.*?)</title>',r) or [''])[0]).split(' - ')[0]
    city=(re.findall(r'"addressLocality":"([^"]+)"',r) or [''])[0]
    web=re.findall(r'"(?:websiteUrl|website)"\s*:\s*"(https?://[^"]+)"',r)[:1]
    if not web: web=[w for w in re.findall(r'"url"\s*:\s*"(https?://[^"]+)"',r) if not re.search('birdeye|google|facebook|yelp|instagram',w)][:1]
    return name,city,(web or [''])[0],fn
def scan(t):
    name,city,u,fn=t
    try:
        base=re.match(r'https?://[^/]+',u).group(0); dom=base.split('//')[1].replace('www.','')
    except: return None
    r=get(u)
    if len(r)<500: return (name,city,u,'DEAD',[],[],0)
    pages=[u]
    for l in re.findall(r'href="([^"#]+)"',r):
        if l.startswith('/'): l=base+l
        if dom in l and re.search(r'contact|schedul|book|appoint|quote|estimate|reach',l,re.I) and l not in pages: pages.append(l)
    forms=0;w=set();em=set();txt=''
    for i,l in enumerate(pages[:5]):
        p=r if i==0 else get(l)
        t=html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',p,flags=re.S|re.I)))
        forms+=len([f for f in re.findall(r'<form.*?</form>',p,re.I|re.S) if not re.search(r'search|newsletter|subscribe',f[:800],re.I)])
        w|=set(m.lower() for m in re.findall(BOOK,p,re.I))
        em|=set(e for e in re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,6}\b',t) if not re.search(r'sentry|wix|example|\.png|\.jpg|domain',e,re.I))
    return (name,city,u,'OK',sorted(w),sorted(em),forms,len(pages))
files=sys.argv[1:]
items=[info(f) for f in files]
items=[i for i in items if i[1] in ('Salt Lake City','West Jordan','South Salt Lake') and i[2]]
print(len(items),"sites",file=sys.stderr)
with cf.ThreadPoolExecutor(12) as ex:
    for x in ex.map(scan,items):
        if x: print(*x,sep='\t',flush=True)
