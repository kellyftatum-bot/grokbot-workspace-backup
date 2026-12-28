#!/usr/bin/env python3
"""Utah Signals Call Sheet — Nov 6, 2026"""
import json, re, os
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill
from openpyxl.utils import get_column_letter
from reportlab.lib.pagesizes import letter, landscape
from reportlab.platypus import KeepTogether, BaseDocTemplate, PageTemplate, Frame, Paragraph, Table, TableStyle, Spacer, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch

CZD = "/workspace/cz1106/"
OUT = "/workspace/utah-signals-2026-11-06/"
os.chdir(OUT)
DATE = "Nov 6, 2026"
STEM = "Utah-Signals-Call-Sheet-2026-11-06"
COLS = ["Category","Project","Location","Key date / bid due","Company","Role","Status","Contact person","Phone","Email","Address","Source URL","Notes"]

def czu(u): return f"https://contractorzone.udot.utah.gov/project/{u}"
def fp(p):
    p = re.sub(r"\D", "", str(p or ""))
    return f"{p[:3]}-{p[3:6]}-{p[6:]}" if len(p) == 10 else (p or "")

FIX = {"Dba":"dba","Bhi":"BHI","Tsj":"TSJ","Gc,":"GC,","Mc":"MC","And":"and","Vancon":"VanCon","Ww":"W.W.","Jr":"Jr"}
def nm(x):
    x = (x or "").strip().rstrip(",").title().replace("Llc","LLC").replace("W. W.","W.W.").replace("W.W.","W.W.")
    x = " ".join(FIX.get(w, w) for w in x.split())
    return x.replace("Vancon","VanCon").replace("Cos Dba","Cos dba").replace("Inc.","Inc")

def ph(u):
    d = json.load(open(CZD + f"ph_{u}.json"))["result"]; out = []
    for p in d:
        a = ", ".join(x for x in [p.get("addr"), p.get("addr2")] if x)
        st = {"Utah":"UT","California":"CA","Colorado":"CO","Washington":"WA","Minnesota":"MN","Arizona":"AZ"}.get(p.get("state"), p.get("state") or "")
        city = (p.get("city") or "").title() if p.get("city") else ""
        z = p.get("zipcode"); z = str(z) if z is not None else ""
        addr = ", ".join(x for x in [a, f"{city}, {st} {z}".strip()] if x).strip(", ")
        out.append(dict(co=nm(p["company_name"]), role=p["bidding_as"], phone=fp(p.get("phone")), addr=addr))
    return out

R = []; EXTRA = {}
def add(cat, proj, loc, date, co, role, status, person="", phone="", email="", addr="", src="", notes=""):
    R.append((cat, proj, loc, date, co, role, status, person, phone, email, addr, src, notes))

def udot_owner(cat, proj, loc, date, u, pm, re_, office, region, extra=""):
    add(cat, proj, loc, date, f"UDOT {region}", "Owner / agency (PM & RE)", "Owner-UDOT contact",
        f"PM: {pm}; RE: {re_}", office, "", "", czu(u),
        f"Phone is the UDOT {region} office number listed on Contractor Zone (general line, not a direct line). {extra}".strip())

def holders(cat, proj, loc, date, u, primes_only=False, note=""):
    for p in ph(u):
        low = p["co"].lower()
        if any(k in low for k in ("barricade","traffic plans","traffic service","df barricades","1 tcs")):
            continue
        if primes_only and p["role"] != "Prime":
            continue
        add(cat, proj, loc, date, p["co"],
            "Prime bidder (plan holder)" if p["role"] == "Prime" else "Sub (plan holder)",
            "Plan holder", "", p["phone"], "", p["addr"], czu(u),
            ("Plan holder only, not a confirmed bidder. " + note).strip())

def low(cat, P, L, D, u, co, amt, phn, adr, ee, others, extra=""):
    EXTRA[P] = f"{L} · {D} · Engineer's estimate {ee} · UNOFFICIAL bid results" + (f" · {extra}" if extra else "")
    add(cat, P, L, D, co, f"Apparent low bidder: {amt}", "Apparent low bidder", "", phn, "", adr, czu(u),
        "UNOFFICIAL bid results, not an award. " +
        ("Phone/address from the firm's UDOT plan-holder record on this project. " if phn else
         "Firm was not on the UDOT plan-holder list; phone/address not public on a page we verified. ") +
        f"Other bidders: {others}")

