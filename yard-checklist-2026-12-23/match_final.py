import csv, collections, re, json
BASE='/workspace/yard-checklist-2026-12-23/'
def norm(s): return re.sub(r'[^A-Z0-9]','',str(s or '').upper())
own=json.load(open(BASE+'own.json'))
items=json.load(open(BASE+'match_stage1.json'))
def load(f): return [r+['']*32 for r in csv.reader(open(BASE+'snap2/'+f))]
sheet_owned={}
for store,f in [('Sandy','Sandy_Equipment'),('Springville','Springville_Equipment'),('St. George','St__George_Equipment')]:
    for i,r in enumerate(load(f+'.csv')[1:],2): sheet_owned[(store+' Equipment',i)]=r[3].strip()
for store,f in [('Sandy','Sandy_Loose_Attachments'),('Springville','Springville_Loose_Attachments'),('St. George','St__George_Loose_Attachments')]:
    for i,r in enumerate(load(f+'.csv')[1:],2): sheet_owned[(store+' Loose Attachments',i)]=r[4].strip()
for i,r in enumerate(load('Used_Equipment.csv')[1:],2): sheet_owned[('Used Equipment',i)]=r[2].strip()
POSSIBLE_EQ={('Sandy Equipment',9),('Springville Equipment',21)}
POSSIBLE_LS={('Springville Loose Attachments',31),('Springville Loose Attachments',130),('Springville Loose Attachments',131),('Springville Loose Attachments',132),('Springville Loose Attachments',133),('St. George Loose Attachments',122),('St. George Loose Attachments',128)}
def liab_info(o):
    v=o['liab']
    if v is None or v=='': return '', ''
    v=float(v)
    if v==0: return 'Y','$0.00'
    return 'N','(${:,.2f})'.format(abs(v))
for it in items:
    key=(it['tab'],it['row'])
    it['sheet_owned']=sheet_owned.get(key,'') if it['kind']!='Look-for' else ''
    cands=it['cands']
    it['match']='No match'; it['own_rows']=[]; it['owned']=''; it['balance']=''; it['own_loc']=''; it['note']=''
    if it['how']=='exact' and cands:
        if len(cands)>1:
            same=[k for k in cands if norm(own[k]['model'])==norm(it['model'])]
            if len(same)==1:
                cands=same; it['note']='Serial appears twice in the ownership file; used the row with the same model.'
            else:
                it['match']='Possible match'
        it['own_rows']=[own[k]['row'] for k in cands]
        if it['match']!='Possible match': it['match']='Matched'
    elif cands and it['how'].startswith('suffix') and not it['how'].endswith('nomodel'):
        if key in POSSIBLE_EQ or key in POSSIBLE_LS or len(cands)>1:
            it['match']='Possible match'
        else:
            it['match']='Matched'; it['note']='Matched on the serial without its model prefix.'
        it['own_rows']=[own[k]['row'] for k in cands]
    if it['match']=='Matched':
        o=[x for x in own if x['row']==it['own_rows'][0]][0]
        it['owned'],it['balance']=liab_info(o)
        it['own_loc']=o['loc']
        it['liab']=o['liab']
    elif it['match']=='Possible match':
        it['note']='Possible match: '+'; '.join('ownership row %s %s (%s)' % (own[k]['row'],own[k]['serial'],own[k]['model']) for k in cands)
json.dump(items,open(BASE+'match_final.json','w'),indent=1)
c=collections.Counter((it['store'],it['kind'],it['match']) for it in items)
for k,v in sorted(c.items()): print(k,v)
print(collections.Counter((it['kind'],it['match']) for it in items))
print('owned', collections.Counter((it['store'],it['owned']) for it in items if it['match']=='Matched'))
for it in items:
    if it['match']=='Possible match' or it['note']: print(it['tab'],it['row'],it['model'],it['serial'],it['match'],it['note'])