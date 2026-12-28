from openpyxl import Workbook
from openpyxl.styles import Font, Alignment
from openpyxl.utils import get_column_letter

CZ = "https://contractorzone.udot.utah.gov/projects"
S, R = "Sales", "Rentals"
rows = []
def add(cat, proj, loc, date, co, role, status, person="", phone="", email="", addr="", src="", notes=""):
    rows.append([cat, proj, loc, date, co, role, status, person, phone, email, addr, src, notes])

# ---------------- SALES ----------------
p, l, d = "Meta Eagle Mountain Data Center expansion", "Eagle Mountain, Utah County", "Expansion announced Sep 2026; GC not yet announced"
add(S,p,l,d,"Mortenson","General contractor, existing campus since 2018 (Bldgs 6-7 under construction)","Likely",
    phone="801.386.5879", addr="324 S State St #100, Salt Lake City, UT (SLC office)",
    src="https://www.mortenson.com/locations",
    notes="Likely GC for new expansion; not announced. See also https://www.linkedin.com/posts/datacenternews_project-update-meta-is-planning-to-build-activity-7505660940273569794-QAse")
add(S,p,l,d,"Southland Industries","Mechanical (thanked in Meta announcement post)","Likely",
    src="https://www.linkedin.com/posts/daverwilliams_utah-eaglemountain-eaglemountaindatacenter-activity-7505267987902402560-0X9V")
add(S,p,l,d,"Cupertino Electric","Electrical (prior phase, per 2025 post)","Likely",
    src="https://www.linkedin.com/posts/jason-fishell_another-success-on-the-books-activity-7310253072507650048-lGZ5",
    notes="Named on earlier campus work; role on new expansion not confirmed")
add(S,p,l,d,"Cache Valley Electric","Electrical (prior phase, per 2025 post)","Likely",
    src="https://www.linkedin.com/posts/jason-fishell_another-success-on-the-books-activity-7310253072507650048-lGZ5",
    notes="Named on earlier campus work; role on new expansion not confirmed")

p, l, d = "Creekstone Delta Gigasite", "Delta, Millard County", "Substation completion Q2 2027; Phase 1 power targeted 2027"
add(S,p,l,d,"Creekstone Energy","Owner / developer","Owner-UDOT contact", email="connect@creekstone.energy",
    src="https://www.creekstone.energy/", notes="No GC / civil / earthwork contractor is public")
add(S,p,l,d,"Quanta Services / Dashiell","Substation EPC; Quanta also supplies the 29 engines","Confirmed",
    src="https://www.creekstone.energy/media-kit/", notes="Best equipment angle right now")
add(S,p,l,d,"CMT (CMT Technical Services)","Geotechnical engineering (300+ borings)","Confirmed", src="https://www.creekstone.energy/media-kit/")
add(S,p,l,d,"Clayco","Architecture (campus test fit)","Confirmed", src="https://www.creekstone.energy/")
add(S,p,l,d,"Integra Mission Critical","Data center design","Confirmed", src="https://www.creekstone.energy/media-kit/")
add(S,p,l,d,"Ramboll","Air permitting","Confirmed", src="https://www.creekstone.energy/")
add(S,p,l,d,"NAES Corporation","Operations & maintenance","Confirmed", src="https://www.creekstone.energy/media-kit/")

p, l, d = "The Point Phase 1", "Draper, Salt Lake County", "Event Center substantial completion required by Jul 27, 2028"
add(S,p,l,d,"Layton Construction","Builder, Mountain America Event Center (GMP $90,885,609)","Confirmed",
    phone="(801) 568-9090", src="https://www.utah.gov/pmn/files/1490097.pdf",
    notes="District board asked Layton for sub bid documentation; subs still being bought out. Phone is Layton HQ.")
add(S,p,l,d,"R&O Construction","General contractor (buildings not specified)","Confirmed",
    src="https://www.bdcnetwork.com/building-sector-reports/mixed-use/article/55396405/a-23-billion-104-acre-mixed-use-development-breaks-ground-south-of-salt-lake-city",
    notes="Phase 1 includes Chroma (364 units) and Amber mixed-use buildings")