# ===================== SALES =====================
P = "NEW: I-15; South Cedar Interchange & Widening F-I15-2(94)56 PIN 21678"
L = "Iron County / Cedar City area, UT (Region 4)"
D = "Advertised Oct 31, 2026; bids Nov 24, 2026 (was project preview only)"
u = "7d4e8e4f-0854-4012-9c90-53f4e2ee1dba"
EXTRA[P] = (f"{L} · {D} · Engineer's estimate >$60M and <=$80M · Upgrade Existing Interchange · "
            "P+T project · prequal mandatory · electronic certified payroll required · "
            "moved from Project Preview to Advertisement since Oct 30")
udot_owner("Sales", P, L, D, u, "Devin Squire", "Tyrell R. Wood", "435-893-4799", "Region 4")
holders("Sales", P, L, D, u, primes_only=True)

P = "UPDATE: BFP: US-89 over Clear Creek, 0D 764 F-0089(618)190 PIN 21974"
L = "Sevier County, UT (Region 4)"
D = "Bids opened Nov 3, 2026; award pending"
u = "e2e796da-22c9-4a09-83ce-07a974393825"
low("Sales", P, L, D, u, "Pronghorn Construction Inc", "$3,173,723.56",
    "435-919-9233", "PO BOX 95247, South Jordan, UT 84095", "$3,143,213.55",
    "W.W. Clyde $3,273,849.60; Wadsworth Brothers $3,280,839.11; Harward & Rees $3,677,702.60; MC Contractors $3,910,660.26; Stapp $3,938,025.70; Phaze Concrete $4,277,552.09.",
    "delivered Oct 5/23 as an open advert; new milestone = bid results (slightly over engineer's estimate)")
add("Sales", P, L, D, "W.W. Clyde & Co", "2nd-low bidder: $3,273,849.60", "Likely", "",
    "435-466-0018", "", "869 N 1500 W, Orem, UT 84057", czu(u),
    "Unofficial 2nd bidder; from its plan-holder record on this project.")
udot_owner("Sales", P, L, D, u, "not public (closed listing)", "not public (closed listing)", "435-893-4799", "Region 4")

P = "NEW: Iron County School District — New South Elementary School CM/GC (DF-1026CMGC-112)"
L = "Cedar City, Iron County, UT (~82,613 sf new elementary)"
D = "Proposals due Nov 16, 2026 4:00 PM; questions due Nov 13; anticipated award by Nov 24; construction ~Apr 2027; occupancy target Aug 2029"
EXTRA[P] = (f"{L} · {D} · Fixed Limit of Construction Cost $35,000,000 · CM/GC (CM at Risk) · "
            "architect Naylor Wentworth Lund · DFCM-prequalified proposers · site grading/utilities/paving once CM/GC selected")
src = "https://govtribe.com/opportunity/state-local-contract-opportunity/new-south-elementary-construction-df1026cmgc112"
add("Sales", P, L, D, "Iron County School District", "Owner (Facilities / CM/GC solicitation)", "Owner-UDOT contact",
    "not public", "not public", "not public", "Cedar City, UT", src,
    "Not UDOT. Solicitation mirrored on U3P/Bonfire aggregators; named contacts not on the pages we verified. Fixed Limit of Construction Cost $35M is from the RFP summary. Confirm due time on Bonfire before calling.")
add("Sales", P, L, D, "Naylor Wentworth Lund Architects", "Architect of record (named in RFP)", "Likely",
    "not public", "not public", "not public", "not public", src,
    "Named in the CM/GC RFP summary. Contact details not taken from a verified page.")

# ===================== RENTALS =====================
P = "UPDATE: I-80; Surplus Canal to I-15 F-I80-3(221)117 PIN 20839 — BIDS MONDAY"
L = "Salt Lake County, UT (Region 2)"
D = "URGENT: Bids Mon Nov 10, 2026"
u = "8bc47ea5-e716-4a32-a1ad-4a590694446c"
EXTRA[P] = (f"{L} · {D} · Engineer's estimate >$6M and <$10M · Rehabilitation High Volume · Working P&T · "
            "prequal mandatory · delivered Oct 23 as open advert; this run adds current plan holders for the Monday opening")
