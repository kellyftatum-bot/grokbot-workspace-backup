#!/usr/bin/env python3
"""Utah Signals Call Sheet — Nov 13, 2026"""
import json, re, os
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill
from openpyxl.utils import get_column_letter
from reportlab.lib.pagesizes import letter, landscape
from reportlab.platypus import KeepTogether, BaseDocTemplate, PageTemplate, Frame, Paragraph, Table, TableStyle, Spacer, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch

CZD = "/workspace/cz1113/"
OUT = "/workspace/utah-signals-2026-11-13/"
os.chdir(OUT)
DATE = "Nov 13, 2026"
STEM = "Utah-Signals-Call-Sheet-2026-11-13"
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
P = "NEW: SLC New Water Reclamation Facility — Digester Complex Upgrades (hard bid, prequalified GCs)"
L = "Salt Lake City Water Reclamation Facility, Salt Lake City, UT (SLC Dept. of Public Utilities)"
D = "GC hard bid Dec 9, 2026 2:00 PM; sub/DBE questions to Archer Western by Dec 2 10:00 AM; NTP ~Jan 2027; completion (tentative) Dec 2028"
EXTRA[P] = (f"{L} · {D} · Phosphorus recovery (EloVac), building declassification, electrical upgrades; demolition, earthwork, "
            "dewatering, aggregate, trucking/hauling, asphalt, biogas scrubber foundations & site civil · federally funded (AIS, Davis-Bacon, DBE)")
s1 = "https://bqohpheioaljycjpwbjd.supabase.co/storage/v1/object/public/documents/documents/unique/11beef57401f7b1b42463c1361eae16d3477b49b536d3b32d7755fb3a3d9efcf?download=U3P-CP+Advertisement+for+Bid+Only+SLC+Digester+11-06-26.pdf"
s2 = "https://bqohpheioaljycjpwbjd.supabase.co/storage/v1/object/public/documents/documents/unique/d6a53da307a0955ad1c09abbe12209ed8a24fed1b2a1c312f041b245c5d51e90?download=Request+for+Qualifications+General+Contractors+15JULY2026.pdf"
add("Sales", P, L, D, "Archer Western (The Walsh Group)", "GC bidder soliciting subs/suppliers (prequalified-bidder list is invitation-only)", "Likely",
    "Kristine Aldrin", "not public", "kaldrin@walshgroup.com", "not public", s1,
    "Archer Western's own Nov 6 sub/supplier ad (U3P/Bonfire document, read via an aggregator file mirror). Scopes it is buying include demolition, earthwork, dewatering, aggregate, trucking & hauling, asphalt. A bidder, NOT an award. Other prequalified GCs not public.")
add("Sales", P, L, D, "Salt Lake City Department of Public Utilities", "Owner", "Owner-UDOT contact",
    "not public", "not public", "not public", "1805 W 500 South, Salt Lake City, UT 84104 (address on RFQ cover)", s2,
    "Not UDOT. Schedule from SLCDPU's July 2026 RFQ (NTP Jan 2027, completion Dec 2028 tentative). Questions go through the U3P portal; no named owner contact published.")

P = "NEW: Washington County — Dixie Convention Center Expansion CM/GC"
L = "1835 S Convention Center Dr, St. George, Washington County, UT"
D = "MANDATORY pre-proposal Wed Nov 18, 2026 8:30 AM (Entrada Room A); CM/GC proposals due Wed Dec 2, 2026 3:00 PM"
EXTRA[P] = (f"{L} · {D} · ~$30M county budget (no bonding) · ~117,145 sf addition to the 170,697 sf center; could extend toward the south overflow parking · architect not yet selected")
src = "https://www.washco.utah.gov/2026/10/29/rfp-for-construction-manager-general-contractor-services-for-dixie-convention-center-expansion/"
add("Sales", P, L, D, "Washington County Commission", "Owner (RFP issuer)", "Owner-UDOT contact",
    "Nicholle Felshaw, County Administrator", "435-301-7000", "nicholle.felshaw@washco.utah.gov",
    "111 E Tabernacle, St. George, UT 84770", src,
    "Not UDOT. Official county notice. The RFP says proposers must direct questions only to Felshaw. CM/GC not chosen yet; the equipment play is the GC and site subs once selected (Dec 2026 or later). ~$30M figure: St. George News, Nov 12, 2026.")

