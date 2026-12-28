
import sqlite3,json,os,re,datetime
base='/home/box/agent-data/agents'
names={}
for a in os.listdir(base):
    try: names[a]=json.load(open(f'{base}/{a}/profile.json')).get('name') or a
    except: names[a]=a
c=sqlite3.connect('/tmp/si/s.db')
since=int(datetime.datetime(2026,11,16,10,30).timestamp()*1000)
rows=c.execute('select agent_id,role,timestamp_ms,body from messages where timestamp_ms>=? order by agent_id,timestamp_ms',(since,)).fetchall()
from collections import defaultdict
g=defaultdict(list)
for a,r,t,b in rows: g[a].append((r,t,b))
os.makedirs('/workspace/personal/briefing-1123',exist_ok=True)
out=open('/workspace/personal/briefing-1123/week.txt','w')
summ=[]
for a,ms in sorted(g.items(),key=lambda x:names.get(x[0],x[0])):
    n=names.get(a,a); nu=sum(1 for m in ms if m[0]=='user')
    summ.append(f'{n}: {len(ms)} msgs, {nu} user, last {datetime.datetime.fromtimestamp(ms[-1][1]/1000):%m/%d %H:%M}')
    out.write(f'\n\n######## {n}\n')
    asst=[i for i,m in enumerate(ms) if m[0]=='assistant']; keep=set(asst[-3:])
    for i,(r,t,b) in enumerate(ms):
        b=re.sub(r'\s+',' ',b)
        lim = 400 if r=='user' else (1000 if i in keep else 200)
        out.write(f'[{datetime.datetime.fromtimestamp(t/1000):%m/%d %H:%M}] {"U" if r=="user" else "A"}: {b[:lim]}\n')
print('\n'.join(summ))
print('agents total',len(names))
