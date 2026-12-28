import openpyxl,collections,sys,datetime
sys.path.insert(0,'/workspace/kubota-orders')
from load import load
def dd(v):
    if isinstance(v,datetime.datetime): return v.strftime('%Y-%m-%d')
    return '' if v is None else str(v).strip()
h,k=load('input.xlsx')
k=[r for r in k if not str(r.get('Order#')).startswith('Applied')]
wb=openpyxl.load_workbook('live_before.xlsx')
ws=wb['On Order']
tab=[]
for i,row in enumerate(ws.iter_rows(values_only=True),1):
    if i<3: continue
    if row[1]=='Kubota': tab.append((i,)+tuple(dd(v) for v in row[:12]))
print('tab kubota',len(tab))
# key: order, model, line#
nk=collections.Counter((str(r['Order#']).strip(),str(r['Model']).strip(),str(r['Order Line #']).strip()) for r in k)
print('new dup order+model+line',[(a,b) for a,b in nk.items() if b>1][:10])
nk2=collections.Counter((str(r['Order#']).strip(),str(r['Model']).strip()) for r in k)
print('new dup order+model',sum(1 for b in nk2.values() if b>1), [(a,b) for a,b in nk2.items() if b>1][:10])
tk=collections.Counter((t[7],t[4]) for t in tab)
print('tab dup order+model',sum(1 for b in tk.values() if b>1), [(a,b) for a,b in tk.items() if b>1][:20])
idx=collections.defaultdict(list)
for r in k: idx[(str(r['Order#']).strip(),str(r['Model']).strip())].append(r)
found=0;miss=[]
for t in tab:
    if (t[7],t[4]) in idx: found+=1
    else: miss.append(t)
print('tab matched',found,'tab not in new',len(miss))
for t in miss: print(' ',t[0],t[1],t[3],t[4],t[6],t[7],t[9],t[10],t[11])
# new keys not on tab
newt=[r for r in k if (str(r['Order#']).strip(),str(r['Model']).strip()) not in tk]
print('new lines whose order+model not on tab',len(newt), collections.Counter(r['Order Status'] for r in newt))