udot_owner("Rentals", P, L, D, u, "Marwan Farah", "Luke D. Ulstad-Lisiecki", "801-975-4986", "Region 2")
holders("Rentals", P, L, D, u, primes_only=True)

P = "NEW: SR-30; Various Locations S-0030(90)76 PIN 21887"
L = "Box Elder County, UT (Region 1)"
D = "Advertised Oct 31, 2026; bids Nov 17, 2026"
u = "bdb3d67b-ece2-425b-a058-033ae1786e9b"
EXTRA[P] = (f"{L} · {D} · Engineer's estimate >$4M and <=$6M · Preservation Low Volume · P+T · "
            "prequal mandatory · no retention · NEW advertisement since Oct 30")
udot_owner("Rentals", P, L, D, u, "Lincoln Port", "Greg Merrill", "801-620-1600", "Region 1")
holders("Rentals", P, L, D, u)

P = "NEW: UTN: Moab Canyon Pathway, Extension to Raptor St Park S-TR04(3) PIN 21904"
L = "Grand County / Moab, UT (Region 4)"
D = "URGENT: Bids Mon Nov 10, 2026"
u = "6d4a29d8-2302-4e0c-8950-e0ad1e0894d4"
EXTRA[P] = (f"{L} · {D} · Engineer's estimate >$4M and <=$6M · Trail - New Facility · Working P&T · "
            "prequal mandatory · advertised Oct 10; first full call-sheet delivery this run")
udot_owner("Rentals", P, L, D, u, "Jeffrey W. Bunker", "John M. Baxter", "435-893-4799", "Region 4")
holders("Rentals", P, L, D, u, primes_only=True)

P = "NEW: Hanksville Safe Routes to School FY26 F-R499(514) PIN 22677"
L = "Wayne County / Hanksville, UT (Region 4)"
D = "URGENT: Bids Mon Nov 10, 2026"
u = "8907ab80-11ae-46a1-a108-03b0d851647c"
EXTRA[P] = (f"{L} · {D} · Engineer's estimate <=$500K · Safe Routes to Schools · RE is consultant · "
            "advertised Oct 10; first full call-sheet delivery this run")
udot_owner("Rentals", P, L, D, u, "Josh Peterson", "Ryan L. Anderson (consultant RE)", "435-893-4799", "Region 4",
           "RE is flagged as consultant on Contractor Zone.")
holders("Rentals", P, L, D, u)

P = "UPDATE: SR-87 Box Culvert Replacement S-0087(16)38 PIN 20615"
L = "Duchesne County, UT (Region 3)"
D = "Bids opened Nov 5, 2026; award pending"
u = "7a959323-c4ce-41be-9ffb-e128e5496eac"
low("Rentals", P, L, D, u, "Pronghorn Construction Inc", "$782,619.00",
    "435-919-9233", "PO BOX 95247, South Jordan, UT 84095", "$1,127,061.60",
    "Newman Construction $869,869.00; Skyview Excavation $884,631.00; BHI $885,009.90; Stapp $888,747.80; Acme $1,152,315.05.",
    "delivered Oct 5 as an open advert; new milestone = bid results (~30% under estimate)")
add("Rentals", P, L, D, "Newman Construction Inc", "2nd-low bidder: $869,869.00", "Likely", "",
    "801-712-6045", "", "13331 S Redwood Road, Riverton, UT 84065", czu(u),
    "Unofficial 2nd bidder; from its plan-holder record on this project.")
udot_owner("Rentals", P, L, D, u, "not public (closed listing)", "not public (closed listing)", "not public", "Region 3",
           "Region office phone not shown on the closed listing; use UDOT Region 3 directory if needed.")

P = "UPDATE: BFP: Taylorsville City Bridge Replacement 035218F F-LC35(338) PIN 21297"
L = "Taylorsville, Salt Lake County, UT (Region 2); tied with 2200 W Bridge F-2085(1)6"
D = "Bids opened Nov 3, 2026; award pending"
u = "8a6580bc-1db4-4493-a802-86a3f55927ed"
low("Rentals", P, L, D, u, "Whitaker Construction Company Inc", "$849,075.20",
    "801-831-8202", "44 South 1050 West, Brigham City, UT 84302", "$974,456.46",
    "Newman Construction $859,859.00; Acme $940,879.05; Stapp $1,020,299.45; Gerber $1,060,311.00.",
    "delivered Oct 23 as an open advert (tied package); new milestone = bid results")
