import re,urllib.request,urllib.error,html,json,sys
B='https://defensestackhq-preview.kelly-f-tatum.workers.dev'
def get(p):
    try:
        r=urllib.request.urlopen(urllib.request.Request(B+p,headers={'User-Agent':'jake-check'}),timeout=40)
        return r.status,r.read().decode('utf8','replace'),dict(r.headers)
    except urllib.error.HTTPError as e:
        return e.code,e.read().decode('utf8','replace'),dict(e.headers)
def text(h): return html.unescape(re.sub(r'<[^>]+>',' ',h))
res={}
s,sm,hd=get('/sitemap.xml')
urls=re.findall(r'<loc>([^<]+)</loc>',sm)
locs=re.findall(r'<url>(.*?)</url>',sm,re.S)
print('sitemap urls',len(urls),'with lastmod',sum('<lastmod>' in u for u in locs))
for u in locs:
    if any(x in u for x in ['discorev','casesuite','alarion','/county-prices/','/privacy/']): print('  ',re.sub(r'\s+',' ',u))
bad=[];neutral=[];noidx=[]
pages={}
for u in urls:
    p=u.replace('https://defensestackhq.com','')
    s,h,hd=get(p); pages[p]=h
    if s!=200: bad.append((p,s))
    if hd.get('x-robots-tag')!='noindex, nofollow': noidx.append(p)
    if re.search(r'neutral',text(h),re.I) or re.search(r'neutral',h,re.I): neutral.append(p)
print('non-200 sitemap urls',bad); print('missing noindex header',noidx); print("'neutral' pages",neutral)
# category pages from categories list
cats=re.findall(r'/categories/[a-z-]+/',pages['/categories/'])
print('category links',len(set(cats)),[c for c in set(cats) if c not in pages and get(c)[0]!=200])
t=text(pages['/'])
for m in re.finditer(r'[^.]*\b(5\d tools|4\d of \d+|Data as of[^.]*)',t): print('home:',re.sub(r'\s+',' ',m.group(0))[:140])
print('hidden:',{k:bool(re.search(k,pages['/county-prices/'],re.I)) for k in ['St\\. Clair','Jefferson','Allegany']})
cp=text(pages['/county-prices/'])
print('cortland row:',bool(re.search('Cortland County, NY',cp)), '72,229.60' in cp, '145.27' in cp)
i=cp.find('List versus net'); print(re.sub(r'\s+',' ',cp[i:i+700]))
m=re.search(r'(\d+) of\s+(\d+) entries',cp); print('county-prices stats',m.group(0) if m else None)
for slug in ['discorev','casesuite-ai-casecam','alarion']:
    tt=text(pages[f'/tools/{slug}/']); print(slug,len(tt),re.sub(r'\s+',' ',tt[tt.find('Public pricing') if 'Public pricing' in tt else 0:][:250]))
csv=get('/county-prices.csv')[1]; print('csv lines',len(csv.strip().split('\n')),'cortland' ,'Cortland' in csv, 'neutral' in csv.lower())
for slug in ['passim-ai','briefpoint']:
    tt=text(pages[f'/tools/{slug}/']); print(slug,'keep $25/mo' in tt, 'by quote' in tt)
