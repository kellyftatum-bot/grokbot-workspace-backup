import json,re,glob,sys,email
out=[]
for f in glob.glob('/workspace/agent-tools/*.txt'):
    t=open(f).read()
    try: d=json.loads(t[t.index('{'):t.rindex('}')+1])
    except Exception: continue
    raw=d.get('raw') or d.get('body') or ''
    if not raw or 'List-Unsubscribe' not in raw and 'list-unsubscribe' not in raw.lower():
        if 'raw' in d or 'From:' in raw: out.append((d.get('id'),'NONE','',False)); 
        continue
    hdr=raw.split('\r\n\r\n')[0] if '\r\n\r\n' in raw else raw.split('\n\n')[0]
    m=email.message_from_string(hdr)
    lu=(m.get('List-Unsubscribe') or '').replace('\r\n','').replace('\n','')
    lup=m.get('List-Unsubscribe-Post') or ''
    frm=m.get('From')
    https=re.findall(r'<(https://[^>]+)>',lu)
    out.append((d.get('id'),frm,https[0] if https else ('MAILTO' if 'mailto' in lu else 'NONE'),'One-Click' in lup))
json.dump(out,open('/workspace/unsub.json','w'),indent=0)
for o in out: print(o[0],o[1],o[3],(o[2][:90]))