add("Rentals", P, L, D, "Newman Construction Inc", "2nd-low bidder: $859,859.00", "Likely", "",
    "801-712-6045", "", "13331 S Redwood Road, Riverton, UT 84065", czu(u),
    "Unofficial 2nd bidder; from its plan-holder record on this project.")
udot_owner("Rentals", P, L, D, u, "not public (closed listing)", "not public (closed listing)", "801-975-4986", "Region 2")

P = "UPDATE: SR-56 over UPRR Bridge Deck Preservation S-0056(24)9 PIN 20778"
L = "Iron County, UT (Region 4)"
D = "Bids opened Nov 5, 2026; award pending"
u = "058253e2-4753-43d2-abd6-7bd8ca8dcf97"
low("Rentals", P, L, D, u, "Coldwater Group, Inc", "$163,467.50", "", "", "$304,800.00",
    "Gerber Construction $195,460.00; Whitaker $231,240.00; The Truesdell Corporation $254,218.00; Stapp $296,596.00.",
    "noted Oct 5 as small advert; new milestone = bid results")
add("Rentals", P, L, D, "Gerber Construction, Inc", "2nd-low bidder: $195,460.00", "Likely", "",
    "801-407-2000", "", "815 E 675 S, Lehi, UT 84043", czu(u),
    "Unofficial 2nd bidder; from its plan-holder record on this project.")
udot_owner("Rentals", P, L, D, u, "not public (closed listing)", "not public (closed listing)", "435-893-4799", "Region 4")

P = "UPDATE: BFP: 2200 W Bridge Replacement (035085F) F-2085(1)6 PIN 21732 — NAMES WITHHELD"
L = "Salt Lake County, UT (Region 2); tied with Taylorsville Bridge F-LC35(338)"
D = "Bids opened Nov 3, 2026; award pending; bidder names masked"
u = "4eeb5e6a-9ce6-45a2-beb2-1ba8f878926b"
EXTRA[P] = (f"{L} · {D} · UNOFFICIAL results posted with masked bidder codes and banner "
            "'NEED PM AND LOCAL GOVERNMENT FUNDING APPROVAL' · 10 bids · tied package with Taylorsville")
add("Rentals", P, L, D, "UDOT Region 2", "Owner / agency", "Owner-UDOT contact",
    "PM: not public (closed listing); RE: not public (closed listing)", "801-975-4986", "", "", czu(u),
    "UNOFFICIAL results exist but bidder names are withheld (masked codes). No apparent low bidder reported. Watch for names once funding approval clears. Phone is Region 2 office line.")

P = "NEW: West Haven City — 1800 S / 2100 S Utility and Sidewalk Improvements"
L = "West Haven, Weber County, UT"
D = "URGENT: Bids Mon Nov 10, 2026 2:00 PM local (questions were due Nov 4; no pre-bid)"
EXTRA[P] = (f"{L} · {D} · Buried flood irrigation, two 5'x16' box culverts, curb/gutter/sidewalk, storm drain · "
            "docs PDF by email from Gardner Engineering on/after Oct 28")
src = "https://www.utah.gov/pmn/sitemap/notice/1118577.html"
add("Rentals", P, L, D, "Gardner Engineering", "Issuing office / Project Engineer", "Confirmed",
    "Jeff Holley (also Ryan Christensen named)", "801-476-0202", "jeff@gecivil.com",
    "1580 W 2100 S, West Haven, UT 84401", src,
    "Not UDOT. From the official Utah Public Notice. Docs and questions via jeff@gecivil.com.")
add("Rentals", P, L, D, "West Haven City", "Owner (City Hall bid receipt / ADA contact)", "Owner-UDOT contact",
    "Emily Green", "801-731-4519", "emilyg@westhavenut.gov",
    "4150 S 3900 W, West Haven, UT 84401", src,
    "Not UDOT. Bids delivered to City Hall. Phone/email are the ADA/notice contacts on the public notice.")

