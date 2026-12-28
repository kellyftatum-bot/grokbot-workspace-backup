
import json,shutil
P='/home/box/agent-data/agents/5eac80cb-c0ee-4148-bddd-1b0ecbb5bf25/gig-tracker.json'
shutil.copy(P,P+'.bak')
d=json.load(open(P));o={x['id']:x for x in json.load(open('/workspace/gigs-scan-1121.json'))}
picks={"40828058":["Sherlock writing (SEO)",7,"~$1,275 / 30 days"],"40828364":["Marley images",8,"$480 / 5 days"],"40828774":["Sherlock/data entry",7,"$325 / 5 days"],"40828965":["Henry/short video",6,"$340 / 7 days"],"40828975":["Sherlock writing",8,"$325 / 7 days"]}
for i,(bot,sc,bid) in picks.items():
  x=o[i]; print(i,x['cur'],x['mn'],x['mx'],x['usd'],x['avg'],x['bids'])
  d['shown'].append(dict(id=i,title=x['title'],url=x['url'],pay=f"${x['usd'][0]}-{x['usd'][1]} fixed (avg ${x['avg']}, {x['bids']} bids)",bot=bot,score=sc,suggested_bid=bid,date='2026-11-21',source='freelancer',status='shown'))
d['skipped_nov21']=[dict(id='40828630',title='Full Contact Details Entry',reason='needs client portal/email access; max >$2.5k may hit Verified gate; backup'),dict(id='40828296',title='AI Nursery Rhyme Video Editor',reason='ongoing premium animation, 103 bids'),dict(id='40075250',title='Real Estate Social Media Boost',reason='needs community engagement/scheduling on client accounts'),dict(id='40828243',title='Holiday TikTok Ad Campaign Setup',reason='needs access to client TikTok Ads Manager'),dict(id='40828951',title='Beginner Logo Designer',reason='111 bids, needs vector AI files')]
json.dump(d,open(P,'w'),indent=1);print(d['tally'])