add(S,p,l,d,"Kier Construction","General contractor (buildings not specified)","Confirmed",
    src="https://www.bdcnetwork.com/building-sector-reports/mixed-use/article/55396405/a-23-billion-104-acre-mixed-use-development-breaks-ground-south-of-salt-lake-city")
add(S,p,l,d,"The Point Partners (Lincoln Property, Colmena, Wadsworth Development Group)","Developer","Owner-UDOT contact",
    src="https://www.pointpid.org/procurement-bidding", notes="No infrastructure / Promenade civil contractor is public")

p, l, d = "UDOT 2100 North freeway connection ($621M)", "Lehi, Utah County", "Construction Mar 2026 through late 2028"
add(S,p,l,d,"Ralph L. Wadsworth Construction (Sterling Infrastructure company)","Design-build team","Confirmed",
    phone="801-553-1661", email="info@wadsco.com", addr="166 E 14000 S #200, Draper, UT",
    src="https://www.linkedin.com/posts/ralph-l-wadsworth-construction-company_thelegacycontinues-builtforwhatsnext-heavycivil-activity-7440877030356795392-WM1-",
    notes="Contact from https://www.wadsco.com/contact/ . No subs public.")
add(S,p,l,d,"W.W. Clyde","Design-build team","Confirmed", phone="435-466-0018", addr="Orem, UT",
    src="https://www.linkedin.com/feed/update/urn:li:activity:7479282327647440896",
    notes="Phone from UDOT Contractor Zone plan-holder record; company website blocks the box")
add(S,p,l,d,"UDOT 2100 North public information team","Owner (UDOT)","Owner-UDOT contact",
    phone="385-510-2700", email="NWUtahCounty@utah.gov", src="https://udotinput.utah.gov/2100north")

p, l, d = "Mountain View Corridor: Porter Rockwell to Old Bingham Hwy (PIN 18452, S-0085(19)4)", "Herriman to West Jordan, Salt Lake County", "Advertises Nov 2026; mandatory pre-bid Dec 1, 2026; build spring 2027 to fall 2030"
add(S,p,l,d,"UDOT","Project Manager","Owner-UDOT contact", person="Oanh Le-Spradlin",
    phone="(801) 910-2008", email="oanhle@utah.gov", src="https://sites.google.com/utah.gov/pin-18452-project-preview-4/home",
    notes="No contractor yet; standard low-bid job. 25 bridges. Plan-holder list appears on Contractor Zone once advertised.")
add(S,p,l,d,"UDOT Mountain View Corridor project line","Owner (UDOT)","Owner-UDOT contact",
    phone="(385) 386-8439", email="mountainview@utah.gov", src="https://sites.google.com/utah.gov/pin-18452-project-preview-4/home")

# ---------------- RENTALS ----------------
p, l, d = "QTS SLC1 data center campus", "Eagle Mountain, Utah County", "3rd building topped out Apr 17, 2026; still active"
add(R,p,l,d,"Layton Construction","General contractor","Confirmed", person="Michael Colligan, Sr. VP (oversees SLC1)",
    phone="(801) 568-9090", src="https://www.laytonconstruction.com/slc1-data-center-topping-out/",
    notes="Phone is Layton HQ. Earthwork sub not public.")
add(R,p,l,d,"Steel Fab","Steel supplier (Utah-based)","Confirmed", addr="Cedar City, UT", src="https://www.laytonconstruction.com/slc1-data-center-topping-out/")
add(R,p,l,d,"BZI Steel","Steel supplier (Utah-based)","Confirmed", addr="Cedar City, UT", src="https://www.laytonconstruction.com/slc1-data-center-topping-out/")
add(R,p,l,d,"Terracon","Special inspection & testing","Confirmed", src="https://www.owensci.com/projects")
add(R,p,l,d,"Corgan","Design architect","Confirmed", src="https://www.owensci.com/projects")
add(R,p,l,d,"Bennett & Pless","Structural engineer","Confirmed", src="https://www.owensci.com/projects")
add(R,p,l,d,"OCI (Owens Consulting and Inspection)","Quality consultant to Layton","Confirmed", src="https://www.owensci.com/projects")

