import sys,csv,re,json,datetime
sys.path.insert(0,'/workspace/kubota-orders')
import openpyxl
from load import load,fd
from collections import Counter,defaultdict
STORE={'57205':'Sandy','57210':'Springville','57215':'St. George'}
KUB='/workspace/inventory/on_order/kubota_on_order_2026-12-08.xlsx'
LP='/workspace/inventory/on_order/landpride_on_order_2026-12-08.csv'
WB='/workspace/inventory/on_order/werkbrau_on_order_2026-12-08.xlsx'
UNK='Store not shown on vendor file'
INCL_K={'Order Received','Pending Shipment','Credit Review'}
rows=[];excl=[]
def d(v):
    if isinstance(v,datetime.datetime): return v.strftime('%Y-%m-%d')
    return v or ''
# Kubota
_,k=load(KUB)
k=[r for r in k if not str(r.get('Order#')).startswith('Applied')]
def ktype(r):
    desc=str(r.get('Product Description') or ''); cat=desc.split('- ')[0].strip().upper() if '- ' in desc else desc.upper()
    if str(r.get('Model')).startswith('DCU6770'): return 'Other'
    return {'CONSTRUCTION':'Machine','COMPACT UTILITY':'Machine','UTILITY VEHICLE':'Machine','AG EQUIPMENT':'Machine','IMPLEMENT':'Implement','ATTACHMENT':'Attachment','TIRE':'Tire'}.get(cat,'Other')
for r in k:
    store=STORE.get(str(r['Ship to Dealer#']))
    st=r['Order Status']
    if st not in INCL_K:
        excl.append(('Kubota',store,st,r.get('Order Qty') or 0)); continue
    desc=str(r.get('Product Description') or ''); 
    desc=desc.split('- ',1)[1].strip() if '- ' in desc else desc
    est=r.get('Est Delivery Date') or r.get('Mat Available- Line') or r.get('Mat Available- Group')
    rows.append(dict(Branch=store,Vendor='Kubota',Type=ktype(r),Model=str(r['Model']).strip(),Description=desc,Qty=r.get('Order Qty') or 0,Order=str(r['Order#']).strip(),PO=str(r.get('Dealer PO#') or '').strip(),Status=st,OrderDate=d(r.get('Create Date')),Est=d(est),Notes='',_src=f"Kubota row {r['_row']}"))
# Land Pride
SHIP=[(r"\bSANDY\b|9330\s+S(OUTH)?\.?\s+300\s+W","Sandy"),(r"\bSPRINGVILLE\b|215\s+S(OUTH)?\.?\s+2200\s+W","Springville"),(r"\bWASHINGTON\b|\bST\.?\s*GEORGE\b|1260\s+W(EST)?\.?\s+RED\s+HILLS","St. George")]
def loc(*t):
    s=' '.join(t).upper()
    for rx,l in SHIP:
        if re.search(rx,s): return l
LPSTAT={'PLN':'Planned (PLN)','ONH':'On hand at vendor (ONH)','RLS':'Released (RLS)'}
with open(LP,newline='',encoding='utf-8-sig') as fh:
    for i,r in enumerate(csv.DictReader(fh),2):
        g=lambda k:(r.get(k) or '').strip()
        store=loc(g('CITY'),g('SHIP_TO'))
        stt=g('STATUS')
        if stt=='INVOICED' or re.search('cancel',stt,re.I):
            excl.append(('Land Pride',store,'Cancelled' if stt!='INVOICED' else 'Invoiced',int(float(g('QUANTITY_ORDERED') or 1)))); continue
        m=g('MODEL')
        rows.append(dict(Branch=store,Vendor='Land Pride',Type='Attachment',Model=m,Description='Land Pride %s'%m+(' (config %s)'%g('CONFIG') if g('CONFIG') else ''),Qty=int(float(g('QUANTITY_ORDERED') or 1)),Order=g('ORDER_NUMBER'),PO=g('PO'),Status=LPSTAT.get(stt,stt),OrderDate=g('ENTERED_DATE'),Est=g('PEG_DATE'),Notes='',_src=f'LP row {i}'))
# Werk Brau (2026-12-08 file: no Status / ship-to columns; store taken from the 11-09 file's ship-to when the same order + part is on it)
OLDWB='/workspace/inventory/on_order/archive/werkbrau_on_order_2026-11-09.xlsx'
ow=openpyxl.load_workbook(OLDWB,data_only=True,read_only=True)['Data']; oi=ow.iter_rows(values_only=True); oh=next(oi)
OLDSTORE={}
for row in oi:
    x=dict(zip(oh,row))
    if x.get('Part_No'): OLDSTORE[(str(x['Document_No']).strip(),str(x['Part_No']).strip())]=loc(str(x.get('Ship_to_City') or ''),str(x.get('Ship_to_Address') or ''))
wb=openpyxl.load_workbook(WB,data_only=True,read_only=True); ws=wb['Data']
it=ws.iter_rows(values_only=True); h=next(it)
for i,row in enumerate(it,2):
    x=dict(zip(h,row))
    if not x.get('Part_No'): continue
    key=(str(x['Document_No']).strip(),str(x['Part_No']).strip())
    store='Sandy'   # Kelly 2026-12-08: Werk Brau always ships to Sandy
    q=x.get('Outstanding_Qty')
    if not q:
        excl.append(('Werk Brau',store,'zero outstanding',0)); continue
    rows.append(dict(Branch=store,Vendor='Werk Brau',Type='Attachment',Model=str(x['Part_No']).strip(),Description='Werk-Brau %s'%str(x.get('Part_Description') or '').strip(),Qty=q,Order=str(x['Document_No']).strip(),PO=str(x.get('External_Document_No') or '').strip(),Status='Open',OrderDate=d(x.get('Order_Date')),Est=d(x.get('Requested_Delivery_Date')),Notes='',_src=f'WB row {i}',_storesrc='11-09 file ship-to' if key in OLDSTORE else 'none'))
TY=['Machine','Implement','Attachment','Tire','Other']; ST=['Sandy','Springville','St. George',UNK]; VN=['Kubota','Land Pride','Werk Brau']
rows.sort(key=lambda r:(ST.index(r['Branch']),VN.index(r['Vendor']),TY.index(r['Type']),r['Model'].upper(),r['Order'],r['_src']))
json.dump(dict(rows=rows,excl=excl),open('rows.json','w'))
if __name__=='__main__':
    print('included',len(rows),'qty',sum(r['Qty'] for r in rows))
    print('branch None',[r for r in rows if not r['Branch']][:3])
    c=Counter((r['Branch'],r['Vendor']) for r in rows); 
    for b in ST: print(b,{v:c[(b,v)] for v in VN},'total',sum(c[(b,v)] for v in VN))
    print([ (r['Order'],r['Model'],r['Branch'],r['Qty'],r['Est']) for r in rows if r['Vendor']=='Werk Brau'])
    print('by type',Counter(r['Type'] for r in rows))
    print('by status',Counter((r['Vendor'],r['Status']) for r in rows))
    print('Est blank',Counter(r['Vendor'] for r in rows if not r['Est']))
    print('excluded lines',Counter((v,s) for v,b,s,q in excl)); print('excl by store',Counter((v,b,s) for v,b,s,q in excl))
    print('excl qty',sum(q for *_,q in excl))
    print('dcu other',sum(1 for r in rows if r['Type']=='Other'),Counter(r['Model'] for r in rows if r['Type']=='Other'))
