#!/usr/bin/env python3
"""
flag_moves.py - turn FastField "Machine Movement" PDFs into FastField-column flags for the Wholegoods sheet.

It never talks to Google. Inputs are local files:
  * one or more FastField PDFs
  * an .xlsx export of the live Wholegoods sheet (Drive export; DownloadFile on the sheet id gives one)
Output is a plan: the exact cell + final text to put in each matching row's FastField cell, plus the cases
that did not match (or matched more than one row). In --mode write the plan is saved to plans/ and the caller
(the hourly routine) applies each write with the Sheets connector (write_range on one cell). Nothing else
in the sheet is ever touched: the plan only ever names cells in the FastField column.

Usage:
  python3 flag_moves.py --mode dry-run --sheet live.xlsx a.pdf b.pdf ...        # report only
  python3 flag_moves.py --mode write   --sheet live.xlsx a.pdf                  # + saves plans/plan_*.json
  python3 flag_moves.py --mode dry-run --sheet live.xlsx --pdf-dir pdfs --since 2026-11-08 --out report.md

Exit code 0 always unless input is unreadable; read the JSON on stdout.
"""
import argparse, glob, json, os, re, sys, datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ff_parse import parse

EQUIP_TABS = {  # tab title -> sheetId (used only for the A1 link in the plan)
    'Sandy Equipment': 1548844889,
    'Springville Equipment': 91588162,
    'St. George Equipment': 1610182319,
}
FLAG_HEADER = 'FastField'
MIN_PARTIAL = 5                      # shortest trailing-serial fragment accepted as a partial match
SECTION_TYPES = {'model group', 'category', 'count line'}
JUNK = {'', 'na', 'n/a', 'n', 'none', 'non', 'nq', 'no', 'unknown', 'unk', '.', '..', '...', 'x', 'tbd', 'nosn', 'nosn#'}
CUSTOMER_DEPTS = {'customer repair', 'customer completed check out'}   # customer-owned units: usually not on the sheet


def norm(s):
    return re.sub(r'[^A-Z0-9]', '', str(s or '').upper())


def col_letter(n):  # 1-based
    s = ''
    while n:
        n, r = divmod(n - 1, 26)
        s = chr(65 + r) + s
    return s


def load_sheet(xlsx):
    import openpyxl
    import warnings
    warnings.filterwarnings('ignore')
    wb = openpyxl.load_workbook(xlsx, read_only=False, data_only=True)
    tabs = {}
    for title in EQUIP_TABS:
        ws = None
        for w in wb.worksheets:
            if w.title.strip() == title:
                ws = w
        if ws is None:
            raise SystemExit(f'tab not found in export: {title}')
        hdr = {str(c.value or '').strip().lower(): i + 1 for i, c in enumerate(ws[1])}
        need = {'serial': 'serial number', 'model': 'machine model', 'branch': 'branch', 'status': 'status',
                'rowtype': 'row type', 'flag': FLAG_HEADER.lower()}
        cols = {}
        for k, h in need.items():
            if h not in hdr:
                raise SystemExit(f'{title}: header "{h}" not found (headers: {list(hdr)[:12]}...)')
            cols[k] = hdr[h]
        rows = []
        for r in range(2, ws.max_row + 1):
            ser = ws.cell(r, cols['serial']).value
            rt = str(ws.cell(r, cols['rowtype']).value or '').strip().lower()
            rows.append({
                'tab': title, 'row': r,
                'serial': str(ser).strip() if ser is not None else '',
                'model': str(ws.cell(r, cols['model']).value or '').strip(),
                'branch': str(ws.cell(r, cols['branch']).value or '').strip(),
                'status': str(ws.cell(r, cols['status']).value or '').strip(),
                'rowtype': rt,
                'flag': str(ws.cell(r, cols['flag']).value or '').strip(),
            })
        tabs[title] = {'cols': cols, 'rows': rows}
    return tabs


def build_flag(p):
    d = p.get('moved_date') or p.get('submitted_date') or '????-??-??'
    yard = p.get('yard') or 'unknown yard'
    dept = (p.get('department') or '').strip()
    if p['direction'] == 'in':
        verb = f'into {yard} yard'
    elif p['direction'] == 'out':
        verb = f'out of {yard} yard'
    else:
        verb = f'{yard} yard'
    extra = ''
    cust = (p.get('customer') or '').strip()
    if dept.lower() in ('branch transfer', 'dealer transfer') and re.search(r'bonneville|bec|sandy|springville|george|stg', cust, re.I):
        extra = f' ({cust})'
    flag = f'Moved {d}: {verb}' + (f', {dept}' if dept else '') + extra + ' (Machine Movement)'
    return re.sub(r'\s+', ' ', flag)


