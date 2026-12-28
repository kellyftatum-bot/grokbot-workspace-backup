import re,html,sys,subprocess,json,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
def f(u):
    r=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    open('cache_'+re.sub(r'\W','_',u)[-60:]+'.html','w').write(r)
    em=set(re.findall(r'[\w.+-]+@[\w-]+\.[a-z]{2,6}\b',r))
    web=set(re.findall(r'"(?:websiteUrl|website|url)"\s*:\s*"(https?://(?!reviews\.birdeye|www\.google|maps\.google|www\.facebook)[^"]+)"',r))
    addr=re.findall(r'"streetAddress":"([^"]+)"',r)[:1]; city=re.findall(r'"addressLocality":"([^"]+)"',r)[:1]
    return u,em,web,addr,city
with cf.ThreadPoolExecutor(10) as ex:
    for x in ex.map(f,sys.argv[1:]): print(*x,sep=' | ')
