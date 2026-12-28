# Adapted from build_call_sheet.py: Salt Lake skid-steer / CTL leads, Oct 2, 2026
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment
from openpyxl.utils import get_column_letter

CZ = "https://contractorzone.udot.utah.gov/projects"
S, R = "Sales", "Rentals"
rows = []
FIT = {}
def proj(p, fit): FIT[p] = fit
def add(cat, proj, loc, date, co, role, status, person="", phone="", email="", addr="", src="", notes=""):
    rows.append([cat, proj, loc, date, FIT.get(proj, ""), co, role, status, person, phone, email, addr, src, notes])

# ---------------- SALES ----------------
p, l, d = "9 South Commerce Center (ViaWest Group)", "NW corner 2700 W & 900 S, Salt Lake City", "Groundbreaking announced Sep 9, 2026; completion mid-2027"
proj(p, "10-acre site, two tilt-up industrial buildings (172,438 SF), 6-inch slabs and a 180-ft shared truck court. Months of fine grading, base prep, backfill, cleanup and landscaping.")
add(S,p,l,d,"Willmeng Construction","General contractor","Confirmed", phone="(801) 326-4252", email="info@willmeng.com",
    addr="6510 S Millrock Dr, Salt Lake City, UT (Utah office)",
    src="https://consupt.com/2026/09/viawest-group-expands-industrial-footprint-in-utah-with-9-south-commerce-center/",
    notes="Phone and email from Willmeng contact page https://willmeng.com/contact/ . Civil engineer CIR Civil Engineering; architect AE Urbia. Site/earthwork sub not public.")
add(S,p,l,d,"ViaWest Group","Owner / developer","Owner contact",
    src="https://acppubs.com/RMC/article/C5FE33B8-willmeng-expanding-utah-industrial-footprint-with-start-of-9-south-commerce-center",
    notes="No owner contact listed in sources")

p, l, d = "Independence Apartments (217 units, Six Ridge Partners)", "15580 Plentiful Way, Bluffdale (Independence at the Point)", "Broke ground Sep 2026; first units Aug 2027; full completion Feb 2028"
proj(p, "Five-story building with 395 surface parking stalls, pool and amenity areas. A 17-month build with utility backfill, parking base prep, flatwork and landscaping.")
add(S,p,l,d,"Highmark Construction","General contractor (GMP contract)","Confirmed", phone="(435) 752-4775", addr="Logan, UT (HQ)",
    src="https://buildingsaltlake.com/six-ridge-partners-lands-equity-for-217-unit-bluffdale-apartment-project/",
    notes="Phone from Highmark contact page https://www.highmarkconstruction.net/contact-us . Logan-based GC also building a 200-unit project in Layton. Subs not public.")
add(S,p,l,d,"Six Ridge Partners (formerly Dakota Pacific)","Owner / developer","Owner contact",
    src="https://buildingsaltlake.com/six-ridge-partners-lands-equity-for-217-unit-bluffdale-apartment-project/",
    notes="Cottonwood Heights firm; no direct contact listed")

p, l, d = "Granite SD: Taylorsville High addition + new West Kearns Elementary (DB27-009)", "5225 S Redwood Rd, Taylorsville; 4900 S 4620 W, Kearns", "GC prequal closed Sep 29, 2026; bids go to prequalified GCs; listed start Nov 30, 2026"
proj(p, "Taylorsville: 48,240 SF of additions, tennis courts rebuilt, driver-ed course moved. West Kearns: 94,000 SF two-story school on a site already cleared and backfilled. Both have site/civil, paving and landscaping.")
add(S,p,l,d,"Granite School District Purchasing","Owner / bid contact","Owner contact", person="David Bundy",
    email="dmbundy@graniteschools.org", addr="2500 S State St, Salt Lake City, UT",
    src="https://bidscopeai.com/opportunities/d52b76d8-ecb6-43d8-90fe-0816dc8d3ea2",
    notes="No GC yet; prequalified list not public. Start date Nov 30, 2026 per ConstructConnect listing https://projects.constructconnect.com/details/7712052-general-contractor-construction-services-for-taylorsville-high-school-and-west-kearns-elementary&find_loc=utah-84111 . West Kearns demolition began Aug 2026 per district update page https://gsdfuture.org/all-updates/ .")

