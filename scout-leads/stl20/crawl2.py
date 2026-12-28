import re,subprocess,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
cats="air-duct-cleaning pest-control tree-services home-automation auto-repair auto-body-shops auto-detailing car-wash tire-shops window-cleaning pressure-washing pool-services moving junk-removal masonry concrete drywall insulation solar windows-doors garage-doors handyman locksmith septic-services siding interior-design painters plumbing roofing heating-air-conditioning-hvac contractors home-improvements construction electricians flooring landscape-architects home-cleaning appliances-repair carpet-cleaning".split()
urls=[f"https://reviews.birdeye.com/d/{c}/{city}/" + (f"?page={p}" if p>1 else "") for c in cats for city in ["salt-lake-city-ut","west-jordan-ut"] for p in range(1,9)]
def g(u):
    r=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    return set(re.findall(r'https://reviews\.birdeye\.com/[a-z0-9-]+-\d{9,}',r))
s=set()
with cf.ThreadPoolExecutor(12) as ex:
    for x in ex.map(g,urls): s|=x
old=set(l.strip() for f in ['../stl19/bd_links.txt','../stl19/bd_links_old.txt','links_new.txt'] for l in open(f))
new=sorted(s-old)
open('links_new2.txt','w').write("\n".join(new)+"\n")
print(len(s),len(new))
