exec(open('kub.py').read().split('# key:')[0])
def qn(v):
    try: return str(int(float(v)))
    except: return str(v)
STORE={'57205':'Sandy','57210':'Springville','57215':'St. George'}
INCL={'Order Received','Pending Shipment','Credit Review'}
def ktype(r):
    desc=str(r.get('Product Description') or ''); cat=desc.split('- ')[0].strip().upper() if '- ' in desc else desc.upper()
    if str(r.get('Model')).startswith('DCU6770'): return 'Other'
    return {'CONSTRUCTION':'Machine','COMPACT UTILITY':'Machine','UTILITY VEHICLE':'Machine','AG EQUIPMENT':'Machine','IMPLEMENT':'Implement','ATTACHMENT':'Attachment','TIRE':'Tire'}.get(cat,'Other')
def m(r):
    desc=str(r.get('Product Description') or '')
    desc=desc.split('- ',1)[1].strip() if '- ' in desc else desc
    est=r.get('Est Delivery Date') or r.get('Mat Available- Line') or r.get('Mat Available- Group')
    return dict(Branch=STORE.get(str(r['Ship to Dealer#'])),Type=ktype(r),Model=str(r['Model']).strip(),Description=desc,Qty=qn(r.get('Order Qty') or 0),Order=str(r['Order#']).strip(),PO=str(r.get('Dealer PO#') or '').strip(),Status=r['Order Status'],OrderDate=dd(r.get('Create Date')),Est=dd(est),line=str(r['Order Line #']),row=r['_row'],ship=dd(r.get('Shipment Date')),dq=dd(r.get('Delivery Qty')))
N=[m(r) for r in k]
T=[dict(row=t[0],Branch=t[1],Type=t[3],Model=t[4],Description=t[5],Qty=qn(t[6]),Order=t[7],PO=t[8],Status=t[9],OrderDate=t[10],Est=t[11],Notes=t[12]) for t in tab]
print('tab notes', [t for t in T if t['Notes']])
# group by order+model
ng=collections.defaultdict(list); tg=collections.defaultdict(list)
for n in N: ng[(n['Order'],n['Model'])].append(n)
for t in T: tg[(t['Order'],t['Model'])].append(t)
F=['Branch','Type','Description','Qty','PO','Status','OrderDate','Est']
upd=[];same=0;gone=[];amb=[]
for key,tl in tg.items():
    nl=ng.get(key,[])
    if not nl:
        gone+= tl; continue
    if len(tl)==1 and len(nl)==1: pairs=[(tl[0],nl[0])]
    else:
        # try match by description + identical fields
        pairs=[]
        used=set()
        for t in tl:
            cands=[j for j,n in enumerate(nl) if j not in used and n['Description']==t['Description']]
            exact=[j for j in cands if all(nl[j][f]==t[f] for f in F)]
            pick = exact[0] if exact else (cands[0] if cands else None)
            if pick is None: amb.append((key,t,[(n['line'],n['Description'],n['Status']) for n in nl])); continue
            used.add(pick); pairs.append((t,nl[pick]))
        if len(tl)!=len(nl): amb.append(('count',key,len(tl),len(nl),[(n['line'],n['Description'],n['Status'],n['Qty']) for n in nl]))
    for t,n in pairs:
        diffs={f:(t[f],n[f]) for f in F if t[f]!=n[f]}
        if diffs: upd.append((t,n,diffs))
        else: same+=1
print('same',same,'changed',len(upd),'gone',len(gone),'amb',len(amb))
for a in amb: print('AMB',a)
cc=collections.Counter()
for t,n,d in upd:
    cc[tuple(sorted(d))]+=1
print(cc)
for t,n,d in upd: print(t['row'],t['Branch'],t['Model'],t['Order'],n['line'],d, 'ship',n['ship'],'dq',n['dq'])
print('=====SUMMARY')
print('status transitions', collections.Counter((t['Status'],n['Status']) for t,n,d in upd if 'Status' in d))
print('fields changed', collections.Counter(f for t,n,d in upd for f in d))
print('by branch changed', collections.Counter(t['Branch'] for t,n,d in upd))
print('by branch same', )
for key in [('1001394481','L9467'),('1000856598','L2248'),('1000757740','L8308'),('1000757742','L8308'),('1000745240','LA526')]:
    print(key, 'TAB', [(t['row'],t['Branch'],t['Description'],t['Qty'],t['Status'],t['Est']) for t in tg.get(key,[])])
    print(key, 'NEW', [(n['row'],n['line'],n['Branch'],n['Description'],n['Qty'],n['Status'],n['Est']) for n in ng.get(key,[])])
# duplicate groups in new
for key,nl in ng.items():
    if len(nl)>1 or len(tg.get(key,[]))>1:
        print('GRP',key,'TAB',[(t['row'],t['Qty'],t['Status']) for t in tg.get(key,[])],'NEW',[(n['line'],n['Qty'],n['Status']) for n in nl])
