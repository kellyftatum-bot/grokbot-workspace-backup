import sys,json,re,subprocess,email.header
for f in sys.argv[1:]:
    t=open(f).read()
    try: raw=json.loads(t).get('raw',t)
    except Exception: raw=t
    raw=raw.replace('\\r\\n','\n').replace('\r\n','\n'); raw=re.sub(r'\n[ \t]+',' ',raw)
    fr=re.search(r'\nFrom: ([^\n]*)',raw); fr=fr.group(1)[:40] if fr else '?'
    lu=re.search(r'\nList-Unsubscribe: ([^\n]*)',raw,re.I)
    lp=re.search(r'\nList-Unsubscribe-Post: ([^\n]*)',raw,re.I)
    if not lu or not lp or 'One-Click' not in lp.group(1): print(f[-12:-4],fr,'NO ONECLICK'); continue
    h=str(email.header.make_header(email.header.decode_header(lu.group(1))))
    m=re.search(r'https://[^>\s,]+',h)
    if not m: print(f[-12:-4],fr,'NO HTTPS'); continue
    url=m.group(0).replace('&amp;','&')
    if 'freelancer.com' in url: print(fr,'SKIP freelancer'); continue
    r=subprocess.run(['curl','-s','-o','/dev/null','-m','25','-w','%{http_code}','-X','POST','-d','List-Unsubscribe=One-Click',url],capture_output=True,text=True)
    print(f[-12:-4],fr,url[:60],'->',r.stdout)
