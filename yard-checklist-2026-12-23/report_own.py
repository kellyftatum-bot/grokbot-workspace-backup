import json, re, csv, collections, html
BASE='/workspace/yard-checklist-2026-12-23/'
E=html.escape
def norm(s): return re.sub(r'[^A-Z0-9]','',str(s or '').upper())
own={o['row']:o for o in json.load(open(BASE+'own_located.json'))}
items=json.load(open(BASE+'match_final.json'))
sec=json.load(open(BASE+'sections.json'))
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
def dol(v): return '${:,.2f}'.format(v)
STORES=['Sandy','Springville','St. George']

def table(headers, rows, cls=''):
    h='<table class="main '+cls+'"><thead><tr>'+''.join('<th>'+E(x)+'</th>' for x in headers)+'</tr></thead><tbody>'
    for r in rows:
        h+='<tr>'+''.join('<td>'+ (c if isinstance(c,str) and c.startswith('<') else E(str(c))) +'</td>' for c in r)+'</tr>'
    return h+'</tbody></table>'

# match counts
mc=collections.Counter((it['store'] if it['kind']!='Look-for' else 'Look-for', it['kind'], it['match']) for it in items)
match_rows=[]
for s,k in [('Sandy','Equipment'),('Sandy','Loose'),('Sandy','Used'),('Look-for','Look-for'),('Springville','Equipment'),('Springville','Loose'),('St. George','Equipment'),('St. George','Loose'),('St. George','Used')]:
    tot=sum(v for (a,b,c),v in mc.items() if a==s and b==k)
    label=('Sandy look-for list' if s=='Look-for' else s+' '+('Loose Attachments' if k=='Loose' else k))
    match_rows.append([label, tot, mc[(s,k,'Matched')], mc[(s,k,'Possible match')], mc[(s,k,'No match')]])
tot_all=[sum(r[i] for r in match_rows) for i in range(1,5)]
match_rows.append(['<b>Total</b>']+['<b>%d</b>'%x for x in tot_all])

# Owned results
oc=collections.Counter((it['store'], it['owned']) for it in items if it['match']=='Matched' and it['kind']!='Look-for')

# disagreements
dis=[it for it in items if it['kind']!='Look-for' and it['sheet_owned'].upper()=='Y' and it['match']!='Matched']
y_owed=[it for it in items if it['kind']!='Look-for' and it['sheet_owned'].upper()=='Y' and it['match']=='Matched' and it['owned']=='N']
blank_paid=[it for it in items if it['kind']!='Look-for' and it['match']=='Matched' and not it['sheet_owned'] and it['owned']=='Y']
n_sheet=[it for it in items if it['sheet_owned'].upper()=='N']
bp=collections.Counter((it['store'], it['kind']) for it in blank_paid)

# not in file
nif=[it for it in items if it['match']!='Matched']
def noser(it):
    s=it['serial']
    n=norm(s)
    return (not n) or '?' in s or len(n)<4 or n in ('NA','NOSN') or not re.search(r'\d',n)
nif_rows=[]
for s in STORES+['Look-for']:
    for k in ['Equipment','Loose','Used','Look-for']:
        grp=[it for it in nif if (it['store'] if it['kind']!='Look-for' else 'Look-for')==s and it['kind']==k]
        if not grp: continue
        nif_rows.append([('Sandy look-for list' if s=='Look-for' else s+' '+('Loose Attachments' if k=='Loose' else k)), len(grp), sum(1 for it in grp if it['match']=='Possible match'), sum(1 for it in grp if it['match']=='No match' and noser(it)), sum(1 for it in grp if it['match']=='No match' and not noser(it))])

# section C
rest=[own[r] for r in sec['rest']]
sold_only=[o for o in rest if o['sold_hits']]
nowhere=[o for o in rest if not o['sold_hits']]
lookfor_rows={r for it in items if it['kind']=='Look-for' and it['match']=='Matched' for r in it['own_rows']}
possible_rows={r for it in items if it['match']=='Possible match' for r in it['own_rows']}
def owed_sum(lst): return -sum(float(o['liab']) for o in lst if float(o['liab'])<0)

