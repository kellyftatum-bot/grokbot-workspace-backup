from openpyxl import Workbook
from openpyxl.styles import Font, Alignment
from openpyxl.utils import get_column_letter

CZ = "https://contractorzone.udot.utah.gov/projects"
S, R = "Sales", "Rentals"
rows = []
def add(cat, proj, loc, date, co, role, status, person="", phone="", email="", addr="", src="", notes=""):
    rows.append([cat, proj, loc, date, co, role, status, person, phone, email, addr, src, notes])

# ---------------- SALES ----------------
SL1 = "https://drive.google.com/file/d/1MkgZrCUQHSe6Uwi61f84z3EI6zl8WJbN/view"   # I-15 Farmington-SLC SOQ shortlist
LT1 = "https://drive.google.com/file/d/1shgPuP1UMEKHSTZYEFQK0iSs1FT3IQuk/view"   # shortlist letter
p = "I-15 Reconstruction; Farmington to Salt Lake City design-build (PIN 19854, S-R199(343))"
l = "I-15 MP 307.5-325, Davis & Salt Lake counties"
d = "Proposals due Oct 7, 2026; team on board Jan 2027; construction from spring 2027"
add(S,p,l,d,"Canyon Creek Constructors","Shortlisted design-build team (lead designer: HNTB Corporation)","Prequalified",
    person="James Bailey", phone="(602) 463-1740", email="james.bailey@skanska.com", src=SL1,
    notes="One of only 2 shortlisted teams; contact email is a Skanska address. Prequalified = on UDOT SOQ shortlist, not an award.")
add(S,p,l,d,"Wasatch North Constructors","Shortlisted design-build team (lead designer: Kiewit Engineering Group)","Prequalified",
    person="Kenneth Hanna", phone="(801) 230-4741", email="ken.hanna@kiewit.com", src=SL1,
    notes="One of only 2 shortlisted teams; contact email is a Kiewit address. Prequalified = on UDOT SOQ shortlist, not an award.")
add(S,p,l,d,"UDOT","Project Director","Owner-UDOT contact", person="Michael Romero, S.E.", phone="(801) 620-1600",
    addr="166 W Southwell St, Ogden, UT 84404 (UDOT Region One)", src="https://drive.google.com/file/d/1LufMOhrFQhEW21YEotutcJ3yeb8ZiXyi/view",
    notes="Phone/address are the UDOT Region One office from the Addendum 14 (Sep 17, 2026) letterhead. Proposal due date from UDOT Contractor Zone alternative-delivery listing. See also https://drive.google.com/file/d/1shgPuP1UMEKHSTZYEFQK0iSs1FT3IQuk/view")
add(S,p,l,d,"UDOT I-15 Farmington to SLC public information team","Owner (UDOT)","Owner-UDOT contact",
    phone="385-494-4007", email="I15DavisSLC@utah.gov", src="https://udotinput.utah.gov/w1112",
    notes="Preliminary total project cost $3.7B; $1.7B allocated for construction, per UDOT EIS FAQ. See also https://i15eis.udot.utah.gov/wp-content/uploads/2024/10/I-15-EIS-Draft-EIS-FAQs.pdf")

SL2 = "https://drive.google.com/file/d/1Pej13Jt2pWWFHHCh2Ds_c_a-JouLx17m/view"   # Santaquin SOQ shortlist
LT2 = "https://drive.google.com/file/d/1G5LICnyzSMZnqigS2QvWLBEY2IHJN_bX/view"   # shortlist letter
p = "I-15; Santaquin to Payson design-build (PIN 21601, S-I15-6(271)242)"
l = "I-15 MP 238.6-249.7 plus US-6 and SR-198 ties, Utah & Juab counties"
d = "SOQ shortlist posted Oct 1, 2026; RFP next; DB selection spring 2027; build summer 2027-late 2028"
for co, des, person, ph, em, extra in [
    ("Ames Construction, Inc.","HNTB","Kash Tacke","801-910-2766","kashtacke@amesco.com",""),
    ("Guy F. Atkinson Construction, LLC","Jacobs Engineering Group, Inc.","Mark Padien","949-204-7594","mark.padien@atkn.com",""),
    ("RLW/Clyde, JV","AECOM Technical Services, Inc.","Derek Harames","801-330-1883","dharames@wadsco.com",
     " Contact email is a Ralph L. Wadsworth (wadsco.com) address; same RLW + Clyde pairing as UDOT 2100 North."),
    ("Summit Creek Contractors (Wadsworth Brothers and BHI)","Wilson and Company, Inc.","Ashford Galbreath","801-608-3203","ashford@wadsbro.com",""),
]:
    add(S,p,l,d,co,f"Shortlisted design-build team (lead designer: {des})","Prequalified",
        person=person, phone=ph, email=em, src=SL2,
        notes="On UDOT SOQ shortlist (4 teams); only these teams may propose. Not an award." + extra)
