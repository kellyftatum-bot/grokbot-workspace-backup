import re,subprocess,concurrent.futures as cf,glob
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
cats="landscaping lawn-services cleaning-services maid-services house-cleaning carpet-cleaning upholstery-cleaning tile-grout-cleaning auto-repair auto-detailing towing transmission-repair oil-change brake-services tire-shops body-shops paint-protection window-tinting car-audio smog-check emissions-testing contractors general-contractors remodeling basement-finishing kitchen-cabinets countertops flooring hardwood-floors epoxy-flooring painters cabinet-refinishing handyman-services electricians plumbers hvac roofers gutter-cleaning fencing concrete-contractors paving masonry stucco drywall-contractors insulation-contractors window-installation door-installation garage-door-repair appliance-repair-services pest-control-services exterminators tree-service stump-grinding irrigation sprinkler-repair pool-cleaning hot-tubs spas-hot-tubs pressure-washing-services window-washing junk-removal-services moving-companies storage-units".split()
urls=[f"https://reviews.birdeye.com/d/{c}/{city}/" + (f"?page={p}" if p>1 else "") for c in cats for city in ["salt-lake-city-ut","west-jordan-ut"] for p in range(1,4)]
def g(u):
    r=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    return u,set(re.findall(r'https://reviews\.birdeye\.com/[a-z0-9-]+-\d{9,}',r))
s=set();per={}
with cf.ThreadPoolExecutor(20) as ex:
    for u,x in ex.map(g,urls): s|=x; per[u]=len(x)
old=set()
for f in glob.glob('../stl19/bd_links*.txt')+glob.glob('../stl20/links_new*.txt')+["../stl21/links3.txt","links.txt"]: old|=set(l.strip() for l in open(f))
new=sorted(s-old)
open('links2.txt','w').write("\n".join(new)+"\n")
print(len(s),len(new))
