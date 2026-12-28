import json,sys,re
t=open(sys.argv[1]).read();d=json.loads(t[t.index('{'):t.rindex('}')+1])
ms=d.get('messages') or d.get('emails') or []
seen={}
for m in ms:
  f=m.get('from','');dom=re.findall(r'@([\w.-]+)',f);dom=dom[0] if dom else f
  seen.setdefault(f,(m['id'],(m.get('subject') or '')[:50]))
for f,v in seen.items(): print(v[0],'|',f,'|',v[1])
print('NEXT',d.get('nextPageToken'))
