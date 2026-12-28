
import json, html, re, collections
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.properties import PageSetupProperties

BASE = '/workspace/yard-checklist-2026-12-23/'
DATE = '2026-12-23'
D = json.load(open(BASE + 'data.json'))
FILES = {'Sandy': 'Sandy', 'Springville': 'Springville', 'St. George': 'St_George'}
E = html.escape
BOX = '<span class="box"></span>'

def natkey(s):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r'(\d+)', s)]

def lockey(l):
    return (1, []) if l == 'Location not listed' else (0, natkey(l))

def groups(items):
    g = collections.defaultdict(list)
    for it in items:
        g[it['loc']].append(it)
    return [(k, g[k]) for k in sorted(g, key=lockey)]

CSS = '''
@page { size: letter landscape; margin: 0.45in 0.45in 0.5in 0.45in;
  @top-left { content: "%STORE% Inventory Checklist - 2026-12-23"; font: 8.5pt "DejaVu Sans"; color: #333; }
  @top-right { content: "%SECTION%"; font: 8.5pt "DejaVu Sans"; color: #333; }
  @bottom-left { content: "%STORE%"; font: 8.5pt "DejaVu Sans"; color: #333; }
  @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 8.5pt "DejaVu Sans"; color: #333; }
}
body { font-family: "DejaVu Sans", Arial, sans-serif; font-size: 8pt; color: #000; }
h1 { font-size: 17pt; margin: 0 0 6px 0; }
.sig { margin: 0 0 10px 0; font-size: 10pt; }
.sig span.line { display: inline-block; border-bottom: 1px solid #000; width: 2.4in; margin: 0 18px 0 4px; }
h2 { font-size: 13pt; margin: 10px 0 4px 0; border-bottom: 2px solid #000; padding-bottom: 2px; }
h3.loc { font-size: 10.5pt; margin: 9px 0 2px 0; background: #e6e6e6; padding: 2px 5px; border: 1px solid #999; page-break-after: avoid; }
p.note { font-size: 8.5pt; margin: 2px 0 6px 0; }
table { border-collapse: collapse; width: 100%; margin-bottom: 4px; }
thead { display: table-header-group; }
tr { page-break-inside: avoid; }
th, td { border: 1px solid #666; padding: 2px 4px; vertical-align: middle; }
th { background: #d9d9d9; font-weight: bold; text-align: left; }
td.ck, th.ck { text-align: center; width: 0.55in; }
td.blank { height: 0.26in; }
td.ser { font-family: "DejaVu Sans Mono", monospace; white-space: nowrap; }
td.c { text-align: center; }
.box { display: inline-block; width: 11px; height: 11px; border: 1.2px solid #000; }
.pb { page-break-before: always; }
td.r { text-align: right; white-space: nowrap; }
th { font-size: 8pt; }
'''

def eq_table(items):
    h = '<table><thead><tr><th class="ck">Here ✓</th><th>Model</th><th>Serial</th><th>Status</th><th>Customer / Sales Order</th><th>Mounted attachments</th><th>Owned</th><th>Balance owed</th><th>Actual location / Notes</th></tr></thead><tbody>'
    rows = []
    for it in sorted(items, key=lambda x: (natkey(x['model']), natkey(x['serial']))):
        rows.append(f"<tr><td class='ck'>{BOX}</td><td>{E(it['model'])}</td><td class='ser'>{E(it['serial'])}</td><td>{E(it['status'])}</td><td>{E(it['cust'])}</td><td>{E(it['att'])}</td>{own_cells('Equipment', CUR[0], it['row'])}<td class='blank'></td></tr>")
    return h + ''.join(rows) + '</tbody></table>'

def ls_table(items):
    h = '<table><thead><tr><th class="ck">Here ✓</th><th>Part Number</th><th>Description</th><th>Serial</th><th>Qty</th><th>Qty found</th><th>Location</th><th>Status</th><th>Owned</th><th>Balance owed</th><th>Notes</th></tr></thead><tbody>'
    rows = []
    for it in sorted(items, key=lambda x: (natkey(x['part']), natkey(x['serial']))):
        loc = '' if it['loc'] == 'Location not listed' else it['loc']
        rows.append(f"<tr><td class='ck'>{BOX}</td><td>{E(it['part'])}</td><td>{E(it['desc'])}</td><td class='ser'>{E(it['serial'])}</td><td class='c'>{E(it['qty'])}</td><td class='blank'></td><td>{E(loc)}</td><td>{E(it['status'])}</td>{own_cells('Loose', CUR[0], it['row'])}<td class='blank'></td></tr>")
    return h + ''.join(rows) + '</tbody></table>'

def used_table(items):
    h = '<table><thead><tr><th class="ck">Here ✓</th><th>List</th><th>Make</th><th>Model</th><th>Serial</th><th>Year</th><th>Hours</th><th>Sheet note</th><th>Owned</th><th>Balance owed</th><th>Actual location / Notes</th></tr></thead><tbody>'
    rows = []
    for u in items:
        note = '; '.join(x for x in [u['sold']] if x)
        rows.append(f"<tr><td class='ck'>{BOX}</td><td>{E(u['section'])}</td><td>{E(u['make'])}</td><td>{E(u['model'])}</td><td class='ser'>{E(u['serial'])}</td><td>{E(u['year'])}</td><td>{E(u['hours'])}</td><td>{E(note)}</td>{own_cells('Used', 'Used', u['row'])}<td class='blank'></td></tr>")
    return h + ''.join(rows) + '</tbody></table>'

