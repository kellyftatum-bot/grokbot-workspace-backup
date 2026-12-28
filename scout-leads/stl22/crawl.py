import re,subprocess,concurrent.futures as cf,glob
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
cats="dentists cosmetic-dentists orthodontists optometrists physical-therapy acupuncture medical-spas skin-care eyelash-extensions waxing hair-removal personal-trainers wedding-venues bakeries accountants tax-services insurance property-management mortgage-brokers bridal picture-framing art-galleries bike-repair shoe-repair watch-repair tutoring-centers preschools counseling-mental-health hearing-aids massage-therapy podiatrists event-rentals party-rentals dj-services videographers limousine-services courier-services pawn-shops computer-services it-services web-design marketing-agencies sign-companies screen-printing embroidery trophies-awards locksmiths appliance-repair garage-door-services dog-training dog-walkers pet-boarding horse-boarding farriers".split()
urls=[f"https://reviews.birdeye.com/d/{c}/{city}/" + (f"?page={p}" if p>1 else "") for c in cats for city in ["salt-lake-city-ut","west-jordan-ut"] for p in range(1,4)]
def g(u):
    r=subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    return u,set(re.findall(r'https://reviews\.birdeye\.com/[a-z0-9-]+-\d{9,}',r))
s=set();per={}
with cf.ThreadPoolExecutor(20) as ex:
    for u,x in ex.map(g,urls): s|=x; per[u]=len(x)
old=set()
for f in glob.glob('../stl19/bd_links*.txt')+glob.glob('../stl20/links_new*.txt')+['../stl21/links3.txt']: old|=set(l.strip() for l in open(f))
new=sorted(s-old)
open('links.txt','w').write("\n".join(new)+"\n")
print(len(s),len(new))
