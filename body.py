import json,re,sys,html
for f in sys.argv[1:]:
  t=open(f).read()
  try: d=json.loads(t[t.find('{'):t.rfind('}')+1]); b=d.get('body','')
  except Exception as e: b=t
  b=html.unescape(b); b=re.sub(r'\(?\s*https?://\S+\s*\)?','',b); b=re.sub(r'[\u034f\u200c\u200d\u2007\u00ad\ufeff\u00a0͏]','',b); b=re.sub(r'\s+',' ',b)
  print('==',f[:8],b[:2500]); print()
