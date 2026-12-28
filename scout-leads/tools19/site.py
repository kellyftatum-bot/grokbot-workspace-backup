import sys,subprocess,re,html,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
def get(u):
    p=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore'); return p.stdout
def vis(raw):
    t=re.sub(r'<script.*?</script>|<style.*?</style>|<noscript.*?</noscript>','',raw,flags=re.S|re.I)
    t=html.unescape(re.sub(r'<[^>]+>','\n',t)); t=re.sub(r'[ \t\xa0]+',' ',t)
    return [l.strip() for l in t.split('\n') if l.strip()]
EM=r'[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.(?:com|net|org|co|us|biz|info|pro)\b'
def check(u,kw):
    base=re.match(r'https?://[^/]+',u).group(0)
    raw=get(u); pages={u:raw}
    links=set(re.findall(r'href="([^"#]*(?:contact|quote|estimate|about|book|schedul)[^"#]*)"',raw,re.I))
    for l in list(links)[:4]:
        if l.startswith('/'): l=base+l
        if l.startswith(base): pages[l]=get(l)
    out=[f"### {u}"]
    for pu,r in pages.items():
        lines=vis(r)
        ems=sorted(set(e.lower() for e in re.findall(EM,r) if not re.search(r'sentry|wix|example|godaddy|domain|\.(png|jpg|webp)|@2x|wordpress|squarespace|cloudflare',e,re.I)))
        visem=[e for e in ems if any(e in l.lower() for l in lines)]
        out.append(f"  [{pu}] bytes={len(r)} emails_visible={visem} emails_any={ems}")
        hits=[l for l in lines if re.search(kw,l,re.I) and len(l)<220]
        seen=set()
        for h in hits[:14]:
            if h not in seen: seen.add(h); out.append("    | "+h)
        if re.search(r'calendly|acuityscheduling|vagaro|squareup.com/appointments|booksy|glossgenius|housecallpro|jobber|servicetitan|schedulicity|mindbody|getjobber',r,re.I): out.append("    ** booking/crm widget detected: "+",".join(sorted(set(m.lower() for m in re.findall(r'calendly|acuityscheduling|vagaro|squareup.com/appointments|booksy|glossgenius|housecallpro|jobber|servicetitan|schedulicity|mindbody',r,re.I)))))
        if re.search(r'<form',r,re.I): out.append("    ** has <form>")
    return "\n".join(out)
kw=r'quote|estimate|call (us|today|now|for)|serv(e|ing|ice area)|book|schedul|respond|email'
urls=sys.argv[1:]
with cf.ThreadPoolExecutor(10) as ex:
    for o in ex.map(lambda u: check(u,kw),urls): print(o)
