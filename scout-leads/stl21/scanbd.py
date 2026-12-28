import re,html,sys,subprocess,json,concurrent.futures as cf,os
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
PAT=r"(never (?:called|call|got a call|heard|returned|responded|answered|got back)|(?:didn.t|did not|won.t|wouldn.t|doesn.t|don.t|never) (?:call|return|respond|answer|get back|reply)|no call ?back|no response|not returning|unanswered|no one answer|nobody answer|hard to (?:reach|get a hold|get ahold)|unresponsive|took (?:days|weeks) to (?:respond|call|reply|get back)|ghost|voicemail (?:is )?full|still waiting (?:for|on) (?:a )?(?:call|response|quote))"
def f(u):
    fn='bdc/'+u.rsplit('/',1)[1]+'.html'
    if os.path.exists(fn): r=open(fn).read()
    else:
        r=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout; open(fn,'w').write(r)
    name=html.unescape((re.findall(r'<title>(.*?)</title>',r) or [''])[0])
    city=(re.findall(r'"addressLocality":"([^"]+)"',r) or [''])[0]
    web=[w for w in re.findall(r'"(?:websiteUrl|website)"\s*:\s*"(https?://[^"]+)"',r)][:1]
    if not web: web=[w for w in re.findall(r'"url"\s*:\s*"(https?://[^"]+)"',r) if 'birdeye' not in w and 'google' not in w and 'facebook' not in w][:1]
    t=html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',r,flags=re.S|re.I))); t=re.sub(r'\s+',' ',t)
    hits=[m.group(0) for m in re.finditer(r'[^.!?]{0,200}'+PAT+r'[^.!?]{0,150}[.!?]?',t,re.I)]
    return u,name,city,web,hits
with cf.ThreadPoolExecutor(12) as ex:
    for u,n,c,w,h in ex.map(f,[l.strip() for l in open(sys.argv[1]) if l.strip()]):
        if h and c in ('Salt Lake City','West Jordan','South Salt Lake'): 
            print("##",n[:70],"|",c,"|",u,"|",w,flush=True); [print("   >",x[:330]) for x in h[:4]]
