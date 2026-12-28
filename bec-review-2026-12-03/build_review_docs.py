#!/usr/bin/env python3
"""Build Kelly Ferguson's one-year review bulletin and Q&A prep sheet."""

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.oxml import OxmlElement
from docx.oxml.ns import qn, nsmap
from docx.shared import Cm, Inches, Pt, RGBColor, Emu, Twips
from docx.enum.style import WD_STYLE_TYPE

NAVY = RGBColor(0x1B, 0x3A, 0x4B)
ORANGE = RGBColor(0xC4, 0x5C, 0x26)
SLATE = RGBColor(0x3D, 0x4A, 0x54)
BODY = RGBColor(0x22, 0x22, 0x22)
RULE = "C45C26"
HEADER_BG = "1B3A4B"
ALT_BG = "F6F1EB"
CREAM = "FBF7F2"

OUT = "/workspace/bec-review-2026-12-03"


def set_run_font(run, name="Carlito", size=11, bold=False, italic=False, color=BODY):
    run.font.name = name
    run._element.rPr.rFonts.set(qn("w:eastAsia"), name)
    run.font.size = Pt(size)
    run.bold = bold
    run.italic = italic
    run.font.color.rgb = color


def shade_cell(cell, hex_color):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_color)
    tcPr.append(shd)


def set_cell_borders(cell, color="E4D9CC", sz="4"):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    tcBorders = OxmlElement("w:tcBorders")
    for edge in ("top", "left", "bottom", "right"):
        el = OxmlElement(f"w:{edge}")
        el.set(qn("w:val"), "single")
        el.set(qn("w:sz"), sz)
        el.set(qn("w:space"), "0")
        el.set(qn("w:color"), color)
        tcBorders.append(el)
    tcPr.append(tcBorders)


def set_cell_margins(cell, top=60, bottom=60, left=80, right=80):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for m, val in (("top", top), ("left", left), ("bottom", bottom), ("right", right)):
        node = OxmlElement(f"w:{m}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def prevent_row_split(row):
    tr = row._tr
    trPr = tr.get_or_add_trPr()
    cant = OxmlElement("w:cantSplit")
    trPr.append(cant)


def set_table_widths(table, widths):
    table.autofit = False
    table.allow_autofit = False
    tbl = table._tbl
    tblPr = tbl.tblPr if tbl.tblPr is not None else OxmlElement("w:tblPr")
    tblW = tblPr.find(qn("w:tblW"))
    if tblW is None:
        tblW = OxmlElement("w:tblW")
        tblPr.append(tblW)
    total = sum(widths)
    tblW.set(qn("w:w"), str(total))
    tblW.set(qn("w:type"), "dxa")

    grid = tbl.find(qn("w:tblGrid"))
    if grid is not None:
        for child in list(grid):
            grid.remove(child)
    else:
        grid = OxmlElement("w:tblGrid")
        tblPr.addnext(grid)
    for w in widths:
        gc = OxmlElement("w:gridCol")
        gc.set(qn("w:w"), str(w))
        grid.append(gc)

    for row in table.rows:
        for idx, cell in enumerate(row.cells):
            tc = cell._tc
            tcPr = tc.get_or_add_tcPr()
            tcW = tcPr.find(qn("w:tcW"))
            if tcW is None:
                tcW = OxmlElement("w:tcW")
                tcPr.append(tcW)
            tcW.set(qn("w:w"), str(widths[idx]))
            tcW.set(qn("w:type"), "dxa")


def paragraph_spacing(p, before=0, after=6, line=240, after_exact=None):
    pf = p.paragraph_format
    pf.space_before = Pt(before)
    pf.space_after = Pt(after)
    pf.line_spacing = line / 240.0


def add_bottom_border(paragraph, color=RULE, sz="12"):
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), sz)
    bottom.set(qn("w:space"), "1")
    bottom.set(qn("w:color"), color)
    pBdr.append(bottom)
    pPr.append(pBdr)


