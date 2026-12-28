import json,re
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill
from openpyxl.utils import get_column_letter
from reportlab.lib.pagesizes import letter, landscape
from reportlab.platypus import KeepTogether, BaseDocTemplate, PageTemplate, Frame, Paragraph, Table, TableStyle, Spacer, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
CZD="/workspace/cz1030/"
DATE="Oct 30, 2026"; STEM="Utah-Signals-Call-Sheet-2026-10-30"
COLS=["Category","Project","Location","Key date / bid due","Company","Role","Status","Contact person","Phone","Email","Address","Source URL","Notes"]
def czu(u): return f"https://contractorzone.udot.utah.gov/project/{u}"
def fp(p): p=re.sub(r"\D","",p or ""); return f"{p[:3]}-{p[3:6]}-{p[6:]}" if len(p)==10 else p
FIX={"Dba":"dba","Bhi":"BHI","Tsj":"TSJ","Tnt":"TNT","Gc,":"GC,","Mc":"MC","And":"and","Vancon":"VanCon"}
def nm(x):
    x=x.strip().rstrip(",").title().replace("Llc","LLC").replace("W. W.","W.W.")
    x=" ".join(FIX.get(w,w) for w in x.split())
    return x.replace("Vancon","VanCon").replace("Hales Sand & G","Hales Sand & Gravel").replace("Nielson Construc","Nielson Construction")
def ph(u):
    d=json.load(open(CZD+f"ph_{u}.json"))["result"]; out=[]
    for p in d:
        a=", ".join(x for x in [p.get("addr"),p.get("addr2")] if x)
        st={"Utah":"UT","California":"CA","Colorado":"CO","Washington":"WA","Minnesota":"MN"}.get(p.get("state"),p.get("state"))
        out.append(dict(co=nm(p["company_name"]),
          role=p["bidding_as"],phone=fp(p.get("phone")),addr=f"{a}, {p.get('city','').title()}, {st} {p.get('zipcode','')}".strip()))
    return out
EXC={"Aaa Barricade Company, LLC.","Danfill LLC Dba Df Barricades","Slc Traffic Plans & Training LLC","American Traffic Service, LLC"}
R=[]; EXTRA={}
def add(cat,proj,loc,date,co,role,status,person="",phone="",email="",addr="",src="",notes=""):
    R.append((cat,proj,loc,date,co,role,status,person,phone,email,addr,src,notes))
def udot_owner(cat,proj,loc,date,u,pm,re_,office,region,extra=""):
    add(cat,proj,loc,date,f"UDOT {region}","Owner / agency (PM & RE)","Owner-UDOT contact",f"PM: {pm}; RE: {re_}",office,"","",czu(u),
        f"Phone is the UDOT {region} office number listed on Contractor Zone (general line, not a direct line). {extra}".strip())
def holders(cat,proj,loc,date,u,note=""):
    for p in ph(u):
        if any(k in p["co"].lower() for k in ("barricade","traffic")): continue
        add(cat,proj,loc,date,p["co"],"Prime bidder (plan holder)" if p["role"]=="Prime" else "Sub (plan holder)","Plan holder","",p["phone"],"",p["addr"],czu(u),
            ("Plan holder only, not a confirmed bidder. "+note).strip())
def low(cat,P,L,D,u,co,amt,phn,adr,ee,others,extra=""):
    EXTRA[P]=f"{L} · {D} · Engineer's estimate {ee} · UNOFFICIAL bid results"+(f" · {extra}" if extra else "")
    add(cat,P,L,D,co,f"Apparent low bidder: {amt}","Apparent low bidder","",phn,"",adr,czu(u),
        "UNOFFICIAL bid results, not an award. "+("Phone/address from the firm's UDOT plan-holder record on this project. " if phn else "Firm was not on the UDOT plan-holder list; phone/address not public on a page we verified. ")+f"Other bidders: {others}")
