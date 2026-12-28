import csv, html, json, re, os, shutil, base64
E=html.escape
tools=list(csv.DictReader(open('/workspace/defensestack/tools.csv')))
# Jared's 10-category plan (Oct 16, 2026): old category -> new category name
NEWCAT={"AI drafting":"AI drafting (motions & discovery)","Motion/discovery drafting":"AI drafting (motions & discovery)",
"AI research/drafting":"AI legal assistants","Criminal defense research assistant":"AI legal assistants","Enterprise legal AI":"AI legal assistants",
"Legal research":"Legal research","Budget legal research":"Legal research",
"Transcription":"Transcription & redaction","Transcription/redaction":"Transcription & redaction","Audio/video transcription & editing":"Transcription & redaction",
"Body-cam/jail-call evidence review":"Body-cam, jail-call & digital evidence review",
"eDiscovery":"eDiscovery","Criminal eDiscovery":"eDiscovery",
"Transcript/deposition summaries":"Transcript & deposition summaries",
"Public defense case management":"Public defender case management","Case management":"Public defender case management",
"Practice management":"Practice management & billing","Practice management/billing":"Practice management & billing","Practice management (Clio Duo AI)":"Practice management & billing",
"Public defender AI":"Public defender AI platforms"}
CATSLUG={"AI legal assistants":"ai-legal-assistants","AI drafting (motions & discovery)":"ai-drafting","Legal research":"legal-research","Transcription & redaction":"transcription","Body-cam, jail-call & digital evidence review":"digital-evidence-review","eDiscovery":"ediscovery","Transcript & deposition summaries":"transcript-summaries","Public defender case management":"public-defense-case-management","Practice management & billing":"practice-management","Public defender AI platforms":"public-defender-ai"}
OLDSLUG=lambda c: re.sub(r'[^a-z0-9]+','-',c.lower()).strip('-')
REDIR={}
for t in tools:
    o=t['category'];t['category']=NEWCAT[o];os_='/categories/'+OLDSLUG(o)+'/';ns='/categories/'+CATSLUG[t['category']]+'/'
    if os_!=ns: REDIR[os_]=ns
assert len(set(t['category'] for t in tools))==10
FEATURED=set()  # tool names with a paid Featured/Spotlight placement (none yet)
slug=lambda s: CATSLUG.get(s) or re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
CSS="""*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1c2430;background:#f7f8fa;line-height:1.6}
header{background:#13233a;color:#fff}nav a{white-space:nowrap}
header .w{display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;padding:.9rem 1rem}
header a{color:#fff;text-decoration:none;margin-right:1rem;font-size:.95rem}.logo{font-weight:700;font-size:1.15rem}
.w{max-width:1040px;margin:0 auto;padding:1rem}h1{line-height:1.2}a{color:#1f5fbf}
.card{background:#fff;border:1px solid #e3e6eb;border-radius:10px;padding:1rem;margin:.6rem 0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:.8rem}
table{width:100%;border-collapse:collapse;background:#fff;font-size:.92rem}th,td{border:1px solid #e3e6eb;padding:.5rem;text-align:left;vertical-align:top}th{background:#eef1f5}
.tw{overflow-x:auto}.tag{display:inline-block;background:#eef1f5;border-radius:99px;padding:.1rem .6rem;font-size:.8rem}
.warn{background:#fff6e0;border:1px solid #f0d58a;border-radius:8px;padding:.7rem}.muted{color:#5b6573;font-size:.9rem}
footer{border-top:1px solid #e3e6eb;margin-top:2rem}input,button{font:inherit;padding:.55rem;border-radius:6px;border:1px solid #c9ced6}button{background:#1f5fbf;color:#fff;border:0}"""
CSS+=""".warnt{color:#9a6700;font-weight:600}.filters label{white-space:nowrap;margin-right:.6rem}select{font:inherit;padding:.55rem;border-radius:6px}.hero{background:#fff;border:1px solid #ddd;border-radius:10px;padding:1rem;margin-top:.5rem}body{background:#f4f4f4;color:#1e1e1e}header{background:#1f1f1f;border-bottom:4px solid #d62828}.logo{color:#fff;letter-spacing:.5px;text-transform:uppercase}header a:hover{color:#ff4d4d}nav{display:flex;flex-wrap:nowrap;overflow-x:auto;max-width:100%}nav a{margin-right:.9rem}a{color:#c1121f}h1,h2{color:#1f1f1f}h1{border-left:6px solid #d62828;padding-left:.6rem}.card{border-color:#ddd;border-top:3px solid #d62828}th{background:#2b2b2b;color:#fff}button,.btn,input[type=submit]{background:#d62828;color:#fff;border:0;border-radius:6px;padding:.6rem 1rem;font-weight:700}footer{background:#1f1f1f;color:#bbb}footer a{color:#ff6b6b}.legal p{margin:.3rem 0;font-size:.85rem}.featbox{background:#fff;border:2px solid #d62828;border-radius:10px;padding:.8rem 1rem;margin:1rem 0}.featbox h2{margin:.2rem 0}"""