def add_page_number(paragraph):
    run1 = paragraph.add_run("Page ")
    set_run_font(run1, size=9, color=SLATE)
    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = " PAGE "
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    r2 = paragraph.add_run()
    r2._r.append(fld_begin)
    r2._r.append(instr)
    r2._r.append(fld_end)
    set_run_font(r2, size=9, color=SLATE)
    run3 = paragraph.add_run(" of ")
    set_run_font(run3, size=9, color=SLATE)
    fld_begin2 = OxmlElement("w:fldChar")
    fld_begin2.set(qn("w:fldCharType"), "begin")
    instr2 = OxmlElement("w:instrText")
    instr2.set(qn("xml:space"), "preserve")
    instr2.text = " NUMPAGES "
    fld_end2 = OxmlElement("w:fldChar")
    fld_end2.set(qn("w:fldCharType"), "end")
    r4 = paragraph.add_run()
    r4._r.append(fld_begin2)
    r4._r.append(instr2)
    r4._r.append(fld_end2)
    set_run_font(r4, size=9, color=SLATE)


def setup_doc(footer_left):
    doc = Document()
    section = doc.sections[0]
    section.page_width = Inches(8.5)
    section.page_height = Inches(11)
    section.left_margin = Inches(0.75)
    section.right_margin = Inches(0.75)
    section.top_margin = Inches(0.7)
    section.bottom_margin = Inches(0.7)
    section.header_distance = Inches(0.35)
    section.footer_distance = Inches(0.35)

    normal = doc.styles["Normal"]
    normal.font.name = "Carlito"
    normal.font.size = Pt(11)
    normal.font.color.rgb = BODY
    normal._element.rPr.rFonts.set(qn("w:eastAsia"), "Carlito")

    footer = section.footer
    footer.is_linked_to_previous = False
    fp = footer.paragraphs[0]
    fp.alignment = WD_ALIGN_PARAGRAPH.LEFT
    r = fp.add_run(footer_left)
    set_run_font(r, size=9, color=SLATE)
    r2 = fp.add_run("          ")
    set_run_font(r2, size=9, color=SLATE)
    add_page_number(fp)
    # top border on footer
    pPr = fp._p.get_or_add_pPr()
    pBdr = OxmlElement("w:pBdr")
    top = OxmlElement("w:top")
    top.set(qn("w:val"), "single")
    top.set(qn("w:sz"), "6")
    top.set(qn("w:space"), "6")
    top.set(qn("w:color"), "D9CBBA")
    pBdr.append(top)
    pPr.append(pBdr)
    return doc


def add_kicker(doc, text):
    p = doc.add_paragraph()
    paragraph_spacing(p, before=0, after=0)
    r = p.add_run(text.upper())
    set_run_font(r, size=10, bold=True, color=ORANGE)
    r.font.small_caps = True
    return p


def add_title(doc, text):
    p = doc.add_paragraph()
    paragraph_spacing(p, before=2, after=2)
    r = p.add_run(text)
    set_run_font(r, size=22, bold=True, color=NAVY)
    return p


def add_subtitle(doc, text):
    p = doc.add_paragraph()
    paragraph_spacing(p, before=0, after=4)
    r = p.add_run(text)
    set_run_font(r, size=12, color=SLATE)
    add_bottom_border(p, color=RULE, sz="12")
    return p


def add_heading(doc, text):
    p = doc.add_paragraph()
    paragraph_spacing(p, before=14, after=4)
    r = p.add_run(text)
    set_run_font(r, size=14, bold=True, color=NAVY)
    add_bottom_border(p, color="E4D9CC", sz="6")
    return p


def add_body(doc, text, after=6, before=0, italic=False, size=11):
    p = doc.add_paragraph()
    paragraph_spacing(p, before=before, after=after)
    r = p.add_run(text)
    set_run_font(r, size=size, italic=italic, color=BODY)
    return p


def add_rich(doc, parts, after=6, before=0, size=11):
    """parts: list of (text, bold, italic, color or None)"""
    p = doc.add_paragraph()
    paragraph_spacing(p, before=before, after=after)
    for text, bold, italic, color in parts:
        r = p.add_run(text)
        set_run_font(r, size=size, bold=bold, italic=italic, color=color or BODY)
    return p