# ================= SALES =================
P="NEW: SR-154 Bangerter Aqueduct Relocation, 4100 S to 3100 S (CM/GC) S-0154(111)17"; L="Bangerter Hwy, West Valley City / West Jordan area, Salt Lake County, UT (Region 2)"; D="CM/GC proposals due Nov 24, 2026 11:00 AM MT (posted Oct 26); completion anticipated Feb/Mar 2028"
EXTRA[P]=f"{L} · {D} · ~6,800 LF of 66-inch welded steel pipe, 3 trenchless casings (4100 S, 3500 S, 3100 S), GHID turnout vault with 30-inch pipe, valve/air-vac vaults, cathodic protection, ped-bridge ramp removal · Bonfire RFP-US.259781 · design consultant Bowen Collins & Associates · ConstructConnect lists ~$50M value and Jul 26, 2027 start (aggregator figures, not official)"
src="https://udot-utah-gov.bonfirehub.com/opportunities/259781"
add("Sales",P,L,D,"UDOT (Alternative Delivery, CM/GC)","Owner / agency","Owner-UDOT contact","","801-975-4986","","",src,
    "Proposals through UDOT's Bonfire portal. Phone is the UDOT Region 2 office line (general, not a direct line); no named UDOT contact found on a page we verified. Listed on Contractor Zone Alternative Delivery as new since Oct 23. No proposers/plan holders public yet (DemandStar shows 0).")
add("Sales",P,L,D,"Jordan Valley Water Conservancy District","Aqueduct owner partner (project page)","Owner-UDOT contact","John Kahle (JVWCD Project Manager)","","","","https://jvwcd.gov/project/1424/udot-relocation-of-jordan-aqueduct-reach-3-",
    "Not UDOT. JVWCD page lists John Kahle as PM with a web 'Send Message' link only; phone/email not public. Same page states completion Feb/Mar 2028 and has a plan-holder sign-up list.")
add("Sales",P,L,D,"Bowen Collins & Associates","Design consultant","Confirmed","","","","","https://jvwcd.gov/project/1424/udot-relocation-of-jordan-aqueduct-reach-3-",
    "Named as consultant on the JVWCD project page. Not a bidder; useful only for schedule/scope questions. Contact details not taken from a verified page.")
P="UPDATE: I-70; Gooseberry to Spring Canyon F-I70-2(73)63 PIN 20754"; L="Sevier County, UT (Region 4)"; D="Bids opened Oct 27, 2026; award pending"
u="10418ac5-17d5-401b-bf64-1be024575e4b"
low("Sales",P,L,D,u,"Staker & Parson Cos dba Hales Sand & Gravel","$15,186,750.21","435-529-7434","195 N 100 E, Richfield, UT 84701","$19,580,091.13",
    "TSJ Construction $15,812,539.35; BHI $15,838,093.85; W.W. Clyde $17,021,073.21.","delivered Sep 30 as an advert; new milestone = bid results (about 22% under estimate)")
add("Sales",P,L,D,"TSJ Construction LLC","2nd-low bidder: $15,812,539.35","Likely","","435-749-9839","","870 East 300 North, Cleveland, UT 84518",czu(u),"Unofficial 2nd bidder; listed for context only, not on the job.")
udot_owner("Sales",P,L,D,u,"not public (closed listing)","not public (closed listing)","435-893-4799","Region 4")
P="UPDATE: SR-10; Emery to Ferron & SR-57 (0.16 to 2.85) F-R499(532) PIN 20752"; L="Emery County, UT (Region 4)"; D="Bids opened Oct 29, 2026; award pending"
u="41cf4959-aaff-48a3-95a9-05cf3fbf506c"
low("Sales",P,L,D,u,"TSJ Construction LLC","$8,923,955.75","435-749-9839","870 East 300 North, Cleveland, UT 84518","$10,624,909.45",
    "Staker & Parson Cos dba Nielson Construction $9,650,000.00 (only 2 bidders).","delivered Oct 23 as an advert; new milestone = bid results")