p, l, d = "SLC Clearing & Securing Real Property (SLCI26101), 5-year contract", "Citywide, Salt Lake City", "Bids due Oct 12, 2026 (5:00 PM MT); 5-year on-call contract"
proj(p, "Removing sheds, garages and other accessory buildings, foundations, and garbage and debris, plus hauling to the landfill. Steady skid steer and grapple work for five years.")
add(S,p,l,d,"Salt Lake City Corporation (Building Services & Civil Enforcement)","Owner","Owner contact", person="Karolina Abuzyarova (listed contact)",
    src="https://www.cleat.ai/government/contracts/salt-lake-city-request-for-bid-slci26101-clearing-and-securing-real-property-j9as",
    notes="Bidders not public. Low-bid award; bidder needs 5+ years of experience. Bonfire opportunity 255176 (https://utah.bonfirehub.com/opportunities/255176). Contact email not public.")

# ---------------- RENTALS ----------------
p, l, d = "DABS Sugar House building & site demolition (DFCM DA27012)", "Sugar House, Salt Lake City", "Bids due Oct 13, 2026 (3:00 PM MT); estimated cost $75,000"
proj(p, "Demolishing a building and site. Skid steer with grapple or bucket to sort and load debris and restore the site; short-fuse rental.")
add(R,p,l,d,"Red Rock Demolition","Invited bidder (1 of 3)","Invited", phone="801-463-9142", email="officemanager@redrockdemolition.com",
    addr="Salt Lake City, UT", src="https://bidscopeai.com/opportunities/d5760643-c14c-41b6-9429-36cb31c86e32",
    notes="Phone and email from company site https://redrockdemolition.com/")
add(R,p,l,d,"Grant Mackay Demolition Company","Invited bidder (1 of 3)","Invited", phone="(801) 972-6406", addr="West Bountiful, UT",
    src="https://bidscopeai.com/opportunities/d5760643-c14c-41b6-9429-36cb31c86e32",
    notes="Phone from company contact page https://www.grantmackaydemolition.com/contact")
add(R,p,l,d,"TID Demolition (TID Inc.)","Invited bidder (1 of 3)","Invited", phone="801-936-1007",
    addr="870 W Robinson Dr Ste A, North Salt Lake, UT", src="https://bidscopeai.com/opportunities/d5760643-c14c-41b6-9429-36cb31c86e32",
    notes="Phone and address from company contact page https://tiddemo.com/contact-us")
add(R,p,l,d,"Utah DFCM (for Dept. of Alcoholic Beverage Services)","Owner","Owner contact",
    src="https://starbridge.ai/rfp/da27012-dfcm-construction-invitational-department",
    notes="Invitational bid: only the 3 named firms. Bonfire opportunity 255447. Exact street address not stated in the source.")

p, l, d = "RAC Playground with Shade Sails (PRK21071)", "Regional Athletic Complex, 2280 N Rose Park Lane, Salt Lake City", "Bids opened Sep 30, 2026; award not yet public"
proj(p, "New playground, concrete walk ramps and flatwork, plantings, and changes to irrigation and storm drains. Classic skid steer / compact track loader job.")
add(R,p,l,d,"Salt Lake City Corporation (Public Lands / City Architect office)","Owner","Owner contact", person="Debby Newton (questions / ADA)",
    addr="349 S 200 E, Suite 600, Salt Lake City, UT",
    src="https://www.noticeregistry.com/utah/notice/bid-notice-salt-lake-city-250950",
    notes="Phone is masked in the public notice. Bidders and apparent low bidder not public. Mirror listing on Bidscope https://bidscopeai.com/opportunities/071f63d8-e7be-4791-86a8-981723b2b2bf")

