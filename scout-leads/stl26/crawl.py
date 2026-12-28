import re,subprocess,concurrent.futures as cf,glob
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
cats="septic-tank-services sprinkler-repair irrigation pool-hot-tub-services hot-tub-repair snow-removal excavation demolition welding metal-fabrication machine-shops powder-coating sandblasting glass-repair mobile-mechanic rv-repair rv-dealers boat-repair motorcycle-repair small-engine-repair lawn-mower-repair trailer-repair diesel-repair truck-repair fleet-services equipment-rental storage self-storage printing screen-printing embroidery trophies engraving signs sign-companies vending upholstery-shops sewing chimney-sweeps dryer-vent-cleaning duct-cleaning mold-remediation radon-mitigation foundation-repair waterproofing basement-waterproofing asphalt-paving sealcoating stamped-concrete retaining-walls pavers hardscaping sod artificial-turf christmas-lights holiday-lighting home-staging home-organizers estate-sales auctioneers appraisers piano-tuning piano-movers bike-shops gun-shops pawnbrokers coin-dealers jewelry-repair key-duplication safes security-systems alarm-systems cctv home-theater audio-visual tv-mounting satellite-tv internet-providers".split()
urls=[f"https://reviews.birdeye.com/d/{c}/{city}/" + (f"?page={p}" if p>1 else "") for c in cats for city in ["salt-lake-city-ut","west-jordan-ut"] for p in range(1,3)]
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
