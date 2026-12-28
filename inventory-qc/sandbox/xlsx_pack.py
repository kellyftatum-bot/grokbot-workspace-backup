"""Lossless size reduction for openpyxl-written .xlsx files:
   1) inline strings -> one shared-strings table (each distinct text stored once, like Excel does),
   2) re-zip every part at maximum DEFLATE compression (level 9).
Cell values, styles, formulas, merges, widths, conditional formats etc. are untouched.
Usage: python3 xlsx_pack.py in.xlsx [out.xlsx]   (in place when out is omitted)"""
import re, sys, os, zipfile, tempfile, shutil

SST_CT = '<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml" />'
SST_REL = '<Relationship Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="/xl/sharedStrings.xml" Id="rIdSST1" />'
CELL_RX = re.compile(r'(<c\b[^>]*?) t="inlineStr"([^>]*)><is><t( xml:space="preserve")?>(.*?)</t></is></c>', re.S)
EMPTY_RX = re.compile(r'(<c\b[^>]*?) t="inlineStr"([^>]*)><is><t( xml:space="preserve")?\s*/></is></c>')

def pack(src, dst=None):
    dst = dst or src
    zin = zipfile.ZipFile(src)
    names = zin.namelist()
    parts = {n: zin.read(n) for n in names}
    zin.close()
    if "xl/sharedStrings.xml" in parts:          # already has a table (not openpyxl inline output): just recompress
        sst_parts = None
    else:
        idx, order = {}, []
        def sub(m):
            key = (bool(m.group(3)), m.group(4))
            if key not in idx:
                idx[key] = len(order); order.append(key)
            return '%s t="s"%s><v>%d</v></c>' % (m.group(1), m.group(2), idx[key])
        def sub_empty(m):
            key = (False, "")
            if key not in idx:
                idx[key] = len(order); order.append(key)
            return '%s t="s"%s><v>%d</v></c>' % (m.group(1), m.group(2), idx[key])
        refs = 0
        for n in names:
            if n.startswith("xl/worksheets/sheet") and n.endswith(".xml"):
                x = parts[n].decode("utf-8")
                refs += x.count('t="inlineStr"')
                x = CELL_RX.sub(sub, x)
                x = EMPTY_RX.sub(sub_empty, x)
                parts[n] = x.encode("utf-8")
        if order:
            si = "".join('<si><t%s>%s</t></si>' % (' xml:space="preserve"' if p else "", t) for p, t in order)
            parts["xl/sharedStrings.xml"] = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="%d" uniqueCount="%d">%s</sst>'
                                             % (refs, len(order), si)).encode("utf-8")
            ct = parts["[Content_Types].xml"].decode("utf-8")
            if "sharedStrings" not in ct:
                parts["[Content_Types].xml"] = ct.replace("</Types>", SST_CT + "</Types>").encode("utf-8")
            rel = parts["xl/_rels/workbook.xml.rels"].decode("utf-8")
            if "sharedStrings" not in rel:
                parts["xl/_rels/workbook.xml.rels"] = rel.replace("</Relationships>", SST_REL + "</Relationships>").encode("utf-8")
            names.append("xl/sharedStrings.xml")
    fd, tmp = tempfile.mkstemp(suffix=".xlsx", dir=os.path.dirname(os.path.abspath(dst)))
    os.close(fd)
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zout:
        for n in names:
            zout.writestr(n, parts[n])
    os.chmod(tmp, 0o644)
    shutil.move(tmp, dst)
    return os.path.getsize(dst)

if __name__ == "__main__":
    a = sys.argv[1]; b = sys.argv[2] if len(sys.argv) > 2 else None
    before = os.path.getsize(a)
    print("%s: %d -> %d bytes" % (b or a, before, pack(a, b)))
