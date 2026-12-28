import json, html
from collections import Counter
exec(open('report.py').read().split("# ---------- CSV ----------")[0])
parts=json.load(open('parts.json'))
s2=parts['s2']; s3=parts['s3']

def it(l):
    x=by[l]; return f"{x['model']} {x['serial']}"
def ref(l):
    x=by[l]
    return f"{x['tab']} row {x['row']}" if x['tab'] else ''

def tbl(head, rows):
    h='<table class="main"><tr>'+''.join(f'<th>{E(c)}</th>' for c in head)+'</tr>'
    for r in rows: h+='<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>'
    return h+'</table>'

sold=[x for x in out if x['result']=='On Sold Sheet only']
s4=[]
# A sold sheet
s4.append('<h3>A. On the Sold Sheet, but Kubota still shows them as available</h3>')
s4.append('<p>Kubota still lists each of these as AVAIL with an open invoice balance. Some are sold or delivered, and others sit on the Sold Sheet with a status of On Hand or Pending.</p>')
rows=[]
for x in sold:
    m = f"Mounted on {x['mounted_on']}" if x['mounted_on'] else ''
    sug = 'Confirm whether it was sold, delivered or paid off. If it was sold, check that Kubota has been paid or the retail contract filed. If it is still in stock, move it back to the store tab.'
    rows.append([E(it(x['line'])), f"Sold Sheet row {x['row']}", E((x['store'] or 'not shown')+', '+(x['location'] or 'no location')), E(x['sheet_status']), E((x['customer']+' ' + m).strip()), E(x['due_date']), E(x['balance'])])
s4.append(tbl(['Item','Where listed','Store, location','Sold Sheet status','Customer / mounted on','Kubota due','Balance'], rows))
s4.append('<p class="fix"><b>Suggested fix:</b> Confirm whether each was sold, delivered or paid off. If it was sold, check that Kubota has been paid or the retail contract filed. If it is still in stock, it belongs back on the store tab. Rows 2236, 2237, 2239 and 2219 still say On Hand on the Sold Sheet, and row 2238 says Pending - Final Signature.</p>')

# B other stores
s4.append('<h3>B. Found at a store other than Sandy</h3>')
rows=[]
Bnote={13:'Mounted on KX080-5R3A KBCDZ85CPT3C13861 (line for that machine is the next row).',
 120:'Listed on the Springville tab, but its Branch cell says Sandy and Notes say "MOVE TO SPRINGVILLE".',
 103:'Hold - do not sell. Customer cell says "MISSING DCU (ON ORDER)"; Notes say "TRANSFER TO SPRINGVILLE".',
 320:'Customer SJ LANDSCAPE.',
 183:'',
 159:'Mounted on LX2620HSD 21925, Pending - Waiting on Attachments, customer Kelly Walker.',
 164:'Possible match only (serial entered as 21925).'}
for l in [13,120,103,320,183,159,164]:
    x=by[l]
    rows.append([E(it(l)), E(ref(l)), E(x['store']), E(x['location']), E(x['sheet_status']), E(Bnote[l])])
s4.append(tbl(['Item','Where listed','Store tab','Location','Status','Notes'], rows))
s4.append('<p class="fix"><b>Suggested fix:</b> Confirm each transfer actually happened. For RTVX2C A5KC2HDBPTG023849 on Springville Equipment row 120, correct the Branch cell if it now belongs to Springville.</p>')

# E duplicates
s4.append('<h3>C. Duplicates on the sheet</h3>')
s4.append(tbl(['Item','Rows','Detail','Suggested fix'],[
 [E(it(267)),'Sandy Equipment rows 68 and 76','The same SCL1000 serial is listed twice, both Front Lot, On Hand.','Remove one row after confirming there is only one unit.'],
 ['LA535 F2638, F2976, F3373, F3378','Sandy Loose Attachments rows 588-591 and 594-597','Each serial appears twice: once in rows 588-591 (Yard-Crated, inventoried 2026-12-09) and again in rows 594-597 (no location, inventoried 2026-11-18).','Remove the older duplicate rows after confirming.'],
 ['LA545 B1561','Sandy Loose Attachments rows 592 and 599','Listed twice, same pattern as the LA535 rows.','Remove the older duplicate row after confirming.'],
]))