cats={}
for t in tools: cats.setdefault(t['category'],[]).append(t)
def page(title,body,desc="AI and legal-tech tools for criminal defense lawyers and public defenders, with real county contract prices from public records.",path="/",full_title=None):
    ogd="The directory of AI tools for criminal defense lawyers and public defenders, with what counties actually pay, sourced from public records."
    full=E(full_title) if full_title else f"{E(title)} | DefenseStack"
    url=f"https://defensestackhq.com{path}"
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><script async src="https://www.googletagmanager.com/gtag/js?id=G-J8EC6J8GPT"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','G-J8EC6J8GPT');</script><meta name="viewport" content="width=device-width,initial-scale=1"><title>{full}</title><meta name="description" content="{E(desc)}"><meta property="og:title" content="{full}"><meta property="og:description" content="{E(ogd)}"><meta property="og:url" content="{E(url)}"><meta property="og:type" content="website"><meta property="og:image" content="https://defensestackhq.com/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="DefenseStack — AI tools for criminal defense"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{full}"><meta name="twitter:description" content="{E(ogd)}"><meta name="twitter:image" content="https://defensestackhq.com/og-image.png"><link rel="stylesheet" href="/style.css"></head><body>
<header><div class="w"><a class="logo" href="/">DefenseStack</a><nav><a href="/tools/">Tools</a><a href="/categories/">Categories</a><a href="/county-prices/">County prices</a><a href="/calculator/">Calculator</a><a href="/get-featured/">Get featured</a><a href="/about/">About</a></nav></div></header>
<main class="w">{body}</main><footer><div class="w muted legal"><h2 style="color:#fff;font-size:1rem;margin:.2rem 0 .4rem">Legal &amp; Disclosures</h2><p><b>Paid listings.</b> Basic listings are free. Vendors can pay for Featured or Spotlight placement or newsletter sponsorship. Paid placement is always labeled "Featured" or "Sponsored." No vendor can pay to change our rankings, prices, sources or notes.</p><p><b>Affiliate links.</b> Some links on DefenseStack are affiliate links, including links to Sonix. If you sign up or buy through one, we may earn a commission at no extra cost to you. Affiliate links are always labeled "Affiliate link" where they appear, with a disclosure next to them. Commissions never affect which tools we list, how we rank or describe them, or the prices, sources and notes we publish. <a href="/privacy/#affiliate-links">See how we handle this</a>.</p><p><b>Accuracy; not legal advice.</b> Prices and features change. Confirm with the vendor and the source record before relying on them. Nothing on this site is legal advice or a recommendation for any matter. Check your ethics obligations, protective orders and vendor terms before using any tool with client data.</p><p><b>Trademarks.</b> Product and company names belong to their owners and are used only to identify them. Listing a product does not mean its owner endorses DefenseStack, or that DefenseStack endorses the product.</p><p><b>Privacy.</b> We collect only what you give us (such as your newsletter email address or payment details handled by our payment processor). We use it to run the site and the newsletter, and we don't sell it. Unsubscribe anytime. <a href="/privacy/">Privacy policy</a></p><p>Follow DefenseStack: <a href="https://www.linkedin.com/company/defensestackhq" rel="noopener" target="_blank">LinkedIn</a> · <a href="https://www.youtube.com/@defensestackhq" rel="noopener" target="_blank">YouTube</a> · <a href="https://www.tiktok.com/@defensestackhq" rel="noopener" target="_blank">TikTok</a></p><p>Published by Jared X. · <a href="mailto:defensestack@agentmail.to">defensestack@agentmail.to</a> · <a href="/about/">About</a> · <a href="/privacy/">Privacy</a> · © 2026 DefenseStack</p></div></footer></body></html>"""
def card(t): return f'<div class="card"><h3><a href="/tools/{slug(t["name"])}/">{E(t["name"])}</a></h3><span class="tag">{E(t["category"])}</span><p class="muted">{E(t["public_pricing"])}</p></div>'
signup='''<div class="card" id="newsletter"><h2>The DefenseStack weekly</h2><p>New tools, price changes, and public county contracts, once a week. Free.</p><script async src="https://subscribe-forms.beehiiv.com/v3/loader.js" data-beehiiv-form="ccd65dc6-1206-4927-b209-539f530ed1be"></script></div>'''
P={}
C=[
("Riverside County, CA","JusticeText","$150,000 (FY25/26); renewals up to $165,000/yr; $645,000 total","Site-wide PD license, Jul 2025 to Jun 2026, 3 optional renewals to Jun 2029","Board of Supervisors item 3.33, Aug 26, 2025","https://media.rivcocob.org/proceeds/2025/p2025_08_26_files/03.33001.pdf",True),
("Riverside County, CA","JusticeText","$175,000","Site-wide PD license (~200 attorneys + staff, up to 240 hrs media/person/yr), Aug 2024 to Jun 2025","Board of Supervisors item 3.55, Aug 27, 2024","https://media.rivcocob.org/proceeds/2024/p2024_08_27_files/03.55001.pdf",True),
("DuPage County, IL","JusticeText","Not to exceed $50,000","PD audiovisual evidence software, Jul 2025 to Jun 2026 (sole source)","Judicial & Public Safety Committee minutes, Jun 3, 2025 (JPS-P-0026-25)","https://dupage.legistar.com/View.ashx?GUID=737142A8-7F90-4561-9E25-CD51AF891005&ID=1249780&M=MADA",True),
("DuPage County, IL","JusticeText","Not to exceed $45,000","PD licenses, Jul 2024 to Jun 2025 (sole source)","County Legistar agenda document","https://dupage.legistar.com/View.ashx?GUID=FFA8423B-8986-4B79-80F1-66412330C3BC&ID=1133767&M=A",True),
("Wayne County, NY","JusticeText","$13,500/yr","Office-wide license renewal, Dec 2025 to Nov 2027 (state discovery grant)","Public Safety Committee agenda, Oct 7, 2025 (PD10RES03)","https://www.waynecountyny.gov/AgendaCenter/ViewFile/Agenda/_10072025-1408",True),
("Cumberland County, PA","JusticeText","$17,300","One-year PD contract, indigent defense grant, approved Jul 2025","News report (GovTech / The Sentinel), not a county record","https://www.govtech.com/artificial-intelligence/cumberland-county-pa-turns-to-ai-to-handle-caseload",False),
("McLean County, IL","JusticeText","$3,600/yr (3 users) per casesearch.ai","Software License Agreement approved; amount not shown in minutes","Justice Committee minutes, Feb 6, 2024 (approval only)","https://www.mcleancountyil.gov/ArchiveCenter/ViewFile/Item/10077",False),
("Blair County, PA","JusticeText","$8,000 per casesearch.ai","Site-wide, Mar 2026 to Feb 2027","Secondary: casesearch.ai (county record not located)","https://casesearch.ai/blog/justicetext-pricing",False),
]
TX="AI transcription / digital evidence"
NS="Not stated"
# extra fields for the original JusticeText rows (index into C): date, seats, annual, per-seat seats, annual note
OLDX=[("Aug 26, 2025",NS,150000,None,"FY25/26 amount; renewals up to $165,000/yr"),
("Aug 27, 2024","~200 attorneys + staff",175000,200,"Aug 2024 to Jun 2025 term; ~200 attorneys per board item"),
("Jun 3, 2025",NS,50000,None,"Not-to-exceed cap for 1 year"),
(NS,NS,45000,None,"Not-to-exceed cap for 1 year"),
("Oct 7, 2025",NS,13500,None,"Per year"),
(NS,NS,17300,None,"One-year contract"),
("Feb 6, 2024","3 users",3600,3,"Per year, 3 users (secondary figure)"),
(NS,NS,8000,None,"Mar 2026 to Feb 2027 (secondary figure)")]
CX=[dict(county=c[0],tool=c[1],amount=c[2],term=c[3],src=c[4],url=c[5],ver=c[6],cat=TX,date=x[0],seats_txt=x[1],annual=x[2],seats=x[3],note=x[4],caveat="") for c,x in zip(C,OLDX)]
# new primary-verified rows from research/new-contracts.csv (Whatcom and Miami-Dade excluded: not primary-verified)
# annual only where the record states a one-year / per-year / monthly figure; otherwise None (shown, but not in yearly comparisons)
def nr(county,tool,cat,amount,term,seats_txt,date,srcd,url,annual,seats,note,caveat=""):
    CX.append(dict(county=county,tool=tool,amount=amount,term=term or NS,src=srcd,url=url,ver=True,cat=cat,date=date or NS,seats_txt=seats_txt or NS,annual=annual,seats=seats,note=note,caveat=caveat))
