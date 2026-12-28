import re,subprocess,html,json,concurrent.futures as cf
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
slugs=[l.strip() for l in open('newslugs.txt') if l.strip()]
def g(s):
    r=subprocess.run(["curl","-sL","-m","25","-A",UA,f"https://nextdoor.com/pages/{s}/"],capture_output=True,text=True,errors='ignore').stdout
    open(f"p-{s}.html","w").write(r)
    t=re.search(r'<title>([^<]*)',r); w=re.search(r'"websiteUrl":"([^"]*)"',r); wn=re.search(r'"websiteUrl":null',r)
    em=sorted(set(html.unescape(e) for e in re.findall(r'mailto:([^"?&]+)',r,flags=re.I)))
    own=bool(re.search(r'"owner":\{"__ref":"UserProfile',r)) or bool(re.search(r'"owner":\{"__typename":"UserProfile',r))
    claim='Claim page' in r
    return s,{"title":html.unescape(t.group(1)) if t else '',"website":w.group(1) if w else ('' if wn else None),"emails":em,"claim":claim,"own":own,"n":len(r)}
res={}
with cf.ThreadPoolExecutor(10) as ex:
    for s,v in ex.map(g,slugs): res[s]=v
json.dump(res,open('res.json','w'),indent=0)
for s,v in res.items():
    if v['emails'] and not v['claim'] : print(s,v['website'],v['emails'])
