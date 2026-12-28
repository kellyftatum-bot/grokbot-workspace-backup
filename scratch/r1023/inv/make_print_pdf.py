#!/usr/bin/env python3
"""Print-ready PDF of Equipment Master, Bucket Master and At-A-Glance, rendered with LibreOffice using the print setup
stored in the tracker (letter landscape, fit to width, header rows repeated, tab + 'as of' header, page footer).
Two passes: the first counts each tab's pages so the footer reads 'Page 2 of 4' per tab (Excel's &N is per sheet; LibreOffice's
is per document). Usage: python3 make_print_pdf.py [tracker.xlsx] [out.pdf]"""
import sys, os, subprocess, tempfile, shutil, datetime as dt
import openpyxl
SRC = sys.argv[1] if len(sys.argv) > 1 else "/workspace/inventory/BEC_Inventory_Tracker.xlsx"
OUT = sys.argv[2] if len(sys.argv) > 2 else "/workspace/inventory/print/BEC_Inventory_Print_%s.pdf" % dt.date.today().isoformat()
TABS = ["Equipment Master", "Bucket Master", "At-A-Glance"]

def render(per_tab_pages, tmpd):
    wb = openpyxl.load_workbook(SRC)
    for n in list(wb.sheetnames):
        if n not in TABS:
            del wb[n]
    wb._sheets = [wb[n] for n in TABS]
    wb.active = 0
    for ws in wb.worksheets:
        ws.sheet_view.tabSelected = ws.title == TABS[0]
        if per_tab_pages:
            for h in (ws.oddFooter, ws.evenFooter, ws.firstFooter):
                h.center.text = "Page &P of %d" % per_tab_pages[ws.title]
    x = os.path.join(tmpd, "BEC_Inventory_Print.xlsx"); wb.save(x)
    subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", tmpd, x], check=True, capture_output=True, timeout=300)
    return os.path.join(tmpd, "BEC_Inventory_Print.pdf")

def pages_by_tab(pdf):
    n = int(next(l.split()[1] for l in subprocess.run(["pdfinfo", pdf], capture_output=True, text=True).stdout.splitlines() if l.startswith("Pages")))
    out = []
    for i in range(1, n + 1):
        txt = subprocess.run(["pdftotext", "-f", str(i), "-l", str(i), "-layout", pdf, "-"], capture_output=True, text=True).stdout
        hdr = [l.strip() for l in txt.splitlines() if "BEC Inventory - as of" in l]      # page header line: '<tab label>   BEC Inventory - as of ...'
        lab = hdr[0] if hdr else txt
        out.append(next((t for t in ("Bucket Master", "At-A-Glance", "Equipment Master") if t in lab), "?"))
    return out

tmpd = tempfile.mkdtemp()
try:
    seq = pages_by_tab(render(None, tmpd))
    counts = {t: seq.count(t) for t in TABS}
    pdf = render(counts, tmpd)
    seq2 = pages_by_tab(pdf)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    shutil.move(pdf, OUT)
finally:
    shutil.rmtree(tmpd, ignore_errors=True)
print("PDF", OUT, os.path.getsize(OUT), "bytes;", len(seq2), "pages;", {t: seq2.count(t) for t in TABS}, "| unlabelled pages:", seq2.count("?"))