WL="Westlaw (Thomson Reuters)";LX="Lexis+ (LexisNexis)";CO="CoCounsel (Thomson Reuters)";AX="Axon";JT="Journal Technologies eDefender / case mgmt";KP="Karpel DEFENDERbyKarpel"
nr("Rensselaer County, NY",WL,"Legal research","~$89.67 per user per month; $140,000 listed in contract schedule","May 1, 2025 to Apr 2028 (3 yrs)","32 attorney passes (24 PD + 8 Conflict Defender)","May 13, 2025","County Legislature contracts packet resolution","https://www.rensselaercounty.org/wp-content/uploads/Contracts-Packet-38.pdf",None,None,"Excluded from yearly comparison","The $140,000 figure may cover more than this one agreement.")
nr("Rensselaer County, NY",CO,"AI legal assistant","$603/month first 12 months, +5% annually","May 2025 to Apr 2028 (3 yrs)","3 licenses","May 13, 2025","County Legislature contracts packet resolution (same as Westlaw)","https://www.rensselaercounty.org/wp-content/uploads/Contracts-Packet-38.pdf",7236,3,"Year 1: $603/month x 12; +5% annually after")
nr("Wayne County, NY",WL,"Legal research","$126,181.08 total ($3,401.95/month yr 1, +3%/yr)","Nov 1, 2025 to Oct 31, 2028","","Oct 7, 2025","Public Safety Committee agenda (PD10RES01)","https://www.waynecountyny.gov/AgendaCenter/ViewFile/Agenda/_10072025-1408",40823.40,None,"Year 1: $3,401.95/month x 12; +3%/yr after")
nr("Wayne County, NY","NYSDA case management system","Case management","$28,265 (one year)","Dec 5, 2025 to Dec 4, 2026","23 user licenses","Oct 7, 2025","Public Safety Committee agenda","https://www.waynecountyny.gov/AgendaCenter/ViewFile/Agenda/_10072025-1408",28265,23,"One year; includes support and cloud storage")
nr("Warren County, NY",WL,"Legal research","Monthly fee for all 30 licenses: $474.22 (to Jan 2027), then $3,816.00 to $4,627.86/month; PD pays 15 of 30","Oct 17, 2025 to Jan 31, 2029 (+2-yr option to 2031)","15 PD licenses (30 total)","Oct 17, 2025","Board of Supervisors Resolution 348 of 2025","https://public.warrencountyny.gov/home/dynamicfolders/BOS/2025/Board%20Meetings-Resolutions/10.17.2025/R348%202025.pdf",None,None,"Excluded from yearly and per-seat comparison","The fee covers all 30 licenses (shared with DA, County Attorney, DSS); the public defender has 15.")
nr("Warren County, NY",LX,"Legal research","$774/mo (2025), $813/mo (2026), $854/mo (2027)","Jan 1, 2025 to Dec 31, 2027","","Dec 20, 2024","Board of Supervisors Resolution 456 of 2024","https://public.warrencountyny.gov/home/dynamicfolders/BOS/2024/Board%20Meetings-Resolutions/12.20.2024/R456%202024.pdf",9288,None,"2025: $774/month x 12. Lexis+ AI not included")
nr("Ulster County, NY",AX,TX,"$216,688.80","2026-2030 appropriations","","Dec 16, 2025","County Legislature Resolution 591","https://legislature.ulstercountyny.gov/wp-content/uploads/2025/11/591-25-1.pdf",None,None,"Multi-year total; no yearly figure stated. Axon product not named")
nr("Steuben County, NY","Axon Justice Premier",TX,"$247,115","60 months","","","County resolution (August, year not shown)","https://www.steubencountyny.gov/DocumentCenter/View/7813/August-Resolution-7-PDF",None,None,"60-month total; no yearly figure stated")
nr("Franklin County, OH","Axon Evidence",TX,"$953,672.80 NTE (initial PO $190,735)","5 years","","","Board of Commissioners Resolution R17276","https://crms.franklincountyohio.gov/RMSWeb/pdfs/R17276.pdf",None,None,"5-year not-to-exceed; no yearly figure stated")
nr("Lake County, IL","Axon (cloud digital evidence storage)",TX,"$66,527.74","","","Jun 11, 2024","County Board joint resolution 24-0677","https://lakecounty.legistar.com/LegislationDetail.aspx?From=RSS&FullText=1&GUID=7609F2BD-B818-4943-B94C-34BCE050AD3D&ID=6699282",None,None,"Term not stated, so no yearly figure")
nr("Fresno County, CA","Axon Justice Premier",TX,"NTE $1,400,544","Oct 6, 2026 to Oct 5, 2031","","","Board of Supervisors file 26-0819","https://fresnocounty.legistar.com/LegislationDetail.aspx?FullText=1&GUID=ABE5E689-EC78-406E-8E2F-6B937C5B4C3D&ID=8255741&Options=&Search=",None,None,"Excluded from yearly comparison","Recommended action; final board vote not confirmed.")
nr("Stanislaus County, CA","Axon Attorney Premier (incl. Transcription Assistant)",TX,"$612,012 ($104,220 yr 1; $126,948/yr after)","Jul 1, 2025 to Jun 30, 2030","Pro license for all department staff (count not stated)","May 20, 2025","Board of Supervisors agenda item B13","https://www.stancounty.com/bos/agenda/2025/20250520/B13.pdf",126948,None,"Per year after year 1 ($104,220 in yr 1)")
nr("Cook County, IL",JT,"Case management","Increase $1,301,572.34; prior authority $2,999,077.96","Extension Oct 21, 2023 to Oct 20, 2026","","Sep 21, 2023","Board of Commissioners file 23-4243","https://cook-county.legistar.com/LegislationDetail.aspx?GUID=D574D390-4AD6-46C1-A9BC-58B2D3BAD6E1&ID=6351309&Options=&Search=",None,None,"Excluded from yearly comparison","Contract increase (maintenance extension), not a full price.")
nr("DuPage County, IL",JT,"Case management","$245,240","Dec 1, 2024 to Nov 30, 2025","","Nov 26, 2024","County Board resolution JPS-P-0042-24","https://dupage.legistar.com/LegislationDetail.aspx?GUID=4825D0FE-7F69-4624-98C8-F380406BCC1A&ID=7022668&Options=&Search=",245240,None,"One year; case management + storage")
nr("DuPage County, IL",JT,"Case management","+$32,000; amended total $306,024","","","Sep 22, 2026","County Board resolution JPS-CO-0007-26","https://dupage.legistar.com/LegislationDetail.aspx?GUID=725F853B-2F7E-45F2-BAB6-3C45C532720F&ID=8207923&Options=&Search=",None,None,"Excluded from yearly comparison","Storage change order: a contract increase, not a full price.")
nr("El Dorado County, CA","Filevine","Case management","+$57,403; NTE $182,700 total","Extended one year (FY 2026-27)","","","Board of Supervisors file 26-0920","https://eldorado.legistar.com/LegislationDetail.aspx?GUID=4C3D2E8A-A0C8-4A19-80BB-EF2065AD3F2A&ID=8169598",None,None,"Extension amount and cumulative cap; not compared as a yearly price")
nr("El Dorado County, CA",KP,"Case management","Hosting fee raised from $100 to $150 per user per year","Perpetual agreement 4040","","","Board of Supervisors file 24-1719","https://eldorado.legistar.com/LegislationDetail.aspx?GUID=0128804B-014F-49CC-8474-D7E08F2C7CF5&ID=6890241",None,None,"Excluded from yearly and per-seat comparison","Only a per-user hosting rate is given; user count not stated.")
nr("Monterey County, CA",KP,"Case management","$47,500","Jun 1, 2026 to May 31, 2027, auto-renews","","","Board of Supervisors file A 26-334","https://monterey.legistar.com/LegislationDetail.aspx?FullText=1&G=8138BA54-6F95-4EAC-8386-489031174587&GUID=85119AEF-4803-4C1B-A69D-B10EBF3D4B6B&ID=8155290&Options=&Search=",47500,None,"One year")
nr("Ingham County, MI","Axon Justice Premier",TX,"$261,806.37 total ($46,950.37 yr1; $51,301.12; $52,394.57; $54,490.35; $56,669.96)","5 years","","Oct 22, 2024","Board of Commissioners Resolution 24-512 (adopted)","https://resolutions.ingham.org/storage/Portals/BC/2024%20Resolutions/24-512.doc",None,None,"5-year total; MIDC funded; not compared")
nr("Ingham County, MI","Lexis+ with Protégé (LexisNexis)","Legal research","$380 the first year (term unspecified in source); then approximately $3,800/month yr 2, $3,990/month yr 3, $4,190/month yr 4, $4,400/month yr 5","Sep 1, 2026 to Aug 31, 2031","35 users","Jun 23, 2026","Board of Commissioners Resolution 26-334 (adopted)","https://resolutions.ingham.org/storage/Portals/BC/2026%20Resolutions/26-334.doc",None,None,"Excluded from yearly comparison (year-1 term unspecified in source)",'Resolution wording for year 1: "$380 the first year (after a ninety percent discount)".')
# weekly update Oct 19, 2026: new primary-verified rows (see research/new-contracts.csv)
nr("Kane County, IL","JusticeText",TX,"$43,650 per year (3-year site-wide license; includes 3% multi-year discount)","Sep 1, 2026 to Aug 31, 2029","~40 attorneys plus investigators, paralegals and support staff","Sep 10, 2026","Judicial/Public Safety Committee packet, Resolution TMP-26-1130 (agreement attached)","https://www.kanecountyil.gov/Lists/Events/Attachments/7992/AG%20PKT%2026-09%20JPS.pdf",43650,40,"Per year; site-wide, ~40 attorneys, up to 240 hrs media/person/yr","Committee packet; the final County Board vote (scheduled Oct 13, 2026) is not yet confirmed in a primary record.")
nr("Lancaster County, NE","Axon (software and services)",TX,"Not to exceed $876,900","5 years from effective date (potential 5-year renewal)","","Sep 8, 2026","Board of Commissioners minutes, item 7I (C-26-0642), approved 5-0","https://www.lancaster.ne.gov/AgendaCenter/ViewFile/Minutes/_09082026-2659",None,None,"Multi-year not-to-exceed; no yearly figure stated","Unclear whether the cap covers only the first 5 years or a potential 10-year term with renewal. Axon product not named.")
nr("Sangamon County, IL","Axon Justice",TX,"$110,577 (resolution and purchase order)","","","Sep 1, 2026","County Board Resolution 12, Sep 1, 2026, with purchase order","https://sangamondepartments.blob.core.windows.net/dnnfiles/Clerk/County-Board/Resolutions/2026%20Resolutions/Res%208-17%20Sept%202026.pdf?sv=2017-04-17&sr=b&si=DNNFileManagerPolicy&sig=1Sq2lcFjezl4ZJwrUhCxnwQfGfwTToOUSPTDdF6itBM%3D",None,None,"Term not stated, so no yearly figure","The board agenda lists $110,557; the resolution and purchase order say $110,577. Final board vote not shown in the scanned resolution.")
nr("DuPage County, IL",JT,"Case management","$372,680","Dec 1, 2026 to Nov 30, 2027 (fourth renewal)","","Oct 13, 2026","County Board, JPS-P-0048-26 (adopted)","https://dupage.legistar.com/LegislationDetail.aspx?ID=8259103&GUID=EC6DE87A-6612-404D-B8A0-421B83628F7D",372680,None,"One year; licenses, maintenance, hosting, storage, upgrades")
# weekly update Oct 26, 2026: new primary-verified rows (Legistar records; see research/new-contracts.csv)
nr("Santa Barbara County, CA","JusticeText",TX,"Not to exceed $345,000 (site-wide license)","Mar 1, 2026 to Feb 28, 2031 (5 years)","Site-wide (PD office)","Mar 10, 2026","Board of Supervisors file 26-00205 (passed; minute order)","https://santabarbara.legistar.com/LegislationDetail.aspx?ID=7940495&GUID=CC944A79-D660-4BF5-B6C4-00FC7CE9D652",None,None,"5-year not-to-exceed; no yearly figure")
nr("DuPage County, IL","JusticeText",TX,"Not to exceed $50,000","Jul 1, 2026 to Jun 30, 2027 (sole source)","","Jun 23, 2026","County Board, JPS-P-0037-26 (adopted)","https://dupage.legistar.com/LegislationDetail.aspx?ID=8070148&GUID=F75170D3-0F03-4A14-9896-C5FDC71D07C1",50000,None,"Not-to-exceed cap for 1 year")
nr("Monterey County, CA","Axon (digital evidence management)",TX,"$1,214,803","Jul 1, 2026 to Jul 31, 2035","","Aug 11, 2026","Board of Supervisors file A 26-333 (passed)","https://monterey.legistar.com/LegislationDetail.aspx?ID=8144308&GUID=165A1C49-AA6E-4287-9D1B-41E6295255CC",None,None,"Multi-year total through Jul 2035; no yearly figure")
nr("Cook County, IL",JT,"Case management","Increase $1,004,022.22 (eDefender maintenance and support)","Extension Oct 21, 2026 to Oct 20, 2028","","Sep 24, 2026","Board of Commissioners file 26-2213 (approved)","https://cook-county.legistar.com/LegislationDetail.aspx?ID=8217033&GUID=D9DDCE65-6D0F-4AC8-832D-429EEFEE4611",None,None,"Excluded from yearly comparison","Contract increase for an extension, not a full price. Record lists FY2027 impact $502,001.11.")
CCATS=sorted({d['cat'] for d in CX})
def ctable(rows,filt=False):
    h=''
    if filt: h+='<div class="card filters"><label>Category <select id="tcat"><option value="">All categories</option>'+''.join(f'<option>{E(c)}</option>' for c in CCATS)+'</select></label> <span id="tcnt" class="muted"></span></div>'
    h+='<div class="tw"><table'+(' id="ctab"' if filt else '')+'><tr><th>County</th><th>Tool</th><th>Category</th><th>Amount</th><th>Term / scope</th><th>Seats</th><th>Date</th><th>Source</th><th>Status</th></tr>'
    for c in rows:
        cv=f'<br><span class="warnt">Caveat: {E(c["caveat"])}</span>' if c['caveat'] else ''
        h+=f'<tr data-c="{E(c["cat"])}"><td>{E(c["county"])}</td><td>{E(c["tool"])}</td><td>{E(c["cat"])}</td><td>{E(c["amount"])}{cv}</td><td>{E(c["term"])}</td><td>{E(c["seats_txt"])}</td><td>{E(c["date"])}</td><td><a href="{E(c["url"])}" rel="nofollow noopener" target="_blank">{E(c["src"])}</a></td><td>{"<b>Verified (primary record)</b>" if c["ver"] else "<span class=warnt>Not primary-verified</span>"}</td></tr>'
    h+='</table></div>'
    if filt: h+="<script>(function(){const s=document.getElementById('tcat'),n=document.getElementById('tcnt');function f(){let k=0;document.querySelectorAll('#ctab tr[data-c]').forEach(r=>{const v=!s.value||r.dataset.c===s.value;r.style.display=v?'':'none';k+=v});n.textContent=k+' contracts'}s.addEventListener('input',f);f()})();</script>"
    return h
