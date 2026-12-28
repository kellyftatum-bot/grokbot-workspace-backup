#!/usr/bin/env python3
"""Read-only snapshot of Google Sheet cleanup items. Writes PDF + XLSX only under inventory-qc."""
from reportlab.lib.pagesizes import letter, landscape
from reportlab.lib.units import inch
from reportlab.lib.colors import Color, HexColor, white, black
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_RIGHT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    KeepTogether, HRFlowable, PageBreak, ListFlowable, ListItem,
)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from openpyxl import Workbook
from openpyxl.styles import Font, Fill, PatternFill, Alignment, Border, Side, NamedStyle
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.page import PageMargins

pdfmetrics.registerFont(TTFont("Lib", "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"))
pdfmetrics.registerFont(TTFont("LibBd", "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("LibIt", "/usr/share/fonts/truetype/liberation/LiberationSans-Italic.ttf"))

NAVY = HexColor("#1B365D")
NAVY2 = HexColor("#2C4A6E")
SLATE = HexColor("#334155")
BODY = HexColor("#1E293B")
MUTED = HexColor("#475569")
RULE = HexColor("#CBD5E1")
ROW_ALT = HexColor("#F4F7FA")
HEAD_BG = HexColor("#1B365D")
SANDY = HexColor("#C2410C")  # warm accent, used sparingly
BAND = HexColor("#E8EEF4")
SUM_BG = HexColor("#F1F5F9")
WARN_BG = HexColor("#F8EFE6")
GREEN_BG = HexColor("#ECF3EA")

OUT_PDF = "/workspace/inventory-qc/BEC_Sheet_Cleanup_2026-12-01.pdf"
OUT_XLSX = "/workspace/inventory-qc/BEC_Sheet_Cleanup_2026-12-01.xlsx"

# ---- content (verified against the 2026-12-01 15:23 MT sheet export) ----
ACROSS = [
    ["Sandy Equip. R8\nSpringville Equip. R12",
     "KX018-4R1",
     "KBCGF15CATZD48873",
     "Same serial at two stores. Sandy: Front Lot, with K7966-???? and K7969-3000. Springville: Hill, 0.9 hours, no inventory-count marks.",
     "Decide which store has the unit and remove the other row."],
    ["Springville Equip. R95\nSt. George Equip. R65",
     "SVL75-3HCC",
     "KBCZ053CCT1D54665",
     "Same serial at two stores. Springville: Showroom, AP-HD74LC (2396796), intake 2026-06-15. St. George: Yard, Chris / Paul R. Gooch, Sales Order, AP-HD74CL-2396789, intake 2026-06-12.",
     "Decide which store has the unit and remove the other row."],
    ["Springville Equip. R84\nSt. George Equip. R78",
     "SVL65-2HC",
     "KBCZ021CKSLJ39891",
     "Same serial at two stores; both list bucket AP-HD68LC-2440410. Springville: Alley, Dave / Wasatch Equip Rental, documents sent to customer. St. George: Yard, plus display PFL4648-1189547K, intake 2025-12-22.",
     "Decide which store has the unit and remove the other row."],
    ["Sandy Equip. R3\nSpringville Equip. R4",
     "K008-5",
     "KBCAZ05CJT3A11884\nKBCAZ05CJR3A11884",
     "Serials differ by one character (JT vs JR). Both list mounted attachment K7769-C0172. Sandy: Front Lot. Springville: Hill, 1.7 hours, intake 2026-05-19.",
     "Check the serial plates. If this is one unit, keep one row and remove the other."],
    ["Sandy Equip. R21\nSpringville Equip. R31",
     "KX040-5R3A",
     "KBCDZ18CCT3B16277\nKBCDZ18CCT3B16577",
     "Serials differ by one character (16277 vs 16577). Mounted attachments differ, so these may be two units. Sandy: Overflow, intake 2026-05-04. Springville: North Lot, intake 2026-06-05.",
     "Check the serial plates and keep both rows only if two units are confirmed."],
    ["Sandy Loose R160\nSpringville Loose R62",
     "K7870",
     "K7870-6005",
     "The same quick coupler is listed as on hand at both stores (qty 1 on each row).",
     "Confirm which store has it and remove the other row."],
    ["Sandy Loose R161\nSpringville Loose R63",
     "K7870",
     "K7870-6006",
     "The same quick coupler is listed as on hand at both stores (qty 1 on each row).",
     "Confirm which store has it and remove the other row."],
    ["Sandy Equip. (last R141)\nNot on Sold Sheet",
     "RTVX2-SKLH-1",
     "A5KP1HDBKTG026174",
     "No longer on any tab, including the Sold Sheet. When last listed at Sandy (Done Line): Cory / TFR TO ST. GEORGE / Dealer Transfer - Out, intake 2026-09-03.",
     "Sandy and St. George: confirm whether it arrived. Add it to the St. George tab, or to the Sold Sheet, as appropriate."],
    ["Sandy Equip. (last R225)\nNot on Sold Sheet",
     "L3902HST",
     "KBULMBHRTTGD29328",
     "No longer on any tab, including the Sold Sheet. When last listed at Sandy (front lot): STG / TRANSFER, with LA526-G8464 and L2248-F5453, intake 2026-05-22.",
     "Sandy and St. George: confirm whether it arrived. Add it to the St. George tab, or to the Sold Sheet, as appropriate."],
]

SANDY_ITEMS = [
    ["Sandy Loose R463\nSold Sheet R2147",
     "AP-PFL4648",
     "1190662K",
     "Still on the Sandy loose list (48\" pallet forks, qty 1). Also on Sold Sheet R2147 with SVL75-3HFWVRCC KBCZ053CJT1J60317, Berg Construction (SOLD), status SHIPPED.",
     "If it went with that machine, remove it from the loose list."],
    ["Sandy Loose R18 and R53\nSold Sheet R624",
     "K7769",
     "K7769-1000",
     "On the Sold Sheet (R624) and still on the loose list twice: R18 (qty 1, under the K7769 header) and R53 (qty 1, under the K7969 16\" trenching-bucket header). The K7769 header on R17 also notes this serial.",
     "Confirm it was sold and remove both loose rows (and the header note if it no longer applies)."],
    ["Sandy Equipment R132",
     "(blank)",
     "(blank)",
     "Inventory boxes for 11/5, 11/16, and 11/20 are ticked, Intake Date is 2026-10-22, and PDI is ticked, but model, serial, and branch are blank.",
     "Fill in the unit if this row is still needed, or clear the leftover ticks and dates."],
    ["Sandy Equipment R51",
     "KX080-5",
     "KBCDZ85CTT3B13757",
     "Intake Date (column N) has attachment text already in Wholegood Attachments (column K): DCU6770-866226066480595, K7405-4004, K7402-5003. The unit is on the Front Display.",
     "Enter the real intake date in column N and leave attachments in column K."],
    ["Sandy Equip. column O\n(header row 1)",
     "\u2014",
     "\u2014",
     "Column O has no header. It is the Date-Out column (for example, B2601HSD serial 95127 on R204 has 2026-08-20 there).",
     "Put the Date-Out label back on column O."],
]

STG = [
    ["St. George Equip. R1, col. L",
     "\u2014",
     "\u2014",
     "The header in column L reads 2522422 instead of a column name. Column L holds mounted / wholegood attachments (104 units have an entry there).",
     "Change the header in L1 to \u201cMounted Attachments\u201d (or \u201cWholegood Attachments\u201d)."],
    ["St. George Equip. R18\nSold Sheet R2020",
     "KX040\n(Sold Sheet: KX040-5R3A)",
     "12147",
     "Only a short serial is recorded. Column L notes \u201cRental Confusion.\u201d Sold Sheet R2020 lists KX040-5R3A serial 12147 at St. George Yard, Sever, Dealer Rental Fleet, dated 2026-04-29.",
     "Record the full serial and confirm whether this is rental fleet, should stay on the equipment tab, or should be on the Sold Sheet."],
    ["St. George Loose R88 and R94",
     "K7875A",
     "K7875A-2493752",
     "The same 24\" bucket serial is listed twice under the K7875A header.",
     "Keep one row per physical attachment and remove the duplicate."],
]

MOUNTED = [
    # Loose row, Part, Serial, Machine, Machine serial, Eq row, Note (short)
    ["209", "BB1266", "2489261", "L3302HST", "KBULVAHRPTGHF0342", "143", "Listed as BB1260-2489261"],
    ["252", "AP-HD80LC", "2382273", "SVL97-3HCC", "KBCZ065CAT1H25188", "93", "Listed as SP-HD80LC-2382273"],
    ["253", "AP-HD80LC", "2382271", "SVL65-2SHCC", "KBCZ022CCTLJ52183", "75", ""],
    ["254", "AP-HD80LC", "2382275", "SVL110-3HFCC", "KBCZ071CAT1F10860", "98", "Listed as AP-HD2382275"],
    ["255", "AP-HD80LC", "2382274", "SVL97-3HCC", "KBCZ065CJT1G25099", "94", ""],
    ["256", "AP-HD80LC", "2382272", "SVL97-3HCC", "KBCZ065CCT1C21804", "95", ""],
    ["263", "AP-HD74LC", "2396788", "SVL75-3HCC", "KBCZ053CCT1H58203", "81", ""],
    ["264", "AP-HD74LC", "2396790", "SVL75-3HCC", "KBCZ053CCS1M49827", "83", ""],
    ["265", "AP-HD74LC", "2396651", "SVL75-3HCC", "KBCZ053CKS1M50859", "85", ""],
    ["267", "AP-HD74LC", "2396787", "SVL75-3HCC", "KBCZ053CCT1G57008", "82", ""],
    ["268", "AP-HD74LC", "2396789", "SVL75-3HCC", "KBCZ053CCT1D54665", "65", "Listed as AP-HD74CL-2396789"],
    ["269", "AP-HD74LC", "2396652", "SVL75-3HCC", "KBCZ053CAS1M50933", "80", ""],
    ["270", "AP-HD74LC", "2495542", "SSV65PHRC", "KBCZ131CTTGB28807", "61", ""],
    ["274", "AP-HD74LC", "2398595", "SSV75PHRC", "45451", "68", "Loose row: moved to SSV75-45451"],
    ["276", "AP-HD74LC", "2441834", "SSV75P", "KBCZ141CCSGF43877", "69", ""],
    ["277", "AP-HD74LC", "2441833", "SVL65-2SHCC", "KBCZ022CTTLH52092", "74", ""],
    ["284", "AP-68LC", "2529952", "SSV65PHRC", "KBCZ131CJTGB28777", "60", ""],
    ["288", "AP-HD68LC", "2460092", "SVL65-2SHCC", "KBCZ022CCTLA50952", "76", "Loose row: installed on SVL65-2 sn 50952"],
    ["289", "AP-HD68LC", "2460091", "SSV65PHRC", "KBCZ131CVTGB28720", "62", "Loose row: installed on SSV65-28720"],
    ["314", "AP-PFL4648", "1189546K", "SSV65PHFRC", "KBCZ131CVTGA28620", "63", "Loose row: On Display in Showroom"],
]

USED = [
    ["Used Equipment R7\nSold Sheet R974",
     "SVL65-2 / SVL75-2",
     "37955 / 66166",
     "SVL65-2 serial 37955 is no longer on the Used tab. R7 now lists SVL75-2 serial 66166 (2022, 185 hours). 37955 appears only on Sold Sheet R974 as SVL65-2HC, a 2025-06-23 sale at St. George (Angelea Gazier).",
     "Confirm whether 37955 is still in used inventory as a trade-in, and that 66166 is the correct unit to list."],
    ["Used Equipment\n(no longer listed)",
     "KX040-4R1A",
     "49329",
     "This unit is no longer on the Used Equipment tab or elsewhere on the sheet.",
     "Confirm the disposition and record it on the Sold Sheet or Used tab as appropriate."],
]



def styles():
    ss = getSampleStyleSheet()
    ss.add(ParagraphStyle(
        "kicker", fontName="LibBd", fontSize=8, leading=10, textColor=NAVY,
        tracking=0.6, spaceAfter=1,
    ))
    ss.add(ParagraphStyle(
        "doctitle", fontName="LibBd", fontSize=15, leading=18, textColor=NAVY, spaceAfter=1,
    ))
    ss.add(ParagraphStyle(
        "intro", fontName="Lib", fontSize=8, leading=10.5, textColor=BODY, spaceAfter=4,
    ))
    ss.add(ParagraphStyle(
        "sec", fontName="LibBd", fontSize=9.5, leading=12, textColor=NAVY,
        spaceBefore=5, spaceAfter=2,
    ))
    ss.add(ParagraphStyle(
        "secnote", fontName="LibIt", fontSize=7, leading=9, textColor=MUTED, spaceAfter=2,
    ))
    ss.add(ParagraphStyle(
        "th", fontName="LibBd", fontSize=6.5, leading=8.2, textColor=white, alignment=TA_LEFT,
    ))
    ss.add(ParagraphStyle(
        "td", fontName="Lib", fontSize=6.5, leading=8.2, textColor=BODY, alignment=TA_LEFT,
    ))
    ss.add(ParagraphStyle(
        "tdb", fontName="LibBd", fontSize=6.5, leading=8.2, textColor=BODY, alignment=TA_LEFT,
    ))
    ss.add(ParagraphStyle(
        "sumlab", fontName="Lib", fontSize=7, leading=9, textColor=MUTED, alignment=TA_CENTER,
    ))
    ss.add(ParagraphStyle(
        "sumn", fontName="LibBd", fontSize=13, leading=15, textColor=NAVY, alignment=TA_CENTER,
    ))
    ss.add(ParagraphStyle(
        "sumsub", fontName="Lib", fontSize=6.5, leading=8.5, textColor=SLATE, alignment=TA_CENTER,
    ))
    ss.add(ParagraphStyle(
        "foot", fontName="Lib", fontSize=7, leading=9, textColor=MUTED, alignment=TA_LEFT,
    ))
    return ss


def P(text, style):
    return Paragraph(str(text).replace("\n", "<br/>"), style)


def header_footer(canvas, doc):
    canvas.saveState()
    w, h = landscape(letter)
    canvas.setFillColor(NAVY)
    canvas.rect(0, h - 18, w, 18, fill=1, stroke=0)
    canvas.setFillColor(white)
    canvas.setFont("LibBd", 7.5)
    canvas.drawString(0.5 * inch, h - 13, "BONNEVILLE EQUIPMENT  ·  Wholegoods inventory")
    canvas.setFont("Lib", 7.5)
    canvas.drawRightString(w - 0.5 * inch, h - 13, "Internal — for store review")
    canvas.setFillColor(HexColor("#C2410C"))
    canvas.rect(0, h - 21, w, 3, fill=1, stroke=0)
    canvas.setFillColor(NAVY)
    canvas.rect(0, 0, w, 22, fill=1, stroke=0)
    canvas.setFillColor(white)
    canvas.setFont("Lib", 7)
    canvas.drawString(0.5 * inch, 8, "Sheet as of 2026-12-01 15:23 MT  ·  Please update the wholegoods sheet; this handout is a snapshot only.")
    canvas.setFont("Lib", 7)
    canvas.drawRightString(w - 0.5 * inch, 8, f"Page {doc.page} of 2")
    canvas.restoreState()


def make_table(ss, rows, col_widths):
    header = ["Tab / Row", "Model", "Serial", "What's wrong", "Action needed"]
    data = [[P(h, ss["th"]) for h in header]]
    for r in rows:
        data.append([
            P(r[0], ss["tdb"]),
            P(r[1], ss["td"]),
            P(r[2], ss["tdb"]),
            P(r[3], ss["td"]),
            P(r[4], ss["td"]),
        ])
    t = Table(data, colWidths=col_widths, repeatRows=1)
    cmds = [
        ("BACKGROUND", (0, 0), (-1, 0), HEAD_BG),
        ("TEXTCOLOR", (0, 0), (-1, 0), white),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 2.4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 2.4),
        ("GRID", (0, 0), (-1, -1), 0.35, RULE),
        ("BOX", (0, 0), (-1, -1), 0.6, NAVY),
        ("BACKGROUND", (0, 1), (-1, 1), white),
    ]
    for i in range(1, len(data)):
        if i % 2 == 0:
            cmds.append(("BACKGROUND", (0, i), (-1, i), ROW_ALT))
    t.setStyle(TableStyle(cmds))
    return t


def make_mounted(ss, col_widths):
    header = ["Loose row", "Part", "Serial", "Also listed on (machine)", "Machine serial", "Eq. row", "Note"]
    data = [[P(h, ss["th"]) for h in header]]
    for r in MOUNTED:
        data.append([
            P(r[0], ss["td"]),
            P(r[1], ss["td"]),
            P(r[2], ss["tdb"]),
            P(r[3], ss["td"]),
            P(r[4], ss["tdb"]),
            P(r[5], ss["td"]),
            P(r[6], ss["td"]),
        ])
    t = Table(data, colWidths=col_widths, repeatRows=1)
    cmds = [
        ("BACKGROUND", (0, 0), (-1, 0), HEAD_BG),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 1.6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 1.6),
        ("GRID", (0, 0), (-1, -1), 0.3, RULE),
        ("BOX", (0, 0), (-1, -1), 0.6, NAVY),
        ("ALIGN", (0, 1), (0, -1), "CENTER"),
        ("ALIGN", (5, 1), (5, -1), "CENTER"),
    ]
    for i in range(1, len(data)):
        if i % 2 == 0:
            cmds.append(("BACKGROUND", (0, i), (-1, i), ROW_ALT))
    t.setStyle(TableStyle(cmds))
    return t


