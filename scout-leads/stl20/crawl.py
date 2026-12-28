import re,subprocess,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
cats="appliances-repair automotive cabinetry carpenters carpet-cleaning construction contractors countertop-installation electricians fences-gates flooring gutter-services heating-air-conditioning-hvac home-cleaning home-improvements home-services landscape-architects painters plumbing roofing water-damage-specialist water-heater-installation-repair handyman landscaping garage-door-services pest-control tree-services moving-companies towing auto-repair locksmiths".split()
urls=[f"https://reviews.birdeye.com/d/{c}/{city}/" + (f"?page={p}" if p>1 else "") for c in cats for city in ["salt-lake-city-ut","west-jordan-ut"] for p in range(1,5)]
def g(u):
    r=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    return set(re.findall(r'https://reviews\.birdeye\.com/[a-z0-9-]+-\d{9,}',r))
s=set()
with cf.ThreadPoolExecutor(12) as ex:
    for x in ex.map(g,urls): s|=x
old=set(l.strip() for f in ['../stl19/bd_links.txt','../stl19/bd_links_old.txt'] for l in open(f))
new=sorted(s-old)
open('links_new.txt','w').write("\n".join(new)+"\n")
print(len(s),len(new))
