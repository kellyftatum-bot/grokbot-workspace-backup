import json,sys
for f in sys.argv[1:]:
  t=open(f).read(); d=json.loads(t[t.find('{'):t.rfind('}')+1])
  print('==',f[:8])
  for m in d.get('messages',[]): print(m.get('date','')[:10],'|',m.get('from','')[:40],'|',m.get('subject','')[:70],'|',m.get('snippet','')[:90],'|',m.get('id'))
  print('next',d.get('nextPageToken'))
