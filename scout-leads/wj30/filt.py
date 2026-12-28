import json,glob,re,html
res=json.load(open('res.json'))
seen=open('../seen-businesses.csv').read().lower()
for f in glob.glob('../admin-handoff-*.csv')+glob.glob('../speed-to-lead*.csv')+['../send-schedule-2026-10-20.md','../leads-2026-10-12.csv','../skipped-2026-10-12.csv','../offer-leads-2026-10-19.csv']: seen+=open(f).read().lower()
for s,(t,w,em) in sorted(res.items()):
    if not em: continue
    r=open(f'{s}.html',errors='ignore').read()
    m=re.search(r'og:title" content="([^"]*)',r); name=html.unescape(m.group(1)).split(' - ')[0].strip() if m else s
    dup = name.lower()[:15] in seen or any(e.lower() in seen for e in em) or (w and re.sub(r'https?://(www\.)?','',w.lower()).strip('/')[:20] in seen)
    print('DUP' if dup else 'NEW', '|',name,'|',w,'|',em,'|',s)
