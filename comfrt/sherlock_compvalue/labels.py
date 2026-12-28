import re,sys,html
from collections import Counter
for fn in sys.argv[1:]:
    s=open(fn,errors='ignore').read()
    t=re.sub(r'<(script|style)[^>]*>.*?</\1>',' ',s,flags=re.S)
    t=html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' | ',t)))
    t=re.sub(r'(\s*\|\s*)+',' | ',t)
    c=Counter(x.lower() for x in re.findall(r'(?i)comp\.?\s*value|comparable[^|]{0,25}|compare price|compare at|\breg\.|\bregular price|original price|\bmsrp\b|retail value',t))
    craw=Counter(x.lower() for x in re.findall(r'(?i)comp\.?\s*value|comparable[^"\\]{0,25}',s))
    title=re.search(r'<title>(.*?)</title>',s,re.S)
    print('===',fn,len(s),'|',html.unescape(title.group(1).strip()) if title else '')
    print('  text:',dict(c))
    print('  raw:',dict(craw))
    for m in list(re.finditer(r'(?i)comparable[^|]{0,25}|comp\.?\s*value',t))[:3]:
        print('  ctx:',t[max(0,m.start()-90):m.end()+60])
