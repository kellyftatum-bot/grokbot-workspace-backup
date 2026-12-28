import re,subprocess,concurrent.futures as cf,glob
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
cats="contractors home-services automotive consumer-services real-estate retail legal beauty home-cleaning auto-repair construction roofing carpet-cleaning heating-air-conditioning-hvac home-improvements plumbing flooring electricians painters cabinetry landscaping fences-gates body-shops event-planning-services photographers movers pest-control appliance-repair garage-door-services handyman tree-services pool-hot-tub-service locksmiths auto-glass-services insurance accountants".split()
urls=[f"https://reviews.birdeye.com/d/{c}/{city}/?page={p}" for c in cats for city in ["salt-lake-city-ut","west-jordan-ut"] for p in range(16,26)]
def g(u):
    r=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    return u,set(re.findall(r'https://reviews\.birdeye\.com/[a-z0-9-]+-\d{9,}',r))
s=set()
with cf.ThreadPoolExecutor(24) as ex:
    for u,x in ex.map(g,urls): s|=x
old=set()
for f in glob.glob('../stl*/*links*.txt')+glob.glob('../stl*/l2.txt'): old|=set(l.strip() for l in open(f))
for f in glob.glob('../stl*/bdc/*.html'): old.add('https://reviews.birdeye.com/'+f.rsplit('/',1)[1][:-5])
new_=sorted(s-old)
open('links.txt','w').write("\n".join(new_)+"\n")
print(len(cats),len(urls),len(s),len(new_))
