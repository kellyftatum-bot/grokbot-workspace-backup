
import csv, re, json, html, collections
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.properties import PageSetupProperties

BASE = '/workspace/yard-checklist-2026-12-23/'
SNAP = BASE + 'snap/'
DATE = '2026-12-23'

def load(f):
    return [r + [''] * 32 for r in csv.reader(open(SNAP + f))]

STORES = {
    'Sandy': ('Sandy_Equipment.csv', 'Sandy_Loose_Attachments.csv'),
    'Springville': ('Springville_Equipment.csv', 'Springville_Loose_Attachments.csv'),
    'St. George': ('St__George_Equipment.csv', 'St__George_Loose_Attachments.csv'),
}
FILES = {'Sandy': 'Sandy', 'Springville': 'Springville', 'St. George': 'St_George'}

def clean(s):
    return re.sub(r'\s+', ' ', (s or '').replace('\n', ' ')).strip()

def loc_label(loc):
    l = clean(loc)
    if not l:
        return 'Location not listed'
    # normalize case variants
    fix = {'canopy stack': 'canopy stack'}
    return l

summary = {}
data = {}
for store, (ef, lf) in STORES.items():
    info = collections.defaultdict(list)
    eq = []
    rows = load(ef)
    for i, r in enumerate(rows[1:], 2):
        rt = r[21]
        if rt == 'Model Group':
            continue
        if not (r[2].strip() or r[5].strip()):
            if any(c.strip() for c in r):
                info['skipped_empty_rows'].append((i, rt, [c for c in r[:16] if c.strip()]))
            continue
        st = clean(r[1])
        if st == 'Sold':
            info['sold_excluded'].append((i, r[2], r[5])); continue
        if 'RENTAL UNIT' in r[12].upper():
            info['rental_excluded'].append((i, r[2], r[5], clean(r[12]))); continue
        att = clean(r[8])
        if att.lower() in ('blank',):
            att = ''
        eq.append(dict(row=i, model=clean(r[2]), serial=clean(r[5]), status=st or 'On Hand',
                       cust=clean(r[10]), att=att, loc=loc_label(r[7]), branch=clean(r[6]),
                       notes=clean(r[12]), sg=clean(r[16])))
        if clean(r[6]) and clean(r[6]) != store:
            info['branch_other'].append((i, r[2], r[5], clean(r[6]), clean(r[7])))
    ls = []
    rows = load(lf)
    for i, r in enumerate(rows[1:], 2):
        rt = r[17]
        if rt == 'Fits Group':
            continue
        if not (r[2].strip() or r[5].strip()):
            continue
        if rt == 'Part' and not (r[5].strip() or r[6].strip() or r[1].strip() or r[0].strip()):
            info['part_headers_skipped'].append(i); continue
        st = clean(r[1])
        if st == 'Sold':
            info['sold_excluded'].append((i, r[2], r[5])); continue
        ls.append(dict(row=i, part=clean(r[2]), desc=clean(r[3]), serial=clean(r[5]), qty=clean(r[6]),
                       loc=loc_label(r[8]), status=st or 'On Hand', branch=clean(r[7]), rt=rt,
                       cust=clean(r[14]), notes=clean(r[15])))
        if clean(r[7]) and clean(r[7]) != store:
            info['branch_other_loose'].append((i, r[2], r[5], clean(r[7]), clean(r[8]), st))
    data[store] = dict(eq=eq, ls=ls, info=info)

# Used Equipment
used = load('Used_Equipment.csv')
used_rows = []
section = ''
for i, r in enumerate(used, 1):
    first = clean(r[0])
    if first.upper() in ('TRADE-INS', 'CONSIGNMENT', 'RENTAL LISTINGS', 'ATTACHMENTS'):
        section = first.upper(); continue
    if first.lower().startswith('make'): continue
    if not any(c.strip() for c in r): continue
    used_rows.append(dict(row=i, section=section.title(), make=clean(r[0]), model=clean(r[1]), serial=clean(r[3]),
                          year=clean(r[4]), hours=clean(r[5]), sold=clean(r[8]), extra=clean(' '.join(r[9:12]))))
for u in used_rows:
    txt = (u['sold'] + ' ' + u['extra']).upper()
    u['store'] = 'St. George' if 'ST. GEORGE' in txt or 'ST GEORGE' in txt else ''
    u['rental'] = u['section'].upper() == 'RENTAL LISTINGS'

# look-for list
look = []
for r in csv.DictReader(open('/workspace/compare-2026-12-23/results.csv')):
    if r['result'] in ('Not found', 'Possible match'):
        look.append(r)

json.dump(dict(data={k: dict(eq=v['eq'], ls=v['ls'], info=v['info']) for k, v in data.items()}, used=used_rows),
          open(BASE + 'data.json', 'w'), indent=1, default=str)

for store, v in data.items():
    print(store, 'eq', len(v['eq']), 'loose', len(v['ls']))
    for k, val in v['info'].items():
        print('   ', k, len(val), val if k != 'part_headers_skipped' else '')
    print('   eq locations', collections.Counter(x['loc'] for x in v['eq']))
    print('   ls locations', collections.Counter(x['loc'] for x in v['ls']))
for u in used_rows: print(u)
print('look', len(look))