import csv
look = [r for r in csv.DictReader(open('/workspace/compare-2026-12-23/results.csv')) if r['result'] in ('Not found', 'Possible match')]
MF = json.load(open(BASE + 'match_final.json'))
OWN = {}
for m in MF:
    OWN[(m['kind'], m['store'] if m['kind'] != 'Used' else 'Used', str(m['row']))] = m
def own_cells(kind, store, row):
    m = OWN.get((kind, 'Used' if kind == 'Used' else store, str(row)))
    if not m or m['match'] != 'Matched': return '<td class="c poss">' + ('?' if m and m['match'] == 'Possible match' else '') + '</td><td></td>'
    return f"<td class='c'>{m['owned']}</td><td class='r'>{m['balance']}</td>"

def look_table(items):
    h = '<table><thead><tr><th class="ck">Found ✓</th><th>Model</th><th>Serial</th><th>Kubota invoice date</th><th>Owned</th><th>Balance owed</th><th>Where found / Notes</th></tr></thead><tbody>'
    rows = []
    for r in sorted(items, key=lambda x: (natkey(x['model']), natkey(x['serial']))):
        rows.append(f"<tr><td class='ck'>{BOX}</td><td>{E(r['model'])}</td><td class='ser'>{E(r['serial'])}</td><td>{E(r['invoice_date'])}</td>{own_cells('Look-for', 'Sandy', r['line'])}<td class='blank'></td></tr>")
    return h + ''.join(rows) + '</tbody></table>'

counts = {}
CUR = ['']
for store in ['Sandy', 'Springville', 'St. George']:
    CUR[0] = store
    d = D['data'][store]
    used = [u for u in D['used'] if not u['rental'] and u['store'] == store]
    used_nostore = [u for u in D['used'] if not u['rental'] and not u['store']] if store == 'Sandy' else []
    parts = []
    parts.append(f"<h1>{E(store)} Inventory Checklist – {DATE}</h1>")
    parts.append('<p class="sig">Counted by:<span class="line"></span>Date:<span class="line" style="width:1.6in"></span>Signature:<span class="line"></span></p>')
    parts.append('<p class="note">Walk each location and tick "Here ✓" for every item found. If an item is somewhere else, or something is different, write it in the blank column. A blank Status on the sheet is shown as On Hand. Owned: Y = paid off ($0.00), N = still owed (balance in parentheses), blank = not in the ownership file, ? = possible match only.</p>')
    # Equipment
    parts.append(f'<h2>1. Equipment ({len(d["eq"])})</h2>')
    for loc, items in groups(d['eq']):
        parts.append(f'<h3 class="loc">{E(loc)} ({len(items)})</h3>')
        parts.append(eq_table(items))
    # Loose
    parts.append(f'<h2 class="pb">2. Loose Attachments ({len(d["ls"])})</h2>')
    for loc, items in groups(d['ls']):
        parts.append(f'<h3 class="loc">{E(loc)} ({len(items)})</h3>')
        parts.append(ls_table(items))
    # Used
    n_used = len(used) + len(used_nostore)
    if n_used:
        parts.append(f'<h2 class="pb">3. Used Equipment ({n_used})</h2>')
        if used:
            parts.append(used_table(used))
        if used_nostore:
            parts.append(f'<h3 class="loc">Store not listed on the Used Equipment tab ({len(used_nostore)})</h3>')
            parts.append('<p class="note">These used units have no store on the sheet. Tick the ones that are at this store and write where each one is.</p>')
            parts.append(used_table(used_nostore))
    else:
        parts.append('<h2 class="pb">3. Used Equipment (0)</h2><p class="note">No used equipment is listed for this store.</p>')
    if store == 'Sandy':
        nf = [r for r in look if r['result'] == 'Not found']
        pm = [r for r in look if r['result'] == 'Possible match']
        parts.append(f'<h2 class="pb">4. Please look for these ({len(look)})</h2>')
        parts.append('<p class="note">These units are on the KubotaLink inventory but were not found on the inventory sheet, or only a possible match was found. Please look for them and write where each one is.</p>')
        parts.append(f'<h3 class="loc">Not found on the sheet ({len(nf)})</h3>')
        parts.append(look_table(nf))
        parts.append(f'<h3 class="loc">Possible matches, please confirm ({len(pm)})</h3>')
        parts.append(look_table(pm))
    css = CSS.replace('%STORE%', store).replace('%SECTION%', '')
    doc = f"<!DOCTYPE html><html><head><meta charset='utf-8'><style>{css}</style></head><body>{''.join(parts)}</body></html>"
    open(BASE + FILES[store] + '.html', 'w').write(doc)
    counts[store] = dict(equipment=len(d['eq']), loose=len(d['ls']), used=len(used), used_store_not_listed=len(used_nostore))
print(counts)
json.dump(counts, open(BASE + 'counts.json', 'w'))