# mismatches
mism=[]
for it in items:
    if it['match']!='Matched' or it['kind']=='Look-for': continue
    fs=fstore(it['own_loc'])
    if fs!=it['store']: mism.append((it,fs))
mmc=collections.Counter((it['tab'], fs) for it,fs in mism)

# totals
file_tot={}
for s in STORES:
    lst=[o for o in own.values() if fstore(o['loc'])==s]
    file_tot[s]=(len(lst), sum(1 for o in lst if float(o['liab'])<0), owed_sum(lst), sum(1 for o in lst if float(o['liab'])==0))
tab_tot={}
for s in STORES:
    d={}
    for it in items:
        if it['store']==s and it['match']=='Matched' and it['kind']!='Look-for': d[it['own_rows'][0]]=float(it['liab'])
    tab_tot[s]=(len(d), sum(1 for v in d.values() if v<0), -sum(v for v in d.values() if v<0))
kind_tot={}
for s in STORES:
    for k in ['Equipment','Loose','Used']:
        d={}
        for it in items:
            if it['store']==s and it['kind']==k and it['match']=='Matched': d[it['own_rows'][0]]=float(it['liab'])
        kind_tot[(s,k)]=(len(d), -sum(v for v in d.values() if v<0))

P=[]
P.append('<h1>Ownership Comparison – 2026-12-23</h1>')
P.append('<p class="sub">Ownership file (1,327 items) compared with the BEC wholegoods inventory sheet and the 2026-12-23 store checklists. Owned = Y when Liability is $0.00 (paid off), N when Liability is in parentheses (still owed). Blank Liability would be treated as unknown; every row in the file has a Liability value.</p>')
P.append('<h2>Summary</h2>')
n_match=tot_all[1]; n_pos=tot_all[2]; n_no=tot_all[3]
summ=[
 ['Checklist lines matched to the ownership file', n_match],
 ['Possible matches (Owned left blank)', n_pos],
 ['Checklist lines not in the ownership file', n_no],
 ['Sheet says Owned Y, item not in the ownership file', len(dis)],
 ['Sheet says Owned Y, file shows a balance owed', len(y_owed)],
 ['Sheet Owned blank, file shows $0.00 (paid off)', len(blank_paid)],
 ['Ownership-file items not on any store tab (rentals left out: %d)' % len(sec['rentals']), len(rest)],
 ['– of those, on the Sold Sheet only', len(sold_only)],
 ['– of those, not on the Sold Sheet either', len(nowhere)],
 ['Store mismatches (file Company Location vs tab)', len(mism)],
]
P.append(table(['Result','Lines'], summ))
P.append('<p>Total owed in the ownership file: <b>%s</b>. By the file\'s Company Location: Sandy %s, Springville %s, St. George %s. By the store tab the item is on (matched checklist items only): Sandy %s, Springville %s, St. George %s.</p>' % (dol(sum(file_tot[s][2] for s in STORES)), dol(file_tot['Sandy'][2]), dol(file_tot['Springville'][2]), dol(file_tot['St. George'][2]), dol(tab_tot['Sandy'][2]), dol(tab_tot['Springville'][2]), dol(tab_tot['St. George'][2])))
P.append('<h3>Match results by checklist</h3>')
P.append(table(['Checklist','Lines','Matched','Possible match','Not in ownership file'], match_rows))

# totals section
P.append('<h2>Totals owed per store</h2>')
rows=[]
for s in STORES:
    a=file_tot[s]; b=tab_tot[s]
    rows.append([s, a[0], a[1], dol(a[2]), a[3], b[0], b[1], dol(b[2])])
