
import json,urllib.request,urllib.parse,time,sys
T='/home/box/agent-data/agents/5eac80cb-c0ee-4148-bddd-1b0ecbb5bf25/gig-tracker.json'
d=json.load(open(T))
seen=set(str(g.get('id')) for g in d['shown'])
for k,v in d.items():
  if k.startswith('skipped') and isinstance(v,list):
    for g in v:
      if isinstance(g,dict): seen.add(str(g.get('id')))
now=time.time()
qs=['content writing','blog article','copywriting','social media','tiktok','instagram','graphic design','logo','flyer','banner ads','landing page','website','wordpress','shopify','research','data entry','excel','video editing','short video','reels','ugc','seo','product description','ebook','ghostwriting','newsletter','email marketing','canva','presentation','n8n','automation','ai content','chatbot','transcription','lead generation','market research']
out={}
for qq in qs:
  url='https://www.freelancer.com/api/projects/0.1/projects/active?limit=50&full_description=true&job_details=true&upgrade_details=true&user_details=true&user_country_details=true&compact=true&sort_field=time_updated&query='+urllib.parse.quote(qq)
  try:
    r=json.load(urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=30))
  except Exception as e:
    print('ERR',qq,e,file=sys.stderr);continue
  for p in r['result']['projects']:
    pid=str(p['id'])
    if pid in seen or pid in out: continue
    if p.get('status')!='active' or p.get('frontend_project_status') not in (None,'open'): continue
    if now-p.get('time_submitted',0)>72*3600: continue
    up=p.get('upgrades') or {}
    if up.get('NDA') or up.get('nonpublic') or up.get('sealed')=='x' or p.get('local'): continue
    if p.get('preferred_only') or up.get('qualified') or (p.get('enterprise_ids')) : continue
    if up.get('ip_contract'): pass
    b=p.get('budget') or {}; rate=(p.get('currency') or {}).get('exchange_rate',1) or 1
    lo=(b.get('minimum') or 0)*rate; hi=(b.get('maximum') or lo/rate)*rate
    typ=p.get('type')
    if typ=='fixed' and hi<100: continue
    if typ=='hourly' and hi<25: continue
    if typ=='fixed' and lo>=2500: continue
    bs=p.get('bid_stats') or {}
    avg=(bs.get('bid_avg') or 0)*rate
    out[pid]=dict(id=pid,t=p['title'],typ=typ,lo=round(lo),hi=round(hi),avg=round(avg),n=bs.get('bid_count'),cur=p['currency']['code'],age_h=round((now-p['time_submitted'])/3600),url='https://www.freelancer.com/projects/'+p['seo_url'],skills=[j['name'] for j in (p.get('jobs') or [])][:5],lang=p.get('language'),desc=(p.get('description') or '')[:350].replace('\n',' '),pref=p.get('preferred_only'),loc=p.get('location'),q=qq)
json.dump(list(out.values()),open('/workspace/gigs-scan/cands.json','w'))
print(len(out))
