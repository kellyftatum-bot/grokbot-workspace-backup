import re,html,sys,subprocess,concurrent.futures as cf
UA="Mozilla/5.0"
def f(u):
    r=subprocess.run(["curl","-skL","-m","15","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',r,flags=re.S|re.I)
    t=html.unescape(re.sub(r'<[^>]+>',' ',t)); t=re.sub(r'\s+',' ',t)
    ut=bool(re.search(r'\bUtah\b|, UT\b|\b(801|385)[-) .]',t))
    em=set(re.findall(r'[\w.+-]+@[\w-]+\.[a-z]{2,4}\b',t))|set(re.findall(r'mailto:([^"?]+)',r))
    fm=set(re.findall(r'docs\.google\.com/forms|forms\.gle|calendly|jotform|calendar\.app\.google|square\.site|housecall|jobber|typeform',r))
    loc=re.findall(r'.{0,60}(?:Utah|, UT\b|Salt Lake|West Jordan).{0,60}',t)[:2]
    return f"{u} | UT={ut} | em={em} | widgets={fm} | {loc}"
with cf.ThreadPoolExecutor(10) as ex:
    for x in ex.map(f,sys.argv[1:]): print(x)
