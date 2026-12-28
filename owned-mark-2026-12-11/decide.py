import csv,re,json,openpyxl,warnings
warnings.filterwarnings('ignore')
wb=openpyxl.load_workbook('BASELINE_live_before_mark_2026-12-11.xlsx',data_only=True)
N=lambda s:re.sub(r'[^A-Z0-9]','',str(s if s is not None else '').upper())
def numfix(v):
    if isinstance(v,float) and v==int(v): return str(int(v))
    return '' if v is None else str(v)
loose_tabs=['Sandy Loose Attachments','Springville Loose Attachments','St. George Loose Attachments']
store_of={'Sandy Loose Attachments':'Sandy','Springville Loose Attachments':'Springville','St. George Loose Attachments':'St. George'}
L={}
for t in loose_tabs:
    ws=wb[t]; rows={}
    for i,r in enumerate(ws.iter_rows(values_only=True),start=1):
        if i==1: continue
        rows[i]=dict(status=numfix(r[1]),part=numfix(r[2]),desc=numfix(r[3]),serial=numfix(r[4]),qty=numfix(r[5]),branch=numfix(r[6]),loc=numfix(r[7]),fits=numfix(r[8]),cust=numfix(r[13]),notes=numfix(r[14]),rtype=numfix(r[16]),statgrp=numfix(r[11]))
    L[t]=rows
items=list(csv.DictReader(open('item_table.csv')))
out=[]
for it in items:
    cat=it['category']
    if not (cat in ('LOOSE','LOOSE +SOLD','EQ_ATTACH+LOOSE')): continue
    ps=N(it['pdf_serial']); pm=N(it['pdf_model'])
    hits=[]
    for t in loose_tabs:
        for i,r in L[t].items():
            if ps and N(r['serial'])==ps: hits.append((t,i,'serial'))
    if not hits:
        for m in re.finditer(r"(Sandy|Springville|St\. George) Loose Attachments row (\d+)",it['sheet_locations']):
            t=m.group(1)+' Loose Attachments'; i=int(m.group(2))
            hits.append((t,i,'rowref'))
    it['hits']=hits
    out.append(it)
json.dump([{k:v for k,v in o.items()} for o in out],open('loose_cands.json','w'))
# sheet row use counts
from collections import Counter
use=Counter((t,i) for o in out for t,i,_ in o['hits'])
for o in out:
    flags=[]
    hs=o['hits']
    if len(hs)!=1: flags.append(f'{len(hs)} hits')
    desc=[]
    for t,i,how in hs:
        r=L[t][i]
        f=[]
        if how!='serial': f.append('NOSERIAL')
        if N(r['part'])!=N(o['pdf_model']): f.append(f"PART({r['part']})")
        if store_of[t]!=o['pdf_store'].replace('St George','St. George'): f.append('STORE')
        if r['status'] not in ('','On Hand'): f.append(f"STATUS({r['status']})")
        if o['pdf_sales_status']!='AFS': f.append('SALESORDER')
        if use[(t,i)]>1: f.append('SHAREDROW')
        if r['qty'] not in ('','1','1.0','0'): f.append('QTY'+r['qty'])
        if r['rtype'] not in ('Unit','Single-Line Item','Part'): f.append('RT:'+r['rtype'])
        if 'SOLD' in o['category']: f.append('ALSO_ON_SOLD_SHEET')
        desc.append(f"{t.split()[0]}{'' if t[0]!='S' else ''}:{t[:5]} r{i} [{r['status']}|{r['part']}|{r['serial']}|q{r['qty']}|{r['rtype']}] "+','.join(f))
    print(o['pdf_item'],o['pdf_store'],o['pdf_model'],o['pdf_serial'],'||',' ;; '.join(desc),'##',','.join(flags))
