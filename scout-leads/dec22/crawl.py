import re,subprocess,html,json,concurrent.futures as cf,sys
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
slugs=[l.strip() for l in open(sys.argv[1]) if l.strip()]
def g(s):
    r=subprocess.run(["curl","-sL","-m","25","-A",UA,f"https://nextdoor.com/pages/{s}/"],capture_output=True,text=True,errors='ignore').stdout
    open(f"pages/{s}.html","w").write(r)
    t=re.search(r'<title>([^<]*)',r); w=re.search(r'"websiteUrl":"([^"]*)"',r); wn=re.search(r'"websiteUrl":null',r)
    em=sorted(set(html.unescape(e) for e in re.findall(r'mailto:([^"?&]+)',r,flags=re.I)))
    own=bool(re.search(r'"owner":\{"__ref":"UserProfile',r)) or bool(re.search(r'"owner":\{"__typename":"UserProfile',r))
    claim='Claim page' in r
    return s,{"title":html.unescape(t.group(1)) if t else '',"website":w.group(1) if w else ('' if wn else None),"emails":em,"claim":claim,"own":own,"n":len(r),"thr":"Throttled" in r}
res={}
try: res=json.load(open('res.json'))
except: pass
with cf.ThreadPoolExecutor(6) as ex:
    for s,v in ex.map(g,slugs): res[s]=v
json.dump(res,open('res.json','w'),indent=0)
