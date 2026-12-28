import json,csv,re
P='data/site.json'
d=json.load(open(P))
rows={x['name']:x for x in csv.DictReader(open('/workspace/defensestack/tools.csv'))}
# 1. link-check status for all 52 existing tools; lastChecked only where Gerard's csv is newer
bumped=0
for t in d['tools']:
    x=rows[t['name']]
    t['urlStatus']=x['url_status']
    if x['last_checked']>t['lastChecked']:
        t['lastChecked']=x['last_checked']; bumped+=1
print('lastChecked bumped',bumped)
# 2. Passim + Briefpoint notes (csv text)
for slug,name in [('passim-ai','Passim AI'),('briefpoint','Briefpoint')]:
    t=next(t for t in d['tools'] if t['slug']==slug)
    t['publicPricing']=rows[name]['public_pricing']
# 3. new tools
def mk(name,cat,raw,has_price):
    x=rows[name]
    slug=re.sub(r'[^a-z0-9]+','-',name.lower()).strip('-')
    return {"slug":slug,"name":name,"url":x['url'],"category":cat,"rawCategory":raw,
      "publicPricing":x['public_pricing'],"cjisNote":x['cjis_confidentiality_note'],
      "pricingSource":x['pricing_source'],"urlStatus":x['url_status'],
      "cjisStated":x['cjis_stated']=='yes',"lastChecked":x['last_checked'],
      "hasPublicPrice":has_price,"featured":False}
new=[mk('DiscoRev','ediscovery','Criminal eDiscovery',True),
     mk('CaseSuite.ai (CaseCam)','digital-evidence-review','Body-cam/jail-call evidence review',True),
     mk('Alarion','ediscovery','Criminal eDiscovery',False)]
d['tools']+=new
d['tools'].sort(key=lambda t:t['slug'])
# 4. Cortland contract
d['contracts'].append({
 "county":"Cortland County, NY",
 "tool":"Axon Justice Premier Plus",
 "amount":"$72,229.60 for 5 years, prepaid in one Jan 2026 invoice; $145.27 per user per month net (list $161.41; unbundled $264.74) \u00d7 8 users = $69,729.60, plus a $2,500 Fast Pass (list $5,000)",
 "term":"Jan 2026 to Dec 2030 (60 months)",
 "src":"Legislature Resolution No. 41-26, adopted 16-0 on Feb 26, 2026 (session minutes); Axon quote Q-764579-45974MK (issued Nov 13, 2025) in the Feb 12, 2026 Judiciary & Public Safety Committee agenda packet",
 "url":"https://cortlandcony.api.civicclerk.com/v1/Meetings/GetMeetingFileStream(fileId=4378,plainText=false) ; https://cortlandcony.api.civicclerk.com/v1/Meetings/GetMeetingFileStream(fileId=240,plainText=false)",
 "ver":True,"annual":None,"seats":8,
 "note":"Public Defender contract. The bundle lists Axon Brief One for Justice (AI summaries), auto-transcribe, the redaction assistant, the discovery module and Investigate Pro. Paid in a single Jan 2026 invoice; funded by the state DCJS State's Aid to Defense for Discovery Reform grant. The 5-year total is prepaid and covers the bundle plus the Fast Pass, so this row is left out of the yearly comparison.",
 "caveat":"",
 "cat":"AI transcription / digital evidence",
 "date":"Feb 26, 2026",
 "seatsText":"8 users"})
open(P,'w').write(json.dumps(d,indent=2,ensure_ascii=True)+"\n")
print(len(d['tools']),len(d['contracts']),sum(1 for c in d['contracts'] if c['ver']))