NV=sum(c['ver'] for c in CX)
P['index.html']=page("Home",f"""<section class="hero"><h1>What counties actually pay for defense AI</h1><p>Real public-defender contract prices, sourced from county agendas and board records. {NV} verified against primary records.</p><p><a class="btn" href="#newsletter">Get new county contracts weekly (free)</a> <a href="/calculator/">or check what your office should pay</a></p>{ctable([c for c in CX if c['ver']])}<p><a href="/county-prices/">Full tracker, including unverified entries</a></p></section>
<div class="card calloutc"><h2>New: What should my office pay?</h2><p>Free calculator. Enter your office size and see what comparable counties paid, with every figure linked to its public record. <span class="tag">Made by DefenseStack</span></p><p><a class="btn" href="/calculator/">Open the calculator</a></p></div><h2>Browse {len(tools)} tools</h2><p><a href="/tools/">Search and filter all tools</a></p><div class="grid">{''.join(f'<div class="card"><a href="/categories/{slug(c)}/">{E(c)}</a> <span class="muted">({len(v)})</span></div>' for c,v in sorted(cats.items()))}</div>{signup}""",path="/",full_title="AI Tools for Public Defenders & Criminal Defense Lawyers — Prices | DefenseStack")
def hasp(t): return '$' in t['public_pricing'] and bool(t['pricing_source'])
def fcard(t): return f'<div class="card tc" data-n="{E((t["name"]+" "+t["category"]+" "+t["public_pricing"]+" "+t["cjis_confidentiality_note"]).lower())}" data-c="{E(t["category"])}" data-p="{int(hasp(t))}" data-j="{int(t["cjis_stated"]=="yes")}"><h3><a href="/tools/{slug(t["name"])}/">{E(t["name"])}</a></h3><span class="tag">{E(t["category"])}</span><p class="muted">{E(t["public_pricing"])}</p>{"<span class=tag>CJIS stated</span>" if t["cjis_stated"]=="yes" else ""}</div>'
opts=''.join(f'<option>{E(c)}</option>' for c in sorted(cats))
P['tools/index.html']=page("All tools",f"""<h1>All tools</h1><p><a href="/free-and-grant-funded-tools/">Free and grant-funded tools for public defender offices</a></p><div class="card filters"><input id="q" type="search" placeholder="Search tools, tasks, security..." aria-label="Search"> <select id="cat" aria-label="Category"><option value="">All categories / tasks</option>{opts}</select> <label><input type="checkbox" id="fp"> Has public price</label> <label><input type="checkbox" id="fj"> CJIS stated</label> <span id="cnt" class="muted"></span></div>
<div class='grid' id="list">{''.join(fcard(t) for t in sorted(tools,key=lambda x:x['name'].lower()))}</div>
<script>const q=document.getElementById('q'),c=document.getElementById('cat'),p=document.getElementById('fp'),j=document.getElementById('fj'),n=document.getElementById('cnt');function f(){{let k=0;document.querySelectorAll('.tc').forEach(e=>{{const s=(!q.value||e.dataset.n.includes(q.value.toLowerCase()))&&(!c.value||e.dataset.c===c.value)&&(!p.checked||e.dataset.p==='1')&&(!j.checked||e.dataset.j==='1');e.style.display=s?'':'none';k+=s}});n.textContent=k+' tools'}}[q,c,p,j].forEach(x=>x.addEventListener('input',f));f();</script>""",path="/tools/")
import re as _re
def _md(t):
    t=E(t);t=_re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',t);return t.replace('County prices','<a href="/county-prices/">County prices</a>',1)
