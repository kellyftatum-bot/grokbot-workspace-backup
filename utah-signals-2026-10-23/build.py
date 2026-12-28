import json,re
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill
from openpyxl.utils import get_column_letter
from reportlab.lib.pagesizes import letter, landscape
from reportlab.platypus import KeepTogether, BaseDocTemplate, PageTemplate, Frame, Paragraph, Table, TableStyle, Spacer, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
CZD="/workspace/cz1023/"
DATE="Oct 23, 2026"; STEM="Utah-Signals-Call-Sheet-2026-10-23"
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
# ================= SALES =================
P="UPDATE: US-40; SR-189 to Mill Road (Heber Valley) S-0040(210)18 PIN 18431"; L="Heber City area, Wasatch County, UT"; D="Bids opened Oct 20, 2026; award pending"
EXTRA[P]=f"{L} · {D} · Engineer's estimate $13,976,418.60 · prior delivered Sep 30 as an advert; new milestone = unofficial bid results"
u="bbed3537-85cb-4822-8d32-25b9f97c254d"
add("Sales",P,L,D,"Condie Construction Co., LLC","Apparent low bidder: $10,419,335.60","Apparent low bidder","","801-404-1083","","53 1650 W, Springville, UT 84663",czu(u),
    "UNOFFICIAL bid results, not an award. Phone/address from Condie's UDOT plan-holder record on Ephraim Rd Ph 2. Runner-ups: Geneva Rock $10,520,407.68; MC Contractors $10,957,811.05; Kenny Seng $11,166,794.28; Landmark $11,446,780.75; also BHI, Staker Paving, Whitaker, Stapp, Acme, Red Pine, Beck.")
add("Sales",P,L,D,"Geneva Rock Products, Inc.","2nd-low bidder: $10,520,407.68","Likely","","801-592-5712","","4393 Riverboat Rd, Suite 400, Taylorsville, UT 84123",czu(u),
    "Listed only as 2nd bidder (unofficial) and likely materials/paving supplier to the job; not confirmed on the job.")
P="UPDATE: I-80; Surplus Canal to I-15 F-I80-3(221)117 PIN 20839"; L="Salt Lake City, Salt Lake County, UT (Region 2)"; D="Advertised Oct 17, 2026; bids Nov 10, 2026"
EXTRA[P]=f"{L} · {D} · Engineer's estimate >$6M and <$10M · Rehabilitation High Volume · prequal mandatory · likely the 'I-80 Nov advert' flagged Sep 30; new milestone = advertised + plan holders"
u="8bc47ea5-e716-4a32-a1ad-4a590694446c"
udot_owner("Sales",P,L,D,u,"Marwan Farah","Luke D. Ulstad-Lisiecki","801-975-4986","Region 2")
holders("Sales",P,L,D,u)
P="SR-10; Emery to Ferron & SR-57 (0.16 to 2.85) F-R499(532) PIN 20752"; L="Emery County, UT (Region 4)"; D="Bids Oct 29, 2026 (advertised Sep 26)"
EXTRA[P]=f"{L} · {D} · Engineer's estimate >$10M and <=$15M · Rehabilitation High Volume · prequal mandatory"
u="41cf4959-aaff-48a3-95a9-05cf3fbf506c"
udot_owner("Sales",P,L,D,u,"Brent Hadfield","Trapper Burdick","435-893-4799","Region 4")
holders("Sales",P,L,D,u)
P="I-15; South Cedar Interchange & Widening (Exit 57) F-I15-2(94)56 PIN 21678"; L="Cedar City, Iron County, UT"; D="Advertise fall 2026; construction spring 2027 to winter 2028 (preliminary)"
EXTRA[P]=f"{L} · {D} · SPUI conversion, NB I-15 widening, frontage roads, pedestrian bridge, overpass removal · UDOT project preview (not yet advertised)"
src="https://sites.google.com/utah.gov/pin21678projectpreview/home"
add("Sales",P,L,D,"UDOT (project preview contact)","Owner / agency","Owner-UDOT contact","Devin Squire","801-200-5217","dsquire@utah.gov","",src,"Listed on UDOT preliminary project preview (last updated 7/30/2026) for industry questions. No contractor yet; watch for advertisement.")
add("Sales",P,L,D,"UDOT South Cedar project team","Owner / agency","Owner-UDOT contact","","435-599-7739","southcedar@utah.gov","",src,"Project team line from UDOT preview page.")
P="2027 Sandy City Utility Projects SOQ (Sol. 25-73 Public Works)"; L="Sandy, Salt Lake County, UT (9400 S, Tramway Dr, Raintree Dr, 9675 S, Hunt's End Dr)"; D="SOQ due Nov 18, 2026 2:00 PM MT; construction Apr 15 to Oct 15, 2027"
EXTRA[P]=f"{L} · {D} · ~2,810 LF 20-inch DI water main plus storm drain (5 projects); prequalified firms notified Dec 9, 2026; bid docs ~Jan 2027; award ~Feb 1, 2027"
add("Sales",P,L,D,"Sandy City Purchasing (Public Utilities)","Owner / procurement","Owner-UDOT contact","Georgia Keyser","801-352-4477","purchasing@sandy.utah.gov","","https://sandycity.ionwave.net/SourcingEvents.aspx?SourceType=1",
    "Owner contact (not UDOT). Due date/time confirmed on Sandy IonWave portal; scope, schedule, contact name/phone from Bidscope aggregator. No bidders yet; SOQ stage. Aggregator dollar estimates not reported.")
