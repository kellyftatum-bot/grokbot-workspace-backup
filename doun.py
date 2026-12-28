import json,subprocess,re
for id,frm,url,oc in json.load(open('unsub.json')):
  if not url.startswith('https'): print('NEEDS',frm,url);continue
  if oc:
    r=subprocess.run(['curl','-s','-o','/dev/null','-w','%{http_code}','-m','20','-X','POST','-H','Content-Type: application/x-www-form-urlencoded','--data','List-Unsubscribe=One-Click',url],capture_output=True,text=True).stdout
    print('POST',r,frm)
  else:
    b=subprocess.run(['curl','-sL','-m','20',url],capture_output=True,text=True).stdout.lower()
    ok=re.search(r"(you have been|you've been|successfully) unsubscribed|unsubscribe(d)? successful|removed from",b)
    print('GET','CONFIRMED' if ok else 'UNCLEAR',frm,url)