P = "NEW: Intermountain Health — New LDS Hospital campus (Sears Block) — GROUNDBREAKING NOV 17"
L = "745 S State St (Sears Block, ~8 acres), Salt Lake City, UT"
D = "Groundbreaking Tue Nov 17, 2026 3–5 PM; multi-year build"
EXTRA[P] = (f"{L} · {D} · 10-story, ~521,000 sf hospital + 7-story medical office building + two garages (6 and 7 stories, 1,203 stalls) · architect HDR · "
            "deep excavation, shoring, utilities, multi-year site logistics")
src = "https://news.intermountainhealth.org/community-invited-to-celebrate-groundbreaking-of-new-intermountain-health-lds-hospital-in-downtown-salt-lake-city-on-nov-17/"
add("Sales", P, L, D, "Intermountain Health", "Owner", "Owner-UDOT contact",
    "not public (newsroom lists media contacts only)", "not public", "not public", "745 S State St, Salt Lake City, UT", src,
    "Not UDOT. General contractor NOT publicly named on any page we verified. Building Salt Lake (Aug 13, 2026) names HDR Architecture and ArcSitio (landscape). Find the GC at or after the Nov 17 groundbreaking.")
add("Sales", P, L, D, "HDR Architecture", "Architect (named by Building Salt Lake)", "Confirmed",
    "not public", "not public", "not public", "not public",
    "https://buildingsaltlake.com/intermountain-unveils-new-details-for-new-slc-hospital-at-sears-site/",
    "Design team, not a buyer. Useful only to learn the GC and site contractor.")

P = "NEW: The Point (Draper) — Blackwall Ventures outdoor event venue (~39.4 acres)"
L = "South end of The Point near the 14600 S interchange, Draper, UT"
D = "Land authority board approved Nov 10, 2026; lease/development agreement still to be executed; venue could open as early as 2027"
EXTRA[P] = (f"{L} · {D} · Blackwall plans ~$36.5M total, including ~$22.5M in venue and open-space improvements · 10-year ground lease · up to 40,000 attendees")
src = "https://www.utahbusiness.com/press-releases/2026/11/11/the-point-board-approves-privately-financed-outdoor-entertainment-venue/"
add("Sales", P, L, D, "Blackwall Ventures", "Developer / operator (privately financed)", "Confirmed",
    "Dan Reeve, partner (named in release)", "not public", "not public", "not public", src,
    "The Point's own press release (Utah Business, Nov 11). GC and site contractor not named. Grading, parking and site utilities could start in 2027.")
add("Sales", P, L, D, "Point of the Mountain State Land Authority", "Landowner / approving board", "Owner-UDOT contact",
    "not public", "not public", "not public", "Draper, UT", "https://www.ksl.com/article/51644998/outdoor-event-venue-to-be-built-at-the-point-development",
    "Not UDOT. Board approved Nov 10; final lease execution pending. No direct contact published in the release.")

P = "NEW (early watch): Qlevr LLC data center — Northpoint, Salt Lake City"
L = "2258 W 2950 N, Northpoint, Salt Lake City, UT (appears tied to Scannell Logistics Campus)"
D = "Building permit application filed (one-story, ≥$105M stated cost); UDAQ backup-generator permit pending further info (filed late Sept 2026)"
EXTRA[P] = (f"{L} · {D} · city and state approvals still needed before any construction · zoned business park")
src = "https://www.sltrib.com/news/2026/11/11/slc-data-center-plans-qlevr/"
add("Sales", P, L, D, "Qlevr LLC", "Developer (Florida)", "Likely",
    "not public", "not public", "not public", "not public", src,
    "Salt Lake Tribune, Nov 11, 2026. The city permit does not name Qlevr; Qlevr did not respond to the Tribune. GC not public. Early stage, so treat it as a watch item, not a call today.")

P = "UPDATE: Valar Atomics — Raceway Energy Campus, Carbon County (planning commission recommended approval)"
L = "~640 acres of SITLA trust land near Wellington, Carbon County, UT"
D = "Carbon County Planning Commission recommended approval of the CUP Nov 12, 2026; goes on to the County Commission (date not public)"
EXTRA[P] = (f"{L} · {D} · 40–120 small reactors + natural gas plant, transmission, battery storage, substations, data center buildings · plans limits on pile driving/blasting hours")
src = "https://www.sltrib.com/news/environment/2026/11/12/valar-atomics-seeks-1st-permit/"
add("Sales", P, L, D, "Valar Atomics", "Developer", "Confirmed",
    "not public", "not public", "not public", "not public", src,
    "MATERIAL UPDATE to the Valar/Beehive watch. The CUP application is from the Tribune (Nov 12). The 'recommended approval' outcome comes from utahrecord.org's meeting summary, an unofficial aggregator; confirm with the county minutes. GC not public.")
