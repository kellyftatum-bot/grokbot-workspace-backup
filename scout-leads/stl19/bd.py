import re,html,sys,subprocess,json,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
PAT=r"(never (?:called|call|got a call|heard|returned|responded|answered)|(?:didn.t|did not|won.t|wouldn.t|doesn.t|never) (?:call|return|respond|answer|get back)|no call ?back|call(?:ed)? (?:me |us )?back|no response|not returning|unanswered|voicemail|no one answer|nobody answer|hard to (?:reach|get a hold)|unresponsive|took (?:days|weeks) to (?:respond|call|reply)|ghost)"
def f(u):
    r=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    name=(re.findall(r'<title>(.*?)</title>',r) or [''])[0]
    city=(re.findall(r'"addressLocality":"([^"]+)"',r) or [''])[0]
    site=re.findall(r'"sameAs":\s*\[?"?(https?://[^"]+)',r)[:1]
    t=html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',r,flags=re.S|re.I))); t=re.sub(r'\s+',' ',t)
    hits=[m.group(0) for m in re.finditer(r'[^.!?]{0,200}'+PAT+r'[^.!?]{0,150}[.!?]?',t,re.I)]
    return u,name,city,site,hits
with cf.ThreadPoolExecutor(12) as ex:
    for u,n,c,s,h in ex.map(f,[l.strip() for l in open('bd_links.txt')]):
        if h: print("##",n[:70],"|",c,"|",u,"|",s); [print("   >",x[:330]) for x in h[:3]]
