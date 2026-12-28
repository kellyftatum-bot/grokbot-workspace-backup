import json,time
d=json.load(open('fl_raw.json'));since=time.time()-72*3600
t=json.load(open('/home/box/agent-data/agents/5eac80cb-c0ee-4148-bddd-1b0ecbb5bf25/gig-tracker.json'))
seen=set(s['id'] for s in t['shown'])|set(w for x in t['skipped_reviewed'] for w in x.replace('/',' ').replace(',',' ').split() if w.isdigit())
out=[]
for p in d.values():
  u=p['upgrades']
  if str(p['id']) in seen or p['time_submitted']<since or p['frontend_project_status']!='open' or u['NDA'] or u['pf_only'] or u['qualified'] or u['nonpublic'] or u['enterprise'] or p['local'] or p.get('language')!='en' or p['is_seller_kyc_required']: continue
  r=p['currency']['exchange_rate'];b=p['budget'];avg=(p['bid_stats'].get('bid_avg') or 0)*r
  mx=(b.get('maximum') or b['minimum'])*r
  if p['type']=='fixed' and mx<150: continue
  if p['type']=='hourly' and mx<25: continue
  out.append((avg,p))
out.sort(key=lambda x:-x[1]['time_submitted'])
for avg,p in out:
  b=p['budget']
  print(p['id'],p['type'][0],p['currency']['code'],b.get('minimum'),b.get('maximum'),'avg$%d'%avg,'b%d'%p['bid_stats']['bid_count'],time.strftime('%m-%d %H:%M',time.localtime(p['time_submitted'])),'|',p['title'],'|',','.join(j['name'] for j in p['jobs'][:3]))
print(len(out))