def build_pdf():
    ss = styles()
    doc = SimpleDocTemplate(
        OUT_PDF,
        pagesize=landscape(letter),
        leftMargin=0.45 * inch,
        rightMargin=0.45 * inch,
        topMargin=0.38 * inch,
        bottomMargin=0.34 * inch,
        title="BEC Wholegoods Sheet — Cleanup Items, 2026-12-01",
        author="Kelly Ferguson",
        subject="Wholegoods sheet cleanup items for Sandy, Springville, and St. George",
    )
    usable = landscape(letter)[0] - 0.9 * inch
    # Tab, Model, Serial, What's wrong, Action
    cols = [1.55*inch, 1.05*inch, 1.55*inch, 3.05*inch, 2.60*inch]
    cols[-1] = cols[-1] + (usable - sum(cols))

    story = []
    story.append(Paragraph("BEC WHOLEGOODS SHEET", ss["kicker"]))
    story.append(Paragraph("Cleanup Items, 2026-12-01", ss["doctitle"]))
    story.append(Paragraph(
        "Sheet as of <b>2026-12-01 15:23 MT</b>. Please review the items for your store and correct the wholegoods sheet "
        "so each unit and attachment is listed in one place, with complete details. Shared items are listed first.",
        ss["intro"],
    ))

    # summary counts
    sum_data = [
        [P("SANDY", ss["sumlab"]), P("SPRINGVILLE", ss["sumlab"]),
         P("ST. GEORGE", ss["sumlab"]), P("USED TAB", ss["sumlab"]),
         P("ACROSS STORES", ss["sumlab"])],
        [P("12", ss["sumn"]), P("7", ss["sumn"]), P("8", ss["sumn"]),
         P("2", ss["sumn"]), P("9", ss["sumn"])],
        [P("items to review,<br/>including shared listings", ss["sumsub"]),
         P("items to review,<br/>all are shared listings", ss["sumsub"]),
         P("items to review,<br/>including shared listings", ss["sumsub"]),
         P("items to confirm<br/>on the Used tab", ss["sumsub"]),
         P("units or attachments<br/>listed at two stores, or in transit", ss["sumsub"])],
    ]
    st = Table(sum_data, colWidths=[usable/5.0]*5)
    st.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), SUM_BG),
        ("BOX", (0, 0), (-1, -1), 0.6, NAVY),
        ("INNERGRID", (0, 0), (-1, -1), 0.4, RULE),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, 0), 3),
        ("BOTTOMPADDING", (0, -1), (-1, -1), 3),
        ("TOPPADDING", (0, 1), (-1, 1), 0),
        ("BOTTOMPADDING", (0, 1), (-1, 1), 0),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
    ]))
    story.append(st)
    story.append(Paragraph(
        "Counts include items that involve more than one location, so a shared serial is counted for each store that lists it. "
        "Springville’s items all appear in Across Stores.",
        ss["secnote"],
    ))

    story.append(Paragraph("Across stores", ss["sec"]))
    story.append(Paragraph(
        "Duplicate or near-duplicate serials, attachments listed at two stores, and two units last noted as in transit from Sandy to St. George that are no longer on the sheet.",
        ss["secnote"],
    ))
    story.append(make_table(ss, ACROSS, cols))

    story.append(Paragraph("Sandy", ss["sec"]))
    story.append(make_table(ss, SANDY_ITEMS, cols))

    story.append(Paragraph("Springville", ss["sec"]))
    story.append(Paragraph(
        "No Springville-only items. Please review the Across Stores section: the KX018-4R1, SVL75-3HCC, and SVL65-2HC serials listed at a second store; the K008-5 and KX040-5R3A near-duplicate pairs; and K7870-6005 and K7870-6006, which are also on the Sandy loose list.",
        ss["intro"],
    ))

    story.append(Paragraph("St. George", ss["sec"]))
    story.append(make_table(ss, STG, cols))
    story.append(Paragraph(
        "Loose attachments also listed on a machine (St. George Loose Attachments and St. George Equipment column L). "
        "Confirm whether each is on the machine or on the shelf, and keep it on only one list. "
        "A few machine entries use a slightly different part code; the serial still matches.",
        ss["secnote"],
    ))
    # two side-by-side compact lists; one line per attachment
    def mounted_half(rows):
        header = ["Loose", "Part", "Serial", "Also listed on"]
        data = [[P(h, ss["th"]) for h in header]]
        for r in rows:
            listed = "%s, R%s" % (r[3], r[5])
            if r[6]:
                listed += " — %s" % r[6]
            listed += "<br/><font color='#334155'>%s</font>" % r[4]
            data.append([
                P(r[0], ss["td"]), P(r[1], ss["td"]), P(r[2], ss["tdb"]),
                P(listed, ss["td"]),
            ])
        hw = usable/2.0 - 5
        mcols = [0.48*inch, 0.82*inch, 0.92*inch, hw - (0.48+0.82+0.92)*inch]
        tbl = Table(data, colWidths=mcols, repeatRows=0)
        cmds = [
            ("BACKGROUND", (0, 0), (-1, 0), HEAD_BG),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("LEFTPADDING", (0, 0), (-1, -1), 3),
            ("RIGHTPADDING", (0, 0), (-1, -1), 3),
            ("TOPPADDING", (0, 0), (-1, -1), 1.8),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 1.8),
            ("GRID", (0, 0), (-1, -1), 0.3, RULE),
            ("BOX", (0, 0), (-1, -1), 0.6, NAVY),
            ("ALIGN", (0, 1), (0, -1), "CENTER"),
        ]
        for i in range(1, len(data)):
            if i % 2 == 0:
                cmds.append(("BACKGROUND", (0, i), (-1, i), ROW_ALT))
        tbl.setStyle(TableStyle(cmds))
        return tbl
    mid = (len(MOUNTED) + 1) // 2
    pair = Table([[mounted_half(MOUNTED[:mid]), mounted_half(MOUNTED[mid:])]],
                 colWidths=[usable/2.0, usable/2.0])
    pair.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (0, 0), 0),
        ("RIGHTPADDING", (0, 0), (0, 0), 5),
        ("LEFTPADDING", (1, 0), (1, 0), 5),
        ("RIGHTPADDING", (1, 0), (1, 0), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ]))
    story.append(pair)

    story.append(Paragraph("Used tab", ss["sec"]))
    story.append(make_table(ss, USED, cols))

    doc.build(story, onFirstPage=header_footer, onLaterPages=header_footer)
    print("wrote", OUT_PDF)


