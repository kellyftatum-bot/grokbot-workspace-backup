
import re
for s in ['685211','637244','685221']:
    h=open('pages/puma_'+s+'.html').read().replace('\\"','"')
    i=h.find('"variations":[')
    seg=h[i:i+30000]
    print('==',s)
    parts=re.split(r'(?=\{"id":"'+s+r'_)',seg)
    for p in parts[1:]:
        vid=re.match(r'\{"id":"([^"]+)"',p).group(1)
        col=re.search(r'"colorName":"([^"]+)"',p)
        pr=re.findall(r'"(salePrice|price)":([\d.]+)',p)[:3]
        sizes=re.findall(r'"(?:label|size)":"([A-Z0-9]{1,4})"[^{}]{0,200}?"orderable":(true|false)',p)
        if not sizes:
            sizes=[(b,a) for a,b in re.findall(r'"orderable":(true|false)[^{}]{0,200}?"(?:label|size)":"([A-Z0-9]{1,4})"',p)]
        print(vid, col.group(1) if col else '', pr, sizes)
    if len(parts)==1: print(seg[:1500])
