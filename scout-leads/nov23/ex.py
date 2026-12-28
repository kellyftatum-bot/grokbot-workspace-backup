import re,sys,glob,os
seen=open('seen-businesses.csv').read().lower()
best={}
for f in glob.glob('nov*/*.html'):
    s=os.path.basename(f)[:-5]
    t=open(f,errors='ignore').read()
    if '"contactEmail"' not in t: continue
    best[s]=(f,t)
for s,(f,t) in best.items():
    n=re.search(r'"name":"([^"]*)"',t); n=n.group(1) if n else s
    em=set(re.findall(r'"contactEmail":"([^"]+)"',t)); ws=set(re.findall(r'"websiteUrl":"([^"]*)"',t))
    ws={w for w in ws if w}
    own=re.search(r'"owner":(null|\{)',t); cl='Is this your business?' in t
    if ws or not em: continue
    if n.lower() in seen or s in seen: continue
    print(s,'|',n,'|',em,'|',own.group(1) if own else None,'|',cl)