# F model
s4.append('<h3>D. Model or part number differences</h3>')
rows=[['BH92 C6231','Sandy Loose Attachments row 499','Part number entered as BH93; Kubota lists BH92.','Correct the part number if it is a typo.'],
 ['KX040-5R3A KBCDZ18CKT3D17500<br>KX040-5R3A KBCDZ18CLT3D17469<br>KX040-5R3A KBCDZ18CVT3D17467<br>KX040-5R3AP KBCDZ18CKT3G18820','Sandy Equipment rows 35, 34, 33, 36','Sheet model is KX040-5R1A (R3AP for the last one on Kubota).','Check the model on the unit and correct the sheet if needed.'],
 ['Sandy Equipment row 9','Sandy Equipment row 9','Listed as KX018-4R1 with serial KBCZ053CVS1L48918, which belongs to SVL75-3HFCC on Sold Sheet row 2136. Kubota KX018-4R1 KBCGF15CTTZF48918 is not on the sheet.','Check the serial plate on the unit in row 9.']]
s4.append(tbl(['Item','Where listed','Difference','Suggested fix'],rows))
s4.append('<p>Small naming differences that are not treated as problems: B2301 vs B2301HSD-1, KX080-5 vs KX080-5R3A, U55-5 vs U55-5R3A, L3302HST / L3902HST vs -1, LA1065 vs LA1065A, LA344 vs LA344S, RTV-XG850-SLAS23 vs RTVXG850SLAS23.</p>')

# G due dates
s4.append('<h3>E. Invoice due dates (as of 2026-12-23)</h3>')
rows=[]
for x in out:
    if x['days_to_due']<0 or 0<=x['days_to_due']<=14:
        st='Past due' if x['days_to_due']<0 else f"Due in {x['days_to_due']} days"
        wl=ref(x['line']) or 'Not found'
        rows.append([E(it(x['line'])), E(x['due_date']), E(st), E(x['balance']), E(wl), E(x['sheet_status'] or x['result']), E(x['customer'])])
s4.append(tbl(['Item','Due','Timing','Balance','Where listed','Sheet status','Customer'], rows))
n125=sum(1 for x in out if x['due_date']=='2027-01-25')
s4.append(f'<p>Another {n125} items are due 2027-01-25 (33 days out), including 15 RTVX4-SKLH-1 units with OKLAND CONST in the customer cell. All other items are due between 2027-02-25 and 2027-09-25.</p>')
s4.append('<p class="fix"><b>Suggested fix:</b> Review the past-due invoices with accounting. RTVXG850 A5KH1RGNCPG050735 and SSV75P KBCZ141CHRGJ42164 are marked Owned = Y with "Age discount", so they may already be paid; confirm with Kubota why they still show a balance.</p>')

# H customer/pending
s4.append('<h3>F. Customer or pending status on the sheet while Kubota shows available</h3>')
Js=[x for x in out if 'J' in x['issues']]
rows=[]
for x in Js:
    rows.append([E(it(x['line'])), E(ref(x['line'])), E(x['location']), E(x['sheet_status']), E(cust_disp(x))])
s4.append(tbl(['Item','Where listed','Location','Sheet status','Customer / notes'], rows))
s4.append('<p class="fix"><b>Suggested fix:</b> Confirm whether these are sold or committed. If a sale is complete, update the status; Kubota still shows all of them as AVAIL.</p>')

# I holds and transfers
s4.append('<h3>G. Holds and transfer notes</h3>')
rows=[]
for x in out:
    if 'K' in x['issues'] or 'L' in x['issues']:
        tag=', '.join(t for t,k in [('Hold',"K"),('Transfer note',"L")] if k in x['issues'])
        mo=f"Mounted on {x['mounted_on']}" if x['mounted_on'] else ''
        rows.append([E(it(x['line'])), E(ref(x['line'])), E(x['store']), E(x['sheet_status']), E(tag), E('; '.join(p for p in [cust_disp(x), mo] if p))])
