import re,subprocess,concurrent.futures as cf,glob
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
cats="contractors-services consumer-services home-services automotive real-estate legal-services medical-services professional-services shopping health-wellness beauty-spas food-dining entertainment education pets-animals travel-lodging financial-services insurance-agencies business-services construction-services cleaning pest-control-services garage-doors lawn-care tree-service fencing carpet-flooring paint-wallpaper appliance-repair-services air-conditioning-heating plumbing-services electrical-services roofing-contractors home-builders general-contractors auto-body auto-parts-stores car-washes car-rental limousine-services taxi photography videography restaurants bars-nightclubs hair-salons barbers nail-salons fitness gyms dentists chiropractors veterinarians moving-companies storage towing-services locksmiths handyman house-cleaning junk-removal pressure-washing window-cleaning accountants tax-preparation attorneys bail-bonds tutoring daycare churches nonprofit printing signs computer-repair cell-phone-repair tire-shops auto-repair auto-detailing dj-services bridal-shops tailors dry-cleaners laundromats pawn-shops jewelers furniture-stores mattress-stores".split()
urls=[f"https://reviews.birdeye.com/d/{c}/{city}/?page={p}" for c in cats for city in ["salt-lake-city-ut","west-jordan-ut"] for p in range(1,31)]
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
