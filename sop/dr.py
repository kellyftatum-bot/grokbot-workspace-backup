import json,sys,re
for f in sys.argv[1:]:
    t=open(f).read()
    print('#####',f[-10:])
    try: d=json.loads(t[t.find('{'):t.rfind('}')+1])
    except Exception as e:
        print(t[:300]); continue
    fs=d.get('files') or d.get('items') or []
    for x in fs:
        print((x.get('modifiedTime') or '')[:10],'|',x.get('name'),'|',(x.get('mimeType') or '').split('.')[-1].split('/')[-1],'|',x.get('id'))
