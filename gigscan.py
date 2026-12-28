
import json,urllib.request,urllib.parse,time
d=json.load(open('/home/box/agent-data/agents/5eac80cb-c0ee-4148-bddd-1b0ecbb5bf25/gig-tracker.json'))
ids=set(str(x.get('id')) for x in d['shown'])|set(str(x.get('id')) for k,v in d.items() if k.startswith('skipped') and isinstance(v,list) for x in v if isinstance(x,dict))
since=int(time.time())-72*3600
qs=["content writing","blog articles","social media content","tiktok video","instagram reels","logo design","flyer design","social media graphics","landing page","wordpress website","data entry","web research","product descriptions","copywriting","video editing","ad creatives","canva","seo articles","newsletter","lead list","ebook","ghostwriter","shopify store","ugc video","youtube shorts","press release","brochure","presentation"]
allp={}
for q in qs:
  u='https://www.freelancer.com/api/projects/0.1/projects/active?'+urllib.parse.urlencode({'query':q,'limit':50,'from_time':since,'full_description':'true','job_details':'true','upgrade_details':'true'})
  try:
    j=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=30))
    for p in j['result']['projects']: allp[str(p['id'])]=p
  except Exception as e: print('fail',q,e)
out=[]
for i,p in allp.items():
  if i in ids or p.get('status')!='active' or p.get('frontend_project_status')!='open': continue
  if p.get('submitdate',0)<since: continue
  up=p.get('upgrades') or {}
  if up.get('NDA') or up.get('nonpublic') or up.get('qualified') or p.get('local') or p.get('preferred_freelancer_only'): continue
  if up.get('preferred_freelancer') or up.get('pf_only'): continue
  if p.get('type')=='contest': continue
  r=(p.get('currency') or {}).get('exchange_rate',1) or 1
  b=p.get('budget') or {}; mn=(b.get('minimum') or 0)*r; mx=(b.get('maximum') or b.get('minimum') or 0)*r
  if p['type']=='fixed' and (mx<100 or mn>=2500): continue
  if p['type']=='hourly' and mx<25: continue
  bs=p.get('bid_stats') or {}
  out.append(dict(id=i,title=p['title'],type=p['type'],cur=p['currency']['code'],mn=b.get('minimum'),mx=b.get('maximum'),usd=(round(mn),round(mx)),bids=bs.get('bid_count'),avg=round((bs.get('bid_avg') or 0)*r),url='https://www.freelancer.com/projects/'+p.get('seo_url',''),jobs=[x['name'] for x in p.get('jobs',[])][:4],desc=(p.get('description') or '')[:700],age_h=round((time.time()-p['submitdate'])/3600),upkeys=[k for k,v in up.items() if v]))
json.dump(out,open('/workspace/gigs-scan-1121.json','w'))
print(len(allp),len(out))
for o in sorted(out,key=lambda o:-(o['usd'][1])):
  print(o['id'],o['type'],o['usd'],o['bids'],o['avg'],o['age_h'],'h',o['title'],'|',','.join(o['jobs']),o['upkeys'])
