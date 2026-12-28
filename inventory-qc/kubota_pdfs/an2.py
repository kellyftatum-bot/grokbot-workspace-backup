import json,csv,re
from collections import defaultdict,Counter
d=json.load(open('ours.json'))
res=json.load(open('fwd_res.json'))
sm={'sandy':'Sandy','springville':'Springville','stgeorge':'St. George'}
eqidx={(r['tab'],r['row']):r for r in d['eq']}
loidx={(r['tab'],r['row']):r for r in d['lo']}
def tabstore(tab):
    for s in ['Sandy','Springville','St. George']:
        if tab.startswith(s): return s
    return ''
def mnorm(m): return re.sub(r'[^A-Z0-9]','',m.upper())
out=[]
for x in res:
    k=x['k']; ks=sm[k['store']]
    live=x['live']
    rec=dict(kstore=ks,kmodel=k['model'],kserial=k['serial'],kinv=k['invoice'],kinvdate=k['inv_date'],kdue=k['due'],dcu=k['model']=='DCU6770')
    # primary live hits: serial-bearing kinds
    prim=[h for h in live if h['kind'] in ('Serial Number','Serial','Wholegood Attachments')]
    rec['live_hits']=[dict(how=h['how'],tab=h['tab'],row=h['row'],kind=h['kind'],model=h['model'],serial=h['serial'],status=h['status'],store=tabstore(h['tab']),branch=(eqidx.get((h['tab'],h['row'])) or loidx.get((h['tab'],h['row'])) or {}).get('branch',''),rt=(eqidx.get((h['tab'],h['row'])) or loidx.get((h['tab'],h['row'])) or {}).get('rt',''),text=h.get('text','')) for h in live]
    rec['other_hits']=[dict(tab=h['tab'],row=h['row'],kind=h['kind'],model=h['model'],serial=h['serial'],status=h['status'],text=h.get('text','')) for h in x['other']]
    rec['near']=[dict(tok=h['tok'],tab=h['tab'],row=h['row'],kind=h['kind'],model=h['model'],serial=h['serial'],status=h['status']) for h in x['near']]
    out.append(rec)
json.dump(out,open('fwd2.json','w'),indent=0)
# print non-live
for r in out:
    if not r['live_hits']:
        print(f"NOTLIVE {r['kstore']} | {r['kmodel']} | {r['kserial']} | inv {r['kinv']} {r['kinvdate']}")
        for h in r['other_hits']: print('    other:',h['tab'],h['row'],h['kind'],'|',h['model'],'|',h['serial'],'|',h['status'][:100])
        seen=set()
        for h in r['near']:
            key=(h['tab'],h['row'],h['tok'])
            if key in seen: continue
            seen.add(key)
            print('    near:',h['tok'],'|',h['tab'],h['row'],h['kind'],'|',h['model'],'|',h['serial'],'|',h['status'][:60])
