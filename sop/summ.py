import json,sys
for f in sys.argv[1:]:
    t=open(f).read()
    try: d=json.loads(t)
    except Exception:
        i=t.find('{'); d=json.loads(t[i:t.rfind('}')+1])
    msgs=d.get('messages') or d.get('results') or []
    print('==',f.split('/')[-1],len(msgs),'next' if d.get('nextPageToken') else '')
    for m in msgs:
        print(m.get('date','')[:16],'|',m.get('from','')[:38],'|',m.get('to','')[:30],'|',m.get('subject','')[:70],'|',m.get('snippet','')[:90].replace('\n',' '),'|',m.get('id'),m.get('threadId'))