P="Dugway Proving Ground Misc. Paving IDIQ (W911S6-27-B-A001)"; L="Dugway Proving Ground, Tooele County, UT"; D="Bids due Nov 18, 2026 1:00 PM MDT (bid opening at DPG Bldg 5330)"
EXTRA[P]=f"{L} · {D} · IDIQ FFP paving task orders; 12-month base + four 1-year options; estimated magnitude up to $5,000,000 annually (per solicitation text) · RESTRICTED to 8(a) firms authorized by SBA Utah District Office · posted Oct 14, 2026"
src="https://ruleoftwo.io/opportunity/W911S6-27-B-A001-27182172"
add("Sales",P,L,D,"U.S. Army MICC-Dugway","Contracting office","Owner-UDOT contact","Nicholas J. Rowton (Contract Specialist)","435-831-2620","nicholas.j.rowton.civ@army.mil","",src,"Federal owner contact (not UDOT); from SAM.gov notice as mirrored by ruleoftwo.io. No bidder list public; 8(a) set-aside. Aggregator's $280K 'likely value' is their estimate, not reported.")
add("Sales",P,L,D,"U.S. Army MICC-Dugway","Contracting officer","Owner-UDOT contact","Alfred J. (Jim) Keetch (Contracting Officer)","435-831-2362","alfred.j.keetch.civ@army.mil","",src,"Same source; amendment documents posted Oct 23, 2026.")
# ================= RENTALS =================
P="Ephraim Rd Safety & Economic Development Ph 2 F-0089(631)262 PIN 22453"; L="Ephraim area, Sanpete County, UT (Region 4; local government)"; D="URGENT: Bids Tue Oct 27, 2026 (advertised Sep 26)"
EXTRA[P]=f"{L} · {D} · Engineer's estimate >$1.5M and <=$3M · Intersection modification"
u="46718c66-ae54-42a1-bca9-4b569090b9a7"
udot_owner("Rentals",P,L,D,u,"Tyson Jewkes","Ryan L. Anderson (consultant RE)","435-893-4799","Region 4")
holders("Rentals",P,L,D,u)
P="Palisade Dam Reservoir Sediment Excavation (Manti Irrigation & Reservoir Co.)"; L="Palisade Reservoir, Sanpete County, UT"; D="URGENT: Mandatory on-site pre-bid Oct 30, 2026 9:00 AM; bids Nov 2, 2026 9:00 AM; complete by Dec 31, 2026"
EXTRA[P]=f"{L} · {D} · Excavate and stockpile ~15,000 CY · Addendum 1 posted Oct 22 · short-fuse excavator/loader/truck rental fit"
add("Rentals",P,L,D,"Manti Irrigation & Reservoir Co.","Owner","Owner-UDOT contact","Garrick Willden (questions contact)","","","","https://www.noticeregistry.com/utah/notice/bid-notice-manti-254457",
    "Owner (not UDOT). Phone/email masked on aggregator - not public. Bid docs on CIVCAST (login): https://app.civcast.com/bid-opportunities/projects/6ac673a9bf115f18cd839a86/documents. Aggregator source - verify on CIVCAST before relying. Aggregator ~$100K estimate not verified.")