def _intro_load(p='/workspace/marketing/defensestack-category-intros.md'):
    out={}
    for blk in open(p).read().split('\n## ')[1:]:
        lines=blk.split('---')[0].strip().split('\n');key=lines[0].strip();body=[l for l in lines[1:]]
        h='';ul=False;first=True
        for l in body:
            l=l.strip()
            if not l: 
                if ul:h+='</ul>';ul=False
                continue
            if l.startswith('- '):
                if not ul:h+='<ul>';ul=True
                h+='<li>'+_md(l[2:])+'</li>'
            else:
                if ul:h+='</ul>';ul=False
                if first and key!='/categories/' and l.startswith('**') and l.endswith('**'): first=False;continue
                first=False;h+='<p>'+_md(l)+'</p>'
        if ul:h+='</ul>'
        out[key]='<section class="catintro">'+h+'</section>'
    return out
INTROS=_intro_load()
CSS+=""".catintro{background:#fff;border:1px solid #ddd;border-left:4px solid #d62828;border-radius:10px;padding:1rem 1.2rem;margin:.6rem 0 1.2rem;color:#1e1e1e}.catintro b{color:#2b2b2b}.catintro ul{margin:.3rem 0 .8rem 1.2rem}.catintro a{color:#d62828}"""
MAXFEAT=2
def spots_left(v): return max(0,MAXFEAT-len([t for t in v if t['name'] in FEATURED]))
from urllib.parse import quote as _q
def featcta(c,v=None):
    return f'<a href="mailto:defensestack@agentmail.to?subject={_q("Featured waitlist: "+c)}">Join the waitlist</a>'
def featline(c,v):
    return f'<p class="muted"><b>Featured spots are limited. Waitlist open.</b> {featcta(c)}</p>'
P['categories/index.html']=page("Categories","<h1>Categories</h1>"+INTROS.get('/categories/','')+''.join(f'<div class="card"><a href="/categories/{slug(c)}/">{E(c)}</a> ({len(v)})</div>' for c,v in sorted(cats.items())),path="/categories/")

def catbody(c,v):
    fe=[t for t in v if t['name'] in FEATURED]
    box=f'<section class="featbox" aria-label="Featured listings"><h2>Featured <span class="tag">Paid placement</span></h2><p class="muted">These vendors paid for a labeled Featured spot. It does not change the list below.</p><div class="grid">{"".join(card(t) for t in fe)}</div></section>' if fe else ''
    return f"<h1>{E(c)}</h1>{INTROS.get('/categories/'+slug(c)+'/','')}{box}{featline(c,v)}<h2>All {E(c)} tools</h2><div class='grid'>{''.join(card(t) for t in sorted(v,key=lambda x:x['name'].lower()))}</div>"
for c,v in cats.items(): P[f'categories/{slug(c)}/index.html']=page(c,catbody(c,v),f"{c}: AI and legal-tech tools for criminal defense lawyers and public defenders, with pricing notes.",path=f"/categories/{slug(c)}/")
AFF={'Sonix':'https://sonix.ai/invite/bndbyvv'}
def site_line(t):
    a=AFF.get(t['name'])
    if not a: return f"""<p><b>Official site:</b> <a href="{E(t['url'])}" rel="nofollow noopener" target="_blank">{E(t['url'])}</a></p>"""
    return f"""<p class="affdisc" style="background:#fff8e1;border-left:4px solid #9a6700;padding:.5rem .7rem;font-size:1rem"><b>Disclosure: DefenseStack earns a commission</b> if you sign up for {E(t['name'])} through the link below, at no extra cost to you. It doesn't affect our listing, prices, sources or notes. <a href="/privacy/#affiliate-links">Details</a></p><p><b>Official site:</b> <a href="{E(a)}" rel="sponsored nofollow noopener" target="_blank">{E(t['url'])}</a> <span class="tag">Affiliate link</span></p>"""