add("Sales",P,L,D,"Staker & Parson Cos dba Nielson Construction","2nd-low bidder: $9,650,000.00","Likely","","435-749-2748","","825 N Loop Rd, Huntington, UT 84528",czu(u),"Unofficial 2nd bidder; listed for context only.")
udot_owner("Sales",P,L,D,u,"Brent Hadfield","Trapper Burdick","435-893-4799","Region 4","PM/RE names from the Oct 23 Contractor Zone listing.")
# ================= RENTALS =================
P="UPDATE: I-15; 7200 S to 5300 S F-I15-7(392)298 PIN 21663 — BID DATE MOVED"; L="Murray / Midvale, Salt Lake County, UT (Region 2)"; D="Bids now Nov 17, 2026 (was Oct 29)"
EXTRA[P]=f"{L} · {D} · Engineer's estimate >$10M and <=$15M · Rehabilitation High Volume · P+T project · prequal mandatory · delivered Oct 5; new milestone = bid date pushed"
u="2eb51dff-606c-474e-bbd9-945187a002c7"
udot_owner("Rentals",P,L,D,u,"Preston Adamson","Kaleb Nelson (consultant RE)","801-975-4986","Region 2")
holders("Rentals",P,L,D,u)
P="UPDATE: SR-73; SR-36 to Utah Co Line F-0073(54) PIN 22704"; L="Tooele County, UT (Region 2)"; D="Bids opened Oct 29, 2026; award pending"
u="8b60125e-79c2-4343-8420-7fb009ce6e28"
low("Rentals",P,L,D,u,"Holbrook Asphalt LLC","$2,353,202.20","","","$3,026,449.52",
    "Staker & Parson dba Jack B. Parson $2,432,582.00; Geneva Rock $2,452,614.90; CPCO (Consolidated Paving & Concrete) $2,565,175.74; Intermountain Slurry Seal $2,820,222.00.","noted only on Oct 5; new milestone = bid results")
add("Rentals",P,L,D,"Staker & Parson Cos dba Jack B. Parson","2nd-low bidder: $2,432,582.00","Likely","","801-430-0140","","2350 S 1900 W, Ogden, UT 84401",czu(u),"Unofficial 2nd bidder; from its plan-holder record on this project.")
udot_owner("Rentals",P,L,D,u,"not public (closed listing)","not public (closed listing)","801-975-4986","Region 2")
P="UPDATE: SR-224; Bear Hollow to Olympic Parkway F-0224(58)9 PIN 19944"; L="Park City area, Summit County, UT (Region 2)"; D="Bids opened Oct 27, 2026; award pending"
u="ebff6ab8-f40a-44fa-a628-1c2cb65424f2"
low("Rentals",P,L,D,u,"Stacy and Witbeck Inc","$1,613,613.00","385-335-2462","1958 West North Temple, Salt Lake City, UT 84116","$2,095,930.25",
    "Staker & Parson dba Staker Paving $1,655,501.36; Granite Construction $1,925,420.48.","noted only on Oct 5; new milestone = bid results")
udot_owner("Rentals",P,L,D,u,"not public (closed listing)","not public (closed listing)","801-975-4986","Region 2")
P="NEW: Eagle Mountain Golf Course Drainage Project (Brigham City)"; L="500 E 950 S, Brigham City, Box Elder County, UT"; D="URGENT: Questions due Fri Oct 30, 2026 5:00 PM; bids Fri Nov 6, 2026 10:00 AM (no pre-bid)"
EXTRA[P]=f"{L} · {D} · Pond grading and lining, Redi-Rock wall, storm drain pipe · Engineer's estimate $1,314,853 · single prime, unit price · docs $20 at jonescivil.com"
src="https://www.utah.gov/pmn/sitemap/notice/1115723.html"
add("Rentals",P,L,D,"Jones & Associates Consulting Engineers","Issuing office / design engineer","Owner-UDOT contact","Karter Isaacson (bid questions)","801-476-9767","karter@jonescivil.com","6080 Fashion Point Dr, South Ogden, UT",src,
    "Not UDOT. From the official Utah Public Notice. Phone is the issuing office line; email is the named questions contact.")
