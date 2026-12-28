"""Parse a FastField 'Machine Movement' PDF into a dict (text layer only, no OCR)."""
import re, subprocess

STORES = {'sandy': 'Sandy', 'springville': 'Springville', 'st. george': 'St. George', 'st george': 'St. George',
          'saint george': 'St. George', 'stg': 'St. George'}

def pdf_text(path):
    return subprocess.run(['pdftotext', '-layout', path, '-'], capture_output=True, text=True, check=True).stdout

def _clean_pages(text):
    """Drop the repeated page headers/footers and the form title."""
    out = []
    for ln in text.splitlines():
        s = ln.strip()
        if not s or s.startswith('\f') and not s.strip('\f'):
            out.append('')
            continue
        s2 = ln.replace('\f', '')
        if re.match(r'\s*Date Submitted:', s2) or re.match(r'\s*Submitted By:', s2) or re.match(r'\s*Page \d+ of \d+', s2):
            continue
        if s2.strip().startswith('Machine Movement, Check in/Out') or s2.strip() == 'Sales.' or s2.strip() == 'Section 1':
            continue
        out.append(s2.rstrip())
    return out

def parse(path):
    text = pdf_text(path)
    d = {'path': path}
    m = re.search(r'Date Submitted:\s*(\d\d)-(\d\d)-(\d{4})\s+(\d\d:\d\d\s*[AP]M)', text)
    if m:
        d['submitted_date'] = f'{m.group(3)}-{m.group(1)}-{m.group(2)}'
        d['submitted_time'] = m.group(4)
    m = re.search(r'Submitted By:\s*(\S+)', text)
    d['submitted_by'] = m.group(1) if m else ''
    lines = _clean_pages(text)
    # label / value rows: a label starts in the first column, the value is 3+ spaces to the right
    fields = {}
    cur = None
    order = []
    for ln in lines:
        if not ln.strip():
            continue
        m = re.match(r'^(\S.*?)\s{3,}(\S.*)$', ln)
        if m and not ln.startswith(' '):
            cur = m.group(1).strip()
            fields.setdefault(cur, []).append(m.group(2).strip())
            order.append(cur)
        elif not ln.startswith(' '):
            cur = None  # label with no value (photo, wrapped question)
        else:
            # indented line: a bare timestamp (movement time) or a continuation of the previous value
            tm = re.match(r'^\s+(\d\d)-(\d\d)-(\d{4})\s+(\d\d:\d\d\s*[AP]M)\s*$', ln)
            if tm:
                d.setdefault('moved_date', f'{tm.group(3)}-{tm.group(1)}-{tm.group(2)}')
                d.setdefault('moved_time', tm.group(4))
            elif cur and fields.get(cur):
                fields[cur][-1] += ' ' + ln.strip()
    # the movement timestamp sits right under "Which Yard"
    tm = re.search(r'Which Yard\s+.*\n\s+(\d\d)-(\d\d)-(\d{4})\s+(\d\d:\d\d\s*[AP]M)', '\n'.join(lines))
    if tm:
        d['moved_date'] = f'{tm.group(3)}-{tm.group(1)}-{tm.group(2)}'
        d['moved_time'] = tm.group(4)
    def first(*keys):
        for k in fields:
            for want in keys:
                if k.lower().startswith(want.lower()):
                    return fields[k][0]
        return ''
    yard = first('Which Yard')
    d['yard_raw'] = yard
    d['yard'] = STORES.get(yard.strip().lower(), yard.strip())
    d['direction_raw'] = first('Is the unit coming')
    low = d['direction_raw'].lower()
    d['direction'] = 'in' if ('coming' in low or 'into' in low) else ('out' if ('leav' in low or 'going' in low or 'out' in low) else '')
    d['department'] = first('What department')
    d['machine_model'] = first('Machine Model')
    d['machine_sn'] = first('Machine SN')
    d['machine_hours'] = first('Machine Hours')
    d['attachment_models'] = fields.get('Attachment Model', [])
    d['attachment_sns'] = fields.get('Attachment SN#', [])
    d['company'] = first('Company Name')
    d['customer'] = first('Customer Name')
    d['rep'] = first('BEC rep printed name')
    d['fields'] = {k: v for k, v in fields.items()}
    return d

if __name__ == '__main__':
    import sys, json
    for p in sys.argv[1:]:
        r = parse(p); r.pop('fields'); print(json.dumps(r))
