import json,urllib.request,time,re
d=json.load(open('/home/box/agent-data/agents/5eac80cb-c0ee-4148-bddd-1b0ecbb5bf25/gig-tracker.json'))
shown={str(s.get('id')) for s in d['shown']}
skiptxt=json.dumps({k:v for k,v in d.items() if 'skip' in k or 'bids' in k})
now=time.time()
qs=['blog','article','content writing','copywriting','social media','instagram','tiktok','canva','graphic design','logo','video editing','website','wordpress','landing page','research','data entry','excel','transcription','ai','ugc','newsletter','seo','ebook','script']
res={}
for q in qs:
  url='https://www.freelancer.com/api/projects/0.1/projects/active?limit=50&full_description=true&job_details=true&upgrade_details=true&query='+urllib.parse.quote(q) if False else None
  import urllib.parse
  url='https://www.freelancer.com/api/projects/0.1/projects/active?limit=50&full_description=true&job_details=true&upgrade_details=true&sort_field=time_updated&query='+urllib.parse.quote(q)
  try:
    r=json.load(urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=30))
  except Exception as e: print(q,e); continue
  for p in r['result']['projects']:
    res[p['id']]=p
rates={}
out=[]
for pid,p in res.items():
  if str(pid) in shown or str(pid) in skiptxt: continue
  if now-p['time_submitted']>72*3600: continue
  if p.get('status')!='active': continue
  u=p.get('upgrades',{})
  if u.get('NDA') or u.get('pf_only') or u.get('sealed') and False: continue
  if p.get('local'): continue
  b=p['budget']; c=p['currency']; er=c.get('exchange_rate',1)
  mn=(b.get('minimum') or 0)*er; mx=(b.get('maximum') or 0)*er
  hourly=p['type']=='hourly'
  if hourly and mx<25: continue
  if not hourly and mx<100: continue
  if not hourly and mn*er>=2500 and False: continue
  if (b.get("minimum") or 0)*er>=2500: continue
  if p.get("language") not in (None,"en"): continue
  bs=p.get('bid_stats',{}); avg=(bs.get('bid_avg') or 0)*er
  out.append((pid,p['title'],p['seo_url'],p['type'],round(mn),round(mx),c['code'],round(avg),bs.get('bid_count'),round((now-p['time_submitted'])/3600,1),p.get('preview_description','')[:300].replace('\n',' '),[j['name'] for j in p.get('jobs',[])][:5], u.get('pf_only'), p.get('language')))
out.sort(key=lambda x:x[9])
for o in out: print(o)
print(len(out))