def cell_para(cell, text, bold=False, size=10.5, color=BODY, align="left", after=0, before=0):
    # clear default para
    p = cell.paragraphs[0]
    p.clear()
    if align == "left":
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    paragraph_spacing(p, before=before, after=after)
    r = p.add_run(text)
    set_run_font(r, size=size, bold=bold, color=color)
    return p


def add_cell_para(cell, text, bold=False, size=10.5, color=BODY, after=2, before=0):
    p = cell.add_paragraph()
    paragraph_spacing(p, before=before, after=after)
    r = p.add_run(text)
    set_run_font(r, size=size, bold=bold, color=color)
    return p


def make_table(doc, headers, rows, widths, header=True):
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.style = "Table Grid"
    set_table_widths(table, widths)

    for i, h in enumerate(headers):
        cell = table.rows[0].cells[i]
        shade_cell(cell, HEADER_BG)
        set_cell_borders(cell, color="1B3A4B", sz="4")
        set_cell_margins(cell, top=50, bottom=50, left=80, right=80)
        cell_para(cell, h, bold=True, size=10.5, color=RGBColor(0xFF, 0xFF, 0xFF))
    prevent_row_split(table.rows[0])

    for r_idx, row_data in enumerate(rows):
        for c_idx, val in enumerate(row_data):
            cell = table.rows[r_idx + 1].cells[c_idx]
            if r_idx % 2 == 1:
                shade_cell(cell, ALT_BG)
            else:
                shade_cell(cell, "FFFFFF")
            set_cell_borders(cell, color="E4D9CC", sz="4")
            set_cell_margins(cell, top=50, bottom=50, left=80, right=80)
            if isinstance(val, list):
                first = True
                for piece in val:
                    if first:
                        cell_para(cell, piece, bold=(c_idx == 0), size=10.5)
                        first = False
                    else:
                        add_cell_para(cell, piece, bold=False, size=10.5, before=2)
            else:
                cell_para(cell, val, bold=(c_idx == 0), size=10.5)
        prevent_row_split(table.rows[r_idx + 1])
    return table