rows.append(['<b>Total</b>', sum(file_tot[s][0] for s in STORES), sum(file_tot[s][1] for s in STORES), '<b>'+dol(sum(file_tot[s][2] for s in STORES))+'</b>', sum(file_tot[s][3] for s in STORES), sum(tab_tot[s][0] for s in STORES), sum(tab_tot[s][1] for s in STORES), '<b>'+dol(sum(tab_tot[s][2] for s in STORES))+'</b>'])
P.append('<table class="main"><thead><tr><th rowspan="2">Store</th><th colspan="4">By Company Location in the ownership file (all items)</th><th colspan="3">By store tab (matched checklist items)</th></tr><tr><th>Items</th><th>Items owed</th><th>Total owed</th><th>Paid off</th><th>Items</th><th>Items owed</th><th>Total owed</th></tr></thead><tbody>' + ''.join('<tr>'+''.join('<td>'+str(c)+'</td>' for c in r)+'</tr>' for r in rows) + '</tbody></table>')
kr=[]
for s in STORES:
    kr.append([s]+[('%d items, %s' % (kind_tot[(s,k)][0], dol(kind_tot[(s,k)][1]))) for k in ['Equipment','Loose','Used']])
P.append('<h3>Owed on matched checklist items, by section</h3>')
P.append(table(['Store','Equipment','Loose Attachments','Used Equipment'], kr))
lf=[it for it in items if it['kind']=='Look-for' and it['match']=='Matched']
P.append('<p>Each ownership-file item is counted once. The 5 look-for units found in the ownership file (KX018-4R1 48918, RTVX2C 27249, 27689, 27690 and U27-4R1 48260) are owed %s in total; they are in the Company Location totals but not in the store-tab totals. Many Springville and St. George items are booked to Sandy K LLC/Sandy in the file, so the two views differ.</p>' % dol(-sum(float(it['liab']) for it in lf)))

# A
P.append('<h2>1. Sheet Owned column vs ownership file</h2>')
P.append('<p>The sheet\'s Owned column is filled in on only a few rows: 6 Sandy Equipment, 46 Sandy Loose Attachments, 1 St. George Loose Attachments and 3 Used Equipment. All are Y; no row says N. Every sheet Y that is in the ownership file shows $0.00, so no unit marked owned still has a balance. The sheet has no N values, so there are no "sheet N but $0.00" cases.</p>')
P.append('<h3>Sheet says Owned Y, but the item is not in the ownership file (%d)</h3>' % len(dis))
P.append(table(['Tab','Row','Model / Part','Serial','Sheet Owned','Note'], [[it['tab'], it['row'], it['model'], it['serial'], it['sheet_owned'], 'Not found in the ownership file by serial or stock number'] for it in dis]))
P.append('<h3>Sheet Owned is blank, but the file shows $0.00, paid off (%d)</h3>' % len(blank_paid))
P.append('<p>These items are owned according to the ownership file but are not marked Y on the sheet. If a blank Owned on the sheet simply means "not yet marked", these are the rows to mark Y.</p>')
P.append(table(['Store','Section','Items'], [[s, ('Loose Attachments' if k=='Loose' else k), bp[(s,k)]] for s in STORES for k in ['Equipment','Loose','Used'] if bp[(s,k)]] + [['<b>Total</b>','', '<b>%d</b>'%len(blank_paid)]]))
P.append('<p>The other %d matched items with a blank sheet Owned show a balance owed in the file. The full list of the %d paid-off items is in ownership_compare.csv (section A2).</p>' % (sum(1 for it in items if it['kind']!='Look-for' and it['match']=='Matched' and not it['sheet_owned'] and it['owned']=='N'), len(blank_paid)))

# B
P.append('<h2>2. Checklist items not in the ownership file</h2>')
P.append(table(['Checklist','Not matched','Possible match','No serial to match','Serial not in file'], nif_rows))
P.append('<p>"No serial to match" means the checklist line has no serial, or a placeholder such as "????", "NA" or a description, so it cannot be matched. DCU6770 telematics units are not in the ownership file.</p>')
pm=[it for it in items if it['match']=='Possible match']
P.append('<h3>Possible matches (%d)</h3>' % len(pm))
P.append(table(['Tab','Row','Model / Part','Serial on sheet','Possible ownership-file row'], [[it['tab'], it['row'], it['model'], it['serial'], it['note'].replace('Possible match: ','')] for it in pm]))
for s in STORES:
    for k in ['Equipment','Used']:
        grp=[it for it in nif if it['store']==s and it['kind']==k and it['match']=='No match']
        if grp:
            P.append('<h3>%s %s not in the ownership file (%d)</h3>' % (s, k, len(grp)))
            P.append(table(['Row','Model','Serial','Status'], [[it['row'], it['model'], it['serial'], it['status']] for it in sorted(grp, key=lambda x: x['row'])]))
    grp=[it for it in nif if it['store']==s and it['kind']=='Used' and it['match']=='No match']