add("Rentals",P,L,D,"Brigham City (City Recorder)","Owner","Owner-UDOT contact","Kristina Rasmussen (City Recorder)","435-734-6621","","20 North Main Street, Brigham City, UT 84302",src,
    "Not UDOT. Bids delivered to this office. Phone appears on the notice as the ADA-assistance contact.")
OK={"Confirmed","Likely","Plan holder","Apparent low bidder","Prequalified","Owner-UDOT contact"}
assert all(r[6] in OK for r in R), [r for r in R if r[6] not in OK]
NOTES=[
"All UDOT figures marked 'Apparent low bidder' are UNOFFICIAL bid results from UDOT Contractor Zone. They are not awards; UDOT can still reject or re-rank bids.",
"'Plan holder' means the firm downloaded plans on UDOT Contractor Zone; it is NOT a confirmed bidder. Barricade/traffic-control subs were left off.",
"UDOT phone numbers on Owner rows are region office lines shown on Contractor Zone, not direct lines. UDOT PM/RE emails are not published there. Closed listings no longer show PM/RE names, so those are 'not public'.",
"Bidder names are WITHHELD by UDOT (masked codes, 'need PM/local government funding approval') on three Oct 27-29 openings, so no low bidder is reported: Ephraim Rd Ph 2 PIN 22453 (14 bids), Brush Wellman Rd/SR-174 Ph I PIN 21957 (6 bids), I-15 Meadow to N Fillmore PIN 21645 (3 bids, all over 10% of estimate). Watch for names next week.",
"Holbrook Asphalt (SR-73 apparent low) was not on that project's plan-holder list; no phone/address from a verified page.",
"SR-154 aqueduct: the ~$50M value and Jul 26, 2027 start come from ConstructConnect (aggregator), not UDOT; the Nov 24 due date matches DemandStar's mirror of the UDOT Bonfire posting; scope and Feb/Mar 2028 completion are from JVWCD's own project page. This is CM/GC, so the winning contractor is picked on qualifications and price later.",
"Checked, nothing new reportable: UDOT adverts (no new advertisements since Oct 23; SR-85 MVC and SR-108 not yet posted), project previews (unchanged), Salt Palace BP01 (proposals were due Oct 29; no award public), The Point, Hill AFB, Inland Port, data centers (Iron County passed data-center zoning rules and ended its moratorium Oct 26 - policy only, no project; Stratos still pre-development).",
"Skipped: Layton Secondary Water Trunk Line Ph 3 award to Claude H. Nix (Oct 1, before last run; amount not public; aggregator only). A Dodge listing for a 13200 S MVC sewer in Riverton had garbled/contradictory data and was not used (sketchy). Small park/sidewalk jobs (Springdale, SLC Jordan Park) are low equipment demand.",
"No Bonneville pricing or internal information is included. Nobody was contacted.",
]
# XLSX
wb=Workbook(); ws=wb.active; ws.title="Call Sheet"; ws.append(COLS)
for r in R: ws.append(list(r))
for c in ws[1]: c.font=Font(bold=True,color="FFFFFF"); c.fill=PatternFill("solid",fgColor="1F3864"); c.alignment=Alignment(wrap_text=True,vertical="center")
W=[10,40,30,32,34,28,20,26,14,28,34,50,60]
for i,w in enumerate(W,1): ws.column_dimensions[get_column_letter(i)].width=w
for row in ws.iter_rows(min_row=2):
    for c in row: c.alignment=Alignment(wrap_text=True,vertical="top")
    u=row[11]; u.hyperlink=u.value; u.font=Font(color="0563C1",underline="single")
ws.freeze_panes="A2"; ws.auto_filter.ref=ws.dimensions
n=wb.create_sheet("Notes"); n.column_dimensions["A"].width=140
n.append([f"Notes & caveats — Utah Signals Call Sheet, {DATE}"]); n["A1"].font=Font(bold=True,size=12)
for i,t in enumerate(NOTES,1):
    n.append([f"{i}. {t}"]); n.cell(n.max_row,1).alignment=Alignment(wrap_text=True,vertical="top")
