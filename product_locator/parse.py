import subprocess,re,glob,json
recs=[];odd=[]
for f in sorted(glob.glob('*.pdf')):
    t=subprocess.run(['pdftotext','-layout',f,'-'],capture_output=True,text=True).stdout
    blocks=re.split(r'\n\s*\n',t)
    for b in blocks:
        m=re.search(r'^\s*(\S.*?)\s{2,}(UT|ID|NV|WY|AZ|CO)\s+.*?\s(\d+(?:\.\d+)?)\s+(\S+)\s+(\S+)\s+(\d{8,})\s+([\d.,]+)\s+(\w+)\s+(\d+)\s*$',b,re.M)
        if not m:
            if re.search(r'\d{10}',b): odd.append((f,b))
            continue
        name=' '.join(l[:16].strip() for l in b.splitlines() if l[:16].strip())
        city=m.group(1).strip()
        # city may be split across lines (e.g. Spanish Fork)
        cityparts=[l[16:32].strip() for l in b.splitlines() if l[16:32].strip()]
        recs.append(dict(file=f,dealer=name,city=' '.join(cityparts) or city,state=m.group(2),miles=m.group(3),model=m.group(4),serial=m.group(5),status=m.group(8)))
json.dump(recs,open('recs.json','w'),indent=0)
print(len(recs),len(odd))
for o in odd: print(o[0],o[1][:400])
import collections
print(collections.Counter(r['dealer'] for r in recs).most_common(40))
