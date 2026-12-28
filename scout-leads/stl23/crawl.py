import re,subprocess,concurrent.futures as cf,glob
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
cats="dentists chiropractors physical-therapy massage-therapy med-spas hair-salons barbers nail-salons day-spas tattoo-shops photographers wedding-planners florists bakeries caterers event-venues dj-services party-rentals pet-grooming dog-training veterinarians pet-boarding locksmiths movers appliance-repair computer-repair cell-phone-repair jewelers dry-cleaners tailors upholstery furniture-repair interior-designers home-inspectors real-estate-agents property-management mortgage-brokers insurance-agents accountants tax-services bookkeeping attorneys personal-injury-attorneys family-law-attorneys bail-bonds driving-schools tutoring music-lessons dance-studios martial-arts gyms personal-trainers yoga-studios counseling acupuncture optometrists orthodontists podiatrists dermatologists solar-installers water-damage-restoration mold-remediation septic-services chimney-sweeps handyman snow-removal auto-glass motorcycle-repair rv-repair boat-repair printing sign-companies".split()
urls=[f"https://reviews.birdeye.com/d/{c}/{city}/" + (f"?page={p}" if p>1 else "") for c in cats for city in ["salt-lake-city-ut","west-jordan-ut"] for p in range(1,4)]
def g(u):
    r=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    return u,set(re.findall(r'https://reviews\.birdeye\.com/[a-z0-9-]+-\d{9,}',r))
s=set()
with cf.ThreadPoolExecutor(20) as ex:
    for u,x in ex.map(g,urls): s|=x
old=set()
for f in glob.glob('../stl*/*links*.txt')+glob.glob('../stl*/bd_links*.txt'): old|=set(l.strip() for l in open(f))
for f in glob.glob('../stl*/bdc/*.html'): old.add('https://reviews.birdeye.com/'+f.rsplit('/',1)[1][:-5])
new=sorted(s-old)
open('links.txt','w').write("\n".join(new)+"\n")
print(len(s),len(new))
