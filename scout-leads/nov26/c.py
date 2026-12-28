import re,sys
for s in sys.argv[1:]:
    t=open(s+'.html',errors='ignore').read()
    n=re.search(r'<title>([^<]*)',t)
    print(s,'|',n.group(1)[:50] if n else '', '|',set(re.findall(r'"contactEmail":"([^"]+)"',t)),'|',{w for w in re.findall(r'"websiteUrl":"([^"]*)"',t) if w},'|','unclaimed' if 'Is this your business?' in t else 'claimed')