s4.append(tbl(['Item','Where listed','Store tab','Sheet status','Type','Customer / notes'], rows))
s4.append('<p>KX080-5R3A KBCDZ85CCT3B13806 (Sandy Equipment row 55) is on Hold with "NO DCU DONT SELL". The DCU invoiced with it, 866226066457957, is on Sold Sheet row 1862 mounted on KX057-5 23141 (Cedar Ridge Homes, Delivered).</p>')

# J counts
s4.append('<h3>H. Count dates and count results</h3>')
rows=[
 ['LA344S J4598','Sandy Loose Attachments row 581','Inventoried date blank; count history shows No on 2026-11-13, 2026-11-18 and 2026-12-03.'],
 ['LA545 B1526','Sandy Loose Attachments row 598','Inventoried 2026-11-13; status blank; count history No on 2026-11-18 and 2026-12-03; no location.'],
 ['LA435 F4475','Sandy Loose Attachments row 582','Status On Hand, but Status Group says Not On Hand; count history No on 2026-12-03.'],
 ['LA1056 A0079, LA1065A G4957, LA1065A G5392, LA526 H0689, V5008 246488','Sandy Loose Attachments rows 602, 604, 605, 583, 657','Count history shows No on 2026-12-03 although inventoried dates are 2026-12-09 or 2026-12-10.'],
 ['LA526 H3340, LA526 H3377','Sandy Loose Attachments rows 584, 585','Count history No on 2026-11-13 and 2026-12-03.'],
]
stale=[x for x in out if 'N' in x['issues']]
rows.append(['Older inventoried dates', '; '.join(f"{it(x['line'])} ({ref(x['line'])}, {x['inventoried_date']})" for x in stale), 'Last inventoried before 2026-12-01.'])
s4.append(tbl(['Item','Where listed','Detail'],[[E(a),E(b),E(c)] for a,b,c in rows]))
s4.append('<p class="fix"><b>Suggested fix:</b> Recount LA344S J4598 and LA545 B1526, settle the LA435 F4475 status, and bring the older inventoried dates up to date at the next count.</p>')

# K owned
s4.append('<h3>I. Owned / Aged</h3>')
s4.append('<p>Only two KubotaLink items have an Owned value: RTVXG850SLAS23 A5KH1RGNCPG050735 (Sandy Equipment row 121) and SSV75P KBCZ141CHRGJ42164 (Sandy Equipment row 81), both Owned = Y with "Age discount" in the customer cell. Aged is blank on every matched row. None of the matched loose attachments has Owned marked.</p>')

# summary
found=[x for x in out if x['result']=='Found']
fs=sum(1 for x in found if x['store']=='Sandy')
fsp=sum(1 for x in found if x['store']=='Springville')
fsg=sum(1 for x in found if x['store']=='St. George')
sold=sum(1 for x in out if x['result']=='On Sold Sheet only')
poss=sum(1 for x in out if x['result']=='Possible match')
nf=sum(1 for x in out if x['result']=='Not found')
past=sum(1 for x in out if x['days_to_due']<0)
soon=sum(1 for x in out if 0<=x['days_to_due']<=14)
summ=tbl(['Result','Items'],[
 ['Found on a store tab', f'{len(found)} ({fs} Sandy, {fsp} Springville, {fsg} St. George)'],
 ['On the Sold Sheet only', str(sold)],
 ['Possible match, not confirmed', str(poss)],
 ['Not found anywhere', str(nf)],
 ['<b>Total on the KubotaLink printout</b>', f'<b>{len(out)}</b>'],
])
att=tbl(['Needs attention','Items'],[
 ['On the Sold Sheet while Kubota shows AVAIL', str(sold)],
 ['Not found anywhere', str(nf)],
 ['Possible match needing confirmation', str(poss)],
 ['Found at Springville or St. George instead of Sandy', '7 on store tabs, plus 1 possible match at St. George'],
 ['Duplicate rows on the sheet', '6 items (SCL1000, 4 LA535, LA545 B1561)'],
 ['Past-due Kubota invoices', str(past)],
 ['Invoices due by 2027-01-06', str(soon)],
 ['Customer or pending status on the sheet while Kubota shows AVAIL', str(len(Js))],
])

