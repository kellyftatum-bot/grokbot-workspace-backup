
import json, re, collections, csv
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.properties import PageSetupProperties

BASE = '/workspace/yard-checklist-2026-12-23/'
DATE = '2026-12-23'
D = json.load(open(BASE + 'data.json'))
FILES = {'Sandy': 'Sandy', 'Springville': 'Springville', 'St. George': 'St_George'}

def natkey(s):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r'(\d+)', s)]
def lockey(l):
    return (1, []) if l == 'Location not listed' else (0, natkey(l))
def groups(items):
    g = collections.defaultdict(list)
    for it in items: g[it['loc']].append(it)
    return [(k, g[k]) for k in sorted(g, key=lockey)]

look = [r for r in csv.DictReader(open('/workspace/compare-2026-12-23/results.csv')) if r['result'] in ('Not found', 'Possible match')]

thin = Side(style='thin', color='666666')
BORDER = Border(left=thin, right=thin, top=thin, bottom=thin)
HFILL = PatternFill('solid', fgColor='D9D9D9')
LFILL = PatternFill('solid', fgColor='E6E6E6')
WRAP = Alignment(wrap_text=True, vertical='center')
CENTER = Alignment(horizontal='center', vertical='center')

def setup(ws, store, widths):
    ws.page_setup.orientation = 'landscape'
    ws.page_setup.paperSize = ws.PAPERSIZE_LETTER
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr = PageSetupProperties(fitToPage=True)
    ws.page_margins.left = ws.page_margins.right = 0.4
    ws.page_margins.top = 0.6
    ws.page_margins.bottom = 0.5
    ws.oddHeader.left.text = f"{store} Inventory Checklist - {DATE}"
    ws.oddFooter.left.text = store
    ws.oddFooter.right.text = "Page &P of &N"
    for i, w in enumerate(widths):
        ws.column_dimensions[chr(65 + i)].width = w

def title(ws, store, ncols):
    ws['A1'] = f"{store} Inventory Checklist – {DATE}"
    ws['A1'].font = Font(bold=True, size=16)
    ws['A2'] = "Counted by:"; ws['C2'] = "Date:"; ws['E2'] = "Signature:"
    for c in ('A2', 'C2', 'E2'):
        ws[c].font = Font(bold=True)
    return 4

def header_block(ws, row, store, section_title, cols):
    row = title(ws, store, len(cols))
    ws.cell(row=row, column=1, value=section_title).font = Font(bold=True, size=13)
    row += 1
    for j, c in enumerate(cols, 1):
        cell = ws.cell(row=row, column=j, value=c)
        cell.font = Font(bold=True); cell.fill = HFILL; cell.border = BORDER; cell.alignment = WRAP
    ws.freeze_panes = ws.cell(row=row + 1, column=1)
    ws.print_title_rows = f"{row}:{row}"
    return row + 1

def loc_row(ws, row, text, ncols):
    ws.cell(row=row, column=1, value=text).font = Font(bold=True, size=11)
    for j in range(1, ncols + 1):
        ws.cell(row=row, column=j).fill = LFILL
        ws.cell(row=row, column=j).border = BORDER
    return row + 1

def put(ws, row, vals, ncols):
    for j in range(1, ncols + 1):
        v = vals[j - 1] if j - 1 < len(vals) else ''
        c = ws.cell(row=row, column=j, value=v)
        c.border = BORDER; c.alignment = WRAP
    ws.cell(row=row, column=1).alignment = CENTER
    ws.row_dimensions[row].height = 20
    return row + 1

MF = json.load(open(BASE + 'match_final.json'))
OWN = {}
for m in MF:
    OWN[(m['kind'], 'Used' if m['kind'] == 'Used' else m['store'], str(m['row']))] = m
def own_vals(kind, store, row):
    m = OWN.get((kind, 'Used' if kind == 'Used' else store, str(row)))
    if not m or m['match'] != 'Matched':
        return ['?' if m and m['match'] == 'Possible match' else '', '']
    return [m['owned'], m['balance']]

