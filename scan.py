import json,time,subprocess,urllib.parse
tr=json.load(open('/home/box/agent-data/agents/5eac80cb-c0ee-4148-bddd-1b0ecbb5bf25/gig-tracker.json'))
seen={s['id'] for s in tr['shown'] if 'id' in s}
for b in tr.get('bids_nov5',[])+tr.get('bids_nov4',[]): pass
qs=["blog","copywriting","social media content","research report","data entry","transcription","video editing short","ad creatives","instagram","tiktok","ebook","product descriptions","SEO article","newsletter","market research","landing page","canva","AI","script","presentation","lead generation","virtual assistant","email marketing","n8n automation","UGC"]
rate={'USD':1,'CAD':.72,'GBP':1.28,'EUR':1.08,'AUD':.65,'SGD':.75,'INR':.012,'NZD':.6}
out={}
now=time.time()
for q in qs:
    u="https://www.freelancer.com/api/projects/0.1/projects/active?limit=100&compact=true&sort_field=time_submitted&query="+urllib.parse.quote(q)+"&languages[]=en"
    r=subprocess.run(['curl','-s','-A','Mozilla/5.0',u],capture_output=True,text=True).stdout
    try: ps=json.loads(r)['result']['projects']
    except Exception as e: print(q,'err'); continue
    for p in ps:
        out[p['id']]=p
rows=[]
for p in out.values():
    age=(now-p['submitdate'])/3600
    if age>72 or p['id'] in seen: continue
    b=p['budget']; c=p['currency']['code']; r=rate.get(c,1)
    mx=(b.get('maximum') or b['minimum'])*r; mn=b['minimum']*r
    bs=p.get('bid_stats',{}) or {}
    avg=(bs.get('bid_avg') or 0)*r
    up=p.get('upgrades',{}) or {}
    if p['type']=='fixed' and avg<120: continue
    if p['type']=='hourly' and mx<25: continue
    if up.get('NDA') or up.get('nonpublic') : continue
    rows.append((age,p['id'],c,b['minimum'],b.get('maximum'),p['type'],bs.get('bid_count'),round(avg),p['title'][:70],p['seo_url'],p.get('local')))
rows.sort(key=lambda x:(x[6] or 0))
for r in rows: print(r)
