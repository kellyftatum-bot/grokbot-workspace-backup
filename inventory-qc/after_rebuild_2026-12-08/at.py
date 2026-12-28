from qc_common import *
from collections import defaultdict, Counter
A=tab('Attachments'); SO=[x for x in tab('Sold - Still Listed') if x['Type']!='Machine']
print('A',len(A),'SO att',len(SO), Counter(x['Type'] for x in SO))
ak=defaultdict(list)
for r in A: ak[(r['Source Tab'].strip(),r['Source Row'])].append(('A',r))
for r in SO: ak[(r['Source Tab'].strip(),r['Source Row'])].append(('S',r))
miss=Counter(); lst=[]
for e in S['at']:
    key=(e['tab'].strip(),str(e['row']))
    if key not in ak:
        miss[(e['loc'],e['rowtype'],bool(e['qty']),e['status'])]+=1; lst.append(e)
print('sheet rows not in tracker',sum(miss.values()))
for k,v in sorted(miss.items(),key=lambda x:-x[1]): print(k,v)
# per-store qty compare
def q(x):
    try: return float(x)
    except: return 0
shq=Counter(); 
for e in S['at']:
    if e['rowtype'] in ('Incomplete Row',): continue
    shq[e['loc']]+=q(e['qty'])
print('sheet qty all rows',shq)
trq=Counter()
for r in A: trq[r['Location']]+=q(r['Qty Counted'])
for r in SO: trq[r['Location']+' (sold list)']+=q(r['Qty Counted on Tab'])
print('tracker qty',trq)
json.dump([ (e['loc'],e['row'],e['rowtype'],e['part'],e['serial'],e['qty'],e['status']) for e in lst],open('att_missing.json','w'))
