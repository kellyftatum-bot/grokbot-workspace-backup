import re,subprocess,concurrent.futures as cf,glob
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
cats=set()
for f in glob.glob('../stl*/crawl*.py'):
    m=re.search(r'^cats="([^"]+)"',open(f).read(),re.M)
    if m: cats|=set(m.group(1).split())
urls=[f"https://reviews.birdeye.com/d/{c}/{city}/?page={p}" for c in sorted(cats) for city in ["salt-lake-city-ut","west-jordan-ut"] for p in range(3,6)]
def g(u):
    r=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    return u,set(re.findall(r'https://reviews\.birdeye\.com/[a-z0-9-]+-\d{9,}',r))
s=set()
with cf.ThreadPoolExecutor(24) as ex:
    for u,x in ex.map(g,urls): s|=x
old=set()
for f in glob.glob('../stl*/*links*.txt')+glob.glob('../stl*/bd_links*.txt'): old|=set(l.strip() for l in open(f))
for f in glob.glob('../stl*/bdc/*.html'): old.add('https://reviews.birdeye.com/'+f.rsplit('/',1)[1][:-5])
new_=sorted(s-old)
open('links2.txt','w').write("\n".join(new_)+"\n")
print(len(urls),len(s),len(new_))
