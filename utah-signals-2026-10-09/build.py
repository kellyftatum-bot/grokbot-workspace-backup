from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill
from openpyxl.utils import get_column_letter
from reportlab.lib.pagesizes import letter, landscape
from reportlab.platypus import KeepTogether, BaseDocTemplate, PageTemplate, Frame, Paragraph, Table, TableStyle, Spacer, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch

COLS=["Category","Project","Location","Key date / bid due","Company","Role","Status","Contact person","Phone","Email","Address","Source URL","Notes"]
ENV="https://envzone.com/award-record/m-a-mortenson-wins-218-7m-army-contract-for-f-35-and-t-7a-depot-maintenance-complex/"
SLED="https://sledatlas.com/bid/ut-salt-lake-county-256355-slco-093026-spcc-renovation-bid-package-1-courtesy-notice"
GB="https://governmentbidders.com/government_bids/detail/NBD14205847028450879.htm?ak=e8520"
SLCO="https://www.saltlakecounty.gov/newsroom/salt-lake-county-announces-next-phase-of-salt-palace-convention-center-reconstruction-supported-by-completion-of-full-project-team/"
CZ="https://contractorzone.udot.utah.gov/project/2103d374-96a0-4cdd-a70a-8114330af35c"
PBS="https://publicbidsearch.com/bids/us-40-old-bonanza-hwy-to-colorado-state-line-ut-a6d7d0"
SP="https://stakerparson.com/contact/"
MORT="https://www.mortenson.com/locations/salt-lake-city"
H=("Sales","Hill AFB F-35/T-7A Depot Maintenance Complex","Hill AFB, UT","Awarded Sept 30, 2026; est. completion Aug 13, 2029")
S=("Rentals","Salt Palace BP01 Demolition & Enabling Works","100 S West Temple, Salt Lake City, UT","Proposals due Oct 29, 2026 3:00 PM MT")
D=("Rentals","UDOT Duchesne County Bridge Replacements (3) F-R399(460) PIN 21527","Duchesne County, UT (Region 3)","Bid open Oct 15, 2026 2:00 PM MST")
U=("Rentals","US-40 Old Bonanza Hwy to Colorado State Line F-0040(253)169","Uintah County, UT (Region 3)","Bid open Oct 8, 2026 (apparent award)")
R=[
H+("M.A. Mortenson Co.","Prime design-builder","Confirmed","","801-783-2929","","324 South State Street, Suite 100, Salt Lake City, UT 84111",ENV,"$218,654,000 FFP design-build; contract W91238-26-C-A014; 3 bids; $100M obligated at award. Award notice lists Minneapolis, MN HQ; SLC office public contact verified (mortenson.com/locations/salt-lake-city)"),
H+("U.S. Army Corps of Engineers, Sacramento District","Contracting activity","Confirmed","","","","Sacramento, CA",ENV,"Contracting activity for W91238-26-C-A014"),
S+("Hunt Jacobsen Joint Venture (HJJV)","CM/GC (Jacobsen Construction + AECOM Hunt)","Confirmed","","","","",SLED,"CM/GC for Salt Palace / Abravanel / UMOCA redevelopment; target completion ~2031"),
S+("Hunt Jacobsen Joint Venture (HJJV)","Building Connected / bid-access contact","Confirmed","Jacquie White","","Jacquie.White@aecom.com","",GB,"Named on SLCo 093026 courtesy posting for Building Connected access, RFIs, proposals; do not submit via U3P"),
S+("Salt Lake County","Owner","Confirmed","","","","",SLCO,"Owner; county courtesy posting on U3P points bidders to Building Connected"),
S+("Salt Lake County (U3P courtesy posting)","Courtesy-posting contact","Confirmed","Teresa Young","","tyoung@saltlakecounty.gov","",GB,"Listed as Contact Information on courtesy-notice aggregator; procurement path is Jacquie White / Building Connected"),
S+("MHTN + Populous","Design team","Confirmed","","","","",SLCO,"Named on county project-team announcement"),
S+("CCC + RLB","CM services","Confirmed","","","","",SLCO,"Named on county project-team announcement"),
S+("Legends Global","Ops","Confirmed","","","","",SLCO,"Named on county project-team announcement"),
D+("UDOT Region 3","Owner/agency","Owner-UDOT contact","","","","",CZ,"Status Advertised; New Bridge/Bridge Replacement; federal funding; mandatory prequal; engineer’s estimate >$4M ≤$6M (aggregator); PM/RE phones masked on public Contractor Zone"),
U+("Staker & Parson Cos. dba Burdick Materials","Apparent awardee","Apparent low bidder","","435-722-5013","","1368 S. 3000 W., Roosevelt, UT 84066",PBS,"Aggregator lists Awarded to Burdick; verify on UDOT unofficial bid results. Phone/address from stakerparson.com Burdick page. Preservation High Volume; engineer’s estimate >$3M ≤$4M"),
U+("Staker Parson Companies","Parent / regional materials & construction","Likely","","801-731-1111","info@stakerparson.com","2350 S. 1900 W., Ogden, UT 84401",SP,"Parent company public HQ contact; Burdick is the named apparent awardee entity"),
U+("UDOT Region 3","Owner/agency","Owner-UDOT contact","","","","",PBS,"Owner for F-0040(253)169"),
]
OK={"Confirmed","Likely","Plan holder","Apparent low bidder","Prequalified","Owner-UDOT contact"}
assert all(r[6] in OK for r in R) and len(R)==13
NOTES=[
"US-40 Old Bonanza award to Staker & Parson Cos. dba Burdick Materials comes from publicbidsearch aggregator (shows unofficial-bid-results docs). Not independently confirmed on a live UDOT award bulletin in this run — verify before treating as Confirmed.",
"Phones/emails left blank when not on a public page we verified.",
"Salt Palace BP01 bids via Building Connected (not U3P). Courtesy posting SLCo 093026 / #256355.",
"Duchesne F-R399(460) PIN 21527 still Advertised on UDOT Contractor Zone as of Oct 9, 2026; plan holders not public yet.",
"Mortenson award figures from DoD contract aggregators quoting Sept 30, 2026 USACE Sacramento award W91238-26-C-A014 ($218,654,000 FFP; $100M FY2026 MILCON obligated; completion est. Aug 13, 2029).",
"Engineer’s estimates for Duchesne (>$4M ≤$6M) and US-40 (>$3M ≤$4M) are from bid aggregators / UDOT notice language — not invented.",
"Mortenson phone/address are the public Salt Lake City office contact from mortenson.com/locations/salt-lake-city; the award notice lists Minneapolis, MN HQ. No named contact person published.",
]
# XLSX
wb=Workbook(); ws=wb.active; ws.title="Call Sheet"; ws.append(COLS)
for r in R: ws.append(list(r))
for c in ws[1]: c.font=Font(bold=True,color="FFFFFF"); c.fill=PatternFill("solid",fgColor="1F3864"); c.alignment=Alignment(wrap_text=True,vertical="center")
W=[10,34,28,30,32,28,20,16,14,26,32,45,60]
for i,w in enumerate(W,1): ws.column_dimensions[get_column_letter(i)].width=w
for row in ws.iter_rows(min_row=2):
    for c in row: c.alignment=Alignment(wrap_text=True,vertical="top")
    u=row[11]; u.hyperlink=u.value; u.font=Font(color="0563C1",underline="single")
