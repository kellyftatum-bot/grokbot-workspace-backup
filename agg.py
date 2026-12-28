import json,glob
seen={}
for f in glob.glob('agent-tools/*.txt'):
    t=open(f).read(); i=t.find('{')
    try: d,_=json.JSONDecoder().raw_decode(t[i:])
    except Exception: continue
    for m in d.get('messages',[]) if isinstance(d,dict) else []:
        if 'subject' in m and 'INBOX' in m.get('labelIds',[]) and 'date' in m:
            seen[m['id']]=m
rows=sorted(seen.values(),key=lambda m:m['date'],reverse=True)
json.dump(rows,open('inbox.json','w'))
for m in rows:
    if m['date']>='2026-10-25': print(m['id'],m['threadId'],m['date'][5:10],m['from'][:32].replace('\n',' '),'|',m['subject'][:55])
print(len(rows))