add("Sales", P, L, D, "Carbon County Planning & Zoning", "Approving agency", "Owner-UDOT contact",
    "not public", "not public", "not public", "Price, UT", "https://utahrecord.org/carboncounty/meetings",
    "Not UDOT. Unofficial meeting-record aggregator. Verify on the county site before relying on it.")

P = "UPDATE: I-15; South Cedar Interchange & Widening F-I15-2(94)56 PIN 21678 — new sub plan holders"
L = "Iron County / Cedar City area, UT (Region 4)"
D = "Bids Tue Nov 24, 2026 2:00 PM"
u = "7d4e8e4f-0854-4012-9c90-53f4e2ee1dba"
EXTRA[P] = (f"{L} · {D} · Engineer's estimate >$60M and <=$80M · delivered Nov 6 with prime plan holders; this run adds the new SUB plan holders (site/paving/trucking subs rent and buy)")
NEWSUBS = ["BUILDER GROUP", "BENNETT PAVING", "CENTENNIAL TRUCKING", "ELLIS EROSION"]
for p in ph(u):
    if any(k in p["co"].upper() for k in NEWSUBS):
        add("Sales", P, L, D, p["co"], "Sub (plan holder) — NEW since Nov 6", "Plan holder", "", p["phone"], "", p["addr"], czu(u),
            "Plan holder only, not a confirmed bidder or sub.")
udot_owner("Sales", P, L, D, u, "Devin Squire", "Tyrell R. Wood", "435-893-4799", "Region 4")

# ===================== RENTALS =====================
P = "UPDATE: I-80; Surplus Canal to I-15 F-I80-3(221)117 PIN 20839 — APPARENT LOW GRANITE"
L = "Salt Lake County, UT (Region 2)"
D = "Bids opened Nov 10, 2026; award pending"
u = "8bc47ea5-e716-4a32-a1ad-4a590694446c"
low("Rentals", P, L, D, u, "Granite Construction Company", "$7,342,088.15 (P+T)",
    "801-526-6080", "1000 N Warm Springs Road, Salt Lake City, UT 84116", "$8,615,168.00 (P+T)",
    "Whitaker $7,684,891.75; Acme Construction $7,851,739.80; Stapp $8,414,981.95; Acme Concrete Paving $8,772,832.44; Gerber $9,096,941.55.",
    "delivered Oct 23 / Nov 6 as open advert; new milestone = bid results (~15% under estimate)")
add("Rentals", P, L, D, "Whitaker Construction Company Inc", "2nd-low bidder: $7,684,891.75", "Likely", "",
    "801-831-8202", "", "44 South 1050 West, Brigham City, UT 84302", czu(u),
    "Unofficial 2nd bidder; phone from its plan-holder record on this project.")
udot_owner("Rentals", P, L, D, u, "Marwan Farah", "Luke D. Ulstad-Lisiecki", "801-975-4986", "Region 2")

P = "UPDATE: UTN: Moab Canyon Pathway, Extension to Raptor St Park S-TR04(3) PIN 21904 — APPARENT LOW WHITAKER"
L = "Grand County / Moab, UT (Region 4)"
D = "Bids opened Nov 10, 2026; award pending"
u = "6d4a29d8-2302-4e0c-8950-e0ad1e0894d4"
low("Rentals", P, L, D, u, "Whitaker Construction Company Inc", "$3,497,740.30 (P+T)",
    "435-994-4944", "44 South 1050 West, Brigham City, UT 84302", "$5,842,147.75 (P+T)",
    "Staker & Parson dba Nielson Construction $4,471,709.85; TNT General Contractors $4,846,063.74; Stapp $4,936,809.95; Harward & Rees $5,295,376.17; Two Rivers GC $5,585,139.22; Landmark Excavating $6,543,460.60; Skyview Excavation $6,559,021.31.",
    "delivered Nov 6 as open advert; new milestone = bid results (~40% under estimate)")
