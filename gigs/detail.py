
import json,urllib.request,sys
ids=sys.argv[1].split(',')
url='https://www.freelancer.com/api/projects/0.1/projects/?full_description=true&upgrade_details=true&job_details=true&user_details=true&user_country_details=true&user_status=true&'+'&'.join('projects[]='+i for i in ids)
r=json.load(urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=30))
users=r['result'].get('users',{})
for p in r['result']['projects']:
  u=users.get(str(p['owner_id']),{})
  st=u.get('status',{}) or {}
  print('=====',p['id'],p['title'],'|',p['status'],p['frontend_project_status'],'| cur',p['currency']['code'],p['currency'].get('exchange_rate'),'| budget',p['budget'],'| bids',p.get('bid_stats'),'| upg',{k:v for k,v in (p.get('upgrades') or {}).items() if v},'| owner',u.get('username'),(u.get('location') or {}).get('country',{}).get('name'),'pay_verified',st.get('payment_verified'),'dep',st.get('deposit_made'))
  print((p.get('description') or '')[:1100].replace('\n',' '))

