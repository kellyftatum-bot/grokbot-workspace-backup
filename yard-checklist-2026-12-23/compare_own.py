import json, re, csv, collections
BASE='/workspace/yard-checklist-2026-12-23/'
def norm(s): return re.sub(r'[^A-Z0-9]','',str(s or '').upper())
own={o['row']:o for o in json.load(open(BASE+'own_located.json'))}
items=json.load(open(BASE+'match_final.json'))
sold=[r+['']*40 for r in csv.reader(open(BASE+'snap2/Sold_Sheet.csv'))]
def fstore(loc):
    l=(loc or '').lower()
    if 'springville' in l: return 'Springville'
    if 'george' in l: return 'St. George'
    if 'sandy' in l: return 'Sandy'
    return ''
def money(v):
    v=float(v)
    return '$0.00' if v==0 else '(${:,.2f})'.format(abs(v))
matched=collections.defaultdict(list)
possible_rows=set()
for it in items:
    if it['match']=='Matched' and it['kind']!='Look-for':
        for r in it['own_rows']: matched[r].append(it)
    if it['match']=='Possible match': possible_rows.update(it['own_rows'])
lookfor_rows={}
for it in items:
    if it['kind']=='Look-for' and it['match']=='Matched':
        for r in it['own_rows']: lookfor_rows[r]=it

# A. sheet Owned vs file
disagree=[]
for it in items:
    if it['kind']=='Look-for': continue
    so=it['sheet_owned'].upper()
    if it['match']!='Matched':
        if so=='Y': disagree.append((it,'Sheet says Owned Y, but the item is not in the ownership file'))
        continue
    if so=='Y' and it['owned']=='N': disagree.append((it,'Sheet says Owned Y, but the file shows a balance owed'))
    if so=='N' and it['owned']=='Y': disagree.append((it,'Sheet says Owned N, but the file shows $0.00 (paid off)'))
blank_paid=[it for it in items if it['kind']!='Look-for' and it['match']=='Matched' and not it['sheet_owned'] and it['owned']=='Y']
blank_owed=[it for it in items if it['kind']!='Look-for' and it['match']=='Matched' and not it['sheet_owned'] and it['owned']=='N']

# B. checklist items not in file
notin_file=[it for it in items if it['match']!='Matched']

# C. ownership items not on store tabs
notin_store=[o for o in own.values() if not o['store_hits'] and o['row'] not in matched]
def is_rental(o):
    txt=o['stock']+' '+o['serial']
    if re.search(r'rental|retnal',txt,re.I): return True
    for t,i in o['sold_hits']:
        txt=' | '.join(sold[i-1])
        if re.search(r'rental (fleet|unit|bucket)|dealer rental|converted to rental|added to rental',txt,re.I): return True
    return False
rentals=[o for o in notin_store if is_rental(o)]
rest=[o for o in notin_store if not is_rental(o)]
sold_only=[o for o in rest if o['sold_hits']]
nowhere=[o for o in rest if not o['sold_hits']]

# D. store mismatches
mism=[]
for it in items:
    if it['match']!='Matched' or it['kind']=='Look-for': continue
    fs=fstore(it['own_loc'])
    if fs!=it['store']:
        mism.append((it,fs))

out=[]
def add(section, **kw):
    row=dict(section=section)
    row.update(kw)
    out.append(row)
for it in items:
    o=own[it['own_rows'][0]] if it['own_rows'] else None
    add('Checklist item', store=it['store'], tab=it['tab'], sheet_row=it['row'], model=it['model'], serial=it['serial'], sheet_status=it['status'], sheet_owned=it['sheet_owned'], match=it['match'], owned_from_file=it['owned'], balance_owed=it['balance'], file_location=it['own_loc'], ownership_row='; '.join(str(x) for x in it['own_rows']), note=it['note'])
for it,why in disagree:
    add('A. Sheet Owned disagrees with file', store=it['store'], tab=it['tab'], sheet_row=it['row'], model=it['model'], serial=it['serial'], sheet_owned=it['sheet_owned'], match=it['match'], owned_from_file=it['owned'], balance_owed=it['balance'], note=why)
for it in blank_paid:
    add('A2. Sheet Owned blank, file paid off ($0.00)', store=it['store'], tab=it['tab'], sheet_row=it['row'], model=it['model'], serial=it['serial'], sheet_owned='', match=it['match'], owned_from_file='Y', balance_owed=it['balance'], ownership_row=it['own_rows'][0])
for o in rest:
    where='Sold Sheet only' if o['sold_hits'] else 'Not on any store tab or Sold Sheet'
    note=''
    if o['row'] in lookfor_rows: note='On the Sandy look-for list (KubotaLink unit not found on the sheet)'
    if o['row'] in possible_rows: note=(note+'; ' if note else '')+'Possible match to a checklist item'
    if norm(o['serial'])=='TBD': note=(note+'; ' if note else '')+'Serial is TBD in the ownership file'
    soldrows='; '.join(str(i) for t,i in o['sold_hits'])
    soldinfo=''
    if o['sold_hits']:
        rr=o['sold_hits'][0][1]
        soldinfo=' | '.join(c.strip()[:40] for c in sold[rr-1] if c.strip() and c.strip() not in ('TRUE','FALSE'))[:160]
    add('C. In ownership file, not on any store tab', store=fstore(o['loc']), model=o['model'], serial=o['serial'] or o['stock'], balance_owed=money(o['liab']), file_location=o['loc'], ownership_row=o['row'], note=(where + (' - Sold Sheet row ' + soldrows + ': ' + soldinfo if soldrows else '') + (' - ' + note if note else '')))
for o in rentals:
    add('C2. Rental left out of section C', store=fstore(o['loc']), model=o['model'], serial=o['serial'], balance_owed=money(o['liab']), file_location=o['loc'], ownership_row=o['row'], note='Rental' + (' - Sold Sheet row ' + '; '.join(str(i) for t,i in o['sold_hits']) if o['sold_hits'] else ''))
for it,fs in mism:
    add('D. Store mismatch', store=it['store'], tab=it['tab'], sheet_row=it['row'], model=it['model'], serial=it['serial'], balance_owed=it['balance'], file_location=it['own_loc'], ownership_row=it['own_rows'][0], note='On the %s tab, ownership file says %s' % (it['store'], fs))
cols=['section','store','tab','sheet_row','model','serial','sheet_status','sheet_owned','match','owned_from_file','balance_owed','file_location','ownership_row','note']
with open(BASE+'ownership_compare.csv','w',newline='') as f:
    w=csv.DictWriter(f,fieldnames=cols)
    w.writeheader()
    for r in out: w.writerow({c:r.get(c,'') for c in cols})
summary=dict(disagree=[(it['tab'],it['row'],it['model'],it['serial'],why) for it,why in disagree], blank_paid=len(blank_paid), blank_owed=len(blank_owed),
  blank_paid_by=collections.Counter(it['store']+' '+it['kind'] for it in blank_paid),
  notin_store=len(notin_store), rentals=[(o['row'],o['serial'],o['model']) for o in rentals], sold_only=len(sold_only), nowhere=len(nowhere), mism=len(mism))
print(json.dumps(summary,indent=1,default=str))
json.dump(dict(rest=[o['row'] for o in rest], sold_only=[o['row'] for o in sold_only], nowhere=[o['row'] for o in nowhere], rentals=[o['row'] for o in rentals]), open(BASE+'sections.json','w'))