def style_header_row(ws, row, cols):
    fill = PatternFill("solid", fgColor="1B365D")
    font = Font(name="Calibri", bold=True, color="FFFFFF", size=10)
    thin = Border(
        left=Side(style="thin", color="CBD5E1"),
        right=Side(style="thin", color="CBD5E1"),
        top=Side(style="thin", color="CBD5E1"),
        bottom=Side(style="thin", color="CBD5E1"),
    )
    for c in range(1, cols+1):
        cell = ws.cell(row, c)
        cell.fill = fill
        cell.font = font
        cell.alignment = Alignment(vertical="center", wrap_text=True)
        cell.border = thin


def write_rows(ws, start, rows, widths):
    thin = Border(
        left=Side(style="thin", color="CBD5E1"),
        right=Side(style="thin", color="CBD5E1"),
        top=Side(style="thin", color="CBD5E1"),
        bottom=Side(style="thin", color="CBD5E1"),
    )
    body = Font(name="Calibri", size=10, color="1E293B")
    bold = Font(name="Calibri", bold=True, size=10, color="1E293B")
    alt = PatternFill("solid", fgColor="F4F7FA")
    for i, r in enumerate(rows):
        rr = start + i
        for c, val in enumerate(r, 1):
            cell = ws.cell(rr, c, val)
            cell.font = bold if c in (1, 3) else body
            cell.alignment = Alignment(vertical="top", wrap_text=True)
            cell.border = thin
            if i % 2 == 1:
                cell.fill = alt
        # rough row height from longest wrapped field
        longest = max(len(str(x)) for x in r)
        ws.row_dimensions[rr].height = min(75, max(36, longest / 4.2))
    for i, w in enumerate(widths, 1):
        ws.column_dimensions[get_column_letter(i)].width = w