def find_rows(tabs, sn):
    """Return (kind, [rows]) where kind in exact / partial / none."""
    want = norm(sn)
    cands = []
    for t in tabs.values():
        for r in t['rows']:
            if not r['serial'] or r['rowtype'] in SECTION_TYPES:
                continue
            cands.append(r)
    exact = [r for r in cands if norm(r['serial']) == want]
    if exact:
        return 'exact', exact
    if len(want) >= MIN_PARTIAL:
        part = [r for r in cands if norm(r['serial']).endswith(want) and len(norm(r['serial'])) > len(want)]
        if part:
            return 'partial', part
    return 'none', []


def process(pdfs, tabs):
    plan = {}          # (tab,row) -> dict
    results = []
    for path in pdfs:
        try:
            p = parse(path)
        except Exception as e:
            results.append({'pdf': os.path.basename(path), 'status': 'unreadable', 'detail': str(e)})
            continue
        res = {'pdf': os.path.basename(path), 'moved_date': p.get('moved_date') or p.get('submitted_date'),
               'yard': p['yard'], 'direction': p['direction'], 'department': p['department'],
               'model': p['machine_model'], 'serial': p['machine_sn'], 'submitted_by': p['submitted_by'],
               'attachments': ', '.join(f'{m} {s}'.strip() for m, s in zip(p['attachment_models'] + [''] * 9, p['attachment_sns'] + [''] * 9) if m or s)}
        sn = p['machine_sn'].strip()
        if norm(sn).lower() in JUNK or not norm(sn):
            res['status'] = 'attachment_only' if (p['attachment_models'] or p['attachment_sns']) else 'no_serial'
            results.append(res)
            continue
        flag = build_flag(p)
        res['flag'] = flag
        kind, rows = find_rows(tabs, sn)
        if kind == 'none':
            res['status'] = 'no_match'
        elif len(rows) > 1:
            res['status'] = 'ambiguous'
            res['candidates'] = [f"{r['tab']} row {r['row']} ({r['serial']})" for r in rows]
        else:
            r = rows[0]
            res['status'] = 'match'
            res['match_kind'] = kind
            res['tab'], res['row'], res['sheet_serial'] = r['tab'], r['row'], r['serial']
            res['sheet_model'], res['sheet_branch'], res['sheet_status'] = r['model'], r['branch'], r['status']
            fm, sm = norm(p['machine_model']), norm(r['model'])
            res['model_check'] = 'ok' if (fm and sm and (fm[:3] == sm[:3] or fm in sm or sm in fm)) else 'differs'
            key = (r['tab'], r['row'])
            ent = plan.setdefault(key, {'tab': r['tab'], 'row': r['row'], 'existing': r['flag'], 'add': [],
                                        'sort': []})
            existing_parts = [x.strip() for x in ent['existing'].split(';') if x.strip()]
            if flag in existing_parts or flag in ent['add']:
                res['status'] = 'already_flagged'
            else:
                ent['add'].append(flag)
                ent['sort'].append((p.get('moved_date') or '', p.get('moved_time') or ''))
        results.append(res)
    writes = []
    for key, ent in plan.items():
        if not ent['add']:
            continue
        flags = [f for _, f in sorted(zip(ent['sort'], ent['add']), key=lambda z: (datetime.datetime.strptime(z[0][0] + ' ' + (z[0][1] or '12:00 AM'), '%Y-%m-%d %I:%M %p') if z[0][0] and z[0][1] else datetime.datetime.min))]
        new = '; '.join(([ent['existing']] if ent['existing'] else []) + flags)
        colnum = tabs[ent['tab']]['cols']['flag']
        ser_col = tabs[ent['tab']]['cols']['serial']
        ser_val = next(r['serial'] for r in tabs[ent['tab']]['rows'] if r['row'] == ent['row'])
        writes.append({'tab': ent['tab'], 'sheetId': EQUIP_TABS[ent['tab']], 'cell': f"{col_letter(colnum)}{ent['row']}",
                       'row': ent['row'], 'value': new, 'previous': ent['existing'],
                       'check_cell': f"{col_letter(ser_col)}{ent['row']}", 'expect_serial': ser_val})
    return results, writes


