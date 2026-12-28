#!/usr/bin/env python3
"""Print-only PDF of Equipment Master, Bucket Master and At-A-Glance.

The tracker xlsx is NOT modified. This script:
  1. copies the three tabs into a print-only workbook (default /workspace/inventory/print/print_copy.xlsx), keeping the
     tracker's own print setup (letter landscape, header rows 1:2 repeated, tab + 'as of' header, page footer);
  2. print-only changes in that copy:
       - zeros show blank on all three tabs (number format 0;-0;;@ on every number / formula cell: quantities, totals, gaps);
       - Equipment Master: 'Our models counted here' (K) and 'Notes / flags' (L) removed, print area A:J, and zoom set by EM_SCALE
         (default 84% = largest that fits 4 pages) with 13.5 pt rows and 0.45 in top / bottom margins; footnote re-merged over B:J with a line saying those columns are
         left off this print;
  3. renders with LibreOffice in two passes so each tab's footer reads 'Page X of N' for that tab.
Usage: python3 make_print.py [tracker.xlsx] [out.pdf] [print_copy.xlsx]
"""
import sys, os, subprocess, tempfile, shutil, datetime as dt
import openpyxl
from openpyxl.styles import Alignment
from openpyxl.utils import get_column_letter

SRC = sys.argv[1] if len(sys.argv) > 1 else "/workspace/inventory/BEC_Inventory_Tracker.xlsx"
OUT = sys.argv[2] if len(sys.argv) > 2 else "/workspace/inventory/print/BEC_Inventory_Print_%s.pdf" % dt.date.today().isoformat()
COPY = sys.argv[3] if len(sys.argv) > 3 else "/workspace/inventory/print/print_copy.xlsx"
TABS = ["Equipment Master", "Bucket Master", "At-A-Glance"]
ZERO_BLANK = "0;-0;;@"          # positive;negative;zero(blank);text
EM_LAST = 10                    # Equipment Master prints A:J (K = 'Our models counted here', L = 'Notes / flags' dropped)
EM_SCALE = int(os.environ.get("EM_SCALE", "84"))   # Equipment Master zoom (Kelly: ~4 pages, text a bit bigger than the old ~75%)
EM_ROW_HT = 13.5                # Equipment Master body row height (pt) - tighter rows so ~4 pages fit at that zoom
EM_MARGIN_TB = 0.45             # Equipment Master top / bottom margin (in); header / footer stay at 0.2
EM_NOTE = (" This print leaves off the tracker's 'Our models counted here' and 'Notes / flags' columns; a model row with no numbers has "
           "nothing on hand or on order (some are flagged 'Not in our data' in the tracker's Notes / flags column).")


def col_px(width):
    return int(width * 7 + 5)   # Excel column width (chars) -> pixels at 96 dpi (Calibri/Aptos 11 default)