add("Rentals", P, L, D, "Staker & Parson Cos dba Nielson Construction", "2nd-low bidder: $4,471,709.85", "Likely", "",
    "", "", "", czu(u), "Unofficial 2nd bidder. Not on this project's plan-holder list; phone/address not public on a page we verified.")
udot_owner("Rentals", P, L, D, u, "Jeffrey W. Bunker", "John M. Baxter", "435-893-4799", "Region 4")

P = "UPDATE: BFP: 2200 W Bridge Replacement (035085F) F-2085(1)6 PIN 21732 — NAMES NOW PUBLIC, WHITAKER LOW"
L = "Salt Lake County, UT (Region 2); tied with Taylorsville Bridge F-LC35(338) PIN 21297"
D = "Bids opened Nov 3, 2026; abstract posted; award pending"
u = "4eeb5e6a-9ce6-45a2-beb2-1ba8f878926b"
low("Rentals", P, L, D, u, "Whitaker Construction Company Inc", "$932,060.00 (base P)",
    "801-831-8202", "44 South 1050 West, Brigham City, UT 84302", "$1,154,625.13 (base P)",
    "Newman $963,108.00; Acme Construction $1,053,041.20; Stapp $1,061,038.35; Coldwater $1,149,170.70; MC Contractors $1,159,014.02; Gerber $1,184,261.00; J. Lyne Roberts $1,329,835.50; Beck $1,348,682.50; VanCon $1,583,000.00 (all base P).",
    "Nov 6 sheet showed masked names; the UDOT bid abstract now names them. Whitaker is also apparent low on the tied Taylorsville bridge, so it likely holds both")
add("Rentals", P, L, D, "Newman Construction Inc", "2nd-low bidder: $963,108.00 (base P)", "Likely", "",
    "801-712-6045", "", "13331 S Redwood Road, Riverton, UT 84065", czu(u),
    "Unofficial 2nd bidder; phone from its plan-holder record on this project.")
udot_owner("Rentals", P, L, D, u, "not public (closed listing)", "not public (closed listing)", "801-975-4986", "Region 2")

P = "UPDATE: Ephraim Rd Safety & Economic Development Ph 2 F-0089(631)262 PIN 22453 — APPARENT LOW SUNCORE"
L = "Sanpete County, UT (Region 4)"
D = "Bids opened Oct 27, 2026; abstract posted; award pending"
u = "46718c66-ae54-42a1-bca9-4b569090b9a7"
low("Rentals", P, L, D, u, "Suncore Construction and Materials Inc", "$1,297,906.00 (base P)",
    "435-691-1021", "3468 N 1150 W, Spanish Fork, UT 84660", "$1,765,464.30 (base P)",
    "Bennett Paving $1,341,277.30; MC Contractors $1,354,969.66; Pronghorn $1,400,107.06; Condie $1,429,885.27; Newman $1,495,882.75; BHI $1,548,152.20; Staker dba Hales $1,570,282.55; Landmark $1,579,492.26; Skyview $1,620,035.25; TNT $1,983,843.57; Stapp $2,047,440.66; Allred $2,157,046.00 (all base P).",
    "previously reported as names withheld; the UDOT bid abstract names the bidders (~26% under estimate)")
add("Rentals", P, L, D, "Bennett Paving & Construction, Inc", "2nd-low bidder: $1,341,277.30 (base P)", "Likely", "",
    "801-836-3866", "", "1494 South 500 West, Nephi, UT 84648", czu(u),
    "Unofficial 2nd bidder; phone from its plan-holder record on this project.")
udot_owner("Rentals", P, L, D, u, "not public (closed listing)", "not public (closed listing)", "435-893-4799", "Region 4")

P = "NEW: US-191; Spanish Valley SB Passing Lane F-0191(226)115 PIN 22945"
L = "Grand / San Juan Counties (south of Moab), UT (Region 4)"
D = "Advertised Nov 7, 2026; bids Tue Dec 1, 2026 2:00 PM"
u = "15d81eaa-1c28-47ce-98a6-185735f0f84c"
EXTRA[P] = (f"{L} · {D} · Engineer's estimate >$6M and <$10M · Passing Lane · Working P&T · prequal mandatory · "
            "roadway widening = excavation, embankment, base, paving, drainage")
udot_owner("Rentals", P, L, D, u, "Jason Robinson", "John M. Baxter", "435-893-4799", "Region 4")
holders("Rentals", P, L, D, u)

