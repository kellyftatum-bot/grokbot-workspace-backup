import re,subprocess,concurrent.futures as cf,glob
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
new="appliance-stores furniture-stores mattress-stores carpet-stores flooring-stores lighting-stores paint-stores hardware-stores lumber nurseries garden-centers pet-stores music-stores musical-instrument-repair sporting-goods outdoor-gear ski-shops snowboard-shops golf-shops archery tack-shops feed-stores farm-equipment tractor-repair forklift-repair crane-services hydraulic-repair generator-repair electric-motor-repair pump-repair well-drilling water-treatment water-softeners water-delivery propane fuel-delivery firewood log-homes cabins modular-homes manufactured-homes mobile-home-repair sheds playground-equipment swing-sets trampolines pool-tables billiards spa-covers saunas closets garage-storage garage-flooring shades awnings-canopies tents party-supplies costume-rental tuxedo-rental formal-wear alterations bridal-shops cake-decorators candy-stores chocolatiers butchers meat-markets seafood-markets food-trucks catering banquet-halls reception-halls photo-booths balloons florist-wholesale gift-shops antiques consignment thrift-stores used-furniture furniture-refinishing clock-repair camera-repair electronics-repair tv-repair vacuum-repair sewing-machine-repair lock-smiths glass-blowing stained-glass framing art-supplies".split()
old="handyman plumbers electricians roofers hvac landscaping concrete fencing painters auto-repair cabinet-makers general-contractors remodeling flooring countertops".split()
urls=[f"https://reviews.birdeye.com/d/{c}/{city}/" for c in new for city in ["salt-lake-city-ut","west-jordan-ut"]]
urls+=[f"https://reviews.birdeye.com/d/{c}/{city}/?page={p}" for c in old for city in ["salt-lake-city-ut","west-jordan-ut"] for p in range(3,6)]
def g(u):
    r=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    return u,set(re.findall(r'https://reviews\.birdeye\.com/[a-z0-9-]+-\d{9,}',r))
s=set()
with cf.ThreadPoolExecutor(20) as ex:
    for u,x in ex.map(g,urls): s|=x
old=set()
for f in glob.glob('../stl*/*links*.txt')+glob.glob('../stl*/bd_links*.txt'): old|=set(l.strip() for l in open(f))
for f in glob.glob('../stl*/bdc/*.html'): old.add('https://reviews.birdeye.com/'+f.rsplit('/',1)[1][:-5])
new_=sorted(s-old)
open('links.txt','w').write("\n".join(new_)+"\n")
print(len(urls),len(s),len(new_))