p, l, d = "Hunter Park Trail Connection (SLCo PAR132405)", "Hunter Park, 3500 S 5905 W, West Valley City", "Awarded Jul 28, 2026 for $374,400; construction start not public"
proj(p, "New concrete trail: site prep, grading, hardscape, irrigation adjustments and landscape repair. Small-site work suited to a skid steer.")
add(R,p,l,d,"Stallings Construction, Inc.","Awarded contractor","Awarded", person="Don Stallings (Owner, per listing)",
    phone="(801) 266-1174", addr="5280 Commerce Dr #E150, Murray, UT",
    src="https://bidscopeai.com/opportunities/02f66210-8c8e-474a-81e2-4bb398a1cc59",
    notes="Phone and owner from Contractor Union business listing https://www.contractorunion.com/company-stallings-construction-in-murray-ut-23675 (company site lists no phone). Confirm whether work has started.")
add(R,p,l,d,"Salt Lake County Parks","Owner / bid contact","Owner contact", person="Matt Bass", email="mabass@saltlakecounty.gov",
    src="https://bidscopeai.com/opportunities/02f66210-8c8e-474a-81e2-4bb398a1cc59")

p, l, d = "Camden Court affordable housing (96 units)", "1283 S 400 W, Salt Lake City (Ballpark)", "Groundbreaking early Sep 2026 (city release Sep 8); completion Feb 2028"
proj(p, "Seven-story building on a tight urban lot: backfill, material moves, flatwork and courtyard landscaping. GC is California-based with no known Utah fleet, so it's a natural rental customer.")
add(R,p,l,d,"JN Beach Construction (Chelsea Investment affiliate)","General contractor","Confirmed", phone="(760) 456-6000",
    addr="Carlsbad, CA", src="https://www.slc.gov/mayor/2026/09/08/salt-lake-city-chelsea-investment-corporation-break-ground-on-96-affordable-homes-in-ballpark/",
    notes="Phone is the number BuildZoom lists for JN Beach and matches Chelsea's Carlsbad office on its contact page https://www.chelseainvestco.com/contact . No Utah office found.")
add(R,p,l,d,"Chelsea Investment Corporation","Owner / developer","Owner contact", phone="(760) 456-6000", email="info@chelseainvestco.com",
    addr="6339 Paseo Del Lago, Carlsbad, CA", src="https://www.chelseainvestco.com/contact")

# ---------------- ALSO ON THE RADAR (Rentals) ----------------
p, l, d = "UDOT I-215; I-80 to 3300 S (F-I215(212))", "I-215, Salt Lake County", "Bids open Oct 15, 2026; engineer's estimate $4-6M; preservation (paving)"
proj(p, "Paving preservation job. Skid steers with cold planer and broom attachments for tie-ins and sweeping. Moderate fit.")
for co, ph, ad, role in [("Geneva Rock Products","801-380-9846","Taylorsville, UT","Prime"),
                         ("Staker & Parson Cos dba Staker Paving","385-575-0691","Draper, UT","Prime"),
                         ("Granite Construction","801-526-6000","Salt Lake City, UT","Prime"),
                         ("Centennial Trucking","801-368-5986","Orem, UT","Sub"),
                         ("SLC Traffic Plans & Training","385-321-7785","Taylorsville, UT","Sub")]:
    add(R,p,l,d,co,role,"Plan holder", phone=ph, addr=ad, src=CZ)
add(R,p,l,d,"UDOT","Project Manager / Resident Engineer","Owner contact", person="David Cox (PM); Brad Hollandsworth (RE)",
    phone="801-975-4986", src=CZ, notes="Phone is UDOT Region 2 office")

p, l, d = "UDOT Kay's Creek Trail Overpass @ Layton FrontRunner (F-R199(350))", "Layton, Davis County", "Bids open Oct 6, 2026; engineer's estimate $6-10M"
proj(p, "Trail bridge with approaches, fencing, and erosion control/seeding. The trail and landscaping phases suit a skid steer.")
for co, ph, ad, role in [("Sundt Construction","720-724-3272","Salt Lake City, UT","Prime"),
                         ("Stacy and Witbeck","385-467-8476","Salt Lake City, UT","Prime"),
                         ("Wadsworth Brothers Construction","801-576-1453","Draper, UT","Prime"),
                         ("Ralph L. Wadsworth Construction","801-553-1661","Draper, UT","Prime"),
                         ("Acme Construction","801-280-1232","North Salt Lake, UT","Prime"),
                         ("VanCon, Inc.","385-201-9784","Provo, UT","Prime"),
                         ("Whitaker Construction","801-971-2575","Brigham City, UT","Prime"),
                         ("J Fisher Construction (Strategic Builders)","480-678-9030","Centerville, UT","Prime"),
                         ("Ellis Seeding and Erosion Control","801-361-7192","Provo, UT","Sub"),
                         ("B T Gallegos Construction","801-644-3478","Brigham City, UT","Sub"),
                         ("Custom Fence Co","801-698-3290","Kaysville, UT","Sub"),
                         ("Wasatch Front Fence","801-671-0489","North Salt Lake, UT","Sub")]:
    add(R,p,l,d,co,role,"Plan holder", phone=ph, addr=ad, src=CZ)
