from reportlab.lib.pagesizes import inch
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import stringWidth as sw

pdfmetrics.registerFont(TTFont("LN", "/usr/share/fonts/truetype/liberation/LiberationSansNarrow-Regular.ttf"))
pdfmetrics.registerFont(TTFont("LNB", "/usr/share/fonts/truetype/liberation/LiberationSansNarrow-Bold.ttf"))
REG, BOLD = "LN", "LNB"

# Source of truth: Kelly's attached spreadsheet image (Dec 17, 2026)
rows = [
("Abby Borsom","","218","Service",""),
("Adam West","","225","Accounting",""),
("Andy Lambrose","385-302-0932","106","Springville Manager",""),
("Austin Wiley","","104","Springville Parts",""),
("Brendon Pugh","801-875-7186","","Tech",""),
("Chris Wood","435-990-1126","","Sales","Cedar City & St. George"),
("Cory Hansen","385-255-0087","","St. George Manager",""),
("Dave Anderson","801-971-5193","","Sales","Herriman to Pleasant Grove"),
("Jason Duchow","385-253-2553","217","Service Manager",""),
("Jessica Hampton","801-918-4922","221","Rental/Sales",""),
("John Knudsen","","216","Service",""),
("Jordan Mcanarney","801-554-7740","","Sales","East Side of the Valley"),
("Kaden Valerio","385-695-9363","","Sales","Lindon to Beaver"),
("Kara Lamb","","219","Accounting",""),
("Kelly Ferguson","","226","General Administrator",""),
("Kenny Owens","385-695-0069","","Sales","West Side of the Valley"),
("Laura Dickson","801-230-9159","213","Parts Manager",""),
("Mark Hooton","435-218-7283","","Service","St. George"),
("Mark Eddy","801-550-1799","","Driver",""),
("Monika Griff","","224","Accounting","Screen Calls"),
("Randy Adams","801-750-5786","","Sales","North of the Valley"),
("Ryan McFate","801-472-3869","","Yard",""),
("Ryley Helco","","214","Parts",""),
("Scott","801-584-9041","222","General Manager","Screen Calls"),
("Seaver Mounarath","","228","Financing",""),
("Skip Francone","385-434-8958","220","Sales","Government Contracts"),
("TJ Lark","385-281-3422","227","Parts and Service Director",""),
("Victor Baert","801-875-7182","223","Tractor/Used Equipment Sales",""),
("Wendell Flores","","215","Parts",""),
]
mains = [("Parts","651"),("Service","652"),("Sandy Main","801-566-8891"),
         ("Springville Main","801-489-0593"),("St. George Main","435-218-7283")]

W, H = 6*inch, 4*inch
OUT = "/workspace/bec-contact-card/BEC_Employee_Contact_Card_4x6.pdf"
c = canvas.Canvas(OUT, pagesize=(W, H))
c.setTitle("BEC Employee Contact List")

M = 0.07*inch
GAP = 5
half = (W - 2*M - GAP) / 2
FS = 8.0
# column offsets within a half: name, cell, ext, role/notes
cols = [1.5, 63.5, 108, 124]
PADR = 2
avail = half - cols[3] - PADR

def split_words(text):
    words = text.split(" ")
    best = None
    for i in range(1, len(words)):
        a, b = " ".join(words[:i]), " ".join(words[i:])
        if sw(a, REG, FS) <= avail and sw(b, REG, FS) <= avail:
            score = abs(sw(a, REG, FS) - sw(b, REG, FS))
            if best is None or score < best[0]:
                best = (score, a, b)
    if best is None:
        raise SystemExit("cannot fit: " + text)
    return [best[1], best[2]]

def role_lines(role, note):
    """Lines for Role / Notes cell: each line is (text, note_or_None)."""
    if note:
        full = role + " - " + note
        if sw(full, REG, FS) <= avail and note != "Screen Calls" or (note == "Screen Calls" and sw(full, BOLD, FS) + 3 <= avail):
            return [(role + " - ", note)]
        return [(role, None), ("", note)]
    if sw(role, REG, FS) <= avail:
        return [(role, None)]
    return [(t, None) for t in split_words(role)]

left, right = rows[:15], rows[15:]
LL = [role_lines(r[3], r[4]) for r in left]
LR = [role_lines(r[3], r[4]) for r in right]

top = H - M
# title (Penny style: plain bold centered)
c.setFillGray(0)
c.setFont(BOLD, 12)
c.drawCentredString(W/2, top - 11, "EMPLOYEE CONTACT LIST")

