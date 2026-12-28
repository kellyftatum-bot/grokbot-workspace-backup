import json,sys,re
for f in sys.argv[1:]:
    t=open(f).read(); d=json.loads(t[t.find('{'):t.rfind('}')+1])
    msgs=d.get('messages') or [d]
    print('#####',f[-12:])
    for m in msgs:
        b=(m.get('body') or m.get('textBody') or '')
        b=re.split(r'\nOn .{5,80}wrote:',b)[0]
        b=re.sub(r'\n\s*\n+','\n',b)
        print('---',m.get('date','')[:16],m.get('from'),'->',m.get('to'),'| cc',m.get('cc'),'|',m.get('subject'))
        print([a.get('filename') for a in m.get('attachments',[])])
        print(b[:1200])