ws.freeze_panes="A2"; ws.auto_filter.ref=ws.dimensions
n=wb.create_sheet("Notes"); n.column_dimensions["A"].width=140
n.append(["Notes & caveats — Utah Signals Call Sheet, Oct 9, 2026"]); n["A1"].font=Font(bold=True,size=12)
for i,t in enumerate(NOTES,1):
    n.append([f"{i}. {t}"]); n.cell(n.max_row,1).alignment=Alignment(wrap_text=True,vertical="top")
wb.save("Utah-Signals-Call-Sheet-2026-10-09.xlsx")
# PDF
ss=getSampleStyleSheet()
b=ParagraphStyle("b",parent=ss["Normal"],fontSize=9,leading=11)
hd=ParagraphStyle("hd",parent=b,textColor=colors.white,fontName="Helvetica-Bold")
ph=ParagraphStyle("ph",parent=b,fontName="Helvetica-Bold",fontSize=10,leading=12,spaceBefore=6)
title=ParagraphStyle("t",parent=ss["Title"],fontSize=16,alignment=0)
sec=ParagraphStyle("s",parent=ss["Heading2"],fontSize=13)
def esc(s): return s.replace("&","&amp;").replace("<","&lt;").replace(">","&gt;")
PC=["Company","Role","Status","Contact person","Phone","Email","Notes"]
PW=[1.4,1.2,0.95,0.85,1.0,1.75,2.85]
def table(rows):
    data=[[Paragraph(h,hd) for h in PC]]
    for r in rows: data.append([Paragraph(esc(r[i]),b) for i in (4,5,6,7,8,9,12)])
    t=Table(data,colWidths=[w*inch for w in PW],repeatRows=1)
    t.setStyle(TableStyle([("BACKGROUND",(0,0),(-1,0),colors.HexColor("#1F3864")),("GRID",(0,0),(-1,-1),0.4,colors.grey),
      ("VALIGN",(0,0),(-1,-1),"TOP"),("ROWBACKGROUNDS",(0,1),(-1,-1),[colors.white,colors.HexColor("#EEF2F8")])]))
    return t
