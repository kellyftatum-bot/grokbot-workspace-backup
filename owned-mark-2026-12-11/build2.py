import json,re,csv
exec(open('decide.py').read().split("items=list")[0].replace("BASELINE_live_before_mark_2026-12-11.xlsx","after_insert.xlsx").replace("r[4]),qty=numfix(r[5]),branch=numfix(r[6]),loc=numfix(r[7]),fits=numfix(r[8]),cust=numfix(r[13]),notes=numfix(r[14]),rtype=numfix(r[16]),statgrp=numfix(r[11])","r[5]),qty=numfix(r[6]),branch=numfix(r[7]),loc=numfix(r[8]),fits=numfix(r[9]),cust=numfix(r[14]),notes=numfix(r[15]),rtype=numfix(r[17]),statgrp=numfix(r[12])"))
# sanity: after-insert layout
assert L['Sandy Loose Attachments'][3]['part']=='ST01-2'
SID={'Sandy Loose Attachments':1681200671,'Springville Loose Attachments':507786772,'St. George Loose Attachments':1492498688}
ROWS={'Sandy Loose Attachments':1003,'Springville Loose Attachments':960,'St. George Loose Attachments':981}
items={int(r['pdf_item']):r for r in csv.DictReader(open('item_table.csv'))}
cands=json.load(open('loose_cands.json'))
SRC='RIMSS Paid Inventory report 2026-12-11'
def pst(s): return s.replace('St George','St. George')
def soldrows(it):
    rs=sorted(set(int(x) for x in re.findall(r'Sold Sheet row (\d+)',it['sheet_locations'])))
    return rs
plan=[]  # dict(tab,row,y(bool),note)
for o in cands:
    n=int(o['pdf_item']); it=items[n]
    assert len(o['hits'])==1
    t,i,how=o['hits'][0]; r=L[t][i]
    why=[]
    pdfst=pst(it['pdf_store'])
    if how!='serial':
        if it['pdf_serial'] in ('85219',) or n==35:
            why.append("sheet line has no serial, so it was matched by part number only")
        else:
            why.append(f"sheet serial reads '{r['serial']}' (PDF serial {it['pdf_serial']})")
    if r['part'] and N(r['part'])!=N(it['pdf_model']):
        if r['part']=='Erskine': why.append(f"sheet Part Number reads 'Erskine' (brand) instead of PDF model {it['pdf_model']}; serial and store match")
        else: why.append(f"sheet part is '{r['part']}' (PDF model {it['pdf_model']})")
    if store_of[t]!=pdfst: why.append(f"PDF lists {pdfst} but this row is on the {store_of[t]} tab" + (f" (Customer column: '{r['cust']}')" if r['cust'] else ''))
    if r['status']=='Sold': why.append("sheet Status is Sold")
    elif r['status'].startswith('Unclear'): why.append(f"sheet Status is '{r['status']}'")
    elif r['rtype']=='Part' and r['status']=='' : why.append("sheet Status is blank and Row Type is Part")
    if it['pdf_sales_status']!='AFS': why.append(f"PDF shows {it['pdf_sales_status']}; sheet shows {r['status'] or 'On Hand'}")
    sr=soldrows(it) if 'SOLD' in o['category'] else []
    if sr: why.append("also listed on the Sold Sheet (row "+', '.join(map(str,sr[:3]))+(' and more' if len(sr)>3 else '')+")")
    if r['cust'] and not any('Customer column' in w for w in why) and re.search(r'trans',r['cust'],re.I):
        why.append(f"Customer column says '{r['cust']}'")
    if r['rtype']=='Part' and r['status']=='Sold' : pass
    plan.append(dict(kind='loose',tab=t,row=i,n=n,y=not why,
        note=None if not why else f"{SRC}, item #{n}: {pdfst}, {it['pdf_sales_status']}, model {it['pdf_model']}, serial {it['pdf_serial']}. Difference: "+'; '.join(why)+". Owned left blank for review."))
# equipment
E={'Sandy':(1548844889,'Sandy Equipment'),'St':(1610182319,'St. George Equipment')}
def eq(n,sid,row,y,diff=None):
    it=items[n]
    plan.append(dict(kind='equip',sid=sid,row=row,n=n,y=y,note=None if y else f"{SRC}, item #{n}: {pst(it['pdf_store'])}, {it['pdf_sales_status']}, model {it['pdf_model']}, serial {it['pdf_serial']}. Difference: {diff}. Owned left blank for review."))
S=1548844889; G=1610182319
for n,row in ((5,88),(6,266),(10,279),(14,191),(16,137),(19,212)): eq(n,S,row,True)
eq(4,S,251,False,"sheet model reads L6060HSTC-1 (PDF L6060HSTC)")
eq(15,S,237,False,"PDF shows Sales Order; sheet status is On Hand")
eq(11,G,137,False,"sheet serial is the short form 29328; sheet model L3902HST-1; unit is on the St. George tab (PDF lists Sandy); sheet status is Pending - Waiting on Attachments")
eq(280,G,98,False,"unit is on the St. George tab (PDF lists Sandy)")
eq(17,S,138,False,"sheet model reads RTV-XG850RLA23 (PDF RTVXG850RLA24); same serial is also on the Sold Sheet (row 1941)")
eq(22,S,288,False,"sheet model reads Z452KWI-60 (PDF Z452KWTI-60); same serial is also on the Sold Sheet (row 6, listed as 11219)")
# used
U=1604219384
def used(n,row,y,diff=None):
    it=items[n]
    plan.append(dict(kind='used',sid=U,row=row,n=n,y=y,note=None if y else f"{SRC}, item #{n}: {pst(it['pdf_store'])}, {it['pdf_sales_status']}, model {it['pdf_model']}, serial {it['pdf_serial']}. Difference: {diff}. Owned left blank for review."))
used(8,4,True)
used(7,3,False,"sheet serial is 70184 (last 5 characters of the PDF serial only) and this tab shows no store (PDF lists Springville)")
used(12,5,False,"sheet serial is C7810 (last 5 characters of the PDF serial only) and this tab shows no store (PDF lists Sandy)")
json.dump(plan,open('plan.json','w'),indent=1)
import collections
c=collections.Counter((p['kind'],p.get('tab',p.get('sid')),p['y']) for p in plan); print(c)