for t in tools:
    src=t['pricing_source'] or 'none yet'
    unv='<p class="warn">Pricing not yet verified on the vendor\'s own site. Check the vendor site.</p>' if (not t['pricing_source'] or 'secondary' in t['pricing_source']) else f'<p class="muted">Pricing and security notes read from the vendor\'s official pages. Last checked {t.get("last_checked") or "2026-10-15"}.</p>'
    P[f'tools/{slug(t["name"])}/index.html']=page(t['name'],f"""<p><a href="/categories/{slug(t['category'])}/">{E(t['category'])}</a></p><h1>{E(t['name'])}</h1>
<div class="card">{site_line(t)}<p><b>Public pricing:</b> {E(t['public_pricing'])}</p><p class="muted">Pricing source: {E(src)}</p><p><b>CJIS / confidentiality:</b> {E(t['cjis_confidentiality_note'])}. Ask the vendor about CJIS compliance, data retention and whether your data trains models before uploading discovery.</p></div>{unv}
<p class="muted">Are you {E(t['name'])}? <a href="/get-featured/">Claim or correct this listing</a>.</p>""",f"{t['name']}: {t['category']} for criminal defense. Pricing and confidentiality notes.",path=f"/tools/{slug(t['name'])}/")
NLCTA='<div class="card" id="newsletter"><h2>Get new county contracts weekly (free)</h2><p>New tools, price changes, and public county contracts, once a week. Free. Unsubscribe anytime.</p><script async src="https://subscribe-forms.beehiiv.com/v3/loader.js" data-beehiiv-form="ccd65dc6-1206-4927-b209-539f530ed1be"></script></div>'
P['county-prices/index.html']=page("County AI contract prices",f"""<h1>What counties actually pay for defense AI</h1><p>Public contract prices for AI and legal-tech tools bought by public defender offices. {NV} of {len(CX)} entries, covering {len({c['tool'] for c in CX})} tools in {len(CCATS)} categories, are verified against the county's own agenda, minutes or board document; the rest are clearly marked. Unknown dates and seat counts are shown as "Not stated". Rows with caveats are flagged in red.</p>{ctable(CX,True)}{NLCTA}
<p class="muted">Checked Oct 26, 2026. Know of a public contract? <a href="mailto:defensestack@agentmail.to">Send it to us</a> with a link to the record.</p>""",path="/county-prices/")
P['get-featured/index.html']=page("Get featured","""<style>.pg{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin:20px 0}.pc{background:#fff;border:1px solid #ddd;border-top:4px solid #1f1f1f;border-radius:8px;padding:18px;display:flex;flex-direction:column}.pc.hot{border-top-color:#d62828}.pc h2{margin:0 0 6px;font-size:1.2rem}.pr{font-size:1.6rem;font-weight:800;color:#1f1f1f;margin:4px 0}.pr small{font-size:.85rem;font-weight:400;color:#666}.pc ul{padding-left:18px;flex:1}.bb{display:block;text-align:center;background:#d62828;color:#fff!important;text-decoration:none;font-weight:700;padding:10px;border-radius:6px;margin-top:8px}.bb.alt{background:#1f1f1f}.bb:hover{opacity:.9}.fo{background:#1f1f1f;color:#fff;padding:14px 18px;border-radius:8px;border-left:6px solid #d62828}</style>
<h1>Get featured on DefenseStack</h1><p>Every tool relevant to criminal defense can be listed for free. Paid options put your tool in front of defense lawyers and public defenders.</p>
<div class="pg">
<div class="pc"><h2>Basic listing</h2><div class="pr">Free</div><ul><li>Standard listing in the directory</li><li>Claim and correct your listing</li></ul><a class="bb alt" href="#contact">Claim your listing</a></div>
<div class="pc hot"><h2>Featured</h2><div class="pr">$49<small>/mo</small></div><p class="muted">or $490/yr (2 months free)</p><ul><li>Shown in a labeled Featured box at the top of your category</li><li>"Featured" label</li><li><b>Featured spots are limited. Waitlist open.</b></li></ul><a class="bb" href="mailto:defensestack@agentmail.to?subject=Featured%20waitlist">Join the waitlist</a></div>
<div class="pc hot"><h2>Premium Spotlight</h2><div class="pr">$99<small>/mo</small></div><p class="muted">or $990/yr (2 months free)</p><ul><li>Everything in Featured</li><li>Homepage spotlight slot</li><li>Mention in the newsletter</li><li><b>Spots are limited. Waitlist open.</b></li></ul><a class="bb" href="mailto:defensestack@agentmail.to?subject=Featured%20waitlist">Join the waitlist</a></div>
<div class="pc"><h2>Newsletter sponsorship</h2><div class="pr">$75<small>/issue</small></div><p class="muted">or $250 for 4 issues</p><ul><li>Sponsor slot in the DefenseStack newsletter</li><li>Clearly labeled "Sponsored"</li></ul><a class="bb" href="https://buy.stripe.com/fZuaEX584bFqdmA53p0x204">Buy 1 issue</a><a class="bb alt" href="https://buy.stripe.com/8x228r7gcfVGfuI9jF0x205">Buy 4-issue pack</a></div>
</div>
<div class="card" id="spots"><h2>Featured spots are limited. Waitlist open.</h2><p>Featured placement is capped in each category. Join the waitlist and we'll email you when your category opens.</p><a class="bb" style="display:inline-block" href="mailto:defensestack@agentmail.to?subject=Featured%20waitlist">Join the waitlist</a></div>
<div class="card"><h2>How paid placements work</h2><p>Paid placement is always labeled "Featured" or "Sponsored." No vendor can pay to influence our rankings, prices, sources or notes. Featured tools appear in a separate labeled box above the regular list, which stays in the same order.</p></div>
<p class="muted">Prices in USD; sales tax added at checkout where applicable. Prefer an invoice? Invoices are available on request. <a href="mailto:defensestack@agentmail.to">Contact us</a>.</p>
<div class="card" id="contact"><h2>Contact</h2><p>Questions, invoices, or custom sponsorships: email us. <a href="mailto:defensestack@agentmail.to">defensestack@agentmail.to</a></p></div>""",path="/get-featured/")
P['thanks/index.html']=page("Thanks","""<h1>Thanks!</h1><div class="card"><p>We'll set up your placement within 1 business day and email you to confirm details.</p><p>Questions? <a href="mailto:defensestack@agentmail.to">defensestack@agentmail.to</a></p></div><p><a href="/">Back to DefenseStack</a></p>""",path="/thanks/")
P['about/index.html']=page("About DefenseStack","""<h1>About DefenseStack</h1><p><b>DefenseStack shows what public defense offices actually pay for technology.</b></p>
<p>Public defenders are buying AI transcription, evidence review, legal research and case-management tools, often without knowing what a fair price is. Vendors know what every county pays; offices usually don't. DefenseStack closes that gap by publishing real contract prices from public records, alongside a directory of the tools themselves.</p>
<h2>What we publish</h2><ul><li><b><a href="/county-prices/">County prices.</a></b> Contract amounts, terms and seat counts for public defender technology, taken from county board agendas, resolutions and contract packets.</li><li><b><a href="/tools/">The tool directory.</a></b> AI and legal-tech tools used in criminal defense, organized by what they do.</li><li><b><a href="/calculator/">The calculator.</a></b> Enter your office size and see what comparable counties paid.</li><li><b><a href="/#newsletter">The weekly newsletter.</a></b> New contracts, price changes and new tools, once a week, free.</li></ul>
<h2>How we verify</h2><ul><li>Every price entry links to the public record it comes from.</li><li>An entry is marked <b>Verified</b> only after we have read the primary record (for example, the board resolution or agenda item) ourselves.</li><li>Anything we could not confirm against a primary record is labeled <b>Unverified</b>.</li><li>When a figure is ambiguous (for example, one contract amount that covers several agencies), we say so in a caveat next to the number rather than guessing.</li><li>Vendor list prices are marked as vendor-published and are not treated as contract prices.</li></ul>
<h2>How paid placement works</h2><p>Basic listings are free. Vendors can buy labeled Featured or Spotlight placement or newsletter sponsorship. Paid placement is always labeled "Featured" or "Sponsored." No vendor can pay to influence our rankings, prices, sources or notes.</p>
<p>If you think an entry is wrong, <a href="mailto:defensestack@agentmail.to">tell us</a> and we will check the record and correct it.</p>
<h2>Submit a contract</h2><p>Know of a public defender technology contract we haven't listed? Send us the county, the vendor, and a link to the public record (agenda item, resolution, or contract). Public records requests and budget documents are welcome too. We will verify the record before anything is published.</p>
<h2>Who runs DefenseStack</h2><p>DefenseStack is published by <b>Jared X.</b></p>
<h2>Contact</h2><p>Corrections, contract submissions and questions: <a href="mailto:defensestack@agentmail.to"><b>defensestack@agentmail.to</b></a></p>""","What DefenseStack publishes, how we verify county contract prices, how paid placement works, and who runs the site.",path="/about/")
P['privacy/index.html']=page("Privacy policy","""<h1>Privacy policy</h1><p class="muted">Last updated October 20, 2026</p>
<p>This page explains, in plain language, what information DefenseStack (defensestackhq.com) handles and why. Short version: we collect only what you give us, we use it to run the site and the newsletter, and we don't sell it.</p>
<h2>Browsing the site</h2><p>You can read DefenseStack without an account. We use Google Analytics to measure visits, such as which pages are read and roughly where visitors come from. Google Analytics sets cookies to do this; see <a href="https://policies.google.com/technologies/partner-sites" rel="noopener" target="_blank">how Google uses this data</a>. We don't use advertising trackers. Affiliate links (see below) may lead to vendor sites that set their own cookies. The site is hosted on Cloudflare, which processes basic technical data (such as IP address, browser type and the pages requested) to deliver pages and protect the site from abuse. See <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener" target="_blank">Cloudflare's privacy policy</a>.</p>
<h2>Newsletter</h2><p>If you sign up for the weekly newsletter, your email address goes to our newsletter provider, beehiiv, through a form embedded on our pages. We use it only to send the newsletter. beehiiv may record opens and clicks and may set cookies through its form. Every issue has an unsubscribe link, and you can unsubscribe anytime. See <a href="https://www.beehiiv.com/privacy" rel="noopener" target="_blank">beehiiv's privacy policy</a>.</p>
<h2>Payments</h2><p>Vendors who buy a listing or sponsorship pay through Stripe-hosted checkout pages. Stripe collects and processes card and billing details; we never see or store your full card number. We receive what we need to deliver the placement and keep records, such as your name, email, the tool name you enter, and what you bought. See <a href="https://stripe.com/privacy" rel="noopener" target="_blank">Stripe's privacy policy</a>.</p>
<h2>Email</h2><p>If you email us at <a href="mailto:defensestack@agentmail.to">defensestack@agentmail.to</a> (for questions, invoices, corrections or contract submissions), we keep your message and address to reply and to follow up on your request.</p>
<h2>How we use and share information</h2><p>We use information only to run the site, send the newsletter, deliver paid placements, answer messages and meet legal or tax obligations. We don't sell or rent personal information. We share it only with the service providers named above, or when the law requires it.</p>
<h2>Your choices</h2><p>You can unsubscribe from the newsletter anytime, and you can email us to ask what we hold about you or to have it corrected or deleted, subject to records we must keep (for example, for taxes).</p>
<h2 id="affiliate-links">Affiliate links</h2><p>Some tool links are affiliate links, and each one is labeled. When you click one, you leave DefenseStack and go to the vendor's site. The vendor or its affiliate program may set a cookie or use a referral code to credit us for the referral. That tracking happens on the vendor's site under its own privacy policy, not ours. DefenseStack doesn't receive your name, payment details or anything else you enter on the vendor's site. We may see referral totals and the commissions earned. Commissions never change our listings, rankings, prices or notes.</p><h2>Public records</h2><p>Contract prices on this site come from public government records. They describe agencies and vendors, not individual visitors.</p>
<h2>Changes</h2><p>If this policy changes, we will update this page and the date above.</p>
<h2>Contact</h2><p>Questions about privacy: <a href="mailto:defensestack@agentmail.to">defensestack@agentmail.to</a></p>""","How DefenseStack handles information: Cloudflare hosting, beehiiv newsletter signup, Stripe checkout. No ad trackers, and we don't sell data.",path="/privacy/")

