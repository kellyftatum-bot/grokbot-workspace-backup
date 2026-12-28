from qc_common import *
from collections import defaultdict, Counter
import itertools
A=tab('Attachments'); SO=[x for x in tab('Sold - Still Listed') if x['Type']!='Machine']; T=tab('Equipment'); I=tab('Issues')
def short(l): return {'Sandy':'Sandy','Springville':'Spr','St. George':'STG'}[l]
print('== sold attachment rows by store/reason')
g=defaultdict(list)
for x in SO: g[(x['Location'],x['Reason(s)'][:60])].append(x['Source Row'])
for k,v in sorted(g.items()): print(k,len(v),','.join(sorted(v,key=int)))
print('== ALSO-MOUNTED')
g=defaultdict(list)
for i in I:
    if i['Issue Type']=='Loose attachment also listed as mounted': g[i['Location']].append(i['Source'].split('!R')[1].split(';')[0])
for k,v in g.items(): print(k,len(v),','.join(sorted(v,key=int)))
print('== dup serial attachments')
for i in I:
    if i['Issue Type'].startswith('Duplicate serial'): print(i['Location'],i['Item (Model / Part #)'],i['Serial'],i['Source'][:90],i['Detail'][:100])
print('== cross-store/dup equipment serial')
c=defaultdict(list)
for r in T:
    if len(nk(r['Serial #']))>=6: c[nk(r['Serial #'])].append((r['Location'],r['Source Row']))
print([ (k,v) for k,v in c.items() if len(v)>1])
print('== near dup equipment')
ks=sorted(c)
for a,b in itertools.combinations(ks,2):
    if len(a)==len(b) and len(a)>=10 and sum(x!=y for x,y in zip(a,b))==1: print(a,c[a],b,c[b])
print('== attachments serial dup across/within stores')
c=defaultdict(list)
for r in A:
    s=nk(r['Serial (parsed)'])
    if len(s)>=6 and s!=nk(r['Part #']): c[(s)].append((r['Location'],r['Source Row'],r['Part #']))
print([(k,v) for k,v in c.items() if len(v)>1])
print('== placeholder serials')
for r in A:
    if '?' in r['Serial / ID (raw)']: print(r['Location'],r['Source Row'],r['Part #'],r['Serial / ID (raw)'])
print('== serial=part rows', Counter((r['Location'],r['Part #']) for r in A if nk(r['Serial / ID (raw)'])==nk(r['Part #']) and r['Serial / ID (raw)']).most_common(10))