def build_bulletin():
    doc = setup_doc("Bonneville Equipment  ·  One-year review  ·  February 2027")
    add_kicker(doc, "Bonneville Equipment")
    add_title(doc, "One-Year Review Bulletin")
    add_subtitle(doc, "Scope of duties and contributions  ·  Kelly Ferguson, Sales Administrator")

    # identity line
    meta = doc.add_table(rows=2, cols=4)
    meta.alignment = WD_TABLE_ALIGNMENT.CENTER
    widths = [1800, 2520, 1980, 3060]
    set_table_widths(meta, widths)
    labels = ["Name", "Title", "Stores", "Prepared"]
    values = [
        "Kelly Ferguson",
        "Sales Administrator",
        "Sandy, Springville, and St. George",
        "2026-12-03",
    ]
    for i, lab in enumerate(labels):
        cell = meta.rows[0].cells[i]
        shade_cell(cell, "F6F1EB")
        set_cell_borders(cell, color="E4D9CC", sz="4")
        set_cell_margins(cell, top=40, bottom=20, left=70, right=70)
        cell_para(cell, lab.upper(), bold=True, size=8.5, color=ORANGE)
    for i, val in enumerate(values):
        cell = meta.rows[1].cells[i]
        shade_cell(cell, "FFFFFF")
        set_cell_borders(cell, color="E4D9CC", sz="4")
        set_cell_margins(cell, top=20, bottom=50, left=70, right=70)
        cell_para(cell, val, bold=True, size=10.5, color=NAVY)
    prevent_row_split(meta.rows[0])
    prevent_row_split(meta.rows[1])

    add_heading(doc, "Role")
    add_body(
        doc,
        "Kelly Ferguson is Sales Administrator at Bonneville Equipment, a Kubota dealer. The role covers all three stores: Sandy, Springville, and St. George. She supports the sales team with deal paperwork, quotes, leads, inventory records, customer messages, promotional merchandise, and travel, and she keeps the written procedures for that work.",
    )

    add_heading(doc, "Job duties")
    add_body(
        doc,
        "These ten duties are the Sales Admin scope recorded in the Sales Admin procedures (v4, 2026-11-24).",
        after=8,
    )

    duties = [
        [
            "1. Customer invoices and billing",
            "Get Sandy customer invoices from RIMSS to each customer’s accounts payable so the company is paid within 30 days. Answer requests for invoice copies, and follow up on unpaid invoices. The daily invoice emailing was stopped on 2026-11-25.",
        ],
        [
            "2. FastField machine movement forms",
            "Keep a record of every machine and attachment moving in or out of a store yard. File the form PDFs that arrive in the BEC inbox into the Drive folder FastField, and label those emails. Finance uses the forms to check that a sales order matches what was delivered. Service uses them for repair orders and for condition on arrival and departure. Help reps fill the forms out correctly.",
        ],
        [
            "3. Sales and quotes",
            "Turn a rep’s deal into a correct RIMSS sales order, with complete tax, finance, and delivery paperwork. Support quotes, especially government quotes, which go through Skip Francone and the Quote Master.",
        ],
        [
            "4. Social media and marketing",
            "Prepare and schedule approved Kubota content for the Bonneville Facebook page and TikTok, including a weekly Reel. Support store events with flyers and posts. Kelly took this on with Scott’s approval on 2026-07-28.",
        ],
        [
            "5. Leads and bids",
            "Build Utah project call sheets for the sales team, kept in two groups, Sales and Rentals, so reps can reach contractors early. Send the sheets to the reps, with TJ and Scott copied. Government purchase orders and solicitations go to Skip.",
        ],
        [
            "6. Inventory tracking",
            "Know what wholegoods and attachments are on hand, on order, sold, or owed at each store, and keep RIMSS, vendor reports, and the Wholegoods sheet in agreement. Pull the weekly inventory report and prepare for the Wednesday 8:30 AM inventory meeting with Scott. That meeting also covers SWAG orders.",
        ],
        [
            "7. Voicemail and missed calls",
            "Make sure every Sandy main-line voicemail reaches the right person, the same morning it arrives. Send missed-call messages with the caller’s name, the reason, and a callback number.",
        ],
        [
            "8. SWAG management",
            "Collect SWAG requests, note current stock, price the items, and bring proposed orders to the Wednesday inventory meeting. Place approved orders with Parts.",
        ],
        [
            "9. Sales rep support",
            "Be the point of support for all 9 sales reps so their deals, quotes, leads, and requests keep moving. Check that a deal package is complete, enter the sales order, chase missing tax, insurance, and trade documents, and follow up on open items.",
        ],
        [
            "10. Travel booking",
            "Book business flights and hotel stays for BEC staff after written approval. File the confirmations, send the traveler an itinerary, and send receipts to accounting after the trip.",
        ],
    ]
    # content width 7 inches = 10080 dxa? 
    # 1 inch = 1440 twips. 7.0 in = 10080.
    make_table(doc, ["Duty", "What it covers"], duties, [2880, 7200])

    add_heading(doc, "Contributions")
    add_body(
        doc,
        "These are improvements Kelly made to how the Sandy store and the three-store inventory records are handled. They are written as work she directed and completed.",
        after=8,
    )

    contributions = [
        (
            "Voicemail routing",
            "Set up a weekday-morning check of Sandy main-line voicemails so each message is forwarded to the right department and labeled Voicemail Forwarded. Rentals go to Jess. Calls from people who want to order something go to Parts. Service and pickup calls go to Service. If the right department is not clear, the message waits for Kelly to decide.",
        ),
        (
            "Wholegoods inventory sheet",
            "On 2026-12-02, Scott and TJ approved cleaning up the live BEC Wholegoods inventory sheet in place. The same file stayed in use, and TJ remains the owner. A dated backup was made before the change. The Sandy, Springville, and St. George tabs were brought onto one shared format: the same columns and order, one header row, one machine or attachment per row, full store names, and dates written as YYYY-MM-DD. On 2026-12-01, Kelly asked TJ and the office managers at each store to count equipment and attachments every Friday, and to update the sheet when a unit is sold or pending, so the weekly report is accurate before her meeting with Scott.",
        ),
        (
            "Column order",
            "On 2026-12-03, Kelly had the inventory count date and the inventory history moved to the left of the equipment tabs. The order is Inventory Date, Inventory History, Model, Serial Number, Status, Branch, Location, Attachment, Salesman, Customer, Notes, Sale Date, Intake Date, and Hours at Last Inventory, followed by the remaining columns.",
        ),
        (
            "Sold Sheet",
            "Added Salesman as a header on the Sold Sheet, in column J, so the salesperson comes over with a sold unit. Moved two St. George units that were already marked Sold onto the Sold Sheet and removed them from the St. George Equipment tab. Set the live sheet so that when an equipment unit’s Status is changed to exactly Sold, that unit is placed on the Sold Sheet, including Salesman, and removed from the store tab. A status of Sold - Not Delivered stays on the store tab. Loose attachments are not included in that move.",
        ),
        (
            "Review tab",
            "Set the Review tab so that when an issue listed there is corrected on the store tabs, the Review list updates and that item is removed.",
        ),
        (
            "FastField filing",
            "FastField machine-movement PDFs that arrive in the BEC inbox are saved to the Drive folder FastField, and the emails are labeled FastField and moved out of the inbox. A file already in the folder is not saved again. From 2026-02-02 through 2026-11-18, the folder held 3,335 forms: 2,033 from Sandy, 723 from Springville, and 579 from St. George. In 2026, reps submit about 280 to 460 forms a month.",
        ),
        (
            "Written procedures and forms",
            "Wrote up the Sales Admin duties in “BEC Sales Admin SOPs - Kelly Ferguson (v4 2026-11-24),” covering all ten duties above. Also prepared a sales rep checklist for application submissions, a travel request form for flights and hotels, and a traveler profile kept on file for each rep.",
        ),
        (
            "Invoice handling",
            "Through 2026-11-25, sent Sandy customer invoices from RIMSS to each customer’s accounts payable, checked Sent mail so an invoice was not sent twice, and held an invoice when the AP address was missing or looked wrong. On 2026-11-25, Kelly stopped that invoice emailing. She also sends the monthly Adobe invoice to Kara Lamb.",
        ),
    ]

    for title, text in contributions:
        p = doc.add_paragraph()
        paragraph_spacing(p, before=8, after=2)
        r = p.add_run(title)
        set_run_font(r, size=12, bold=True, color=NAVY)
        add_body(doc, text, after=2)

    add_heading(doc, "How to use this bulletin")
    add_body(
        doc,
        "This is a draft for Kelly’s own preparation ahead of the February 2027 review. It has not been sent or shared with anyone. Figures above come from the Sales Admin procedures and from the Wholegoods sheet work completed on 2026-12-02 and 2026-12-03. No pay figure is included.",
    )

    path = f"{OUT}/Kelly_Ferguson_One_Year_Review_Bulletin_2026-12-03.docx"
    doc.save(path)
    return path