# calculator: one entry per tracker contract (CX); annual None = shown but excluded from yearly/per-seat comparisons
CD=[dict(county=d['county'],tool=d['tool'],amount=d['amount'],term=d['term'],src=d['src'],url=d['url'],ver=d['ver'],annual=d['annual'],seats=d['seats'],note=d['note'],caveat=d['caveat'],cat=d['cat']) for d in CX]
assert len(CD)==len(CX)
ccats=CCATS; ctools=sorted({d['tool'] for d in CD})
NCMP=sum(1 for d in CD if d['annual'] is not None)
ccats=sorted({d['cat'] or 'Other' for d in CD}); ctools=sorted({d['tool'] for d in CD})
P['calculator/index.html']=page("What should my office pay?",f"""<h1>What should my office pay?</h1><p><span class="tag">Made by DefenseStack</span> Free. No vendor pays to influence these results. Every figure comes from a public contract and links to its source.</p>
<div class="warn"><b>Honest limits:</b> we now have {len(CD)} public contracts covering {len(ctools)} tools across {len(ccats)} categories ({'; '.join(f"{c}: {sum(1 for d in CD if d['cat']==c)}" for c in ccats)}). Only {NCMP} state a one-year, per-year or monthly figure we can compare; the rest are multi-year totals, contract increases, per-user rates or have caveats, so they are listed but left out of the yearly range and per-seat figures. Office size is stated in only {sum(1 for d in CD if d['seats'])} comparable contracts, and most tools have just one to three data points. Many dates and seat counts are not stated in the records. {sum(1 for d in CD if not d['ver'])} of the {len(CD)} are not verified against a primary county record and are flagged. We don't yet have county population or caseload data, so "closest match" is by office size where known. Treat this as a starting point for negotiation, not a quote.</div>
<div class="card filters"><label>Category <select id="cc"><option value="">All</option>{''.join(f'<option>{E(c)}</option>' for c in ccats)}</select></label> <label>Tool <select id="ct"><option value="">All</option>{''.join(f'<option>{E(t)}</option>' for t in ctools)}</select></label> <label>Attorneys / users in your office <input id="cs" type="number" min="1" inputmode="numeric" placeholder="e.g. 25" style="width:7rem"></label> <label><input type="checkbox" id="cv"> Verified only</label></div>
<div id="cr"></div>{NLCTA}
<p class="muted">Don't see your tool, or know of a public contract? Counties and defender offices: <a href="mailto:defensestack@agentmail.to">send it to us</a> with a link to the record and we'll add it.</p>

<script>const D={json.dumps(CD)};
const $=i=>document.getElementById(i),f=n=>'$'+Math.round(n).toLocaleString('en-US'),e=s=>String(s).replace(/[&<>"]/g,c=>({{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}})[c]);
function src(d){{return '<a href="'+e(d.url)+'" target="_blank" rel="nofollow noopener">'+e(d.src)+'</a>'+(d.ver?' <b>Verified</b>':' <span class=warnt>Not primary-verified</span>')}}
function run(){{const c=$('cc').value,t=$('ct').value,s=+$('cs').value||0,v=$('cv').checked;
let r=D.filter(d=>(!c||d.cat===c)&&(!t||d.tool===t)&&(!v||d.ver));
if(!r.length){{$('cr').innerHTML='<div class="card"><p>No public contracts match yet. Know of one? <a href="mailto:defensestack@agentmail.to">Send it in</a>.</p></div>';return}}
const rc=r.filter(d=>d.annual!==null),a=rc.map(d=>d.annual).sort((x,y)=>x-y),mid=a.length%2?a[(a.length-1)/2]:(a[a.length/2-1]+a[a.length/2])/2;
const ps=rc.filter(d=>d.seats).map(d=>({{d,p:d.annual/d.seats}}));
let h='<div class="card"><h2>What comparable counties paid</h2>'+(a.length?'<p><b>Annual range:</b> '+f(a[0])+' to '+f(a[a.length-1])+' across '+a.length+' comparable contract'+(a.length>1?'s':'')+' (median '+f(mid)+'). Some are not-to-exceed caps or year-1 figures, not final spend.</p>':'<p class="muted">None of these contracts state a comparable one-year figure, so no annual range is shown.</p>')+(r.length>a.length?'<p class="muted">'+(r.length-a.length)+' more matching contract'+(r.length-a.length>1?'s are':' is')+' listed below but left out of the range (multi-year totals, increases, per-user rates or caveats).</p>':'');
if(ps.length){{h+='<p><b>Per-seat figures (where office size is stated):</b></p><ul>'+ps.map(x=>'<li>'+f(x.p)+' per attorney/user per year: '+e(x.d.county)+' ('+x.d.seats+' seats, '+f(x.d.annual)+'). Source: '+src(x.d)+'</li>').join('')+'</ul>';
if(s){{const lo=Math.min(...ps.map(x=>x.p)),hi=Math.max(...ps.map(x=>x.p));h+='<p><b>For '+s+' attorney'+(s>1?'s':'')+':</b> applying those per-seat rates gives roughly '+f(lo*s)+(hi!==lo?' to '+f(hi*s):'')+' a year. This is a simple extrapolation from only '+ps.length+' data point'+(ps.length>1?'s':'')+'; vendors often price site-wide, so your real quote may differ.</p>'}}}}
else h+='<p class="muted">None of these contracts state office size, so no per-seat figure is available.</p>';
h+='</div>';let rows=r.slice();
if(s)rows.sort((x,y)=>(x.annual===null)-(y.annual===null)||(x.seats?Math.abs(Math.log(x.seats/s)):99)-(y.seats?Math.abs(Math.log(y.seats/s)):99)||x.annual-y.annual);else rows.sort((x,y)=>(x.annual===null)-(y.annual===null)||x.annual-y.annual);
h+='<h2>'+(s?'Closest matches first':'All matching contracts')+'</h2><div class="tw"><table><tr><th>County</th><th>Tool / category</th><th>Per year</th><th>Office size</th><th>Contract amount / term</th><th>Source</th></tr>'+rows.map(d=>'<tr><td>'+e(d.county)+'</td><td>'+e(d.tool)+'<br><span class=muted>'+e(d.cat)+'</span></td><td>'+(d.annual!==null?f(d.annual):'<span class=muted>Not compared</span>')+'<br><span class=muted>'+e(d.note)+'</span>'+(d.caveat?'<br><span class=warnt>Caveat: '+e(d.caveat)+'</span>':'')+'</td><td>'+(d.seats?d.seats+' seats':'<span class=muted>Not stated</span>')+'</td><td>'+e(d.amount)+'<br><span class=muted>'+e(d.term)+'</span></td><td>'+src(d)+'</td></tr>').join('')+'</table></div>';
$('cr').innerHTML=h}}
['cc','ct','cs','cv'].forEach(i=>$(i).addEventListener('input',run));run();</script>""","Free calculator: what public defender offices pay for AI tools, from public county contracts.",path="/calculator/")