for store in ['Sandy', 'Springville', 'St. George']:
    d = D['data'][store]
    wb = Workbook()
    # Equipment
    ws = wb.active; ws.title = 'Equipment'
    cols = ['Here ✓', 'Model', 'Serial', 'Status', 'Customer / Sales Order', 'Mounted attachments', 'Owned', 'Balance owed', 'Actual location / Notes', 'Sheet row']
    setup(ws, store, [8, 18, 22, 22, 26, 36, 8, 14, 30, 9])
    row = header_block(ws, 1, store, f"1. Equipment ({len(d['eq'])})", cols)
    for loc, items in groups(d['eq']):
        row = loc_row(ws, row, f"{loc} ({len(items)})", len(cols))
        for it in sorted(items, key=lambda x: (natkey(x['model']), natkey(x['serial']))):
            row = put(ws, row, ['☐', it['model'], it['serial'], it['status'], it['cust'], it['att'], *own_vals('Equipment', store, it['row']), '', it['row']], len(cols))
    # Loose
    ws = wb.create_sheet('Loose Attachments')
    cols = ['Here ✓', 'Part Number', 'Description', 'Serial', 'Qty', 'Qty found', 'Location', 'Status', 'Owned', 'Balance owed', 'Notes', 'Sheet row']
    setup(ws, store, [8, 20, 32, 22, 7, 10, 16, 22, 8, 14, 30, 9])
    row = header_block(ws, 1, store, f"2. Loose Attachments ({len(d['ls'])})", cols)
    for loc, items in groups(d['ls']):
        row = loc_row(ws, row, f"{loc} ({len(items)})", len(cols))
        for it in sorted(items, key=lambda x: (natkey(x['part']), natkey(x['serial']))):
            q = it['qty']
            if q.isdigit(): q = int(q)
            row = put(ws, row, ['☐', it['part'], it['desc'], it['serial'], q, '', '' if it['loc'] == 'Location not listed' else it['loc'], it['status'], *own_vals('Loose', store, it['row']), '', it['row']], len(cols))
    # Used
    used = [u for u in D['used'] if not u['rental'] and u['store'] == store]
    nostore = [u for u in D['used'] if not u['rental'] and not u['store']] if store == 'Sandy' else []
    ws = wb.create_sheet('Used Equipment')
    cols = ['Here ✓', 'List', 'Make', 'Model', 'Serial', 'Year', 'Hours', 'Sheet note', 'Owned', 'Balance owed', 'Actual location / Notes', 'Sheet row']
    setup(ws, store, [8, 14, 14, 18, 14, 8, 10, 28, 8, 14, 30, 9])
    row = header_block(ws, 1, store, f"3. Used Equipment ({len(used) + len(nostore)})", cols)
    if nostore:
        row = loc_row(ws, row, f"Store not listed on the Used Equipment tab ({len(nostore)})", len(cols))
    for u in used + nostore:
        row = put(ws, row, ['☐', u['section'], u['make'], u['model'], u['serial'], u['year'], u['hours'], u['sold'], *own_vals('Used', 'Used', u['row']), '', u['row']], len(cols))
    if not (used or nostore):
        ws.cell(row=row, column=1, value='No used equipment is listed for this store.')
    if store == 'Sandy':
        ws = wb.create_sheet('Please look for these')
        cols = ['Found ✓', 'Model', 'Serial', 'Kubota invoice date', 'Owned', 'Balance owed', 'Where found / Notes', 'Group']
        setup(ws, store, [9, 18, 24, 18, 8, 14, 40, 26])
        row = header_block(ws, 1, store, f"4. Please look for these ({len(look)})", cols)
        for label, res in [('Not found on the sheet', 'Not found'), ('Possible matches, please confirm', 'Possible match')]:
            items = [r for r in look if r['result'] == res]
            row = loc_row(ws, row, f"{label} ({len(items)})", len(cols))
            for r in sorted(items, key=lambda x: (natkey(x['model']), natkey(x['serial']))):
                row = put(ws, row, ['☐', r['model'], r['serial'], r['invoice_date'], *own_vals('Look-for', 'Sandy', r['line']), '', label], len(cols))
    fn = BASE + FILES[store] + f"_Inventory_Checklist_{DATE}.xlsx"
    wb.save(fn)
    print('saved', fn, wb.sheetnames)
