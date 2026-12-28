import re,html,subprocess,concurrent.futures as cf,ast
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
def get(u): return subprocess.run(["curl","-skL","-m","15","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
BAD=re.compile(r'sentry|wixpress|example|domain\.com|\.png|\.jpg|\.webp|godaddy|squarespace|wordpress|email@|youremail|name@',re.I)
def job(a):
    n,slug,w=a
    w=re.sub(r'&opi.*','',w); m=re.match(r'https?://([^/]+)',w)
    if not m: return n,slug,w,[],[]
    host=m.group(1); base='https://'+host
    r=get(base) or get('http://'+host); pages=[base]
    for l in re.findall(r'href="([^"#]+)"',r):
        if l.startswith('/'): l=base+l
        if host.replace('www.','') in l and re.search(r'contact|about|quote|estimate|book|schedul',l,re.I) and l not in pages: pages.append(l)
    ems=set(); forms=0
    for p in pages[:4]:
        x=r if p==base else get(p)
        forms+=len(re.findall(r'<form|<textarea',x,re.I))
        for e in re.findall(r'mailto:([^"?\'>]+)',x)+re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-zA-Z]{2,6}\b',html.unescape(re.sub(r'<[^>]+>',' ',x))):
            e=html.unescape(e).strip()
            if not BAD.search(e) and '@' in e: ems.add(e)
    return n,slug,w,sorted(ems),[forms,len(r),pages[:4]]
A=[]
for l in open('cands.txt'):
    if l.startswith('##'):
        p=[x.strip() for x in l[3:].split('|')]
        ws=re.findall(r"https?://[^'\]]+",p[3])
        if ws: A.append((p[0].split(' - ')[0],p[2],ws[0]))
with cf.ThreadPoolExecutor(16) as ex:
    for n,s,w,e,f in ex.map(job,A):
        if e: print(n,'|',s,'|',w,'|',e,'|',f)
