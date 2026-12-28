import re,subprocess,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
tops="""tattoo-shop barber hair-stylist braider lash-technician esthetician makeup-artist dj event-planner wedding-photographer videographer car-wash mobile-mechanic auto-body-shop auto-glass tire-shop window-tinting welder machine-shop sign-maker printing-service embroidery seamstress alterations shoe-repair jeweler watch-repair bike-shop snow-removal gutter-cleaning chimney-sweep septic-service plumbing-contractor drywall-contractor insulation-contractor stucco-contractor masonry deck-builder tile-installer cabinet-maker countertop-installer solar-installer irrigation-contractor sprinkler-repair artificial-turf landscape-designer yard-cleanup hauling-service furniture-mover storage-unit organizer interior-designer home-stager photographer-portrait childcare babysitter nanny pet-sitter dog-walker dog-boarding horse-trainer farrier bookkeeper notary insurance-agent real-estate-agent mortgage-broker personal-chef food-truck meal-prep bakery-cake cupcakes candy-store coffee-roaster catering music-teacher guitar-lessons dance-instructor martial-arts-school fitness-trainer life-coach counselor massage acupuncture chiropractor tutoring-service driving-school translator computer-repair phone-repair web-designer it-support appliance-installer tv-mounting home-theater locksmith-service security-camera pool-service hot-tub-repair paving asphalt-contractor fencing-contractor mover""".split()
def g(a):
    t,c=a
    r=subprocess.run(["curl","-sL","-m","25","-A",UA,f"https://nextdoor.com/topics/{t}/{c}/ut/"],capture_output=True,text=True,errors='ignore').stdout
    open(f"t-{t}-{c}.html","w").write(r)
    return set(re.findall(r'/pages/([a-z0-9-]+)/',r))
allp=set()
with cf.ThreadPoolExecutor(10) as ex:
    for s in ex.map(g,[(t,c) for t in tops for c in ("salt-lake-city","west-jordan")]): allp|=s
used=set(open('../dec9/topic-page-slugs.txt').read().split())|set(open('../dec9/unseen-topic-slugs.txt').read().split())
new=sorted(x for x in allp if x not in used and x!='topics')
print(len(allp),len(new)); open('newslugs.txt','w').write('\n'.join(new))