def build_qa():
    doc = setup_doc("Bonneville Equipment  ·  One-year review Q&A prep  ·  February 2027")
    add_kicker(doc, "Bonneville Equipment  ·  For Kelly’s preparation only")
    add_title(doc, "One-Year Review Q&A Prep")
    add_subtitle(doc, "Questions to be ready for, and questions to ask  ·  February 2027")

    add_body(
        doc,
        "Talking points below use only facts already on record: the Sales Admin procedures (v4, 2026-11-24) and the Wholegoods, voicemail, FastField, and document work through 2026-12-03. They are prompts, not a script to read aloud. No pay amount is suggested.",
        before=8,
    )

    add_heading(doc, "Questions to be ready to answer")

    qa = [
        (
            "1. What does your role cover?",
            "Sales Administrator for all three stores: Sandy, Springville, and St. George. The written scope has ten duties: customer invoices and billing, FastField machine movement forms, sales and quotes, social media and marketing, leads and bids, inventory tracking, voicemail and missed calls, SWAG, support for all 9 sales reps, and travel booking.",
            "Lead with the range of the job, then name two or three duties you want remembered: inventory across three stores, support for all 9 reps, and the records the stores rely on.",
        ),
        (
            "2. What have you improved this year?",
            "Three concrete improvements. First, the Sandy main-line voicemail routing, so a message goes to Rentals, Parts, or Service the same morning and is labeled Voicemail Forwarded. Second, the Wholegoods inventory sheet, cleaned up in place with Scott and TJ’s approval on 2026-12-02, then reordered on 2026-12-03 so the inventory date and history sit on the left. Third, the Sold Sheet now has a Salesman column, two St. George units already marked Sold were moved onto it, and the Review tab drops an item once that issue is corrected.",
            "Pick one example and say what was wrong before, what you changed, and who uses it now. Scott and TJ’s approval is a useful detail: the cleanup was agreed, and TJ still owns the sheet.",
        ),
        (
            "3. How do you keep inventory accurate for the Wednesday meeting?",
            "You pull the weekly inventory report before the Wednesday 8:30 AM meeting with Scott. On 2026-12-01 you asked TJ and the office managers at each store to count equipment and attachments every Friday, and to update the Wholegoods sheet when a unit is sold or pending. The sheet now uses one layout for Sandy, Springville, and St. George, with a Review list for issues that still need a correction.",
            "Describe the weekly rhythm: Friday counts at the stores, your report before Wednesday, the meeting itself, then follow-up. Mention SWAG only if they ask, since it is part of that same meeting.",
        ),
        (
            "4. Tell me about the Sold Sheet change.",
            "You asked for Salesman to be added as a header on the Sold Sheet so that information comes over with the unit. It is column J. Two St. George units that were already marked Sold were moved onto the Sold Sheet and taken off the St. George Equipment tab. The sheet is also set so that changing an equipment unit’s Status to exactly Sold places it on the Sold Sheet and removes it from the store tab. Sold - Not Delivered stays where it is.",
            "Be precise about “Sold” versus “Sold - Not Delivered.” If you are asked whether the move has already happened on a live status change, say the step is saved on the sheet, and that the two St. George units were moved separately. Do not say the move has been watched on a new status change.",
        ),
        (
            "5. How do you make sure callers reach the right person?",
            "Each weekday morning, Sandy main-line voicemails are reviewed and forwarded. Rentals go to Jess. Order calls go to Parts. Service and pickup calls go to Service. Forwarded messages are labeled Voicemail Forwarded. When the routing is unclear, you decide before it goes on.",
            "Give the three destinations. Add that a callback number stays with the message.",
        ),
        (
            "6. How do you support the 9 sales reps?",
            "You are the point of support for all 9 reps: Andy, Dave, and Kaden in Springville; Chris and Cory in St. George; Jordan, Kenny, and Randy in the Salt Lake and North Utah territories; and Skip for government sales. You check deal packages, enter sales orders in RIMSS, chase missing items such as the tax exemption, insurance, and trade payoff, and follow up on open requests. You also built a sales rep checklist for application submissions.",
            "Name the outcome: deals do not stall on missing paperwork. If asked whether you manage the reps or support them, the procedures leave that open. Answer with what you actually do day to day.",
        ),
        (
            "7. What did you take on that was not part of the original job?",
            "Social media. You took it over with Scott’s approval on 2026-07-28, including the weekly Kubota Reel for Facebook and TikTok, prepared the Thursday before it posts on Tuesday. You also wrote the Sales Admin procedures, the travel request form, and the traveler profile, so the duties are written down.",
            "This is a scope-growth point for a raise conversation. Say when you took it on, and that Scott approved it.",
        ),
        (
            "8. How much FastField filing is there?",
            "Reps submit about 280 to 460 machine-movement forms a month in 2026. From 2026-02-02 through 2026-11-18, the Drive FastField folder held 3,335 forms: 2,033 Sandy, 723 Springville, and 579 St. George. New forms are filed on weekdays, labeled, and taken out of the inbox once the PDF is in the folder.",
            "Use the 3,335 figure only with its dates, 2026-02-02 through 2026-11-18. Do not round it into a yearly total.",
        ),
        (
            "9. What happened with customer invoices?",
            "Through 2026-11-25, you sent Sandy customer invoices from RIMSS to each customer’s accounts payable, checked that an invoice was not sent twice, and held invoices with a missing or doubtful AP address. On 2026-11-25 you stopped that invoice emailing. You still send the monthly Adobe invoice to Kara Lamb.",
            "If they raise invoices, state the stop date and move back to the duties you still carry. Do not volunteer invoice detail if they do not ask. You do not handle company or vendor invoices to accounting.",
        ),
        (
            "10. Why should this review include a raise?",
            "Tie the request to scope and to results you can point to. The role covers three stores and all 9 reps. During the year you took on social media with Scott’s approval. You also cleaned up the live Wholegoods sheet the stores use, set voicemail routing for the Sandy main line, and wrote the procedures for the Sales Admin duties.",
            "Ask for the raise after you have described the added scope, not before. Do not name a dollar amount unless you have decided one. There is no pay figure in these notes.",
        ),
        (
            "11. What do you want to work on next year?",
            "Stay with work already in front of you, rather than a new project. Examples already on the procedures: finish open confirmations in the Sales Admin procedures, keep the three store tabs on the shared Wholegoods format, and keep Friday counts feeding the Wednesday meeting.",
            "Choose one next-year goal you actually want. Do not promise a new system or a new report.",
        ),
    ]

    for title, points, tip in qa:
        p = doc.add_paragraph()
        paragraph_spacing(p, before=10, after=2)
        r = p.add_run(title)
        set_run_font(r, size=12, bold=True, color=NAVY)

        add_rich(
            doc,
            [
                ("Talking points. ", True, False, ORANGE),
                (points, False, False, BODY),
            ],
            after=2,
        )
        add_rich(
            doc,
            [
                ("How to use it. ", True, False, SLATE),
                (tip, False, False, BODY),
            ],
            after=2,
        )

    add_heading(doc, "Questions you could ask your reviewer")

    ask = [
        [
            "1",
            "How do you see this role over the next year, across the three stores?",
        ],
        [
            "2",
            "Which part of the work has been most useful to you and to the sales team?",
        ],
        [
            "3",
            "Is there a duty you would like me to take further, or one you would like me to hand off?",
        ],
        [
            "4",
            "What would you want to see from me before a raise is considered?",
        ],
        [
            "5",
            "Are there priorities for inventory, the reps, or the Wednesday meeting that you want me to focus on in 2027?",
        ],
        [
            "6",
            "Is the written Sales Admin procedure set useful to the company, or should it stay as my own reference?",
        ],
    ]
    make_table(doc, ["", "Question"], ask, [720, 9360])

    add_heading(doc, "Notes before the meeting")

    notes = [
        "Describe this work as your own. The bulletin and these talking points are written that way.",
        "The Sold Sheet move is saved on the live Wholegoods sheet. It has not been run on a real change of Status to Sold. The two St. George units already marked Sold were moved onto the Sold Sheet separately.",
        "The Review tab drops an item once that issue is corrected on the store tabs. The list is the 2026-12-02 set of issues, so a new issue found later is not added to it.",
        "Customer invoice emailing stopped on 2026-11-25. Do not present it as current daily work.",
        "Nothing in these drafts has been sent or shared. Ask before either document goes to anyone else.",
    ]
    for n in notes:
        p = doc.add_paragraph()
        paragraph_spacing(p, before=2, after=3)
        p.paragraph_format.left_indent = Inches(0.2)
        r = p.add_run("•  " + n)
        set_run_font(r, size=11, color=BODY)

    path = f"{OUT}/Kelly_Ferguson_One_Year_Review_QA_Prep_2026-12-03.docx"
    doc.save(path)
    return path


if __name__ == "__main__":
    print(build_bulletin())
    print(build_qa())