P = "NEW: Springville 2900 E / Canyon Rd Trailhead F-2950(1)3 PIN 17067"
L = "Springville, Utah County, UT (Region 3; local-government project)"
D = "Advertised Nov 7, 2026; bids Thu Dec 3, 2026 2:00 PM"
u = "edca0ec2-8fb9-47c9-a6bf-480ec76f88d8"
EXTRA[P] = (f"{L} · {D} · Engineer's estimate >$500K and <=$1.5M · Trails · P+T · not prequal-mandatory · RE is consultant · "
            "trailhead grading, parking, paving = compact track loaders, mini-ex, rollers")
udot_owner("Rentals", P, L, D, u, "Steven Loveland", "Lyndon Friant (consultant RE)", "801-227-8000", "Region 3",
           "RE is flagged as consultant on Contractor Zone.")
holders("Rentals", P, L, D, u)

P = "NEW: West Valley City — 5900 West Extension; Parkway Blvd to Beagley Rd (SP-497)"
L = "5900 W from Parkway Blvd to Beagley Rd, West Valley City, UT (~0.25 mi)"
D = "Bids due Tue Dec 15, 2026 10:00 AM via Bonfire (electronic opening only)"
EXTRA[P] = (f"{L} · {D} · cast-in-place box culvert, PCC pavement, HMA, storm drain, curb/gutter, sidewalk, lighting · plans on utah.bonfirehub.com")
src = "https://www.utah.gov/pmn/sitemap/notice/1122793.html"
add("Rentals", P, L, D, "West Valley City", "Owner (City Recorder, notice contact)", "Owner-UDOT contact",
    "Nichole Camac, City Recorder", "801-963-3203", "nichole.camac@wvc-ut.gov",
    "3600 S Constitution Blvd, West Valley City, UT 84119", src,
    "Not UDOT. Official Utah Public Notice posted Nov 12, 2026. Engineering contact not named; results will be posted on the WVC Engineering site.")

P = "NEW: Washington City — Sullivan Park Erosion Protection Project"
L = "Sullivan Park, Washington, Washington County, UT"
D = "Mandatory pre-bid was Nov 10, 2026; bids open Thu Nov 19, 2026 2:00 PM (Public Works, 1305 E Washington Dam Rd)"
EXTRA[P] = (f"{L} · {D} · rock riprap erosion protection, trail realignment, utilities, landscaping · engineer Rosenberg Associates · plans at washqa.org/planspecs/SPEP")
src = "https://www.utah.gov/pmn/sitemap/notice/1120387.html"
add("Rentals", P, L, D, "Washington City", "Owner (City Recorder, notice contact)", "Owner-UDOT contact",
    "Tara Pentz", "not public", "recorder@washingtonutah.gov", "1305 E Washington Dam Rd, Washington, UT 84780", src,
    "Not UDOT. Official Utah Public Notice. The mandatory pre-bid has passed, so only firms that attended can bid; the attendee list is not public. Riprap work means excavators, loaders and rock trucks.")
add("Rentals", P, L, D, "Rosenberg Associates", "Design engineer (named in notice)", "Confirmed",
    "not public", "not public", "not public", "not public", src, "Prepared plans/specs. Contact details not on the notice.")

P = "NEW: DFCM — Weber State University Waterline Replacement Ph 3 (CS27028, Project #20417810)"
L = "4100 South, south end of WSU main campus, Ogden, UT"
D = "Mandatory pre-bid Mon Nov 16, 2026 (WSU Campus Services Bldg, 1410 Edvalson St); bids Tue Dec 22, 2026; start ~Feb 2027 (aggregator)"
EXTRA[P] = (f"{L} · {D} · DFCM construction estimate $1,400,000 · new 12-in and 10-in culinary + secondary irrigation mains, vaults, valves, hydrants, surface restoration · "
            "DFCM Stage I prequalified mechanical & site civil contractors only · Bonfire 261751")
src = "https://utah.bonfirehub.com/opportunities/261751"
add("Rentals", P, L, D, "Utah Division of Facilities Construction and Management (DFCM)", "Owner / issuing agency", "Owner-UDOT contact",
    "Mike Smith (aggregator-listed)", "not public", "mikesmith@utah.gov (aggregator-listed); dfcmcontracts@utah.gov (sub lists)",
    "4315 S 2700 W, Taylorsville, UT (aggregator-listed)", src,
    "Not UDOT. Scope, estimate and prequal rule are from the official Bonfire page. Pre-bid/bid dates and the contact come from Bidscope/ConstructConnect aggregators; confirm in the solicitation PDF. Aggregator phone omitted (out-of-state number, unverified).")

