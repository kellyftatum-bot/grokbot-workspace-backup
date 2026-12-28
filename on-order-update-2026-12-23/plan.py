import openpyxl,csv,collections,sys,datetime,re,json
sys.path.insert(0,'/workspace/kubota-orders')
from load import load
def dd(v):
    if isinstance(v,datetime.datetime): return v.strftime('%Y-%m-%d')
    return '' if v is None else str(v).strip()
def qn(v):
    try: return str(int(float(v)))
    except: return '' if v is None else str(v)
STORE={'57205':'Sandy','57210':'Springville','57215':'St. George'}
INCL_K={'Order Received','Pending Shipment','Credit Review','Production Started'}  # Production Started: existing-status update only
TY=['Machine','Implement','Attachment','Tire','Other']; VN=['Kubota','Land Pride','Werk Brau']; ST=['Sandy','Springville','St. George']
def ktype(r):
    desc=str(r.get('Product Description') or ''); cat=desc.split('- ')[0].strip().upper() if '- ' in desc else desc.upper()
    if str(r.get('Model')).startswith('DCU6770'): return 'Other'
    return {'CONSTRUCTION':'Machine','COMPACT UTILITY':'Machine','UTILITY VEHICLE':'Machine','AG EQUIPMENT':'Machine','IMPLEMENT':'Implement','ATTACHMENT':'Attachment','TIRE':'Tire'}.get(cat,'Other')
h,k=load('input.xlsx')
k=[r for r in k if not str(r.get('Order#')).startswith('Applied')]
N=[]
for r in k:
    desc=str(r.get('Product Description') or ''); desc=desc.split('- ',1)[1].strip() if '- ' in desc else desc
    est=r.get('Est Delivery Date') or r.get('Mat Available- Line') or r.get('Mat Available- Group')
    N.append(dict(Branch=STORE.get(str(r['Ship to Dealer#'])),Vendor='Kubota',Type=ktype(r),Model=str(r['Model']).strip(),Description=desc,Qty=qn(r.get('Order Qty') or 0),Order=str(r['Order#']).strip(),PO=str(r.get('Dealer PO#') or '').strip(),Status=r['Order Status'],OrderDate=dd(r.get('Create Date')),Est=dd(est),line=str(r['Order Line #']),src=r['_row'],ship=dd(r.get('Shipment Date')),dq=dd(r.get('Delivery Qty'))))
SHIP=[(r"\bSANDY\b|9330\s+S(OUTH)?\.?\s+300\s+W","Sandy"),(r"\bSPRINGVILLE\b|215\s+S(OUTH)?\.?\s+2200\s+W","Springville"),(r"\bWASHINGTON\b|\bST\.?\s*GEORGE\b|1260\s+W(EST)?\.?\s+RED\s+HILLS","St. George")]
def loc(*t):
    s=' '.join(t).upper()
    for rx,l in SHIP:
        if re.search(rx,s): return l
LPSTAT={'PLN':'Planned (PLN)','ONH':'On hand at vendor (ONH)','RLS':'Released (RLS)'}
LP=[]
with open('input.csv',newline='',encoding='utf-8-sig') as fh:
    for i,r in enumerate(csv.DictReader(fh),2):
        g=lambda kk:(r.get(kk) or '').strip()
        stt=g('STATUS')
        m=g('MODEL')
        LP.append(dict(Branch=loc(g('CITY'),g('SHIP_TO')),Vendor='Land Pride',Type='Attachment',Model=m,Description='Land Pride %s'%m+(' (config %s)'%g('CONFIG') if g('CONFIG') else ''),Qty=qn(g('QUANTITY_ORDERED') or 1),Order=g('ORDER_NUMBER'),PO=g('PO'),Status=LPSTAT.get(stt,stt),OrderDate=g('ENTERED_DATE'),Est=g('PEG_DATE'),line=g('ITEM'),src=i,excluded=(stt=='INVOICED' or bool(re.search('cancel',stt,re.I)))))
wb=openpyxl.load_workbook('live_before.xlsx')
ws=wb['On Order']
T=[]
for i,row in enumerate(ws.iter_rows(values_only=True),1):
    if i<3 or not row[1]: continue
    T.append(dict(row=i,Branch=dd(row[0]),Vendor=row[1],Type=dd(row[2]),Model=dd(row[3]),Description=dd(row[4]),Qty=qn(row[5]),Order=dd(row[6]),PO=dd(row[7]),Status=dd(row[8]),OrderDate=dd(row[9]),Est=dd(row[10]),Notes=dd(row[11])))
F=['Branch','Type','Description','Qty','PO','Status','OrderDate','Est']
COLS={'Branch':'A','Type':'C','Model':'D','Description':'E','Qty':'F','Order':'G','PO':'H','Status':'I','OrderDate':'J','Est':'K'}
updates=[]; adds=[]; gone=[]; log=[]
for vendor,src in (('Kubota',N),('Land Pride',LP)):
    tg=collections.defaultdict(list); ng=collections.defaultdict(list)
    for t in T:
        if t['Vendor']==vendor: tg[(t['Order'],t['Model'])].append(t)
    for n in src: ng[(n['Order'],n['Model'])].append(n)
    for key,tl in tg.items():
        nl=ng.get(key,[])
        if not nl:
            gone+=tl; continue
        used=set()
        for t in tl:
            cands=[j for j,n in enumerate(nl) if j not in used]
            def score(j):
                n=nl[j]
                return (sum(n[f]==t[f] for f in F), n['Qty']==t['Qty'], n['Status']!='Cancelled')
            j=max(cands,key=score); used.add(j); n=nl[j]
            diffs={f:(t[f],n[f]) for f in F if t[f]!=n[f]}
            if diffs: updates.append((t,n,diffs))
            else: log.append(dict(action='unchanged',vendor=vendor,branch=t['Branch'],row_before=t['row'],order=t['Order'],model=t['Model'],qty=t['Qty'],status_before=t['Status'],status_after=n['Status'],detail=''))
        if len(nl)>len(tl):
            for j,n in enumerate(nl):
                if j not in used and n['Status'] in INCL_K and not n.get('excluded'): adds.append(n)
    for key,nl in ng.items():
        if key in tg: continue
        for n in nl:
            if vendor=='Kubota' and n['Status'] not in {'Order Received','Pending Shipment','Credit Review'}:
                continue
            if n.get('excluded'): continue
            adds.append(n)
json.dump(dict(updates=[(t,n,d) for t,n,d in updates],adds=adds,gone=gone,log=log),open('plan.json','w'),indent=1,default=str)
print('updates',len(updates),collections.Counter((t['Vendor'],t['Branch']) for t,n,d in updates))
print('adds',len(adds),collections.Counter((n['Vendor'],n['Branch'],n['Status']) for n in adds))
print('gone',len(gone),[(t['row'],t['Vendor'],t['Branch'],t['Model'],t['Order']) for t in gone])
print('unchanged',len(log),collections.Counter((l['vendor'],l['branch']) for l in log))
for t,n,d in updates:
    if t['row'] in (292,729,776,831,841) or t['Vendor']=='Land Pride': print(t['row'],t['Model'],t['Order'],d, 'newline',n['line'])
print('fields', collections.Counter(f for t,n,d in updates for f in d))