P="BFP: 2200 W Bridge (035085F) F-2085(1)6 PIN 21732 + Taylorsville City Bridge (035218F) F-LC35(338) PIN 21297 (tied)"; L="Taylorsville / Salt Lake County, UT (Region 2)"; D="Bids Nov 3, 2026 (advertised Oct 10)"
EXTRA[P]=f"{L} · {D} · Two tied bridge replacements, each engineer's estimate >$500K and <=$1.5M · plan holders shown are from the Taylorsville list (2200 W list is the same firms)"
u="8a6580bc-1db4-4493-a802-86a3f55927ed"
udot_owner("Rentals",P,L,D,u,"John Montoya","Blake Pando (consultant RE)","801-975-4986","Region 2")
holders("Rentals",P,L,D,u)
P="12600 South MVC Sewer Project (JBID972)"; L="12600 S at Mountain View Corridor, Salt Lake County, UT"; D="Posted Oct 9-10, 2026; bids due Nov 10, 2026"
EXTRA[P]=f"{L} · {D} · ~2,620 LF 30-inch sewer, 10 manholes, guided bores 225 ft and 81 ft (42-inch casing) under MVC · ONLY 6 prequalified contractors may bid"
PQ="https://govtribe.com/file/government-file/1-list-of-prequalified-contractors-dot-pdf"
add("Rentals",P,L,D,"Jordan Basin Improvement District","Owner","Owner-UDOT contact","Matt Garn (District Engineer); Joel Thompson (GM)","","","1253 W Jordan Basin Ln, Bluffdale, UT 84065","https://govtribe.com/opportunity/state-local-contract-opportunity/12600-south-mountain-view-corridor-sewer-project-jbid972",
    "Owner (not UDOT). Bids via utah.bonfirehub.com. Design engineer for 12600 S not confirmed.")
for co,phn,em,ad in [("Newman Construction, Inc.","801-254-3524","mdavis@newmanllc.com","1331 S Redwood Rd, Riverton, UT 84065"),
 ("Nix Construction","801-479-9000","chackworth@chnix.com","1893 Skyline Dr, Suite 203, South Ogden, UT 84403"),
 ("Red Pine Construction, LLC","385-628-8176","miked@redpineconstruction.com","42 E 1100 S, Suite 1A, American Fork, UT 84003"),
 ("Silver Spur Construction, LLC","801-907-1562","shane@silverspurutah.com","1045 S 500 E, Suite 100, American Fork, UT 84003"),
 ("Spade Excavating, Inc.","801-576-2553","spadeexcavating@msn.com","14600 S 1070 W, Bluffdale, UT 84065"),
 ("Whitaker Construction Co. Inc.","435-723-2921","quinn@whitcon.com","44 S 1050 W, Brigham City, UT 84302")]:
    add("Rentals",P,L,D,co,"Eligible bidder (1 of 6 prequalified)","Prequalified","",phn,em,ad,PQ,"From JBID List of Prequalified Contractors (Section 00140) attached to JBID972; document header reads 13800 S, posted with the 12600 S package.")
P="UTN: Moab Canyon Pathway, Extension to Raptor St Park S-TR04(3) PIN 21904"; L="Moab, Grand County, UT (Region 4)"; D="Bids Nov 10, 2026 (advertised Oct 10)"
EXTRA[P]=f"{L} · {D} · Engineer's estimate >$4M and <=$6M · Trail, new facility · prequal mandatory"
u="6d4a29d8-2302-4e0c-8950-e0ad1e0894d4"
udot_owner("Rentals",P,L,D,u,"Jeffrey W. Bunker","John M. Baxter","435-893-4799","Region 4")
holders("Rentals",P,L,D,u)
# apparent low bidders (unofficial)
def low(P,L,D,u,co,amt,phn,adr,ee,others,extra=""):
    EXTRA[P]=f"{L} · {D} · Engineer's estimate {ee} · UNOFFICIAL bid results"+(f" · {extra}" if extra else "")
    add("Rentals",P,L,D,co,f"Apparent low bidder: {amt}","Apparent low bidder","",phn,"",adr,czu(u),
        "UNOFFICIAL bid results, not an award. "+("Phone/address from the firm's UDOT plan-holder record on another current project. " if phn else "")+f"Other bidders: {others}")
