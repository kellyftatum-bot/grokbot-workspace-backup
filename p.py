import json,sys
t=open(sys.argv[1]).read()
i=t.find('{'); d,_=json.JSONDecoder().raw_decode(t[i:])
for m in d['messages']: print(m['id'],m['date'][:10],m['from'][:45],'|',m['subject'][:65],'|',[l[4:8] if l.startswith('CAT') else l for l in m['labelIds'] if l.startswith('CAT') or l in('STARRED',)])
print(d.get('nextPageToken'))