story=[Paragraph("Utah Signals Call Sheet — Oct 9, 2026",title)]
extra={H[1]:"Hill AFB, UT · Awarded Sept 30, 2026; est. completion Aug 13, 2029",
 S[1]:"100 S West Temple, Salt Lake City, UT · Site walk Oct 13, 2026 10a–12p MT; pre-bid 12–1p; RFIs Oct 20 3p MT; proposals Oct 29, 2026 3p MT (Building Connected)",
 D[1]:"Duchesne County, UT (Region 3) · Bid open Thu Oct 15, 2026 2:00 PM MST",
 U[1]:"Uintah County, UT (Region 3) · Bid open was Oct 8, 2026 (award update)"}
for ci,cat in enumerate(["Sales","Rentals"]):
    if ci: story.append(PageBreak())
    story.append(Paragraph(cat,sec))
    projs=[]
    for r in R:
        if r[0]==cat and r[1] not in projs: projs.append(r[1])
    for p in projs:
        story.append(KeepTogether([Paragraph(esc(p),ph),Paragraph(esc(extra[p]),b),Spacer(1,3),table([r for r in R if r[1]==p])])); story.append(Spacer(1,8))
story.append(PageBreak()); story.append(Paragraph("Sources",sec))
src=[]
for r in R:
    if r[11] not in src: src.append(r[11])
src.insert(1,MORT)
for u in src: story.append(Paragraph(f'• <link href="{esc(u)}" color="blue">{esc(u)}</link>',b)); story.append(Spacer(1,2))
story.append(Spacer(1,8)); story.append(Paragraph("Caveats",sec))
for i,t in enumerate(NOTES,1): story.append(Paragraph(f"{i}. {esc(t)}",b)); story.append(Spacer(1,3))
def onpage(c,doc):
    c.saveState(); c.setFont("Helvetica",8)
    c.drawString(0.5*inch,8.2*inch,"Utah Signals Call Sheet — Oct 9, 2026")
    c.drawRightString(10.5*inch,0.35*inch,f"Page {doc.page}"); c.restoreState()
doc=BaseDocTemplate("Utah-Signals-Call-Sheet-2026-10-09.pdf",pagesize=landscape(letter),leftMargin=0.5*inch,rightMargin=0.5*inch,topMargin=0.5*inch,bottomMargin=0.55*inch,title="Utah Signals Call Sheet — Oct 9, 2026")
doc.addPageTemplates([PageTemplate(frames=[Frame(0.5*inch,0.55*inch,10*inch,7.45*inch,id="f")],onPage=onpage)])
doc.build(story)