# ---------------------------------------------------------------------------
# Where-found lookup for no-match items (Kelly 2026-12-09)
#   * searches every non-equipment tab (Sold Sheet, Used Equipment, loose tabs, On Order, ...)
#   * scans every cell, because the layouts are mixed (checkboxes shift the columns)
#   * a hit is a whole token of the cell that equals the serial or ends with it
#     (a partial serial in a different spot only counts when it is at the end of the token)
#   * rows whose text says "rental fleet" are not reported to Kelly (not her territory for now)
# Write behavior is unchanged: flags are only ever written to equipment-tab column J.
# ---------------------------------------------------------------------------
LOCATE_SKIP_TITLE = re.compile(r'\(old|attachments\s*\(?o(ld)?\s*$|^dropdown lists$|^legend$|^counts$|^review( log)?$', re.I)
RENTAL_RE = re.compile(r'rental', re.I)   # rental in any form: Rental Unit, rental, RENTAL FLEET, RENTAL LISTINGS section
TAB_PRIORITY = ['sold sheet', 'used equipment', 'all inventory', 'on order']
NOTE_RE = re.compile(r'sold|rental|loaner|demo|pending|fleet|deliver|transfer|trade|consign|sale', re.I)


def cell_tokens(v):
    if v is None or isinstance(v, bool):
        return []
    if isinstance(v, float) and v.is_integer():
        v = int(v)
    s = str(v).upper()
    if isinstance(v, (datetime.datetime, datetime.date)) or re.match(r'^\d{4}-\d\d-\d\d', s):
        return []                       # a date is never a serial
    return [t for t in re.split(r'[^A-Z0-9]+', s) if t]


def _tab_rank(title):
    t = title.strip().lower()
    for i, p in enumerate(TAB_PRIORITY):
        if t.startswith(p):
            return i
    return len(TAB_PRIORITY)


class Locator:
    def __init__(self, xlsx):
        import openpyxl, warnings
        warnings.filterwarnings('ignore')
        wb = openpyxl.load_workbook(xlsx, read_only=False, data_only=True)
        self.tabs = []
        for ws in wb.worksheets:
            if ws.title.strip() in EQUIP_TABS or LOCATE_SKIP_TITLE.search(ws.title):
                continue
            rows = {}
            headers = {}      # row -> section label, for rows that hold a single text cell (e.g. "RENTAL LISTINGS")
            for row in ws.iter_rows():
                filled = [c for c in row if c.value not in (None, '') and not isinstance(c.value, bool)]
                if len(filled) == 1 and isinstance(filled[0].value, str) and filled[0].column == 1:
                    headers[filled[0].row] = filled[0].value.strip()
                for c in row:
                    toks = cell_tokens(c.value)
                    if not toks:
                        continue
                    rows.setdefault(c.row, []).append((c.column, str(int(c.value)) if isinstance(c.value, float) and c.value.is_integer() else str(c.value).strip(), toks))
            self.tabs.append((ws.title.strip(), rows, headers))

    def find(self, sn):
        want = norm(sn)
        if len(want) < MIN_PARTIAL or want.lower() in JUNK:
            return []
        hits = []
        for title, rows, headers in self.tabs:
            for r, cells in rows.items():
                matched = [(col, v) for col, v, toks in cells
                           if any(t == want or (len(t) > len(want) and t.endswith(want)) for t in toks)]
                if matched:
                    d = self._describe(title, r, cells)
                    # serial appears only inside a note cell (cell has spaces / text around the serial,
                    # e.g. "U55 SN# 14413") -> the row is something else (attachment) that mentions the machine
                    d['mentioned_in_note'] = all((' ' in v.strip() or ',' in v) for _, v in matched)
                    sec = ''
                    for hr in sorted(h for h in headers if h < r):
                        sec = headers[hr]
                    d['section'] = sec
                    d['rental'] = d['rental'] or bool(re.search(r'rental', sec, re.I))
                    hits.append(d)
        hits.sort(key=lambda h: (_tab_rank(h['tab']), h['row']))
        return hits

    @staticmethod
    def _describe(title, r, cells):
        cells = sorted(cells, key=lambda x: x[0])
        texts = [v for _, v, _ in cells if not isinstance(v, bool)]
        joined = ' | '.join(texts)
        model = ''
        for v in texts:
            if re.search(r'[A-Z]', v.upper()) and re.search(r'\d', v) and len(v) <= 24 and not re.search(r'^\d', v) and ' ' not in v.strip():
                model = v.strip(); break
        notes = []
        for v in texts:
            if NOTE_RE.search(v) and v.strip() != model and len(v) <= 60 and v not in notes:
                notes.append(v.strip())
        return {'tab': title, 'row': r, 'model': model, 'note': '; '.join(notes[:2]),
                'rental': bool(RENTAL_RE.search(joined)), 'row_text': joined[:220]}


