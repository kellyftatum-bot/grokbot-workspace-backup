import re,sys,subprocess,html,csv,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
EM=r'[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.(?:com|net|org|co|us|biz|info|pro)\b'
BAD=r'sentry|wix|example|godaddy|domain\.|\.(png|jpg|webp|gif)|@2x|wordpress|squarespace|cloudflare|yourname|email@|user@|name@'
BOOK=r'calendly|housecallpro|getjobber|jobber\.com|squareup\.com/appointments|square\.site/book|booksy|vagaro|schedulicity|acuityscheduling|setmore|mindbody|fresha|servicetitan|schedulista|booking|book now|book online|schedule online|request a quote|get a quote|free quote form|typeform|jotform|hsforms|wpforms|gravityforms|ninja-forms|wpcf7|formspree|getform|formstack|leadconnector|msgsndr|podium|birdeye|chat widget|tidio|livechat|intercom|drift'
def get(u):
    return subprocess.run(["curl","-skL","-m","15","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
def vis(raw):
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',raw,flags=re.S|re.I)
    return html.unescape(re.sub(r'<[^>]+>',' ',t))
def chk(row):
    name,u=row
    raw=get(u)
    if len(raw)<500: return None
    base=re.match(r'https?://[^/]+',u).group(0)
    pages=[raw]
    for l in list(set(re.findall(r'href="([^"#]*contact[^"#]*)"',raw,re.I)))[:2]:
        if l.startswith('/'): l=base+l
        if l.startswith('http'): pages.append(get(l))
    allr=" ".join(pages)
    forms=len(re.findall(r'<form',allr,re.I)); 
    # ignore search-only forms
    nonsearch=len([f for f in re.findall(r'<form.*?</form>',allr,re.I|re.S) if not re.search(r'type="search"|name="s"|role="search"|search',f[:400],re.I)])
    book=sorted(set(m.lower() for m in re.findall(BOOK,allr,re.I)))
    ems=sorted(set(e.lower() for e in re.findall(EM,vis(allr)+" "+" ".join(re.findall(r'mailto:([^"?]+)',allr))) if not re.search(BAD,e,re.I)))
    tel=len(set(re.findall(r'tel:[^"]+',allr)))
    return (name,u,nonsearch,"|".join(book),"|".join(ems),tel)
rows=[l.rstrip('\n').split('\t') for l in open(sys.argv[1]) if '\t' in l]
seen=open('/workspace/scout-leads/speed-to-lead-seen.csv').read().lower()+open('/workspace/scout-leads/seen-businesses.csv').read().lower()
rows=[r[:2] for r in rows if r[0].lower() not in seen and re.sub(r'^https?://(www\.)?','',r[1]).split('/')[0].lower() not in seen]
with cf.ThreadPoolExecutor(16) as ex:
    for r in ex.map(chk,rows):
        if r: print("\t".join(map(str,r)),flush=True)