wb.save(STEM+".xlsx")
# PDF
ss=getSampleStyleSheet()
b=ParagraphStyle("b",parent=ss["Normal"],fontSize=8,leading=10)
hd=ParagraphStyle("hd",parent=b,textColor=colors.white,fontName="Helvetica-Bold")
ph_=ParagraphStyle("ph",parent=b,fontName="Helvetica-Bold",fontSize=10,leading=12,spaceBefore=6)
title=ParagraphStyle("t",parent=ss["Title"],fontSize=16,alignment=0)
sec=ParagraphStyle("s",parent=ss["Heading2"],fontSize=13)
def esc(s): return s.replace("&","&amp;").replace("<","&lt;").replace(">","&gt;")
PC=["Company","Role","Status","Contact person","Phone","Email","Address","Notes"]
PW=[1.35,1.15,0.85,1.05,0.95,1.35,1.35,1.95]
def table(rows):
    data=[[Paragraph(h,hd) for h in PC]]
    for r in rows: data.append([Paragraph(esc(r[i]),b) for i in (4,5,6,7,8,9,10,12)])
    t=Table(data,colWidths=[w*inch for w in PW],repeatRows=1)
    t.setStyle(TableStyle([("BACKGROUND",(0,0),(-1,0),colors.HexColor("#1F3864")),("GRID",(0,0),(-1,-1),0.4,colors.grey),
      ("VALIGN",(0,0),(-1,-1),"TOP"),("ROWBACKGROUNDS",(0,1),(-1,-1),[colors.white,colors.HexColor("#EEF2F8")])]))
    return t
story=[Paragraph(f"Utah Signals Call Sheet — {DATE}",title)]
for ci,cat in enumerate(["Sales","Rentals"]):
    if ci: story.append(PageBreak())
    story.append(Paragraph(cat,sec))
    projs=[]
    for r in R:
        if r[0]==cat and r[1] not in projs: projs.append(r[1])
    for p in projs:
        rows=[r for r in R if r[1]==p]
        head=[Paragraph(esc(p),ph_),Paragraph(esc(EXTRA[p]),b),Paragraph("Source: "+esc(rows[0][11]),b),Spacer(1,3)]
        if len(rows)<=6: story.append(KeepTogether(head+[table(rows)]))
        else: story+=head+[table(rows)]
        story.append(Spacer(1,8))
story.append(PageBreak()); story.append(Paragraph("Sources",sec))
src=[]
for r in R:
    if r[11] not in src: src.append(r[11])
src+=["https://www.demandstar.com/app/limited/bids/555328/details","https://projects.constructconnect.com/details/7760263-rfp-construction-management-general-contractor-sr-154-bangerter-aqueduct-relocation&find_loc=utah-84084",
      "https://contractorzone.udot.utah.gov/alternative-delivery-projects"]
for u in src: story.append(Paragraph(f'• <link href="{esc(u)}" color="blue">{esc(u)}</link>',b)); story.append(Spacer(1,2))
story.append(Spacer(1,8)); story.append(Paragraph("Caveats",sec))
for i,t in enumerate(NOTES,1): story.append(Paragraph(f"{i}. {esc(t)}",b)); story.append(Spacer(1,3))
def onpage(c,doc):
    c.saveState(); c.setFont("Helvetica",8)
    c.drawString(0.5*inch,8.2*inch,f"Utah Signals Call Sheet — {DATE}")
    c.drawRightString(10.5*inch,0.35*inch,f"Page {doc.page}"); c.restoreState()
doc=BaseDocTemplate(STEM+".pdf",pagesize=landscape(letter),leftMargin=0.5*inch,rightMargin=0.5*inch,topMargin=0.5*inch,bottomMargin=0.55*inch,title=f"Utah Signals Call Sheet — {DATE}")
doc.addPageTemplates([PageTemplate(frames=[Frame(0.5*inch,0.55*inch,10*inch,7.45*inch,id="f")],onPage=onpage)])
doc.build(story)
print(len(R),"rows")
