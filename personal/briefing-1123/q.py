
import sqlite3,json,os,sys,datetime,re
base='/home/box/agent-data/agents'
ids={json.load(open(f'{base}/{a}/profile.json')).get('name'):a for a in os.listdir(base) if os.path.isdir(base+'/'+a)}
c=sqlite3.connect('/tmp/si/s.db')
name,kw=sys.argv[1],sys.argv[2]; cap=int(sys.argv[3]) if len(sys.argv)>3 else 2500
aid=[v for k,v in ids.items() if k and k.startswith(name)][0]
since=int(datetime.datetime(2026,11,16,10,30).timestamp()*1000)
for r,t,b in c.execute('select role,timestamp_ms,body from messages where agent_id=? and timestamp_ms>=? order by timestamp_ms',(aid,since)):
    if re.search(kw,b): print(f'[{datetime.datetime.fromtimestamp(t/1000):%m/%d %H:%M}] {r}: '+re.sub(r'\s+',' ',b)[:cap]+'\n')
