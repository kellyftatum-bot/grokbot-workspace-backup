import openpyxl, subprocess, glob, os, sys
from PIL import Image, ImageChops
SRC = "/workspace/inventory/BEC_Inventory_Tracker.xlsx"; D = "/workspace/scratch/preview"
import sys
JOBS = {"em": ("Equipment Master", "em", "/workspace/inventory/equipment_master_preview.png"),
        "bm": ("Bucket Master", "bm", "/workspace/inventory/bucket_master_preview.png"),
        "aag": ("At-A-Glance", "aag", "/workspace/inventory/at_a_glance_preview.png")}
for tab, tag, outp in [JOBS[j] for j in (sys.argv[1:] or ["em", "bm", "aag"])]:
    wb = openpyxl.load_workbook(SRC)
    for n in wb.sheetnames:
        if n != tab:
            del wb[n]
    ws = wb[tab]
    ws.print_title_rows = "1:2"
    ws.page_margins.left = ws.page_margins.right = 0.25; ws.page_margins.top = ws.page_margins.bottom = 0.3
    x = os.path.join(D, tag + ".xlsx"); wb.save(x)
    for f in glob.glob(os.path.join(D, tag + "-*.png")) + glob.glob(os.path.join(D, tag + ".pdf")):
        os.remove(f)
    subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", D, x], check=True, capture_output=True, timeout=240)
    subprocess.run(["pdftoppm", "-r", "110", "-png", os.path.join(D, tag + ".pdf"), os.path.join(D, tag)], check=True)
    pages = sorted(glob.glob(os.path.join(D, tag + "-*.png")), key=lambda p: int(p.rsplit("-", 1)[1].split(".")[0]))
    ims = []
    for p in pages:
        im = Image.open(p).convert("RGB")
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bb = ImageChops.difference(im, bg).getbbox()
        ims.append(im.crop(bb) if bb else im)
    W = max(i.width for i in ims); H = sum(i.height for i in ims)
    out = Image.new("RGB", (W, H), "white"); y = 0
    for i in ims:
        out.paste(i, (0, y)); y += i.height
    out.save(outp)
    print(tab, len(pages), "pages", out.size)
    print(subprocess.run("pdftotext -layout %s - | grep -E 'TOTAL:|All attachments|All machines|Attachments on|Other '" % os.path.join(D, tag + ".pdf"), shell=True, capture_output=True, text=True).stdout)
