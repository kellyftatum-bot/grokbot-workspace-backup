"""Cell-value snapshot / hash / diff for the BEC Wholegoods export (ignores file bytes, styles, export metadata)."""
import hashlib, json, datetime as dt
from collections import Counter
import openpyxl

def _v(v):
    if v is None:
        return None
    if isinstance(v, (dt.datetime, dt.date, dt.time)):
        return v.isoformat()
    if isinstance(v, float) and v.is_integer():
        return int(v)
    if isinstance(v, str):
        v = v.replace("\r\n", "\n").rstrip()
        return v or None
    return v

def values(path):
    """{sheet name: [row tuples]} with trailing empty cells / rows trimmed."""
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    out = {}
    for ws in wb.worksheets:
        rows = []
        for r in ws.iter_rows(values_only=True):
            t = [_v(x) for x in r]
            while t and t[-1] is None:
                t.pop()
            rows.append(tuple(t))
        while rows and not rows[-1]:
            rows.pop()
        out[ws.title] = rows
    wb.close()
    return out

def content_hash(vals):
    h = hashlib.sha256()
    for name in vals:
        h.update(json.dumps([name, vals[name]], default=str, ensure_ascii=False).encode())
    return h.hexdigest()

def diff(old, new, max_examples=5):
    """Per sheet: rows added / removed (by content), rows edited in place (same row #, different values)."""
    rep = {"tabs_added": [t for t in new if t not in old], "tabs_removed": [t for t in old if t not in new], "sheets": {}}
    for t in new:
        if t not in old:
            continue
        a, b = old[t], new[t]
        if a == b:
            continue
        ca, cb = Counter(r for r in a if any(x is not None for x in r)), Counter(r for r in b if any(x is not None for x in r))
        added, removed = cb - ca, ca - cb
        edited = []
        for i in range(min(len(a), len(b))):
            if a[i] != b[i]:
                ra, rb = list(a[i]), list(b[i])
                n = max(len(ra), len(rb)); ra += [None] * (n - len(ra)); rb += [None] * (n - len(rb))
                cells = [(j, ra[j], rb[j]) for j in range(n) if ra[j] != rb[j]]
                edited.append((i + 1, cells))
        rep["sheets"][t] = dict(rows_old=len(a), rows_new=len(b), added=sum(added.values()), removed=sum(removed.values()),
                                added_ex=[list(r) for r in list(added.elements())[:max_examples]],
                                removed_ex=[list(r) for r in list(removed.elements())[:max_examples]],
                                rows_differing_by_position=len(edited) + abs(len(a) - len(b)),
                                edits_ex=edited[:max_examples])
    return rep