add(R,p,l,d,"UDOT","Project Manager / Resident Engineer","Owner contact", person="Corey Nelson (PM); Troy Gardner (RE)",
    phone="801-620-1600", src=CZ, notes="Phone is UDOT Region 1 office. Plan-holder list also includes traffic control, trucking and electrical subs.")

# ---------------- WORKBOOK ----------------
headers = ["Category","Project","Location","Key date / bid due","Skid-steer angle","Company","Role","Status","Contact person",
           "Phone","Email","Address","Source URL","Notes"]
widths  = [10, 40, 30, 38, 55, 38, 30, 16, 28, 16, 30, 34, 55, 55]
wb = Workbook(); ws = wb.active; ws.title = "Call Sheet"
ws.append(headers)
for r in rows: ws.append(r)
for c in ws[1]: c.font = Font(bold=True)
ws.freeze_panes = "A2"
ws.auto_filter.ref = ws.dimensions
for i, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(i)].width = w
for row in ws.iter_rows(min_row=2):
    for c in row: c.alignment = Alignment(vertical="top", wrap_text=(c.column in (2,4,5,7,14)))

ns = wb.create_sheet("Notes")
ns.append(["Caveat"]); ns["A1"].font = Font(bold=True)
for t in [
 "Data pulled Oct 2, 2026 (afternoon MT). Bid times converted from UTC listings to MT.",
 "Sales means longer, multi-month work where a contractor might buy or add fleet. Rentals means short-fuse, just-awarded or peak-need work. Camden Court is a long build, but it's under Rentals because the GC is out of state.",
 "UDOT plan holders change daily and haven't necessarily bid. Recheck Contractor Zone (https://contractorzone.udot.utah.gov/projects) before calling.",
 "Not public: RAC Playground bidders and award; Hunter Park construction start date; SLCI26101 bidders; Granite SD prequalified GC list; site/earthwork subs on 9 South, Independence Apartments and Camden Court.",
 "Hunter Park award amount ($374,400) and date (Jul 28, 2026) come from a Bidscope award notice; Stallings phone is from a business listing, not the company site.",
 "JN Beach Construction phone is the Chelsea Investment Corporation Carlsbad, CA number (BuildZoom lists the same number for JN Beach).",
 "Granite SD start date (Nov 30, 2026) is from a ConstructConnect listing; confirm with the district.",
 "Utah Bonfire opportunity pages are behind a bot check from the research box; details came from Bonfire's public listing feed and mirror sites (Bidscope, Starbridge, Cleatus, NoticeRegistry).",
 "Phones marked 'UDOT Region office' are general UDOT region lines, not direct lines.",
 "Also watching, not in the sheet: Glendale Park Phase II, SLC (construction now expected spring 2027, still in design); SLC FY26/27 Water Line Replacements RFQ (Bonfire 255951, due Oct 28, 2026); SLC School District CM/GC RFP for a Career Technical Center (due Oct 22, 2026).",
]: ns.append([t])
ns.column_dimensions["A"].width = 110
for row in ns.iter_rows(min_row=2):
    for c in row: c.alignment = Alignment(wrap_text=True, vertical="top")
ns.freeze_panes = "A2"

out = "/workspace/salt-lake-skid-steer-leads-2026-10-02.xlsx"
wb.save(out)
print(out, "data rows:", len(rows), "sales:", sum(r[0]==S for r in rows), "rentals:", sum(r[0]==R for r in rows),
      "projects:", len({r[1] for r in rows}))
