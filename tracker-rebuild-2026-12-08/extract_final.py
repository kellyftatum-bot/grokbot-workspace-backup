import openpyxl, json, datetime as dt
from collections import Counter
wb=openpyxl.load_workbook('/workspace/tracker-rebuild-2026-12-08/BEC_wholegoods_inventory_2026-12-08.xlsx',data_only=True)
def sv(v):
    if isinstance(v,(dt.datetime,dt.date)): return v.strftime('%Y-%m-%d')
    if isinstance(v,float) and v.is_integer(): return str(int(v))
    return '' if v is None else str(v).strip()
eq=[]
for loc,name in [('Sandy','Sandy Equipment'),('Springville','Springville Equipment'),('St. George','St. George Equipment')]:
    ws=wb[name]; hdr=[c.value for c in ws[1]]; ix={h:i for i,h in enumerate(hdr) if h}
    for i,row in enumerate(ws.iter_rows(min_row=2,values_only=True),2):
        g=lambda h: sv(row[ix[h]]) if h in ix and ix[h]<len(row) else ''
        if g('Row Type')=='Model Group': continue
        if not any(g(h) for h in ['Machine Model','Serial Number','Status','Branch','Location','Intake Date','Out Date']):
            if g('Row Type'):
                eq.append(dict(loc=loc,tab=name,row=i,rowtype=g('Row Type'),model='',serial='',status='',blank=True))
            continue
        eq.append(dict(loc=loc,tab=name,row=i,rowtype=g('Row Type'),model=g('Machine Model'),serial=g('Serial Number'),status=g('Status'),branch=g('Branch'),spot=g('Location'),inv=g('Inventoried Date'),intake=g('Intake Date'),out=g('Out Date'),cust=g('Customer / Sales Order'),salesman=g('Salesman'),notes=g('Notes')))
at=[]
for loc,name in [('Sandy','Sandy Loose Attachments'),('Springville','Springville Loose Attachments'),('St. George','St. George Loose Attachments')]:
    ws=wb[name]; hdr=[c.value for c in ws[1]]; ix={h:i for i,h in enumerate(hdr) if h}
    for i,row in enumerate(ws.iter_rows(min_row=2,values_only=True),2):
        g=lambda h: sv(row[ix[h]]) if h in ix and ix[h]<len(row) else ''
        rt=g('Row Type')
        if rt in ('Fits Group','Part'): continue
        if not any(g(h) for h in ['Part Number','Description','Serial','Qty','Status']):
            continue
        at.append(dict(loc=loc,tab=name,row=i,rowtype=rt,part=g('Part Number'),desc=g('Description'),serial=g('Serial'),qty=g('Qty'),status=g('Status'),branch=g('Branch'),spot=g('Location'),inv=g('Inventoried Date'),cust=g('Customer / Sales Order'),notes=g('Notes')))
json.dump(dict(eq=eq,at=at),open('/workspace/tracker-rebuild-2026-12-08/sheet_items_final.json','w'),indent=0)
print('EQ',len(eq),Counter((e['loc'],e['rowtype']) for e in eq))
print('AT',len(at),Counter((e['loc'],e['rowtype']) for e in at))