p, l, d = "SLGW West Interchange ($31M)", "Salt Lake City (south of I-80 near SLC Airport)", "Completion est. end of 2027"
add(R,p,l,d,"Paragon Construction Systems","Prime contractor","Confirmed", phone="(801) 791-4668",
    addr="1262 W 1450 S #2, Marriott-Slaterville, UT",
    src="https://patriotrail.com/media/utah-dot-and-patriot-rails-salt-lake-garfield-western-railway-break-ground-on-new-31m-west-interchange/",
    notes="Contact from https://www.paragonconstructionsystems.com/ . No subs public.")
add(R,p,l,d,"UDOT and Patriot Rail","Owners; jointly administer the contract","Owner-UDOT contact",
    src="https://patriotrail.com/media/utah-dot-and-patriot-rails-salt-lake-garfield-western-railway-break-ground-on-new-31m-west-interchange/",
    notes="No specific contact listed in report")

p, l, d = "Crossroads Port expansion (former North Temple Landfill)", "Salt Lake City", "Phase 1 Expansion (~112 acres) remedial plan approved Jun 2026"
add(R,p,l,d,"Utah Inland Port Authority","Owner","Owner-UDOT contact",
    src="https://inlandportauthority.utah.gov/all-news/08-2026-a-progress-update-on-salt-lake-citys-crossroads-port/")
add(R,p,l,d,"Nin-Management (The Ninigret Group)","Program manager; approves trade contractors","Confirmed",
    src="https://inlandportauthority.utah.gov/wp-content/uploads/ADOPTED-RES-2026-38-Amended-and-Restated-Program-Manager-Agreement.docx.pdf",
    notes="Website https://www.ninigret.com/ ; phone could not be verified. Gatekeeper for trucking/excavator subs.")
add(R,p,l,d,"ET Design-Build","Manages excavation & haul","Confirmed", phone="404-926-1776", email="info@etenv.com",
    addr="Atlanta, GA (HQ)",
    src="https://etdesignbuild.com/reclaiming-the-land-et-design-build-launches-landmark-north-temple-remediation-project/",
    notes="Firm actually running trucks/excavators not named")

p, l, d = "US-40 Old Bonanza Hwy to Colorado line (F-0040(253)169)", "Uintah corridor", "Bids due Oct 8, 2026; engineer's estimate $3-4M"
add(R,p,l,d,"Staker & Parson Cos dba Burdick Materials","Prime","Plan holder", phone="435-722-8010", addr="Roosevelt, UT", src=CZ)
add(R,p,l,d,"Geneva Rock Products","Prime","Plan holder", phone="385-222-5480", src=CZ)
add(R,p,l,d,"AAA Barricade","Sub","Plan holder", phone="801-427-7337", src=CZ)
add(R,p,l,d,"DF Barricades","Sub","Plan holder", phone="801-867-9254", src=CZ)
add(R,p,l,d,"Centennial Trucking","Sub (DBE)","Plan holder", phone="801-368-5986", addr="Orem, UT", src=CZ)
add(R,p,l,d,"UDOT","Project Manager","Owner-UDOT contact", person="Brent Schvaneveldt", phone="801-227-8000", src=CZ, notes="Phone is UDOT Region 3 office")
add(R,p,l,d,"UDOT","Resident Engineer","Owner-UDOT contact", person="Jeff Toone", phone="801-227-8000", src=CZ, notes="Phone is UDOT Region 3 office")