GEN=("801-592-5712","4393 Riverboat Rd, Suite 400, Taylorsville, UT 84123"); KIL=("970-773-1087","7057 W 2100 S, Salt Lake City, UT 84128")
low("UPDATE: BFP: Duchesne County Bridge Replacements (3) F-R399(460) PIN 21527","Duchesne County, UT (Region 3)","Bids opened Oct 15, 2026",
    "2103d374-96a0-4cdd-a70a-8114330af35c","MC Contractors Inc","$4,305,432.71","435-640-4560","PO Box 683 / 2054 W SR-32, Kamas, UT 84036","$4,428,857.83",
    "W.W. Clyde $4,620,235.35; Stapp $5,232,483.97.","delivered Oct 9 as an advert; new milestone = bid results")
low("UPDATE: SR-313; Island in the Sky to Dubrinky Rd F-0313(7)7","Grand County, UT (Region 4)","Bids opened Oct 22, 2026","9decc9bf-c968-4f99-97f8-9f6d39fc968f",
    "Kilgore Companies, LLC","$3,072,678.30",*KIL,"$3,132,573.25","Staker & Parson dba Nielson $3,452,600.10; TSJ $3,812,122.77.","SR-313 letting flagged Sep 30; new milestone = bid results")
low("I-215; I-80 to 3300 S F-I215(212) PIN 20845","Salt Lake County, UT (Region 2)","Bids opened Oct 15, 2026","1979fdfd-2c4a-4c29-a345-31b5267f6685",
    "Geneva Rock Products, Inc.","$3,238,567.00",*GEN,"$4,369,198.00","Kilgore $3,360,637.50; Staker Paving $3,412,544; Granite $3,702,708.")
low("SR-109; SR-126 to US-89 F-0109(11)0 PIN 22500","Davis County, UT (Region 1)","Bids opened Oct 20, 2026","6f2d4374-3b34-41ab-936e-9c6afa4d2548",
    "Staker & Parson Cos dba Jack B. Parson","$2,003,000.00","","","$2,475,604.50","Geneva Rock $2,061,877.95.")
low("SR-77; Spanish Fork Main St to US-89 Springville F-0077(23)7 PIN 21747","Spanish Fork / Springville, Utah County, UT (Region 3)","Bids opened Oct 22, 2026","23eb14d7-8c89-40d4-81f5-8c65e99d8675",
    "Geneva Rock Products, Inc.","$1,263,351.20",*GEN,"$1,698,478.15","R Cherrington $1,298,365.40; Acme $1,354,527.80; also BHI, Stapp, Dennis Lierd, Beck, Landmark.")
low("SR-77; 400 S & 950 W Intersection, Springville F-0077(22)8 PIN 20565","Springville, Utah County, UT (Region 3)","Bids opened Oct 22, 2026","60e3a8b0-e624-4a26-82c9-63a6d0b0051e",
    "Geneva Rock Products, Inc.","$700,797.00",*GEN,"$961,647.90","Acme $753,106.50; Dennis Lierd $790,376.50.")
low("SR-115; SR-198 Payson to Benjamin Cemetery F-0115(9)0 PIN 22674","Payson / Benjamin, Utah County, UT (Region 3)","Bids opened Oct 15, 2026","77a605ed-93c6-4267-b05b-c6e584bfee7b",
    "Kilgore Companies, LLC","$931,410.10",*KIL,"$1,116,513.00","Geneva Rock $941,170.50.")
low("SR-126; MP 1.1-2.0 Enhanced Lighting F-0126(58)1","Davis County, UT (Region 1)","Bids opened Oct 22, 2026","e1b28650-4039-46c0-85d9-fd3fd8a374c4",
    "Infrastructure Power Group, LLC","$487,619.00","","","$791,286.00","see results PDF.","small; compact trenching/boring equipment fit")