OK = {"Confirmed","Likely","Plan holder","Apparent low bidder","Prequalified","Owner-UDOT contact"}
assert all(r[6] in OK for r in R), [r for r in R if r[6] not in OK]

NOTES = [
"Every UDOT 'Apparent low bidder' figure is an UNOFFICIAL bid result or bid abstract from UDOT Contractor Zone, pulled Nov 13, 2026. None of them is an award; UDOT can still reject or re-rank bids. I-80 and Moab amounts are P+T totals. 2200 W Bridge and Ephraim Rd amounts are base (P) amounts from the bid abstracts.",
"'Plan holder' means the firm downloaded plans on UDOT Contractor Zone. It is NOT a confirmed bidder. Barricade and traffic-control firms were left off.",
"Phone numbers on UDOT Owner rows are region office lines shown on Contractor Zone, not direct lines. Contractor Zone does not publish UDOT PM/RE emails, and closed listings no longer show PM/RE names.",
"Correction: the Nov 6 notes said Ephraim Rd Ph 2 (PIN 22453) bidder names were withheld. The UDOT bid abstract names them (Suncore apparent low), so it appears here as an UPDATE. Bidder names are STILL masked on Brush Wellman Rd/SR-174 Ph I (PIN 21957) and Hanksville Safe Routes to School (PIN 22677, bids Nov 10; 8 bids, banner 'NEED PM AND LOCAL GOVERNMENT FUNDING APPROVAL').",
"Taylorsville Bridge PIN 21297 abstract posted. It confirms the Whitaker apparent low already delivered Nov 6, so it is not re-listed.",
"Some sources are aggregator-only, as labeled on their rows: the SLC Digester ad and RFQ (official U3P documents read through an aggregator file mirror), WSU Waterline dates and contact (Bidscope/ConstructConnect), and the Valar planning-commission outcome (utahrecord.org). Verify on the official portal before relying on them.",
"Already delivered, still live (no material change, not re-listed): I-15 7200 S–5300 S PIN 21663 bids Tue Nov 17 (19 plan holders, unchanged); SR-30 Various Locations PIN 21887 bids Nov 17 (only 3 subs added); Orem Ph III water bids Nov 19; Clinton water line Nov 17; SLC concrete RDW26075 Nov 18; Sandy Utility SOQ and Dugway paving IDIQ Nov 18; SR-154 Bangerter aqueduct CM/GC Nov 24; Iron County SD South Elementary CM/GC Nov 16.",
"Checked, nothing material new: UDOT alternative-delivery list (unchanged since Nov 6, including I-15 Farmington–SLC design-build; UDOT's project page says contractor selection is in winter 2026/27), Salt Palace BP01 demolition award (still not public; the county says award won't be posted publicly), Hill AFB (no new USACE award after the Sept 30 Mortenson contract), QTS/Meta Eagle Mountain, Creekstone Delta, Stratos Box Elder.",
"Skipped / flagged: UDOT 'Mormon Trail Road Reconstruction with Widening' PIN 21944 (bids Dec 9 per CivicIQ only; not on Contractor Zone adverts, so unverified). Smithfield Springline Ph 2 RFP (aggregator shows a future 'released Nov 17' date, so the listing is unreliable). Riverton Main Water Tank Drainline CC26-475 (official notice says Nov 17 but the city page says Nov 19; scope/size not published). US-89 Enhanced Ped Lighting PIN 22565 (<=$500K, lighting, weak fit). Saratoga Springs Irrigation Well 9 (well drilling, weak Kubota fit). Clyde Companies' Ironton groundbreaking (Clyde affiliates likely self-perform; no contractor named). JBID SCADA RFP (not construction).",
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
sm = ParagraphStyle("sm", parent=b, fontSize=6.8, leading=8.2)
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
    story.append(Paragraph(f'• <link href="{esc(u)}" color="blue">{esc(u)}</link>', sm))
story.append(Spacer(1,4)); story.append(Paragraph("Caveats", sec))
for i,t in enumerate(NOTES,1):
    story.append(Paragraph(f"{i}. {esc(t)}", sm)); story.append(Spacer(1,1.5))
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
