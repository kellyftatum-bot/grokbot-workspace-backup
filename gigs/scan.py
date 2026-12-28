
import json,urllib.request,time
d=json.load(open('/home/box/agent-data/agents/5eac80cb-c0ee-4148-bddd-1b0ecbb5bf25/gig-tracker.json'))
seen=set(str(s.get('id')) for s in d['shown'])
for k,v in d.items():
  if k.startswith('skipped') and isinstance(v,list):
    for x in v:
      if isinstance(x,dict): seen.add(str(x.get('id')))
now=time.time(); out={}
qs=['content writing','blog article','social media','tiktok video','video editing','logo graphic design','ai images','website wordpress','landing page','data entry','research','excel','copywriting','product descriptions','ads design','canva','shopify','transcription','seo']
for q in qs:
  url='https://www.freelancer.com/api/projects/0.1/projects/active?limit=50&full_description=true&job_details=true&upgrade_details=true&query='+urllib.parse.quote(q) if False else None
import urllib.parse
for q in qs:
  url='https://www.freelancer.com/api/projects/0.1/projects/active?limit=50&full_description=true&job_details=true&upgrade_details=true&sort_field=time_updated&query='+urllib.parse.quote(q)
  try:
    r=json.load(urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=30))
  except Exception as e: print('ERR',q,e); continue
  for p in r['result']['projects']:
    out[p['id']]=p
print(len(out))
keep=[]
for p in out.values():
  if str(p['id']) in seen: continue
  if now-p['submitdate']>72*3600: continue
  if p.get('status')!='active' or p.get('frontend_project_status')!='open': continue
  u=p.get('upgrades') or {}
  if u.get('NDA') or u.get('nonpublic') or u.get('sealed') is None and False: pass
  if u.get('NDA') or u.get('ip_contract') or u.get('qualified') or u.get('assisted'): continue
  if p.get('local') : continue
  b=p['budget']; ex=p['currency'].get('exchange_rate',1); typ=p['type']
  mx=(b.get('maximum') or b.get('minimum') or 0)*ex; mn=(b.get('minimum') or 0)*ex
  if typ=='fixed' and mx<100: continue
  if typ=='hourly' and mx<25: continue
  if typ=='fixed' and mn>=2500: continue
  avg=(p.get('bid_stats') or {}).get('bid_avg') or 0
  keep.append((p['id'],p['title'][:70],typ,p['currency']['code'],b.get('minimum'),b.get('maximum'),round(avg),(p.get('bid_stats') or {}).get('bid_count'),round((now-p['submitdate'])/3600,1),p['seo_url'],[j['name'] for j in p.get('jobs',[])][:4],(p.get('preview_description') or '')[:160].replace('\n',' ')))
keep.sort(key=lambda x:x[8])
json.dump(keep,open('/tmp/gigs_nov22.json','w'))
for k in keep: print(k)

