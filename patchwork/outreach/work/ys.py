import json,sys,re,glob,os
DIR=r'yelp|yahoo|mapquest|home8|buildzoom|cityof|birdeye|facebook|nextdoor|bbb\.org|yellowpages|manta|angi|homeadvisor|thumbtack|instagram|linkedin|bizapedia|opencorporates|chamberofcommerce|superpages|porch|houzz|merchantcircle|dandb|local\.com|cylex|hotfrog|brownbook|showmelocal|citysquares|ezlocal|tiktok|youtube|google|apple\.com|loc8nearme|carfax|repairpal|mechanicadvisor|alignable|zoominfo|dnb\.com|bizbuysell|threebestrated|expertise|utahcorp|opengovus|waze|tripadvisor|wheree|find-open|allbiz|n49|storeboard|ufind|us-business|bizstanding|companies|corporation|x\.com|twitter|pinterest|reddit|indeed|glassdoor|nicelocal|restaurantji|roadtrippers|autobodyshops|carwise|openinghours|yably|kudzu|insiderpages|citysearch|tupalo|foursquare|groupon|wikipedia'
for f in sys.argv[1:]:
  try: d=json.loads(open(f).read().split('\n',1)[-1] if not open(f).read().startswith('{') else open(f).read())
  except Exception:
    t=open(f).read(); i=t.find('{'); d=json.loads(t[i:t.rfind('}')+1])
  q=d.get('metadata',{}).get('query')
  print('##',q)
  for r in d.get('results',{}).get('web',[]):
    u=r['url']; tag='   ' if re.search(DIR,u,re.I) else '>>>'
    print(tag,u[:90],'|',r.get('title','')[:70])
