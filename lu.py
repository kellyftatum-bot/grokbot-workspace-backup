import sys,json,re
for f in sys.argv[1:]:
    t=open(f).read()
    try:
        d=json.loads(t); raw=d.get('raw',t)
    except Exception: raw=t
    raw=raw.replace('\\r\\n','\n').replace('\r\n','\n')
    raw=re.sub(r'\n[ \t]+',' ',raw)
    fr=re.search(r'\nFrom: ([^\n]*)',raw); 
    lu=re.search(r'\nList-Unsubscribe: ([^\n]*)',raw,re.I)
    lp=re.search(r'\nList-Unsubscribe-Post: ([^\n]*)',raw,re.I)
    print(f[-12:-4],'|',fr.group(1)[:50] if fr else None,'|',lu.group(1)[:300] if lu else None,'|',lp.group(1) if lp else None)
