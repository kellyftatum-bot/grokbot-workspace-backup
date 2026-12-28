import json,openpyxl,collections
P=json.load(open('plan.json'))
wb=openpyxl.load_workbook('live_before.xlsx'); ws=wb['On Order']
TY=['Machine','Implement','Attachment','Tire','Other']; VN=['Kubota','Land Pride','Werk Brau']
rows=[]
for i in range(1,894):
    v=[c.value for c in ws[i]]
    rows.append(dict(orig=i,vals=v,kind=('title' if i==1 else 'header' if i==2 else 'section' if not v[1] else 'data')))
upd={t['row']:(t,n,d) for t,n,d in P['updates']}
for r in rows:
    if r['orig'] in upd:
        t,n,d=upd[r['orig']]
        for f in d:
            col={'Branch':0,'Type':2,'Description':4,'Qty':5,'PO':7,'Status':8,'OrderDate':9,'Est':10}[f]
            val=n[f]
            if f=='Qty': val=int(val)
            if f in ('OrderDate','Est') and val=='': val=None
            r['vals'][col]=val
        r['upd']=d
# sections
adds=sorted(P['adds'],key=lambda n:(ST:=['Sandy','Springville','St. George'].index(n['Branch']),VN.index(n['Vendor']),TY.index(n['Type']),n['Model'].upper(),n['Order'],n['line']))
def sections():
    out=[];s=None
    for r in rows:
        if r['kind']=='section': s=r['vals'][0]
        out.append(s)
    return out
for n in adds:
    sec=sections()
    key=(VN.index(n['Vendor']),TY.index(n['Type']),n['Model'].upper(),n['Order'])
    pos=None; last_block=None
    for k,r in enumerate(rows):
        if r['kind']=='section': continue
        if r['kind']!='data' and not r.get('new'): continue
        if sec[k]!=n['Branch']: continue
        v=r['vals']
        rk=(VN.index(v[1]),TY.index(v[2]),str(v[3]).upper(),str(v[6]))
        if VN.index(v[1])>VN.index(n['Vendor']) or (v[1]==n['Vendor'] and rk>key):
            pos=k; break
        if VN.index(v[1])<=VN.index(n['Vendor']): last_block=k
    if pos is None: pos=last_block+1
    vals=[n['Branch'],n['Vendor'],n['Type'],n['Model'],n['Description'],int(n['Qty']),n['Order'],n['PO'],n['Status'],n['OrderDate'] or None,n['Est'] or None,None]
    rows.insert(pos,dict(orig=None,vals=vals,kind='data',new=n))

# assign final row numbers
for k,r in enumerate(rows,1): r['final']=k
json.dump(rows,open('layout.json','w'),indent=1,default=str)
print('final rows',len(rows))
# check sorted
prev=None;bad=0;s=None
for r in rows:
    if r['kind']=='section': s=r['vals'][0]; prev=None; print('section',r['final'],s); continue
    if r['kind']!='data': continue
    v=r['vals']; key=(VN.index(v[1]),TY.index(v[2]),str(v[3]).upper(),str(v[6]))
    if prev and key<prev: bad+=1; print('bad',r['final'],v)
    prev=key
print('bad',bad)
print(collections.Counter((r['vals'][0],r['vals'][1]) for r in rows if r['kind']=='data'))
# print blocks of new rows
for k,r in enumerate(rows):
    if r.get('new'):
        pass
runs=[]
for k,r in enumerate(rows):
    if r.get('new'):
        if runs and runs[-1][1]==k-1: runs[-1][1]=k
        else: runs.append([k,k])
for a,b in runs:
    print('new run final',rows[a]['final'],rows[b]['final'],'count',b-a+1,'before orig', next((x['orig'] for x in rows[b+1:] if x['orig']),None), 'prev orig', next((x['orig'] for x in reversed(rows[:a]) if x['orig']),None))
