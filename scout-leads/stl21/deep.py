import re,html,sys,subprocess
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
def get(u): return subprocess.run(["curl","-skL","-m","15","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
BOOK=r'calendly|housecall|getjobber|jobber|squareup|square\.site|booksy|vagaro|acuity|setmore|servicetitan|leadconnector|msgsndr|podium|tidio|livechat|intercom|hsforms|typeform|jotform|wpforms|wpcf7|gform|formspree|docs\.google\.com/forms|forms\.gle|elfsight|getform|wix-forms|form-block|contact-form'
u=sys.argv[1]; base=re.match(r'https?://[^/]+',u).group(0); dom=base.split('//')[1].replace('www.','')
r=get(u); links=set()
for l in re.findall(r'href="([^"#]+)"',r):
    if l.startswith('/'): l=base+l
    if dom in l and not re.search(r'\.(css|js|png|jpg|svg|ico|xml|webp|pdf)(\?|$)|wp-json|feed',l): links.add(l.split('#')[0])
print("==",u,len(links),"links")
for l in sorted(links)[:25]:
    p=get(l); t=html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',p,flags=re.S|re.I)))
    forms=[f for f in re.findall(r'<form.*?</form>',p,re.I|re.S) if not re.search(r'search',f[:500],re.I)]
    w=sorted(set(m.lower() for m in re.findall(BOOK,p,re.I)))
    em=sorted(set(re.findall(r'[\w.+-]+@[\w-]+\.[a-z]{2,6}\b',t)))
    print(f"  {l} forms={len(forms)} widgets={w} em={em}")