P = "NEW: City of Orem — 2027 Phase III Water Replacement Project"
L = "Orem, Utah County, UT — Loc 1: Business Park Dr & offshoots; Loc 2: 680 S (1200 W–end) and 1020 W (680 S–600 S)"
D = "Mandatory pre-bid was Nov 4, 2026 3:00 PM; bids due Nov 19, 2026 3:00 PM MT (Bonfire or sealed to City Engineer)"
EXTRA[P] = (f"{L} · {D} · ~3,560 LF 12-in + ~6,300 LF 8-in + ~600 LF 6-in C900; 56 new services; 33 hydrants; roadway/utility restoration")
src = "https://orem.gov/bid-advertisement-2027-phase-iii-water-replacement-project/"
add("Rentals", P, L, D, "City of Orem Engineering Division", "Owner / Project Manager", "Owner-UDOT contact",
    "Tacoma Parkinson", "801-229-7314", "", "56 North State Street, Orem, UT 84057", src,
    "Not UDOT. From Orem's official bid advertisement. Preferred submittal via utah.bonfirehub.com (search City of Orem). Email not listed on the page we verified.")
add("Rentals", P, L, D, "City of Orem Engineering Division", "City Engineer (bid receipt)", "Owner-UDOT contact",
    "Taggart Bowen", "not public", "not public", "56 North State Street, Orem, UT 84057", src,
    "Not UDOT. Named as bid-receipt City Engineer on Orem's advertisement; phone/email not on that page.")

P = "NEW: Clinton City — 2026 Water Line Replacement Project"
L = "Clinton, Davis County, UT (bids at Public Works Shop, 1711 W 1740 N)"
D = "Pre-bid was Nov 3 (suggested); bids due Nov 17, 2026 11:00 AM local; hand-deliver only"
EXTRA[P] = (f"{L} · {D} · ~4,000 ft 8–12 in PVC water line, PRV vault, temp asphalt · Schedule A substantial Apr 15, 2027; B/C by Jun 1, 2027 · QuestCDN #10294560 · partial EPA funding")
src = "https://www.utah.gov/pmn/sitemap/notice/1116747.html"
add("Rentals", P, L, D, "Clinton City Corporation", "Owner contact (public notice)", "Owner-UDOT contact",
    "Lisa Titensor", "not public", "ltitensor@clintoncity.com", "1711 W 1740 N, Clinton, UT 84015", src,
    "Not UDOT. From the official Utah Public Notice. Phone not listed; email is the notice contact. Docs on QuestCDN project 10294560.")

P = "NEW: Salt Lake City — Public Way Concrete Replacement 2027 (Job RDW26075)"
L = "Salt Lake City public way (citywide locations per contract docs)"
D = "Pre-bid Nov 10, 2026 10:00 AM via Teams (highly encouraged); bids due Nov 18, 2026 2:00 PM local via Bonfire / mail / hand delivery"
EXTRA[P] = (f"{L} · {D} · Concrete flatwork, curb/gutter, drive approaches, asphaltic tie-ins; possible mud jacking/grinding; tree/stump removal · value-based procurement")
src = "https://www.utah.gov/pmn/sitemap/notice/1118575.html"
add("Rentals", P, L, D, "Salt Lake City Engineer's Office", "Engineering contact", "Owner-UDOT contact",
    "Felafoai (Fel) Fano", "801-535-6210", "felafoai.fano@slc.gov",
    "349 South 200 East, Suite 600, Salt Lake City, UT 84111", src,
    "Not UDOT. From the official Utah Public Notice / SLC Engineer. Free docs on utah.bonfirehub.com.")

P = "UPDATE: Salt Palace Convention Center renovation — BP00 Preconstruction Assistance circulating"
L = "100 S West Temple / Salt Palace, Salt Lake City, UT"
D = "Aggregator due dates cited Nov 13, 2026 3:00 PM MT (Beehive) / Nov 17 (ConstructConnect) — confirm on Building Connected before calling"
EXTRA[P] = (f"{L} · {D} · HJJV (AECOM Hunt + Jacobsen) CM/GC · BP00 precon packages include deep foundations among scopes · "
            "BP01 Demolition & Enabling Works proposals were due Oct 29 — no public award found as of Nov 6")
src = "https://www.saltlakecounty.gov/newsroom/salt-lake-county-announces-next-phase-of-salt-palace-convention-center-reconstruction-supported-by-completion-of-full-project-team/"
add("Rentals", P, L, D, "Hunt Jacobsen Joint Venture (HJJV) / AECOM Hunt + Jacobsen Construction",
    "CM/GC joint venture (County announced Apr 3, 2026)", "Confirmed",
    "Jacquie White (aggregator contact for NDA/Building Connected)", "not public", "jacquie.white@aecom.com",
    "Salt Palace / Salt Lake County SECC District", src,
    "MATERIAL UPDATE to the known Salt Palace watch. BP01 award still not public. Jacquie White email appears on aggregator Building Connected invites — treat as unverified until confirmed in Building Connected. County newsroom Apr 3, 2026 named the JV.")