grp=[it for it in nif if it['kind']=='Look-for' and it['match']=='No match']
P.append('<h3>Sandy look-for list not in the ownership file (%d)</h3>' % len(grp))
P.append(table(['Model','Serial'], [[it['model'], it['serial']] for it in grp]))
for s in STORES:
    grp=[it for it in nif if it['store']==s and it['kind']=='Loose' and it['match']=='No match']
    if not grp: continue
    bypart=collections.defaultdict(list)
    for it in grp: bypart[it['model']].append(it)
    rows=[]
    for p in sorted(bypart, key=lambda x: [int(t) if t.isdigit() else t.lower() for t in re.split(r'(\d+)', x)]):
        g=bypart[p]
        sers=[it['serial'] if it['serial'] else '(no serial)' for it in g]
        rows.append([p, len(g), ', '.join(sers)])
    P.append('<h3>%s Loose Attachments not in the ownership file (%d lines, %d part numbers)</h3>' % (s, len(grp), len(rows)))
    P.append(table(['Part Number','Lines','Serials (sheet row in ownership_compare.csv)'], rows))

# C
P.append('<h2>3. Ownership-file items not on any store tab</h2>')
P.append('<p>%d active ownership-file items are not on any store tab (the file has no inactive items). %d obvious rentals are left out. Of the remaining %d, %d are on the Sold Sheet only and %d are not on the Sold Sheet either. %d of them still show a balance owed, %s in total (%d on the Sold Sheet only, %s; %d not on the Sold Sheet, %s).</p>' % (len(rest)+len(sec['rentals']), len(sec['rentals']), len(rest), len(sold_only), len(nowhere), sum(1 for o in rest if float(o['liab'])<0), dol(owed_sum(rest)), sum(1 for o in sold_only if float(o['liab'])<0), dol(owed_sum(sold_only)), sum(1 for o in nowhere if float(o['liab'])<0), dol(owed_sum(nowhere))))
P.append('<p>Company Location of these items: ' + ', '.join('%s %d' % (s, sum(1 for o in rest if fstore(o['loc'])==s)) for s in STORES) + '.</p>')
def c_note(o):
    n=[]
    if o['row'] in lookfor_rows: n.append('On Sandy look-for list')
    if o['row'] in possible_rows: n.append('Possible match to a checklist item')
    if norm(o['serial'])=='TBD': n.append('Serial TBD')
    return '; '.join(n)
P.append('<h3>On the Sold Sheet only (%d)</h3>' % len(sold_only))
rows=[]
for o in sorted(sold_only, key=lambda o: (fstore(o['loc']), o['model'], o['serial'])):
    rr=o['sold_hits'][0][1]
    info=' | '.join(c.strip()[:35] for c in sold[rr-1] if c.strip() and c.strip() not in ('TRUE','FALSE'))[:120]
    rows.append([fstore(o['loc']), o['row'], o['model'], o['serial'] or o['stock'], money(o['liab']), '; '.join(str(i) for t,i in o['sold_hits']), info, c_note(o)])
P.append(table(['File store','File row','Model','Serial / Stock','Balance owed','Sold Sheet row','Sold Sheet details','Note'], rows, 'small'))
P.append('<h3>Not on any store tab or the Sold Sheet (%d)</h3>' % len(nowhere))
owed_nw=[o for o in nowhere if float(o['liab'])<0]
P.append('<h4>Still owed (%d, %s)</h4>' % (len(owed_nw), dol(owed_sum(owed_nw))))
rows=[]
for o in sorted(owed_nw, key=lambda o: (fstore(o['loc']), o['model'], o['serial'])):
    rows.append([fstore(o['loc']), o['row'], o['model'], o['serial'] or o['stock'], str(o['desc'] or '')[:40], money(o['liab']), c_note(o)])