p, l, d = "I-70 Gooseberry to Spring Canyon (F-I70-2(73)63)", "Sevier corridor", "Bids due Oct 22, 2026; engineer's estimate $15-20M"
add(R,p,l,d,"W.W. Clyde","Prime","Plan holder", phone="435-466-0018", src=CZ)
add(R,p,l,d,"TSJ Construction","Prime","Plan holder", phone="435-749-9839", addr="Cleveland, UT", src=CZ)
add(R,p,l,d,"Geneva Rock Products","Prime","Plan holder", phone="801-592-5712", src=CZ)
add(R,p,l,d,"Staker & Parson Cos dba Hales Sand & Gravel","Prime","Plan holder", phone="435-529-7434", addr="Richfield, UT", src=CZ)
add(R,p,l,d,"Suncore Construction & Materials","Sub","Plan holder", phone="435-612-3081", src=CZ)
add(R,p,l,d,"UDOT","Project Manager","Owner-UDOT contact", person="Tyson Jewkes", phone="435-893-4799", src=CZ, notes="Phone is UDOT Region 4 office")
add(R,p,l,d,"UDOT","Resident Engineer","Owner-UDOT contact", person="Michael Naser", phone="435-893-4799", src=CZ, notes="Phone is UDOT Region 4 office")

p, l, d = "US-40 Heber Valley, US-189 to Mill Road (S-0040(210)18)", "Heber Valley", "Bids due Oct 20, 2026; engineer's estimate $10-15M"
for co, ph, ad in [("Stapp Construction","385-310-2029",""),("Geneva Rock Products","385-222-5480",""),
                   ("Landmark Excavating","801-664-3840",""),("Granite Construction","801-526-6000",""),
                   ("BHI (B H, Inc.)","435-630-5200","Naples, UT"),("Kenny Seng Construction","435-979-7886",""),
                   ("Staker & Parson Cos dba Staker Paving","385-575-0691","Draper, UT"),("Acme Construction","801-280-1232","")]:
    add(R,p,l,d,co,"Prime","Plan holder", phone=ph, addr=ad, src=CZ)
add(R,p,l,d,"Cache Valley Electric","Sub","Plan holder", phone="801-694-8737", src=CZ)
add(R,p,l,d,"Custom Fence Co","Sub","Plan holder", phone="801-698-3290", src=CZ)
add(R,p,l,d,"UDOT","Project Manager","Owner-UDOT contact", person="Craig M. Hancock", phone="801-227-8000", src=CZ, notes="Phone is UDOT Region 3 office")
add(R,p,l,d,"UDOT","Resident Engineer","Owner-UDOT contact", person="Jeff Toone", phone="801-227-8000", src=CZ, notes="Phone is UDOT Region 3 office")

p, l, d = "SR-126 & 250 N Marriott-Slaterville (F-0126(56)15)", "Marriott-Slaterville, Weber County", "Bids opened Oct 1, 2026, 2:00 PM MT; engineer's estimate $1,531,929.48"
add(R,p,l,d,"Skyview Excavation & Grading","Bidder, rank 1: $1,079,830.00","Apparent low bidder",
    phone="801-829-6524", email="info@skyviewexcavation.com", addr="Morgan, UT",
    src="https://www.skyviewexcavation.com/contact-us/", notes="Unofficial results, not an award. Results PDF on Contractor Zone (unofficial bid results).")
for rank, co, amt, ph in [(2,"Stapp Construction","$1.19M","385-310-2029"),(3,"Granite Construction","","801-526-6000"),
                          (4,"Acme Construction","","801-280-1232"),(5,"Newman Construction","",""),
                          (6,"Landmark Excavating","","801-664-3840"),(7,"Geneva Rock Products","","385-222-5480"),
                          (8,"Staker & Parson Cos dba Jack B. Parson","",""),(9,"Kilgore Companies","$2.04M","")]:
    role = f"Bidder, rank {rank}" + (f": {amt}" if amt else "")
    add(R,p,l,d,co,role,"Plan holder", phone=ph, src=CZ,
        notes="Unofficial results" + ("; phone from UDOT plan-holder record on another project" if ph else ""))