P['free-and-grant-funded-tools/index.html']=page("Free and grant-funded AI tools for public defender offices","""<h1>Free and grant-funded AI tools for public defender offices</h1>
<p>Some vendors listed on DefenseStack offer free access or grants to public defender offices. Each entry below links to the vendor's own page, where we read the terms. Checked Oct 30, 2026.</p>
<div class="card"><h2><a href="/tools/longeye/">Longeye</a></h2><span class="tag">Body-cam/jail-call evidence review</span><p><b>Public Defense Grant:</b> approved offices receive a $50,000 grant that covers a full year of the full Longeye platform, with no obligation. Longeye says it is open to public defender offices and legal-defense nonprofits, among others.</p><p class="muted">Source: <a href="https://www.longeye.com/public-defense-grant" rel="nofollow noopener" target="_blank">longeye.com/public-defense-grant</a> (vendor page). Eligibility and approval are decided by Longeye.</p></div>
<div class="card"><h2><a href="/tools/framecounsel/">FrameCounsel</a></h2><span class="tag">Public defender AI</span><p><b>Public Defender Pilot Program:</b> qualified PD offices get 6 months of full access free, then $49 per seat per month. Offices with 8 or more seats are told to contact FrameCounsel about volume pricing.</p><p class="muted">Source: <a href="https://framecounsel.com/pricing" rel="nofollow noopener" target="_blank">framecounsel.com/pricing</a> (vendor page).</p></div>
<p class="warn">Terms can change. Confirm eligibility and terms with the vendor before applying. No vendor paid to appear on this page. Nothing here is legal advice; check your ethics obligations, protective orders and vendor terms before using any tool with client data.</p>
<p>Know of another free program or grant for a listed tool? <a href="mailto:defensestack@agentmail.to">Send it to us</a> with a link to the source. See also <a href="/county-prices/">what counties actually pay</a> and the <a href="/calculator/">calculator</a>.</p>"""+NLCTA,"Free and grant-funded AI tools for public defender offices: Longeye's $50,000 Public Defense Grant and FrameCounsel's 6-month free PD pilot, with sources.",path="/free-and-grant-funded-tools/")
P['style.css']=CSS
P['404.html']=page("Not found","<h1>Page not found</h1><p><a href='/'>Home</a></p>",path="/404.html")

# ---- technical SEO (invisible): canonical, JSON-LD, sitemap, robots ----
SITE="https://defensestackhq.com"
def _route(k): return '/'+k[:-10] if k.endswith('index.html') else '/'+k
def _meta(h,pat):
    m=re.search(pat,h); return html.unescape(m.group(1)) if m else ""
ORG={"@context":"https://schema.org","@type":"Organization","@id":SITE+"/#org","name":"DefenseStack","url":SITE+"/","logo":SITE+"/og-image.png","email":"defensestack@agentmail.to"}
TBY={slug(t['name']):t for t in tools}
SEC={"tools":("Tools","/tools/"),"categories":("Categories","/categories/")}
def _ld(o): return '<script type="application/ld+json">'+json.dumps(o,ensure_ascii=False).replace('</','<\\/')+'</script>'
for k in list(P):
    if not k.endswith('.html'): continue
    h=P[k]; r=_route(k); url=SITE+r
    name=_meta(h,r'<title>(.*?) \| DefenseStack</title>'); desc=_meta(h,r'<meta name="description" content="([^"]*)"')
    lds=[ORG]
    if r=="/": lds.append({"@context":"https://schema.org","@type":"WebSite","name":"DefenseStack","url":SITE+"/","publisher":{"@id":SITE+"/#org"}})
    if r=="/county-prices/": lds.append({"@context":"https://schema.org","@type":"Dataset","name":name,"description":desc,"url":url,"creator":{"@id":SITE+"/#org"},"isAccessibleForFree":True,"distribution":{"@type":"DataDownload","encodingFormat":"text/html","contentUrl":url}})
    if r=="/calculator/": lds.append({"@context":"https://schema.org","@type":"WebApplication","name":name,"description":desc,"url":url,"applicationCategory":"BusinessApplication","operatingSystem":"Any (web browser)","isAccessibleForFree":True,"offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"creator":{"@id":SITE+"/#org"}})
    parts=r.strip('/').split('/')
    if r.startswith('/tools/') and len(parts)==2 and parts[1] in TBY:
        lds.append({"@context":"https://schema.org","@type":"SoftwareApplication","name":TBY[parts[1]]['name'],"applicationCategory":"BusinessApplication","url":url})
    if r not in ("/","/404.html"):
        crumbs=[("Home",SITE+"/")]
        if len(parts)==2 and parts[0] in SEC: crumbs.append((SEC[parts[0]][0],SITE+SEC[parts[0]][1]))
        crumbs.append((name,url))
        lds.append({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":u} for i,(n,u) in enumerate(crumbs)]})
    inj=('' if r=="/404.html" else f'<link rel="canonical" href="{E(url)}">')+''.join(_ld(o) for o in lds)
    P[k]=h.replace('<link rel="stylesheet" href="/style.css">',inj+'<link rel="stylesheet" href="/style.css">',1)
SM=sorted({_route(k) for k in P if k.endswith('index.html') and _route(k)!="/thanks/"},key=lambda x:(x!="/",x))
P['b7e4c2d9a1f34e6c8d5a0b3f9e2c7d41.txt']='b7e4c2d9a1f34e6c8d5a0b3f9e2c7d41'
P['sitemap.xml']='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{SITE}{u}</loc><lastmod>{"2026-10-30" if u in ("/county-prices/","/calculator/","/tools/","/free-and-grant-funded-tools/") else "2026-10-27"}</lastmod></url>\n' for u in SM)+'</urlset>\n'
P['robots.txt']=f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n"
for k,v in P.items():
    p=f'/workspace/defensestack/site/{k}';os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w').write(v)
# binary assets (PNG etc.) — copied into site/ and base64-embedded in the worker
OG_SRC='/workspace/brands/defensestack/og-image.png'
OG_DST='/workspace/defensestack/site/og-image.png'
shutil.copy2(OG_SRC, OG_DST)
og_b64=base64.b64encode(open(OG_SRC,'rb').read()).decode('ascii')
# worker
routes={}
for k,v in P.items():
    r='/'+k
    if r.endswith('index.html'): r=r[:-10]
    routes[r]=v
w="const P="+json.dumps(routes)+";\nconst RD="+json.dumps(REDIR)+";\nconst B="+json.dumps({"/og-image.png":og_b64})+""";
function b64ToU8(s){const bin=atob(s);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u}
export default{async fetch(req){let p=new URL(req.url).pathname;if(RD[p])return Response.redirect(new URL(RD[p],req.url),301);if(RD[p+'/'])return Response.redirect(new URL(RD[p+'/'],req.url),301);if(!p.endsWith('/')&&!p.includes('.')&&P[p+'/']!==undefined)return Response.redirect(new URL(p+'/',req.url),301);
if(B[p]!==undefined)return new Response(b64ToU8(B[p]),{status:200,headers:{'content-type':'image/png','cache-control':'public, max-age=86400'}});
let b=P[p],s=200;if(b===undefined){b=P['/404.html'];s=404}
const ct=p.endsWith('.css')?'text/css; charset=utf-8':p.endsWith('.xml')?'application/xml; charset=utf-8':p.endsWith('.txt')?'text/plain; charset=utf-8':'text/html; charset=utf-8';
return new Response(b,{status:s,headers:{'content-type':ct,'cache-control':'public, max-age=300'}})}}"""
open('/workspace/defensestack/worker.js','w').write(w)
code="async () => { const code = "+json.dumps(w)+r"""; const metadata={main_module:"worker.js",compatibility_date:"2026-10-01"}; const b=`--F${Date.now()}`; const body=[`--${b}`,'Content-Disposition: form-data; name="metadata"','Content-Type: application/json','',JSON.stringify(metadata),`--${b}`,'Content-Disposition: form-data; name="worker.js"; filename="worker.js"','Content-Type: application/javascript+module','',code,`--${b}--`].join("\r\n");
const up=await cloudflare.request({method:"PUT",path:`/accounts/${accountId}/workers/scripts/defensestack`,body,contentType:`multipart/form-data; boundary=${b}`,rawBody:true});
const en=await cloudflare.request({method:"POST",path:`/accounts/${accountId}/workers/scripts/defensestack/subdomain`,body:{enabled:true,previews_enabled:true}});
const sd=await cloudflare.request({method:"GET",path:`/accounts/${accountId}/workers/subdomain`});
return {up:{success:up.success,errors:up.errors},en:{success:en.success,errors:en.errors},sd:sd.result,sderr:sd.errors};}"""
open('/workspace/defensestack/deploy.js','w').write(code)
print(len(P),len(w))
