import re,subprocess,concurrent.futures as cf,glob
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
cats="cabinetry carpenters countertop-installation fences-gates water-damage-specialist water-heater-installation-repair damage-restoration hair-salons nail-salons barbers day-spas massage chiropractors veterinarians pet-groomers pet-services photographers florists caterers event-planning tattoo upholstery furniture-repair towing auto-glass computer-repair cell-phone-repair jewelry tailors dry-cleaning sewing-alterations home-inspectors gutters fireplaces-chimneys glass-mirrors blinds-shutters awnings decks-railing kitchen-remodeling bathroom-remodeling tile-stone-contractors cleaning-services commercial-cleaning lawn-care snow-removal irrigation-systems sprinklers trucking movers storage auto-parts motorcycle-repair rv-repair boat-repair small-engine-repair hvac-repair sign-makers printing-services piano-tuning music-lessons tutoring driving-schools martial-arts gyms yoga dance-schools daycare cabinet-makers welding machine-shops metal-fabricators asphalt-paving excavation demolition foundation-repair waterproofing mold-remediation".split()
urls=[f"https://reviews.birdeye.com/d/{c}/{city}/" + (f"?page={p}" if p>1 else "") for c in cats for city in ["salt-lake-city-ut","west-jordan-ut"] for p in range(1,6)]
def g(u):
    r=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    return u,set(re.findall(r'https://reviews\.birdeye\.com/[a-z0-9-]+-\d{9,}',r))
s=set();per={}
with cf.ThreadPoolExecutor(16) as ex:
    for u,x in ex.map(g,urls): s|=x; per[u]=len(x)
old=set()
for f in ['../stl19/bd_links.txt','../stl19/bd_links_old.txt','../stl20/links_new.txt','../stl20/links_new2.txt']: old|=set(l.strip() for l in open(f))
new=sorted(s-old)
open('links3.txt','w').write("\n".join(new)+"\n")
for c in cats: print(c, sum(v for k,v in per.items() if f"/d/{c}/" in k), end='; ')
print();print(len(s),len(new))
