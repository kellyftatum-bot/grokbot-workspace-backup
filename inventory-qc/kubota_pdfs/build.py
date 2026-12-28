import subprocess, re, csv
from collections import Counter
out_rows=[]
for store in ['sandy','springville','stgeorge']:
    out=subprocess.run(['pdftotext','-bbox',store+'.pdf','-'],capture_output=True,text=True).stdout
    for pi,p in enumerate(out.split('<page ')[1:],1):
        lines={}
        for m in re.finditer(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>',p):
            x0,y0=float(m.group(1)),float(m.group(2)); lines.setdefault(round(y0/3),[]).append((x0,m.group(5)))
        for k in sorted(lines):
            ws=sorted(lines[k]); t=' '.join(w[1] for w in ws)
            if re.search(r'\b\d{10}\b',t) and re.search(r'\d\d/\d\d/\d{4}',t):
                f=[w[1] for w in ws]
                out_rows.append(dict(store=store,page=pi,model=f[0],serial=f[1],invoice=f[2],balance=f[3],inv_date=f[4],due=f[5],status=f[6],status_date=f[7]))
with open('kubota_rows.csv','w',newline='') as fh:
    w=csv.DictWriter(fh,fieldnames=list(out_rows[0].keys())); w.writeheader(); w.writerows(out_rows)
print(Counter(r['store'] for r in out_rows))
print(Counter((r['store'],r['status']) for r in out_rows))
# dup serials across
ser=Counter(r['serial'].upper().replace(' ','') for r in out_rows)
print('dups:',[(s,[r['store'] for r in out_rows if r['serial'].upper().replace(' ','')==s]) for s,c in ser.items() if c>1])
