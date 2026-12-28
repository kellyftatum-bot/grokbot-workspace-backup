from qc_common import *
from collections import defaultdict
T=tab('Equipment'); SO=[r for r in tab('Sold - Still Listed') if r['Type'].lower().startswith('equip') or r['Type']=='Machine']
print('sold types',set(r['Type'] for r in tab('Sold - Still Listed')))
tk=defaultdict(list)
for r in T: tk[nk(r['Serial #'])].append(('EQ',r))
for r in tab('Sold - Still Listed'):
    if r['Type'] not in ('Attachment','Loose attachment'): tk[nk(r['Serial'])].append(('SOLD',r))
print('Equip tracker rows',len(T))
print('--- sheet units')
srcs=set()
for e in S['eq']:
    if e.get('blank'): continue
    k=nk(e['serial'])
    hits=tk.get(k,[])
    where=','.join(h[0]+('/'+h[1]['Location']+'/'+h[1].get('Derived Status',h[1].get('Reason(s)','')[:40])) for h in hits) or 'MISSING'
    print(e['loc'][:3],e['row'],e['rowtype'],e['model'],e['serial'],'|',e['status'],'|out',e['out'],'|',e['branch'],'|',e['cust'][:25],'=>',where)
