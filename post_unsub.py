import json,re,subprocess
from email.header import decode_header
out=[]
for l in open('unsub_hdrs.jsonl'):
  d=json.loads(l); lu=d['lu'] or ''
  if '=?' in lu:
    lu=''.join((b.decode(c or 'ascii') if isinstance(b,bytes) else b) for b,c in decode_header(lu)); lu=re.sub(r'\s+','',lu)
  urls=re.findall(r'<(https://[^>]+)>',lu)
  name=d['from'][:40]
  if not (d['lup'] and 'One-Click' in d['lup'] and urls):
    out.append((name,'MANUAL',None)); continue
  u=urls[0]
  r=subprocess.run(['curl','-s','-o','/dev/null','-w','%{http_code}','-m','25','-X','POST','-H','Content-Type: application/x-www-form-urlencoded','--data','List-Unsubscribe=One-Click',u],capture_output=True,text=True)
  out.append((name,r.stdout,u[:60]))
for o in out: print(o)