p, l, d = "13800 South MVC sewer (JBID971)", "13800 South at Mountain View Corridor, Salt Lake County", "Bids open Oct 13, 2026, 2:00 PM MT; tentative award Oct 27 board"
add(R,p,l,d,"Jordan Basin Improvement District","Owner","Owner-UDOT contact", person="Matthew M. Garn, District Engineer",
    addr="1253 W Jordan Basin Ln, Bluffdale, UT",
    src="https://starbridge.ai/rfp/south-mountain-view-corridor-sewer-project-prequalification",
    notes="Prequalification also covered a larger second MVC sewer package (2,610 ft of 30-inch pipe)")
add(R,p,l,d,"Bowen Collins","Bid contact (engineer)","Owner-UDOT contact", person="Brent Packer",
    phone="801-495-2224", email="bpacker@bowencollins.com",
    src="https://bidscopeai.com/opportunities/30c9a00c-eb23-479a-94be-b23fbfd91ba3")
for co in ["Newman Construction","Nix Construction","Red Pine Construction","Silver Spur Construction","Spade Excavating"]:
    add(R,p,l,d,co,"Eligible bidder (only 6 prequalified)","Prequalified",
        src="https://bidscopeai.com/opportunities/30c9a00c-eb23-479a-94be-b23fbfd91ba3")
add(R,p,l,d,"Whitaker Construction","Eligible bidder (only 6 prequalified)","Prequalified", phone="(435) 723-2921",
    addr="Brigham City, UT", src="https://bidscopeai.com/opportunities/30c9a00c-eb23-479a-94be-b23fbfd91ba3")

# ---------------- WORKBOOK ----------------
headers = ["Category","Project","Location","Key date / bid due","Company","Role","Status","Contact person",
           "Phone","Email","Address","Source URL","Notes"]
widths  = [10, 40, 30, 38, 38, 38, 20, 28, 16, 28, 34, 55, 55]
wb = Workbook(); ws = wb.active; ws.title = "Call Sheet"
ws.append(headers)
for r in rows: ws.append(r)
for c in ws[1]: c.font = Font(bold=True)
ws.freeze_panes = "A2"
ws.auto_filter.ref = ws.dimensions
for i, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(i)].width = w
for row in ws.iter_rows(min_row=2):
    for c in row: c.alignment = Alignment(vertical="top", wrap_text=(c.column in (2,4,6,13)))

ns = wb.create_sheet("Notes")
ns.append(["Caveat"]); ns["A1"].font = Font(bold=True)
for t in [
 "Data pulled Oct 2, 2026 (~10 AM MT).",
 "Plan holders change daily. Recheck UDOT Contractor Zone (https://contractorzone.udot.utah.gov/projects) before calling. A plan holder has not necessarily bid.",
 "SR-126 & 250 N results are unofficial (generated Oct 1, 2026, 2:23 PM MT), not an award.",
 "Not public: Creekstone GC / civil / earthwork contractor.",
 "Not public: Meta Eagle Mountain expansion GC is unannounced (Mortenson is GC on the existing campus; listed as Likely).",
 "Not public: subcontractors for QTS SLC1 (earthwork), SLGW West Interchange, UDOT 2100 North, and The Point infrastructure/Promenade civil.",
 "Mountain View Corridor next phase has no contractor yet; it is a standard low-bid job advertising Nov 2026.",
 "Bonfire (13800 S sewer page and pre-bid attendee list) and Equipment World are behind bot checks; W.W. Clyde's website blocks the research server; Starbridge documents are gated.",
 "Phones marked 'UDOT Region office' are general UDOT region lines, not direct lines.",
]: ns.append([t])
ns.column_dimensions["A"].width = 110
for row in ns.iter_rows(min_row=2):
    for c in row: c.alignment = Alignment(wrap_text=True, vertical="top")
ns.freeze_panes = "A2"

out = "/workspace/utah-contractor-call-sheet-2026-10-02.xlsx"
wb.save(out)
print(out, "data rows:", len(rows), "sales:", sum(r[0]==S for r in rows), "rentals:", sum(r[0]==R for r in rows))
