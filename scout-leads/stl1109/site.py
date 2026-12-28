import re,subprocess,sys,html
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/124"
def get(u):
    return subprocess.run(["curl","-skL","-m","20","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
for base in sys.argv[1:]:
    r=get(base)
    links=set(re.findall(r'href=["\']([^"\']*(?:contact|about|quote|appointment|book)[^"\']*)["\']',r,re.I))
    pages=[base]+[ (l if l.startswith('http') else base.rstrip('/')+'/'+l.lstrip('/')) for l in list(links)[:4] if not l.startswith(('mailto','tel','#'))]
    print("=====",base)
    for p in pages:
        h=r if p==base else get(p)
        em=set(re.findall(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}',h))-{'example@example.com'}
        em={e for e in em if not re.search(r'\.(png|jpg|svg|webp|gif)$|sentry|wixpress|godaddy',e)}
        print(p[:90],'| form:',len(re.findall(r'<form',h,re.I)),'| emails:',sorted(em)[:5])