OK = {"Confirmed","Likely","Plan holder","Apparent low bidder","Prequalified","Owner-UDOT contact"}
assert all(r[6] in OK for r in R), [r for r in R if r[6] not in OK]

NOTES = [
"All UDOT figures marked 'Apparent low bidder' are UNOFFICIAL bid results from UDOT Contractor Zone. They are not awards; UDOT can still reject or re-rank bids.",
"'Plan holder' means the firm downloaded plans on UDOT Contractor Zone; it is NOT a confirmed bidder. Barricade/traffic-control subs were left off. On large lists (South Cedar, Moab, I-80) only Prime plan holders are listed to keep the sheet usable — recheck Contractor Zone for the full sub list before calling.",
"UDOT phone numbers on Owner rows are region office lines shown on Contractor Zone, not direct lines. UDOT PM/RE emails are not published there. Closed listings no longer show PM/RE names, so those are 'not public'.",
"Bidder names are WITHHELD by UDOT (masked codes + 'NEED PM AND LOCAL GOVERNMENT FUNDING APPROVAL') on BFP 2200 W Bridge PIN 21732 (Nov 3) and still on Ephraim Rd Ph 2 PIN 22453 and Brush Wellman Rd/SR-174 Ph I PIN 21957. No low bidder reported for those.",
"Coldwater Group (SR-56 apparent low) was not on that project's plan-holder list; phone/address left blank.",
"I-15 South Cedar Interchange moved from Project Preview to Advertisement on/after Oct 31 (estimate $60–80M). SR-30 Various Locations is a brand-new Oct 31 advertisement.",
"City/district leads (West Haven, Orem, Clinton, SLC concrete, Iron County elementary, Salt Palace update) are from official Utah Public Notice / city pages or clearly labeled aggregators. Iron County CM/GC contact names were not on pages we verified.",
"Brigham City Eagle Mountain Golf Course Drainage bids opened TODAY Nov 6, 2026 10:00 AM — no public results/award yet; already delivered Oct 30 so not re-listed.",
"Checked, nothing material new: SR-154 Bangerter aqueduct CM/GC (still proposals Nov 24), I-15 7200 S–5300 S (still Nov 17; already delivered), Salt Palace BP01 award (still not public), Meta Eagle Mountain / Creekstone Delta / Stratos / The Point / Inland Port / Hill AFB Mortenson / QTS / Valar (no new award milestone), Sandy Utility SOQ and Dugway paving IDIQ (still Nov 18), SR-85 MVC and SR-108 still not advertised.",
"Skipped / flagged: Lehi Willow Park utility RFB (Bonfire due-date Nov 16 vs Nov 17 discrepancy on aggregators — verify before calling); APEX Center CM/GC (~$1.9M, aggregator-only contacts); Peacock Blocks demo (bids closed Nov 4, award anticipated Nov 6 — winner not public yet); Draper South Mountain Golf Course repairs (bids closed Nov 5, no award public); DFCM Camp Williams microgrid (weak Kubota earthwork fit).",
"No Bonneville pricing or internal information is included. Nobody was contacted.",
]

# XLSX
wb = Workbook(); ws = wb.active; ws.title = "Call Sheet"; ws.append(COLS)
for r in R: ws.append(list(r))
for c in ws[1]:
    c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="1F3864")
    c.alignment = Alignment(wrap_text=True, vertical="center")
W = [10,40,30,32,34,28,20,26,14,28,34,50,60]
for i,w in enumerate(W,1): ws.column_dimensions[get_column_letter(i)].width = w
for row in ws.iter_rows(min_row=2):
    for c in row: c.alignment = Alignment(wrap_text=True, vertical="top")
    u = row[11]
    if u.value:
        u.hyperlink = u.value; u.font = Font(color="0563C1", underline="single")