add(S,p,l,d,"UDOT","Project Director","Owner-UDOT contact", person="Tyler Faddis", phone="801-227-8000", src=LT2,
    notes="Phone is UDOT Region 3 office line (Contractor Zone region number), not a direct line.")
add(S,p,l,d,"UDOT I-15 Santaquin public information team","Owner (UDOT)","Owner-UDOT contact",
    phone="385-438-7138", email="I15Santaquin@utah.gov", src="https://udotinput.utah.gov/i15santaquin",
    notes="Widen ~10 miles of I-15 to 3 lanes each way and rebuild Santaquin Main St interchange. No cost figure is public.")

# ---------------- RENTALS ----------------
def udot(cat,p,l,d,role,person,phone,region,note=""):
    add(cat,p,l,d,"UDOT",role,"Owner-UDOT contact", person=person, phone=phone, src=CZ,
        notes=(f"Phone is UDOT {region} office. " + note).strip())
def ph(cat,p,l,d,co,bidding,phone,addr,note=""):
    add(cat,p,l,d,co,bidding,"Plan holder", phone=phone, addr=addr, src=CZ,
        notes=("A plan holder has not necessarily bid. " + note).strip())

p = "I-15; 7200 S to 5300 S (F-I15-7(392)298, PIN 21663)"
l = "I-15, 7200 South to 5300 South, Salt Lake County"
d = "Advertised Oct 3, 2026; bids due Oct 29, 2026; engineer's estimate $10-15M"
ph(R,p,l,d,"Stapp Construction, Inc.","Prime","385-310-2029","840 700 W, North Salt Lake, UT 84054")
ph(R,p,l,d,"Diamond Drilling & Sawing Company","Sub","801-823-9875","1157 S Bannock St, Denver, CO 80223")
udot(R,p,l,d,"Project Manager","Preston Adamson","801-975-4986","Region 2",
     "Rehabilitation, high volume; Price + Time bid; prequalification mandatory.")
udot(R,p,l,d,"Resident Engineer (consultant RE)","Kaleb Nelson","801-975-4986","Region 2")

p = "Brush Wellman Road / SR-174 Improvements, Phase I (F-0174(1)0, PIN 21957)"
l = "Juab County (per Contractor Zone); local-government project"
d = "Advertised Oct 3, 2026; bids due Oct 29, 2026; engineer's estimate $6-10M"
ph(R,p,l,d,"W. W. Clyde & Co.","Prime","435-466-0018","869 N 1500 W, Orem, UT 84057")
ph(R,p,l,d,"Geneva Rock Products, Inc.","Prime","801-592-5712","4393 Riverboat Rd, Suite 400, Taylorsville, UT 84123")
ph(R,p,l,d,"Landmark Excavating Inc.","Prime","801-664-3840","195 E 620 S, American Fork, UT 84003")
udot(R,p,l,d,"Project Manager","Steven Loveland","801-227-8000","Region 3",
     "Reconstruct & widening; prequalification mandatory.")
udot(R,p,l,d,"Resident Engineer (consultant RE)","Lyndon Friant","801-227-8000","Region 3")

p = "BFP: US-89 over Clear Creek bridge, 0D 764 (F-0089(618)190, PIN 21974)"
l = "US-89, Sevier County"
d = "Advertised Oct 3, 2026; bids due Nov 3, 2026; engineer's estimate $1.5-3M"
ph(R,p,l,d,"W. W. Clyde & Co.","Prime","435-466-0018","869 N 1500 W, Orem, UT 84057")
ph(R,p,l,d,"Stapp Construction, Inc.","Prime","385-310-2029","840 700 W, North Salt Lake, UT 84054")
ph(R,p,l,d,"Measure LLC","Sub","435-512-2942","107 N 100 E, Logan, UT 84321")
udot(R,p,l,d,"Project Manager","Jason Robinson","435-893-4799","Region 4","Bridge rehabilitation or replacement.")
udot(R,p,l,d,"Resident Engineer (consultant RE)","Lyndon Friant","435-893-4799","Region 4")

