import re,sys,html
for fn in sys.argv[1:]:
    s=open(fn,errors='ignore').read()
    print('===',fn,len(s))
    t=re.sub(r'<(script|style)[^>]*>.*?</\1>',' ',s,flags=re.S)
    t=html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' | ',t)))
    t=re.sub(r'(\s*\|\s*)+',' | ',t)
    for m in list(re.finditer(r'Reviews \|',t))[:1]:
        print('HERO:',t[m.start():m.start()+300])
    for m in list(re.finditer(r'(?i)comp\.?\s*value',t))[:2]:
        print('CV:',t[max(0,m.start()-120):m.end()+80])
    for m in list(re.finditer(r'Compare Price',t))[:1]:
        print('CP:',t[max(0,m.start()-120):m.end()+120])
    print('classes:', sorted(set(re.findall(r'class="([^"]*(?:price|Price)[^"]*)"',s)))[:25])
