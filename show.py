import json,sys
for f in sys.argv[1:]:
  s=open(f).read(); i=s.find('{');j=s.rfind('}')
  d=json.loads(s[i:j+1])
  print('NEXT',d.get('nextPageToken'))
  for m in d['messages']: print(m['id'],m['threadId'],m.get('date','')[:10],'|',m.get('from'),'|',m.get('subject'),'|',[l for l in m.get('labelIds',[]) if l.startswith('CAT')])