p = "SR-87 Box Culvert Replacement (S-0087(16)38, PIN 20615)"
l = "SR-87, Duchesne County"
d = "Pre-bid Oct 20, 2026, 1:00 PM; bids due Nov 5, 2026; engineer's estimate $500K-1.5M"
ph(R,p,l,d,"Stapp Construction, Inc.","Prime","385-310-2029","840 700 W, North Salt Lake, UT 84054")
udot(R,p,l,d,"Project Manager","Brent Schvaneveldt","801-227-8000","Region 3",
     "Pre-bid meeting Oct 20, 2026, 1:00 PM at 658 N 1500 W, Orem, UT 84057.")
udot(R,p,l,d,"Resident Engineer","Jeff Toone","801-227-8000","Region 3")

# ---------------- WORKBOOK ----------------
headers = ["Category","Project","Location","Key date / bid due","Company","Role","Status","Contact person",
           "Phone","Email","Address","Source URL","Notes"]
widths  = [10, 40, 30, 38, 38, 38, 20, 28, 16, 28, 34, 55, 55]
wb = Workbook(); ws = wb.active; ws.title = "Call Sheet"
ws.append(headers)
for r in rows: ws.append([x if x != "" else None for x in r])
for c in ws[1]: c.font = Font(bold=True)
ws.freeze_panes = "A2"
ws.auto_filter.ref = ws.dimensions
for i, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(i)].width = w
for row in ws.iter_rows(min_row=2):
    for c in row: c.alignment = Alignment(vertical="top", wrap_text=(c.column in (2,4,6,13)))

ns = wb.create_sheet("Notes")
ns.append(["Caveat"]); ns["A1"].font = Font(bold=True)
for t in [
 "Data pulled Oct 5, 2026 (~9-10 AM MT) from UDOT Contractor Zone (advertisements, plan holders, alternative-delivery listings) and UDOT public project pages.",
 "Plan holders change daily; the four new Oct 3 adverts had only 1-3 plan holders at pull time. Recheck UDOT Contractor Zone (https://contractorzone.udot.utah.gov/projects) before calling. A plan holder has not necessarily bid.",
 "Design-build teams marked Prequalified are on UDOT's SOQ shortlists (I-15 Farmington-SLC: Oct 2, 2025; I-15 Santaquin-Payson: Oct 1, 2026). Neither project is awarded.",
 "I-15 Farmington-SLC: proposal due date (Oct 7, 2026) is from the Contractor Zone alternative-delivery listing. The $3.7B figure is UDOT's preliminary total project cost from the EIS; no contract value is public. Construction subcontractors are not public.",
 "I-15 Santaquin-Payson: no cost estimate is public. RFP not yet issued.",
 "Engineer's estimates are UDOT's published ranges, not bid amounts.",
 "Phones marked 'UDOT Region office' are general UDOT region lines, not direct lines. UDOT PM/RE emails are not published on Contractor Zone and are left blank.",
 "Brush Wellman Road / SR-174: Contractor Zone lists Juab County and flags it as a local-government project.",
 "Not given rows (smaller preservation jobs advertised Oct 3): SR-224 Bear Hollow to Olympic Pkwy (Summit Co., $1.5-3M, bids Oct 27, no plan holders yet); SR-73 SR-36 to Utah Co. line (Tooele Co., $1.5-3M, bids Oct 29, no plan holders yet); SR-56 over UPRR deck preservation (Iron Co., <=$500K, bids Nov 5).",
 "Convergence Point at The Point (Draper) broke ground Oct 1, 2026 (opening 2029). No builder has been named publicly, so it has no rows.",
]: ns.append([t])
ns.column_dimensions["A"].width = 110
for row in ns.iter_rows(min_row=2):
    for c in row: c.alignment = Alignment(wrap_text=True, vertical="top")
ns.freeze_panes = "A2"

out = "/workspace/utah-call-sheet-2026-10-05.xlsx"
wb.save(out)
print(out, "data rows:", len(rows), "sales:", sum(r[0]==S for r in rows), "rentals:", sum(r[0]==R for r in rows))