OK={"Confirmed","Likely","Plan holder","Apparent low bidder","Prequalified","Owner-UDOT contact"}
assert all(r[6] in OK for r in R), [r for r in R if r[6] not in OK]
NOTES=[
"All UDOT bid figures marked 'Apparent low bidder' are UNOFFICIAL bid results from UDOT Contractor Zone (unofficial-bid-results PDFs). They are not awards; UDOT can still reject or re-rank bids.",
"'Plan holder' means the firm downloaded plans on UDOT Contractor Zone. It is NOT a confirmed bidder. Barricade/traffic-control subs were left off; all primes and earthwork/utility subs are listed.",
"UDOT phone numbers on Owner-UDOT rows are the region office lines shown on Contractor Zone, not direct lines. UDOT PM/RE emails are not published there, so they are blank.",
"Where an apparent low bidder's phone/address is shown, it comes from that firm's UDOT plan-holder record on another current project (same firm UUID). Kilgore's listed phone has a 970 (Colorado) area code as published. Jack B. Parson and Infrastructure Power Group contacts were not on a page we verified - left blank.",
"UPDATE rows are prior leads with a new milestone: US-40 Heber Valley (bid results Oct 20), Duchesne bridges (results Oct 15), SR-313 (results Oct 22), I-80 Surplus Canal to I-15 (now advertised; likely the 'I-80 Nov advert' flagged Sep 30).",
"SR-10 Emery-Ferron and Ephraim Rd Ph 2 were advertised Sep 26 but were not in any prior delivery we can find; they may overlap the Sep 30 'preservation lettings' note.",
"12600 S MVC sewer (JBID972): prequalified-contractor contacts come from the JBID Section 00140 list attached to the JBID972 package on GovTribe; the list header reads '13800 S' (same 6 firms). 13800 S (JBID971, delivered Sep 30) has a tentative award at the JBID board on Oct 27 - no award public yet.",
"Aggregator sources used and labeled: Bidscope (Sandy SOQ scope/contact; due date verified on Sandy IonWave), noticeregistry (Manti sediment; contacts masked; verify on CIVCAST), ruleoftwo.io (mirror of SAM.gov notice for Dugway). Aggregator-generated dollar 'estimates' (Sandy, Manti, Dugway) were NOT reported except the Dugway 'up to $5M annually' text quoted from the solicitation.",
"Dugway paving IDIQ is restricted to 8(a) firms authorized by SBA's Utah District Office; no bidder list is public.",
"I-70 Gooseberry (delivered Sep 30): bid opening is now Oct 27, 2026 (was Oct 22). Plan-holder primes: W.W. Clyde, TSJ, Geneva Rock, Staker dba Hales. No results yet.",
"Checked, nothing reportable: I-15 Farmington-SLC DB (selection winter 2026/27), I-15 Santaquin-Payson DB (selection spring 2027), FrontRunner 2X, alt-delivery list (no new entries), data centers (Stratos water-rights filing ~Oct 15 and Utah County overlay ordinance Oct 20 - still pre-development), Salt Palace BP01 (unchanged, proposals Oct 29), WCWCD (no new construction bids), Hill AFB (only the delivered Mortenson award), Eagle Mountain inland port (feasibility only). A Citizen Portal AI summary claiming a $300M Santaquin DB 'award' conflicts with UDOT's own page and was not used (sketchy).",
"Skipped as low equipment demand: I-80 MP 56-62 cable barrier (Geneva apparent low $1,785,336.55), Hanksville SRTS (EE <=$500K). I-84 Long Bridge PDB (Morgan Co., RFP Q1 2027, construction 2028-2030) is a long-range watch only.",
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
src+= ["https://app.civcast.com/bid-opportunities/projects/6ac673a9bf115f18cd839a86/documents","https://bidscopeai.com/opportunities/94b896da-e868-4a22-83a9-00e0050f8a0b",
       "https://contractorzone.udot.utah.gov/project/10418ac5-17d5-401b-bf64-1be024575e4b"]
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