def build_xlsx():
    wb = Workbook()
    # ---- Summary + items ----
    ws = wb.active
    ws.title = "Cleanup items"
    ws.page_setup.orientation = "landscape"
    ws.page_setup.paperSize = ws.PAPERSIZE_TABLOID
    ws.page_setup.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.page_setup.horizontalCentered = True
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_margins = PageMargins(left=0.4, right=0.4, top=0.5, bottom=0.4, header=0.25, footer=0.25)
    ws.print_title_rows = "1:6"
    ws.oddHeader.left.text = "Bonneville Equipment  ·  Wholegoods inventory"
    ws.oddFooter.left.text = "Sheet as of 2026-12-01 15:23 MT  ·  Snapshot only; please update the wholegoods sheet."
    ws.oddFooter.right.text = "Page &P of &N"

    ws.merge_cells("A1:E1")
    ws["A1"] = "BEC Wholegoods Sheet — Cleanup Items, 2026-12-01"
    ws["A1"].font = Font(name="Calibri", bold=True, size=16, color="1B365D")
    ws["A1"].alignment = Alignment(vertical="center")
    ws.row_dimensions[1].height = 22

    ws.merge_cells("A2:E2")
    ws["A2"] = (
        "Sheet as of 2026-12-01 15:23 MT. Please review the items for your store and correct the wholegoods sheet "
        "so each unit and attachment is listed in one place, with complete details. Items that involve more than one store are listed first. "
        "Counts include shared listings, so a serial listed at two stores is counted for each store."
    )
    ws["A2"].font = Font(name="Calibri", size=10, color="1E293B")
    ws["A2"].alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[2].height = 36

    # summary
    labels = ["Sandy — 12 items to review, including shared listings",
              "Springville — 7 items, all in Across Stores",
              "St. George — 8 items to review, including shared listings",
              "Used tab — 2 items to confirm",
              "Across stores — 9 items (two stores, or in transit)"]
    fill = PatternFill("solid", fgColor="E8EEF4")
    for i, lab in enumerate(labels, 1):
        cell = ws.cell(3, i, lab)
        cell.fill = fill
        cell.font = Font(name="Calibri", bold=True, size=9, color="1B365D")
        cell.alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[3].height = 28

    headers = ["Tab / Row", "Model", "Serial", "What's wrong", "Action needed"]
    widths = [32, 22, 32, 70, 55]

    r = 5
    sections = [
        ("Across stores", ACROSS),
        ("Sandy", SANDY_ITEMS),
        ("Springville", [[
            "See Across Stores",
            "—",
            "—",
            "No Springville-only items. Please review the Across Stores section: the KX018-4R1, SVL75-3HCC, and SVL65-2HC serials listed at a second store; the K008-5 and KX040-5R3A near-duplicate pairs; and K7870-6005 and K7870-6006, which are also on the Sandy loose list.",
            "See the Across Stores rows that include Springville.",
        ]]),
        ("St. George", STG),
        ("Used tab", USED),
    ]
    for title, rows in sections:
        ws.merge_cells(start_row=r, start_column=1, end_row=r, end_column=5)
        cell = ws.cell(r, 1, title)
        cell.font = Font(name="Calibri", bold=True, size=12, color="1B365D")
        cell.alignment = Alignment(vertical="center")
        ws.row_dimensions[r].height = 18
        r += 1
        for c, h in enumerate(headers, 1):
            ws.cell(r, c, h)
        style_header_row(ws, r, 5)
        r += 1
        write_rows(ws, r, rows, widths)
        r += len(rows) + 1

    ws.freeze_panes = "A5"
    ws.auto_filter.ref = None
    ws.print_area = f"A1:E{r-1}"
    ws.sheet_view.showGridLines = False

    # mounted sheet
    wm = wb.create_sheet("St. George mounted list")
    wm.page_setup.orientation = "landscape"
    wm.page_setup.fitToPage = True
    wm.page_setup.fitToWidth = 1
    wm.page_setup.fitToHeight = 1
    wm.sheet_properties.pageSetUpPr.fitToPage = True
    wm.page_margins = PageMargins(left=0.4, right=0.4, top=0.5, bottom=0.4)
    wm.merge_cells("A1:G1")
    wm["A1"] = "St. George — loose attachments also listed on a machine (column L)"
    wm["A1"].font = Font(name="Calibri", bold=True, size=14, color="1B365D")
    wm.merge_cells("A2:G2")
    wm["A2"] = (
        "Sheet as of 2026-12-01 15:23 MT. Loose tab: St. George Loose Attachments. Machine tab: St. George Equipment, column L. "
        "For each row, confirm whether the attachment is on the machine or on the shelf, and keep it on only one list. "
        "A few machine entries use a slightly different part code; the serial still matches."
    )
    wm["A2"].font = Font(name="Calibri", size=10, color="1E293B")
    wm["A2"].alignment = Alignment(wrap_text=True, vertical="center")
    wm.row_dimensions[2].height = 36
    mheaders = ["Loose row", "Part", "Serial", "Also listed on (machine)", "Machine serial", "Eq. row", "Note"]
    for c, h in enumerate(mheaders, 1):
        wm.cell(4, c, h)
    style_header_row(wm, 4, 7)
    write_rows(wm, 5, MOUNTED, [12, 16, 20, 22, 26, 12, 55])
    wm.freeze_panes = "A5"
    wm.sheet_view.showGridLines = False
    wm.print_area = f"A1:G{4+len(MOUNTED)}"
    wm.oddFooter.left.text = "Sheet as of 2026-12-01 15:23 MT"
    wm.oddFooter.right.text = "Page &P of &N"

    wb.save(OUT_XLSX)
    print("wrote", OUT_XLSX)


if __name__ == "__main__":
    build_pdf()
    build_xlsx()