def locate_no_match(results, xlsx):
    """Adds 'found_elsewhere' to no-match results and sets 'quiet_rental_fleet' when every hit row (or its section) is rental."""
    loc = None
    for r in results:
        if r['status'] != 'no_match':
            continue
        if loc is None:
            loc = Locator(xlsx)
        hits = loc.find(r['serial'])
        r['found_elsewhere'] = hits
        if not hits:
            r['where'] = 'not found anywhere on the sheet'
        else:
            parts = []
            for h in hits[:3]:
                bits = [b for b in (h['model'], h['note']) if b]
                if h.get('mentioned_in_note'):
                    text = ' | '.join(h['row_text'].split(' | ')[:2])
                    parts.append(f"mentioned in a note on {h['tab']} row {h['row']}" + (f" ({text})" if text else ''))
                else:
                    parts.append(f"on {h['tab']} row {h['row']}" + (f" ({' - '.join(bits)})" if bits else ''))
            r['where'] = '; '.join(parts) + (f"; +{len(hits) - 3} more" if len(hits) > 3 else '')
        if hits and all(h['rental'] for h in hits):
            r['quiet_rental_fleet'] = True


def report_lists(results):
    """Cases the run should tell Kelly about, and the ones kept quiet.
    quiet = no-match customer-owned units (Customer Repair / Customer Completed Check out)
            + no-match units found only on rental-fleet rows (not Kelly's territory for now)."""
    tell, quiet = [], []
    for r in results:
        if r['status'] in ('no_match', 'ambiguous', 'unreadable', 'no_serial'):
            skip = r['status'] == 'no_match' and (r.get('department', '').lower() in CUSTOMER_DEPTS or r.get('quiet_rental_fleet'))
            if skip:
                r['quiet_reason'] = 'rental fleet' if r.get('quiet_rental_fleet') else 'customer-owned'
                quiet.append(r)
            else:
                tell.append(r)
    return tell, quiet


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--mode', choices=['dry-run', 'write'], default='dry-run')
    ap.add_argument('--sheet', required=True, help='xlsx export of the live Wholegoods sheet')
    ap.add_argument('--pdf-dir', help='folder of PDFs (with --since)')
    ap.add_argument('--since', help='YYYY-MM-DD; only PDFs whose form date is on/after this')
    ap.add_argument('--plan-dir', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'plans'))
    ap.add_argument('--out', help='write a markdown report here (dry run)')
    ap.add_argument('--json', help='also save the full result JSON here')
    ap.add_argument('pdfs', nargs='*')
    a = ap.parse_args()

    pdfs = list(a.pdfs)
    if a.pdf_dir:
        pdfs += sorted(glob.glob(os.path.join(a.pdf_dir, '*.pdf')))
    tabs = load_sheet(a.sheet)
    if a.since:
        keep = []
        for p in pdfs:
            try:
                d = parse(p)
                if (d.get('moved_date') or d.get('submitted_date') or '9999') >= a.since:
                    keep.append(p)
            except Exception:
                keep.append(p)
        pdfs = keep
    results, writes = process(pdfs, tabs)
    locate_no_match(results, a.sheet)
    tell, quiet = report_lists(results)
    summary = {'mode': a.mode, 'pdfs': len(pdfs),
               'counts': {k: sum(1 for r in results if r['status'] == k) for k in
                          sorted({r['status'] for r in results})},
               'writes': writes, 'tell_kelly': tell, 'quiet_customer_unit_no_match': sum(1 for r in quiet if r.get('quiet_reason') == 'customer-owned'),
               'quiet_rental_fleet': sum(1 for r in quiet if r.get('quiet_reason') == 'rental fleet')}
    if a.mode == 'write':
        os.makedirs(a.plan_dir, exist_ok=True)
        fn = os.path.join(a.plan_dir, 'plan_' + datetime.datetime.now().strftime('%Y%m%d_%H%M%S') + '.json')
        json.dump(summary, open(fn, 'w'), indent=1)
        summary['plan_file'] = fn
    if a.json:
        json.dump({'results': results, **summary}, open(a.json, 'w'), indent=1)
    if a.out:
        write_md(a.out, a, results, writes, tell, quiet)
    print(json.dumps(summary, indent=1))