# footer
foot_h = 25
foot_bot = M
foot_top = foot_bot + foot_h

hdr_h = 11.5
hdr_top = top - 16
body_top = hdr_top - hdr_h
body_bot = foot_top + 4

def draw_screen(x, y, text):
    c.setFont(BOLD, FS)
    w = sw(text, BOLD, FS)
    c.setFillGray(0.75)
    c.roundRect(x - 1.5, y - 2.0, w + 3.5, FS + 2.6, 1.6, stroke=0, fill=1)
    c.setFillGray(0)
    c.drawString(x, y, text)

def block(x0, data, lines, n_units):
    # header
    c.setFillGray(0.80)
    c.rect(x0, hdr_top - hdr_h, half, hdr_h, stroke=0, fill=1)
    c.setFillGray(0)
    c.setFont(BOLD, 7.6)
    hy = hdr_top - hdr_h + 3.3
    for t, dx in zip(["Name", "Cell", "Ext", "Role / Notes"], cols):
        c.drawString(x0 + dx, hy, t)
    unit = (body_top - body_bot) / n_units
    yy = body_top
    for i, ((n, p, e, r, note), ls) in enumerate(zip(data, lines)):
        rh = unit * len(ls)
        if i % 2 == 0:
            c.setFillGray(0.92)
            c.rect(x0, yy - rh, half, rh, stroke=0, fill=1)
        c.setFillGray(0)
        lh = FS + 1.8
        block_h = lh * (len(ls) - 1) + FS
        first = yy - (rh - block_h) / 2 - FS + 1.0
        c.setFont(BOLD, FS)
        c.drawString(x0 + cols[0], first, n)
        c.setFont(REG, FS)
        c.drawString(x0 + cols[1], first, p)
        c.drawString(x0 + cols[2], first, e)
        for k, (t, nt) in enumerate(ls):
            by = first - k * lh
            x = x0 + cols[3]
            if nt is None:
                c.setFont(REG, FS)
                c.drawString(x, by, t)
                if sw(t, REG, FS) > avail:
                    print("OVERFLOW", n, t)
            else:
                if t:
                    c.setFont(REG, FS)
                    c.drawString(x, by, t)
                    x += sw(t, REG, FS)
                if nt == "Screen Calls":
                    draw_screen(x, by, nt)
                else:
                    c.setFont(REG, FS)
                    c.drawString(x, by, nt)
                fnt = BOLD if nt == "Screen Calls" else REG
                if x + sw(nt, fnt, FS) > x0 + cols[3] + avail + 0.5:
                    print("OVERFLOW", n, nt)
        # check name/cell collisions
        if sw(n, BOLD, FS) > cols[1] - cols[0] - 3:
            print("NAME WIDE", n)
        yy -= rh
    c.setLineWidth(0.5)
    c.setStrokeGray(0.3)
    c.rect(x0, yy, half, body_top - yy + hdr_h, stroke=1, fill=0)
    c.line(x0, body_top, x0 + half, body_top)
    c.setStrokeGray(0)

ul = sum(len(l) for l in LL)
ur = sum(len(l) for l in LR)
n_units = max(ul, ur)
block(M, left, LL, ul)
block(M + half + GAP, right, LR, ur)

# footer band
c.setFillGray(0.85)
c.rect(M, foot_bot, W - 2*M, foot_h, stroke=0, fill=1)
c.setStrokeGray(0.3); c.setLineWidth(0.5)
c.rect(M, foot_bot, W - 2*M, foot_h, stroke=1, fill=0)
c.setStrokeGray(0)
c.setFillGray(0)
c.setFont(BOLD, 7.6)
c.drawString(M + 4, foot_top - 9, "Departments & Main Lines")
items = mains
# lay out on one line, evenly
widths = [sw(n, BOLD, 8) + 5 + sw(v, REG, 8) for n, v in items]
total = sum(widths)
space = (W - 2*M - 8 - total) / (len(items) - 1)
x = M + 4
fy = foot_bot + 5
for (n, v), w in zip(items, widths):
    c.setFont(BOLD, 8)
    c.drawString(x, fy, n)
    c.setFont(REG, 8)
    c.drawString(x + sw(n, BOLD, 8) + 5, fy, v)
    x += w + space

c.save()
print("half", round(half, 1), "avail", round(avail, 1), "units", ul, ur)
for r, l in zip(rows, LL + LR):
    print(r[0], "|", l)
