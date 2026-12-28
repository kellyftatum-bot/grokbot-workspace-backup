import json,sys
for l in open(sys.argv[1]):
  r=json.loads(l); code=r['https'].split()[0] if r['https'] else ''
  chal='Verifying your connection' in r['title'] or 'Checking Your Request' in r['title'] or 'Just a moment' in r['title']
  bad = r['dns'] in ('NXDOMAIN','noA','SERVFAIL') or (not code.startswith('2') and not chal) or r.get('https_insecure') or (not r['viewport'] and not chal) or r['flash'] or r['parked'] or (r['copy'] and max(r['copy'])<'2018')
  if bad: print(r['url'],'|',r['dns'][:30],'|',r['https'][:60],'|',r['https_err'][:80],'|ins=',r.get('https_insecure','')[:40],'|http=',r.get('http','')[:50],'|vp',r['viewport'],'|park',r['parked'],'|',r['copy'][-2:],'|',r['bytes'],'|',r['title'][:40])