def write_md(path, a, results, writes, tell, quiet):
    from collections import Counter
    c = Counter(r['status'] for r in results)
    L = []
    L.append(f'# FastField Machine Movement dry run ({datetime.date.today().isoformat()})')
    L.append('')
    L.append(f'Nothing was written to the sheet. Sheet snapshot: live Wholegoods export taken today after the FastField column was added.')
    L.append(f'PDFs examined: {len(results)}' + (f' (forms dated {a.since} or later)' if a.since else ''))
    L.append('')
    L.append('| Result | Count |'); L.append('|---|---|')
    names = {'match': 'Matched one row (would write a flag)', 'already_flagged': 'Matched, same flag already in the cell',
             'no_match': 'No row with that serial on the three equipment tabs', 'ambiguous': 'More than one row matched',
             'attachment_only': 'Attachment only (no machine serial)', 'no_serial': 'No usable serial', 'unreadable': 'Could not read PDF'}
    for k in ['match', 'already_flagged', 'no_match', 'ambiguous', 'attachment_only', 'no_serial', 'unreadable']:
        if c.get(k): L.append(f'| {names[k]} | {c[k]} |')
    L.append('')
    mk = Counter(r.get('match_kind') for r in results if r['status'] in ('match', 'already_flagged'))
    L.append(f'Matches by type: exact serial {mk.get("exact",0)}, trailing-digits partial {mk.get("partial",0)}.')
    L.append(f'Cells that would be written: {len(writes)} (a cell can carry several moves).')
    L.append('')
    L.append('## Would write (cell: text)')
    L.append('')
    for w in sorted(writes, key=lambda w: (w['tab'], w['row'])):
        L.append(f"- {w['tab']} {w['cell']}: {w['value']}")
    L.append('')
    L.append('## Matched rows - check the model/branch looks right')
    L.append('')
    L.append('| Form date | Yard | Dir | Dept | Form model / SN | Sheet row | Sheet serial | Sheet model | Sheet branch | Sheet status | Match | Model |')
    L.append('|---|---|---|---|---|---|---|---|---|---|---|---|')
    for r in results:
        if r['status'] in ('match', 'already_flagged'):
            L.append(f"| {r['moved_date']} | {r['yard']} | {r['direction']} | {r['department']} | {r['model']} / {r['serial']} | {r['tab']} r{r['row']} | {r['sheet_serial']} | {r['sheet_model']} | {r['sheet_branch']} | {r['sheet_status']} | {r['match_kind']} | {r.get('model_check','')} |")
    L.append('')
    L.append('## No match / more than one match (the run would tell Kelly)')
    L.append('')
    for r in tell:
        extra = ('; candidates: ' + ', '.join(r['candidates'])) if r.get('candidates') else ''
        extra += ('; ' + r['where']) if r.get('where') else ''
        L.append(f"- {r['moved_date']} {r['yard']} {r['direction']} ({r['department']}): {r['model']} SN {r['serial']} - {r['status']}{extra}")
    L.append('')
    L.append(f'## Kept quiet: {len(quiet)} (customer-owned Customer Repair / Customer Completed Check out, or rental fleet)')
    L.append('')
    for r in quiet:
        L.append(f"- {r['moved_date']} {r['yard']} {r['direction']} ({r['department']}): {r['model']} SN {r['serial']} - {r.get('quiet_reason','')}" + (f"; {r['where']}" if r.get('where') else ''))
    L.append('')
    L.append('## Attachment-only forms (no machine serial; loose tabs have no FastField column, so nothing written)')
    L.append('')
    for r in results:
        if r['status'] == 'attachment_only':
            L.append(f"- {r['moved_date']} {r['yard']} {r['direction']} ({r['department']}): {r['attachments']}")
    open(path, 'w').write('\n'.join(L) + '\n')


if __name__ == '__main__':
    main()
