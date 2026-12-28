import subprocess, re, csv, sys
from collections import Counter
rows=[]
for store in ['sandy','springville','stgeorge']:
    out=subprocess.run(['pdftotext','-bbox',store+'.pdf','-'],capture_output=True,text=True).stdout
    pages=out.split('<page ')[1:]
    for pi,p in enumerate(pages,1):
        words=[]
        for m in re.finditer(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>',p):
            x0,y0,x1,y1=map(float,m.groups()[:4]); words.append((x0,y0,x1,m.group(5)))
        # lines by y
        lines={}
        for w in words:
            key=round(w[1]/3)
            lines.setdefault(key,[]).append(w)
        for k in sorted(lines):
            ws=sorted(lines[k])
            texts=[w[3] for w in ws]
            t=' '.join(texts)
            # data row: has invoice# 10 digits and dates
            if re.search(r'\b\d{10}\b',t) and re.search(r'\d\d/\d\d/\d{4}',t):
                # skip header rows
                rows.append((store,pi,[ (round(w[0]),w[3]) for w in ws]))
            elif len(ws)>2 and not any(h in t for h in ['Home','Welcome','Sign Out','Product Locator','Manage Inventory','Select a status','*Status','IMMED','AVAIL:','UNAVL','Submit','Model','Status']):
                rows.append((store,pi,'ODD',[(round(w[0]),w[3]) for w in ws]))
c=Counter(r[0] for r in rows if r[2]!='ODD')
print(c)
for r in rows:
    if r[2]=='ODD': print(r)
print()
for r in rows[:3]+rows[319:321]+rows[485:487]:
    print(r)
# check word counts
cc=Counter((r[0],len(r[2])) for r in rows)
print(cc)