P.append(table(['File store','File row','Model','Serial / Stock','Description','Balance owed','Note'], rows, 'small'))
paid_nw=[o for o in nowhere if float(o['liab'])==0]
P.append('<h4>Paid off, $0.00 (%d), grouped by model</h4>' % len(paid_nw))
bym=collections.defaultdict(list)
for o in paid_nw: bym[(o['model'] or '(no model)', )].append(o)
rows=[]
for (m,) in sorted(bym, key=lambda x: x[0]):
    g=bym[(m,)]
    rows.append([m, str(g[0]['desc'] or '')[:40], len(g), ', '.join(sorted(set(fstore(o['loc']) for o in g))), ', '.join((o['serial'] or o['stock'] or '(blank)') for o in g)])
P.append(table(['Model','Description','Items','File store(s)','Serials / Stock numbers'], rows, 'small'))
P.append('<h3>Rentals left out (%d)</h3>' % len(sec['rentals']))
P.append(table(['File row','Model','Serial / Stock','Why left out'], [[r, own[r]['model'], own[r]['serial'] or own[r]['stock'], 'Marked rental in the ownership file or on the Sold Sheet'] for r in sec['rentals']]))

# D
P.append('<h2>4. Store mismatches</h2>')
P.append('<p>%d matched checklist items are on a store tab that differs from the Company Location in the ownership file. Most are Springville and St. George loose attachments booked to Sandy in the file.</p>' % len(mism))
P.append(table(['Tab','File Company Location','Items'], [[t, fs, c] for (t,fs),c in sorted(mmc.items())]))
eq_m=[(it,fs) for it,fs in mism if it['kind'] in ('Equipment','Used')]
P.append('<h3>Equipment and Used Equipment store mismatches (%d)</h3>' % len(eq_m))
P.append(table(['Tab','Row','Model','Serial','File Company Location','Balance owed'], [[it['tab'], it['row'], it['model'], it['serial'], fs, it['balance']] for it,fs in eq_m]))
lm=[(it,fs) for it,fs in mism if it['kind']=='Loose']
bym=collections.defaultdict(list)
for it,fs in lm: bym[(it['tab'], fs)].append(it)
P.append('<h3>Loose Attachments store mismatches (%d)</h3>' % len(lm))
for key in sorted(bym):
    g=bym[key]
    P.append('<h4>%s, file says %s (%d)</h4>' % (key[0], key[1], len(g)))
    P.append(table(['Row','Part Number','Serial','Balance owed'], [[it['row'], it['model'], it['serial'], it['balance']] for it in sorted(g, key=lambda x: x['row'])], 'small'))

CSS='''@page { size: letter landscape; margin: 0.5in 0.45in 0.5in 0.45in;
  @bottom-left { content: "Ownership Comparison - 2026-12-23"; font: 8pt "DejaVu Sans"; color: #444; }
  @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 8pt "DejaVu Sans"; color: #444; } }
body { font-family: "DejaVu Sans", Arial, sans-serif; font-size: 8.5pt; }
h1 { font-size: 17pt; margin: 0 0 4px 0; }
h2 { font-size: 13pt; margin: 14px 0 4px 0; border-bottom: 2px solid #000; }
h3 { font-size: 10.5pt; margin: 10px 0 3px 0; }
h4 { font-size: 9.5pt; margin: 8px 0 3px 0; }
p { margin: 3px 0 6px 0; } p.sub { color: #333; }
table.main { border-collapse: collapse; width: 100%; margin-bottom: 6px; }
table.main th, table.main td { border: 1px solid #777; padding: 2px 4px; vertical-align: top; text-align: left; }
table.main th { background: #d9d9d9; }
table.small { font-size: 7.5pt; }
thead { display: table-header-group; } tr { page-break-inside: avoid; }'''
doc='<!DOCTYPE html><html><head><meta charset="utf-8"><style>'+CSS+'</style></head><body>'+''.join(P)+'</body></html>'
open(BASE+'ownership_compare.html','w').write(doc)
print('built', len(doc))
print('nif_rows', nif_rows)