ws.freeze_panes = "A2"; ws.auto_filter.ref = ws.dimensions
n = wb.create_sheet("Notes"); n.column_dimensions["A"].width = 140
n.append([f"Notes & caveats — Utah Signals Call Sheet, {DATE}"]); n["A1"].font = Font(bold=True, size=12)
for i,t in enumerate(NOTES,1):
    n.append([f"{i}. {t}"]); n.cell(n.max_row,1).alignment = Alignment(wrap_text=True, vertical="top")
wb.save(STEM + ".xlsx")

# PDF
ss = getSampleStyleSheet()
b = ParagraphStyle("b", parent=ss["Normal"], fontSize=8, leading=10)
hd = ParagraphStyle("hd", parent=b, textColor=colors.white, fontName="Helvetica-Bold")
ph_ = ParagraphStyle("ph", parent=b, fontName="Helvetica-Bold", fontSize=10, leading=12, spaceBefore=6)
title = ParagraphStyle("t", parent=ss["Title"], fontSize=16, alignment=0)
sec = ParagraphStyle("s", parent=ss["Heading2"], fontSize=13)
def esc(s): return (s or "").replace("&","&amp;").replace("<","&lt;").replace(">","&gt;")
PC = ["Company","Role","Status","Contact person","Phone","Email","Address","Notes"]
PW = [1.35,1.15,0.85,1.05,0.95,1.35,1.35,1.95]
def table(rows):
    data = [[Paragraph(h, hd) for h in PC]]
    for r in rows: data.append([Paragraph(esc(r[i]), b) for i in (4,5,6,7,8,9,10,12)])
    t = Table(data, colWidths=[w*inch for w in PW], repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND",(0,0),(-1,0),colors.HexColor("#1F3864")),
        ("GRID",(0,0),(-1,-1),0.4,colors.grey),
        ("VALIGN",(0,0),(-1,-1),"TOP"),
        ("ROWBACKGROUNDS",(0,1),(-1,-1),[colors.white,colors.HexColor("#EEF2F8")])]))
    return t
story = [Paragraph(f"Utah Signals Call Sheet — {DATE}", title)]
for ci, cat in enumerate(["Sales","Rentals"]):
    if ci: story.append(PageBreak())
    story.append(Paragraph(cat, sec))
    projs = []
    for r in R:
        if r[0] == cat and r[1] not in projs: projs.append(r[1])
    for p in projs:
        rows = [r for r in R if r[1] == p]
        head = [Paragraph(esc(p), ph_), Paragraph(esc(EXTRA.get(p, f"{rows[0][2]} · {rows[0][3]}")), b),
                Paragraph("Source: " + esc(rows[0][11]), b), Spacer(1,3)]
        if len(rows) <= 6: story.append(KeepTogether(head + [table(rows)]))
        else: story += head + [table(rows)]
        story.append(Spacer(1,8))
story.append(PageBreak()); story.append(Paragraph("Sources", sec))
src = []
for r in R:
    if r[11] and r[11] not in src: src.append(r[11])
src += ["https://contractorzone.udot.utah.gov/advertisements",
        "https://contractorzone.udot.utah.gov/unofficial-bid-results",
        "https://utah.bonfirehub.com"]
for u in src:
    story.append(Paragraph(f'• <link href="{esc(u)}" color="blue">{esc(u)}</link>', b)); story.append(Spacer(1,2))
story.append(Spacer(1,8)); story.append(Paragraph("Caveats", sec))
for i,t in enumerate(NOTES,1):
    story.append(Paragraph(f"{i}. {esc(t)}", b)); story.append(Spacer(1,3))
def onpage(c, doc):
    c.saveState(); c.setFont("Helvetica", 8)
    c.drawString(0.5*inch, 8.2*inch, f"Utah Signals Call Sheet — {DATE}")
    c.drawRightString(10.5*inch, 0.35*inch, f"Page {doc.page}"); c.restoreState()
doc = BaseDocTemplate(STEM + ".pdf", pagesize=landscape(letter),
    leftMargin=0.5*inch, rightMargin=0.5*inch, topMargin=0.5*inch, bottomMargin=0.55*inch,
    title=f"Utah Signals Call Sheet — {DATE}")
doc.addPageTemplates([PageTemplate(frames=[Frame(0.5*inch, 0.55*inch, 10*inch, 7.45*inch, id="f")], onPage=onpage)])
doc.build(story)
print(len(R), "rows ->", STEM + ".xlsx / .pdf")
