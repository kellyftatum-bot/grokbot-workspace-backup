
import csv, collections, re, json
BASE='/workspace/yard-checklist-2026-12-23/'
def norm(s): return re.sub(r'[^A-Z0-9]','',str(s or '').upper())
own=json.load(open(BASE+'own.json'))
D=json.load(open(BASE+'data.json'))

BAD={'','TBD','NA','NOSN'}
def usable(s):
    n=norm(s)
    if n in BAD or '?' in str(s) or len(n)<4: return ''
    if len(n)>0 and not re.search(r'\d',n): return ''
    return n

idx=collections.defaultdict(set)
for k,o in enumerate(own):
    for f in ('serial','stock'):
        n=usable(o[f])
        if n: idx[n].add(k)
        # strip rental words
        n2=norm(re.sub(r'(?i)rental|retnal','',str(o[f] or '')))
        if n2 and n2!=n and usable(n2): idx[n2].add(k)

items=[]
for store,v in D['data'].items():
    for x in v['eq']:
        items.append(dict(store=store,kind='Equipment',tab=store+' Equipment',row=x['row'],model=x['model'],serial=x['serial'],status=x['status']))
    for x in v['ls']:
        items.append(dict(store=store,kind='Loose',tab=store+' Loose Attachments',row=x['row'],model=x['part'],serial=x['serial'],status=x['status']))
for u in D['used']:
    if u['rental']: continue
    items.append(dict(store=u['store'] or 'Sandy',kind='Used',tab='Used Equipment',row=u['row'],model=u['model'],serial=u['serial'],status=''))
for r in csv.DictReader(open('/workspace/compare-2026-12-23/results.csv')):
    if r['result'] in ('Not found','Possible match'):
        items.append(dict(store='Sandy',kind='Look-for',tab='KubotaLink look-for',row=r['line'],model=r['model'],serial=r['serial'],status=r['result']))

def modelkey(m):
    return norm(m)
def model_compat(a,b):
    a=modelkey(a); b=modelkey(b)
    if not a or not b: return False
    return a==b or a.startswith(b) or b.startswith(a)

stats=collections.Counter()
for it in items:
    s=usable(it['serial'])
    it['key']=s
    cands=set()
    how=''
    if s and s in idx:
        cands=idx[s]; how='exact'
    if not cands and s and len(s)>=5:
        # suffix
        for L in (6,5):
            suf=s[-L:]
            hits=set()
            for k,o in enumerate(own):
                for f in ('serial','stock'):
                    n=usable(o[f])
                    if n and len(n)>=L and n.endswith(suf):
                        hits.add(k)
            if hits:
                comp={k for k in hits if model_compat(it['model'],own[k]['model']) or model_compat(it['model'],own[k]['stock'])}
                cands = comp if comp else set()
                how='suffix'+str(L)+('' if comp else '-nomodel')
                it['suffix_hits']=sorted(hits)
                break
    it['cands']=sorted(cands); it['how']=how
    stats[(it['kind'],how,len(cands)>1)]+=1
for k,v in sorted(stats.items()): print(k,v)
json.dump(items,open(BASE+'match_stage1.json','w'),indent=1)
print()
for it in items:
    if it['how']!='exact' or len(it['cands'])>1:
        print(it['store'],it['kind'],it['row'],it['model'],'|',it['serial'],'|',it['how'],[ (own[k]['row'],own[k]['stock'],own[k]['serial'],own[k]['model'],own[k]['loc']) for k in it['cands']], 'sufhits', [(own[k]['row'],own[k]['serial'],own[k]['model']) for k in it.get('suffix_hits',[])][:5])