def make_copy(path):
    wb = openpyxl.load_workbook(SRC)
    for n in list(wb.sheetnames):
        if n not in TABS:
            del wb[n]
    wb._sheets = [wb[n] for n in TABS]
    wb.active = 0
    for ws in wb.worksheets:
        ws.sheet_view.tabSelected = ws.title == TABS[0]
        # 1) zeros blank (literal 0s and formulas that evaluate to 0)
        for row in ws.iter_rows():
            for c in row:
                v = c.value
                if isinstance(v, bool):
                    continue
                if isinstance(v, (int, float)) or (isinstance(v, str) and v.startswith("=")):
                    c.number_format = ZERO_BLANK
    # 2) Equipment Master without K:L
    ws = wb["Equipment Master"]
    last_row = ws.max_row
    for mr in list(ws.merged_cells.ranges):
        if mr.max_col > EM_LAST:
            r1, c1, r2 = mr.min_row, mr.min_col, mr.max_row
            ws.unmerge_cells(str(mr))
            if c1 <= EM_LAST and (r2 > r1 or EM_LAST > c1):
                ws.merge_cells(start_row=r1, start_column=c1, end_row=r2, end_column=EM_LAST)
    for r in range(1, last_row + 1):
        for c in range(EM_LAST + 1, ws.max_column + 1):
            cell = ws.cell(r, c)
            cell.value = None
            cell.border = openpyxl.styles.Border()
            cell.fill = openpyxl.styles.PatternFill()
    for c in range(EM_LAST + 1, 13):
        ws.column_dimensions[get_column_letter(c)].hidden = True
    # footnote: the long merged text row(s) below the TOTAL row
    for r in range(1, last_row + 1):
        v = ws.cell(r, 2).value
        if isinstance(v, str) and v.startswith("Counts are live from the tracker"):
            ws.cell(r, 2).value = v + EM_NOTE
            ws.cell(r, 2).alignment = Alignment(wrap_text=True, vertical="top")
            ws.row_dimensions[r].height = 80
    ws.print_area = "A1:%s%d" % (get_column_letter(EM_LAST), last_row)
    # explicit zoom (fit-to-width only ever shrinks); capped so A:J never runs wider than the page
    ps, m = ws.page_setup, ws.page_margins
    m.top = m.bottom = EM_MARGIN_TB
    for r in range(3, last_row + 1):
        if ws.row_dimensions[r].height is None:
            ws.row_dimensions[r].height = EM_ROW_HT
    usable_px = (11.0 - (m.left or 0.25) - (m.right or 0.25)) * 96
    total_px = sum(col_px(ws.column_dimensions[get_column_letter(c)].width or 8.43) for c in range(1, EM_LAST + 1))
    scale = max(10, min(EM_SCALE, int(usable_px / total_px * 100) - 2))
    ws.sheet_properties.pageSetUpPr.fitToPage = False
    ps.scale = scale
    ps.fitToWidth = None
    ps.fitToHeight = None
    os.makedirs(os.path.dirname(path), exist_ok=True)
    wb.save(path)
    return scale


def render(src_copy, per_tab_pages, tmpd):
    wb = openpyxl.load_workbook(src_copy)
    for ws in wb.worksheets:
        if per_tab_pages:
            for h in (ws.oddFooter, ws.evenFooter, ws.firstFooter):
                h.center.text = "Page &P of %d" % per_tab_pages[ws.title]
    x = os.path.join(tmpd, "BEC_Inventory_Print.xlsx")
    wb.save(x)
    subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", tmpd, x], check=True, capture_output=True, timeout=300)
    return os.path.join(tmpd, "BEC_Inventory_Print.pdf")


def pages_by_tab(pdf):
    n = int(next(l.split()[1] for l in subprocess.run(["pdfinfo", pdf], capture_output=True, text=True).stdout.splitlines() if l.startswith("Pages")))
    out = []
    for i in range(1, n + 1):
        txt = subprocess.run(["pdftotext", "-f", str(i), "-l", str(i), "-layout", pdf, "-"], capture_output=True, text=True).stdout
        hdr = [l.strip() for l in txt.splitlines() if "BEC Inventory - as of" in l]
        lab = hdr[0] if hdr else txt
        out.append(next((t for t in ("Bucket Master", "At-A-Glance", "Equipment Master") if t in lab), "?"))
    return out


if __name__ == "__main__":
    scale = make_copy(COPY)
    tmpd = tempfile.mkdtemp()
    try:
        seq = pages_by_tab(render(COPY, None, tmpd))
        counts = {t: seq.count(t) for t in TABS}
        pdf = render(COPY, counts, tmpd)
        seq2 = pages_by_tab(pdf)
        os.makedirs(os.path.dirname(OUT), exist_ok=True)
        shutil.move(pdf, OUT)
    finally:
        shutil.rmtree(tmpd, ignore_errors=True)
    print("print copy", COPY, "| Equipment Master scale %d%%" % scale)
    print("PDF", OUT, os.path.getsize(OUT), "bytes;", len(seq2), "pages;", {t: seq2.count(t) for t in TABS}, "| unlabelled pages:", seq2.count("?"))