css='''
@page { size: Letter landscape; margin: 0.45in 0.45in 0.5in 0.45in;
  @bottom-right { content: "Page " counter(page) " of " counter(pages); font-size: 8pt; color: #666; }
  @bottom-left { content: "KubotaLink Inventory vs Wholegoods - 2026-12-23"; font-size: 8pt; color: #666; } }
body { font-family: "DejaVu Sans", Arial, sans-serif; font-size: 8pt; color: #222; }
h1 { font-size: 17pt; margin: 0 0 2px 0; color: #b34a00; }
.sub { color: #555; margin: 0 0 10px 0; font-size: 9pt; }
h2 { font-size: 12.5pt; margin: 14px 0 6px 0; border-bottom: 2px solid #b34a00; padding-bottom: 2px; }
h3 { font-size: 10pt; margin: 10px 0 3px 0; color: #333; }
h4 { font-size: 8.5pt; margin: 6px 0 2px 0; color: #555; }
.cnt { font-weight: normal; color: #777; font-size: 8pt; }
table.main { border-collapse: collapse; width: 100%; margin-bottom: 4px; }
table.main th { background: #f1e4d8; text-align: left; border: 1px solid #cbb; padding: 2px 4px; font-size: 7.5pt; }
table.main td { border: 1px solid #ddd; padding: 2px 4px; vertical-align: top; }
table.main tr { page-break-inside: avoid; }
h3, h4 { page-break-after: avoid; break-after: avoid; }
table.main { page-break-before: avoid; }
thead { display: table-header-group; }
td.ser { font-family: "DejaVu Sans Mono", monospace; font-size: 7.3pt; white-space: nowrap; }
td.c { text-align: center; } td.r { text-align: right; }
td.fl { color: #8a3b00; font-size: 7pt; }
tr.sold td { background: #fdf1e6; }
tr.poss td { background: #fffbe0; }
.cards { display: block; }
.cards > div { width: 62%; margin-bottom: 10px; }
.cards > div { flex: 1; }
.cards > div:first-child { flex: 0 0 42%; }
.cards td:first-child { white-space: nowrap; }
p.fix { margin: 3px 0 6px 0; }
.legend { font-size: 7.5pt; color: #555; }
.pb { page-break-before: always; }
'''
# repeat header rows: wrap
s2html=''.join(s2).replace('<table class="main"><tr><th>','<table class="main"><thead><tr><th>').replace('</th></tr>','</th></tr></thead>',)
# that replaces only first occurrence per table? str.replace replaces all. Good if pattern matches header end. It does for HEAD.

html_doc=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>{css}</style></head><body>
<h1>KubotaLink Inventory vs Wholegoods - 2026-12-23</h1>
<p class="sub">KubotaLink Inventory Status for dealer 57205, Sandy, UT, compared with the BEC wholegoods inventory sheet as of 2026-12-23. Every KubotaLink line shows status AVAIL.</p>
<h2>1. Summary</h2>
<div class="cards"><div>{summ}</div><div>{att}</div></div>
<p>Most KubotaLink items are on the Sandy tabs. The DCU6770 lines are telematics units, and on the sheet they appear in the Wholegood Attachments column of the machine they are mounted on. The main concerns are {sold} items that are only on the Sold Sheet, {nf} items not found anywhere (9 of them DCU6770), and 6 RTVX2C-SKLH-1 units plus a KX040-5R3A and a U27-4R1 invoiced 2026-12-21 or 2026-12-22 that are not on the sheet yet.</p>
<h2 class="pb">2. Where each item is</h2>
<p class="legend">Grouped by store, then location. "Mounted on" shows the machine whose attachments column lists the item. Shaded orange rows are on the Sold Sheet only; shaded yellow rows are possible matches. Owned is shown where the sheet has a value.</p>
{s2html}
<h2 class="pb">3. Missing / not found</h2>
<p>These {nf} items are not on any tab under their KubotaLink serial. Where a machine shares the same Kubota invoice, that machine is noted.</p>
{''.join(s3)}
<h2 class="pb">4. Other things to know</h2>
{''.join(s4)}
</body></html>'''
open('report.html','w').write(html_doc)
print('ok')
