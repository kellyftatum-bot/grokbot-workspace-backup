import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.chart import LineChart, BarChart, Reference
from openpyxl.utils import get_column_letter as L

wb = openpyxl.Workbook()
H = Font(bold=True, color="FFFFFF"); HF = PatternFill("solid", fgColor="1F4E78")
INP = PatternFill("solid", fgColor="FFF2CC"); EST = PatternFill("solid", fgColor="FCE4D6")
thin = Side(style="thin", color="BFBFBF"); B = Border(left=thin, right=thin, top=thin, bottom=thin)
money = '"$"#,##0'; money2 = '"$"#,##0.00'; cpp = '"$"0.0000'

# ---------------- Assumptions ----------------
a = wb.active; a.title = "Assumptions"
a["A1"] = "Bonneville Equipment – Printer Cost Analysis: Key Assumptions"; a["A1"].font = Font(bold=True, size=14)
a["A2"] = "Yellow cells are inputs – change them and every sheet recalculates. Prepared Oct 7, 2026."
rows = [
 ("Current annual toner spend (Canon imageCLASS D1550)", 6200, money, "Provided by Kelly – current printer is a Canon imageCLASS D1550 (mono laser)"),
 ("Current used replacement D1550 (per year)", 425, money, "Provided: $400–$450/yr used replacement, midpoint used"),
 ("Current setup annual total", "=B4+B5", money, "Calculated"),
 ("Current D1550 toner cost/page", "=221.99/5000", cpp, "Canon Cartridge 120 (genuine) $221.99 at Office Depot/CDW ÷ 5,000 ISO pages = 4.44¢/page (toner + drum in one cartridge)."),
 ("Estimated annual pages", "=ROUND(B4/B7,-2)", '#,##0', "ESTIMATE derived from D1550 toner pricing: $6,200 ÷ 4.44¢ ≈ 139,600 pages/yr (≈11,600/month). If cheaper/compatible toner has been bought, the real page count is HIGHER."),
 ("Share of pages that are mono (B&W)", 1, '0%', "Current D1550 prints black & white only, so all current volume is mono (100%)."),
 ("Annual mono pages", "=ROUND(B8*B9,0)", '#,##0', "Calculated"),
 ("Annual color pages", "=B8-B10", '#,##0', "Calculated"),
 ("Units per BUY option (Sandy office)", 2, '0', "Kelly asked for TWO printers of each buy option in the Sandy office. Lease rows state their own unit count (1 or 2). See Options columns AD–AF for pages per unit vs. recommended monthly volume."),
 ("Analysis horizon (years)", 5, '0', "Lease options modeled on 60-month terms"),
]
for i, (lab, val, fmt, note) in enumerate(rows, start=4):
    a.cell(i, 1, lab); c = a.cell(i, 2, val); c.number_format = fmt; a.cell(i, 3, note)
    if not (isinstance(val, str) and val.startswith("=")): c.fill = INP
a["A15"] = "Other assumptions"; a["A15"].font = Font(bold=True)
others = [
 "Paper, staples, electricity and sales tax excluded for all options (roughly equal across options).",
 "Purchase prices are current retail list/sale prices captured Oct 2026; prices change – re-check before buying.",
 "Ink/toner cost per page uses genuine (OEM) supplies at manufacturer ISO page yields (5% coverage). Real-world yields vary; heavy graphics raise costs.",
 "Color page cost = black + cyan + magenta + yellow consumption per ISO page. Brother includes the DR431CL drum (30,000-page yield) in its per-page cost; HP 210 toner has an integrated drum.",
 "Purchased printers assumed to last 5 years with no replacement (Epson 2-yr / Canon 3-yr-or-80k-page warranty; extended warranties not included). Ink included in the box is conservatively ignored (not credited).",
 "Lease options include toner, parts, labor and service. Lease figures are dealer-advertised prices or industry typical ranges – treat as ESTIMATES until you get a written quote from a Utah dealer.",
 "Current setup = a used Canon imageCLASS D1550 (mono) in Sandy: $6,200/yr toner + ~$425/yr used replacement = $6,625/yr, $33,125 over 5 years. Volume (~139,600 mono pages/yr) is derived from D1550 genuine toner pricing; compatible toner would mean more pages. All options are costed for black & white pages only (no current color printing); the color printers add color ability.",
]
for j, t in enumerate(others, start=16): a.cell(j, 1, "• " + t)
a.column_dimensions["A"].width = 46; a.column_dimensions["B"].width = 14; a.column_dimensions["C"].width = 120

# ---------------- Options ----------------
o = wb.create_sheet("Options")
hdr = ["#", "Option", "Type", "Product page URL", "Price source URL", "Units",
       "Upfront price / unit", "Monthly lease (per unit)", "Monthly service base",
       "Black supply price", "Black yield (pages)", "Color supply price (each C/M/Y)", "Color yield (pages each)",
       "Drum/other price", "Drum yield (pages)", "Mono click (lease)", "Color click (lease)", "Mono pages included/mo",
       "Mono cost/page", "Color cost/page", "Annual ink/toner or clicks", "Annual lease + base / other fixed", "Upfront (year 1)",
       "Annual cost (yrs 2–5)", "Year-1 cost", "5-yr total", "5-yr savings vs current", "Price status", "Notes", "Monthly ink/toner or page charges", "Pages/mo this unit must print", "Recommended monthly volume (1 unit)", "Does ONE unit handle the volume?"]
for j, h in enumerate(hdr, 1):
    c = o.cell(1, j, h); c.font = H; c.fill = HF; c.alignment = Alignment(wrap_text=True, vertical="center"); c.border = B
opts = [
 dict(n="Canon MAXIFY GX7120 MegaTank", req="=Assumptions!$B$8/12", rv="Not published (max duty 45,000/mo)", handles="UNCERTAIN – Canon publishes only a 45,000-pg/mo max duty cycle, no recommended volume. 3-yr warranty ends at 80,000 pages (~15–16 months at 5,170/mo); 24 ipm inkjet. Likely workable but heavily used; a 2nd unit in Sandy (+$863.99) would split the load.", t="Purchase – supertank inkjet",
      url="https://www.staples.com/canon-maxify-gx7120-wireless-color-all-in-one-megatank-inkjet-printer-best-for-home-office-6880c002aa/product_24631047",
      src="https://www.staples.com/Canon-All-Eco-ID-qualified-MAXIFY-GX7120/cat_CL90000045405/005nz-4y1ll",
      units="=Assumptions!$B$12", up=863.99, bp=31.99, by=6000, cp=round((38.99+37.99+38.99)/3,4), cy=14000,
      status="Sourced (Staples retail)",
      notes="Staples $863.99; GI-26 ink at Staples: BK $31.99 (6,000 pg), C $38.99 / M $37.99 / Y $38.99 (14,000 pg each). Canon USA's store now lists the GX7120 as no longer available – buy from a retailer while stock lasts (other retailers list it lower). 3-yr/80,000-page limited warranty. Small maintenance-cartridge cost not included."),
 dict(n="Epson WorkForce ST-C8090 Supertank", req="=Assumptions!$B$8/12", rv="3,300", handles="NO – ~5,170/mo is ~157% of Epson's recommended 3,300/mo. Staying in spec needs a 2nd unit in Sandy (+$1,429).", t="Purchase – supertank inkjet",
      url="https://epson.com/For-Work/Printers/Inkjet/WorkForce-ST-C8090-Supertank-Color-MFP-up-to-13%22-x-19%22%2C-with-PCL-PS/p/C11CH71203",
      src="https://www.sundatasupply.com/product-detail/epson-c11ch71203-workforce-st-c8090/workforce-stc8090-25875",
      units="=Assumptions!$B$12", up=1429.00, bp=35.99, by=7500, cp=27.99, cy=6000,
      status="Sourced (reseller price; Epson MSRP $1,914)",
      notes="$1,429 at Sun Data Supply (MSRP $1,914). T542 ink on Epson.com: BK $35.99 (7,500 pg), color $27.99 (6,000 pg each). Recommended ≤3,300 pg/mo per unit; prints up to 13x19; PCL/PS; 2-yr warranty. Maintenance box not included."),
 dict(n="Brother MFC-L8905CDW color laser", req="=Assumptions!$B$8/12", rv="Up to 4,000", handles="NO – ~129% of Brother's recommended 4,000/mo. Staying in spec needs a 2nd unit in Sandy (+$769.99).", t="Purchase – color laser",
      url="https://www.brother-usa.com/p/laser-printers/MFCL8905CDW",
      src="https://www.brother-usa.com/p/ink-toner/TN436C",
      units="=Assumptions!$B$12", up=769.99, bp=108.29, by=6500, cp=227.99, cy=6500, dp=184.29, dy=30000,
      status="Sourced (Brother USA)",
      notes="Brother USA $769.99. Genuine TN436 toner: BK $108.29, C/M/Y $227.99 each (6,500 pg). DR431CL drum $184.29 (30,000 pg) included in cost/page. Compatible TN436 4-packs (~$55–$76) would cut toner cost sharply but may affect warranty. Belt/waste box not included."),
 dict(n="HP Color LaserJet Pro MFP 4301fdw", req="=Assumptions!$B$8/12", rv="750–4,000", handles="NO – ~129% of the top of HP's recommended range. Staying in spec needs a 2nd unit in Sandy (+$549.99).", t="Purchase – color laser",
      url="https://www.microcenter.com/product/664713/hp-color-laserjet-pro-mfp-4301fdw-wireless-printer",
      src="https://www.cdw.com/product/hp-210x-cyan-original-laserjet-toner-cartridge/7358837",
      units="=Assumptions!$B$12", up=549.99, bp=218.99, by=7500, cp=268.99, cy=5500,
      status="Sourced (Micro Center sale; list $699.99)",
      notes="Micro Center $549.99 (reg. $699.99). HP 210X toner: BK $218.99 at Staples (7,500 pg); C/M/Y ~$268.99 at CDW (5,500 pg each). PCMag measured 2.3¢ mono / 14.1¢ color. Recommended 750–4,000 pg/mo."),

 dict(n="Canon imageCLASS D1550 (MONO ONLY) + color kept on current printer", req="=Assumptions!$B$10/12", rv="2,000 (mono)", handles="NO – D1550 must print ~3,875 mono pg/mo = ~194% of recommended 2,000. Needs a 2nd D1550 (+$599.99). Color (~1,290/mo) stays on the current used printer. Cannot print color itself.", t="Purchase – mono laser (+ existing color)",
      url="https://www.officedepot.com/a/products/356498/Canon-imageCLASS-D1550-Wireless-Monochrome-Black/",
      src="https://www.officedepot.com/a/products/775690/Canon-120-Black-Toner-Cartridge-2617B001/",
      units="=Assumptions!$B$12", up=599.99, bp=221.99, by=5000,
      custom=dict(T="=Assumptions!$B$7", V="=Assumptions!$B$5", W="=G{r}*F{r}"),
      status="Sourced (Office Depot); color side = current-setup estimate",
      notes="MONOCHROME ONLY – cannot print color. Office Depot $599.99. Uses Canon Cartridge 120 (toner + drum in one cartridge, no separate drum): $221.99 at Office Depot/CDW (5,000 ISO pages) = 4.44¢/page; lower prices seen elsewhere (e.g., $178.99 at GM Supplies). 50,000 pg/mo max duty cycle; 2,000 pg/mo recommended – one unit is under-sized for ~3,875 mono pg/mo. Color pages (~15,500/yr) stay on the current color printer at the assumed 10¢/page, and the $425/yr used-printer replacement is kept (conservative). Canon USA store lists Cartridge 120 as no longer available direct – buy from retailers."),
 dict(n="Canon imageCLASS D1550 (mono) + Canon GX7120 for color", req="=Assumptions!$B$10/12", rv="2,000 (mono); GX7120 handles ~1,290 color/mo", handles="NO for the D1550 (~3,875 mono pg/mo vs 2,000 recommended; needs a 2nd D1550, +$599.99). The GX7120's color-only load (~1,290/mo) is fine. Two devices, not one.", t="Purchase – mono laser + supertank for color",
      url="https://www.officedepot.com/a/products/356498/Canon-imageCLASS-D1550-Wireless-Monochrome-Black/",
      src="https://www.staples.com/canon-maxify-gx7120-wireless-color-all-in-one-megatank-inkjet-printer-best-for-home-office-6880c002aa/product_24631047",
      units="=Assumptions!$B$12", up=599.99, bp=221.99, by=5000,
      custom=dict(T="=$T$2", V="=0", W="=G{r}*F{r}+$G$2"),
      status="Sourced (Office Depot + Staples)",
      notes="One D1550 ($599.99) prints all mono pages at 4.44¢/page; one Canon GX7120 ($863.99, Staples) prints the ~15,500 color pages/yr (~1,300/mo) at its 1.36¢ color cost/page (GI-26 ink). Shown for completeness – a single GX7120 alone is cheaper because it prints mono at 0.53¢ vs. 4.44¢."),
 dict(n="Ricoh IM C3010 – 60-mo lease + service", req="=Assumptions!$B$8/12", rv="10,000 (dealer spec)", handles="YES – one leased copier handles it (~52% of recommended volume); service & toner included.", t="Lease – A3 color copier/MFP",
      url="https://www.ricoh-usa.com/en/products/pd/equipment/printers-and-copiers/multifunction-printers-copiers/im-c3010-color-laser-multifunction-printer",
      src="https://officeequipmentflorida.com/copiers/ricoh/ricoh-im-c3010/",
      units=1, up=0, lease=149, base=0, mc=0.012, cc=0.08, incl=0,
      status="ESTIMATE – dealer-advertised lease + typical click rates",
      notes="JR Copier advertises lease from $149/mo over 60 months (another listing: from $119/mo). Service is quoted separately – modeled at industry-typical 2026 click rates of 1.2¢ mono / 8¢ color (1-800 Office Solutions: $0.01–$0.015 mono, $0.06–$0.12 color). Rated 10,000 pg/mo recommended."),
 dict(n="Typical mid-range color MFP lease (Utah dealer quote)", req="=Assumptions!$B$8/12", rv="Dealer sizes machine to volume (35–50 ppm class)", handles="YES – the dealer quotes a machine sized for ~5,200 pg/mo.", t="Lease – A3 color copier/MFP",
      url="https://1800officesolutions.com/copier-lease-vs-purchase/",
      src="https://1800officesolutions.com/copier-lease-rates/",
      units=1, up=0, lease=275, base=0, mc=0.012, cc=0.08, incl=0,
      status="ESTIMATE – industry typical quote",
      notes="Industry worked example: $275/mo on 60-mo term + ~1.2¢ mono / ~8¢ color clicks (typical 60-mo mid-range color MFP range $150–$360/mo). Applies to Canon/Ricoh/Sharp/Konica/Xerox (e.g., Xerox VersaLink C415 – Xerox and dealers quote leases on request)."),
 dict(n="Canon imageRUNNER ADVANCE DX C3930i – 60-mo lease + service", req="=Assumptions!$B$8/12", rv="2,000–5,000 (one dealer) / 5,000–30,000 (another); max 80,000", handles="YES, with a caveat – at/just above one dealer's 2,000–5,000 range but well under the 80,000 max; service contract covers wear. Ask the dealer about the faster C3935i if concerned.", t="Lease – A3 color copier/MFP",
      url="https://copyprintscansolutions.com/products/multi-function-copiers/imagerunner-c3930i/",
      src="https://copyprintscansolutions.com/products/multi-function-copiers/imagerunner-c3930i/",
      units=1, up=0, lease=285, base=20, mc=0.01, cc=0.08, incl=2000,
      status="Sourced dealer list (Miami dealer) – Utah quote will differ",
      notes="Dealer list: $285/mo (60-mo FMV; $369 48-mo, $425 36-mo), with finisher, extra cassette & fax. Service: $20/mo base incl. 2,000 B&W pages, $0.01 B&W overage, $0.08 color; includes toner, parts, labor, 4-hr response. Other dealers advertise the C3930i from $105/mo."),
]
opts = [d for d in opts if "D1550" not in d["n"]]
VOL = {
 "Canon MAXIFY GX7120 MegaTank": ("Not published (max duty 45,000/mo)", "UNCERTAIN – each of 2 units prints ~5,820/mo; Canon publishes only a 45,000/mo max, no recommended volume. 3-yr warranty ends at 80,000 pages per unit (~14 months at this volume)."),
 "Epson WorkForce ST-C8090 Supertank": ("3,300", "NO – each of 2 units would print ~5,820/mo, ~176% of Epson's recommended 3,300/mo (4 units needed to stay in spec)."),
 "Brother MFC-L8905CDW color laser": ("Up to 4,000", "NO – each of 2 units would print ~5,820/mo, ~145% of Brother's recommended 4,000/mo (3 units needed)."),
 "HP Color LaserJet Pro MFP 4301fdw": ("750–4,000", "NO – each of 2 units would print ~5,820/mo, ~145% of the top of HP's range (3 units needed)."),
}
for d in opts:
    if d["n"] in VOL:
        d["rv"], d["handles"] = VOL[d["n"]]; d["req"] = "=Assumptions!$B$8/12/Assumptions!$B$12"; d["n"] += " ×2"
newo = []
for d in opts:
    if d["n"].startswith("Ricoh"):
        d1 = dict(d, n="Ricoh IM C3010 lease ×1", req="=Assumptions!$B$8/12", rv="10,000 (dealer spec)", handles="NO – ~11,600/mo is ~116% of the 10,000/mo recommended volume (within 80,000+ max duty). Workable short-term but over spec – see ×2 row.")
        d2 = dict(d, n="Ricoh IM C3010 lease ×2", units=2, req="=Assumptions!$B$8/12/2", rv="10,000 each (dealer spec)", handles="YES – two copiers at ~5,800/mo each (~58% of recommended).",
                  notes=d["notes"] + " ×2: two leases at $149/mo each; click charges unchanged (driven by pages).")
        newo += [d1, d2]
    elif d["n"].startswith("Typical"):
        newo.append(dict(d, n="Typical mid-range copier lease ×1 (Utah dealer quote)", handles="YES – dealer quotes one machine sized for ~11,600/mo (quote may be higher than the $275/mo example, which was for ~8,000 pages/mo)."))
    elif d["n"].startswith("Canon imageRUNNER"):
        d1 = dict(d, n="Canon imageRUNNER ADV DX C3930i lease ×1", req="=Assumptions!$B$8/12", handles="UNCERTAIN – ~11,600/mo: above one dealer's 2,000–5,000 range, within another's 5,000–30,000 and the 80,000 max. Confirm with the dealer.")
        d2 = dict(d, n="Canon imageRUNNER ADV DX C3930i lease ×2", units=2, req="=Assumptions!$B$8/12/2", handles="YES – two copiers at ~5,800/mo each (within 5,000–30,000; 80,000 max).",
                  notes=d["notes"] + " ×2: two leases ($285 + $20 base each); each includes 2,000 B&W pages/mo.")
        newo += [d1, d2]
    else:
        newo.append(d)
opts = newo
first = 2
for i, d in enumerate(opts):
    r = first + i
    vals = [i+1, d["n"], d["t"], d["url"], d["src"], d["units"], d.get("up", 0), d.get("lease", 0), d.get("base", 0),
            d.get("bp"), d.get("by"), d.get("cp"), d.get("cy"), d.get("dp"), d.get("dy"), d.get("mc"), d.get("cc"), d.get("incl")]
    for j, v in enumerate(vals, 1):
        c = o.cell(r, j, v); c.border = B
    lease = "lease" in d
    if lease:
        o.cell(r, 19, f"=P{r}"); o.cell(r, 20, f"=Q{r}")
        o.cell(r, 21, f"=MAX(0,Assumptions!$B$10-R{r}*12*F{r})*P{r}+Assumptions!$B$11*Q{r}")
        o.cell(r, 22, f"=(H{r}+I{r})*12*F{r}")
    elif "custom" in d:
        cu = d["custom"]
        o.cell(r, 19, f"=J{r}/K{r}")
        o.cell(r, 20, cu["T"])
        o.cell(r, 21, f"=Assumptions!$B$10*S{r}+Assumptions!$B$11*T{r}")
        o.cell(r, 22, cu["V"])
    else:
        drum = f"+IF(N(O{r})>0,N{r}/O{r},0)"
        o.cell(r, 19, f"=J{r}/K{r}{drum}")
        o.cell(r, 20, f"=J{r}/K{r}+3*L{r}/M{r}{drum}")
        o.cell(r, 21, f"=Assumptions!$B$10*S{r}+Assumptions!$B$11*T{r}")
        o.cell(r, 22, 0)
    o.cell(r, 23, d["custom"]["W"].format(r=r) if "custom" in d else f"=G{r}*F{r}")
    o.cell(r, 24, f"=U{r}+V{r}")
    o.cell(r, 25, f"=W{r}+X{r}")
    o.cell(r, 26, f"=W{r}+X{r}*Assumptions!$B$13")
    o.cell(r, 27, f"=Assumptions!$B$6*Assumptions!$B$13-Z{r}")
    o.cell(r, 28, d["status"]); o.cell(r, 29, d["notes"])
    for j in range(19, 30): o.cell(r, j).border = B
    for j in (7, 8, 9, 10, 12, 14): o.cell(r, j).number_format = money2
    for j in (16, 17, 19, 20): o.cell(r, j).number_format = cpp
    for j in (11, 13, 15, 18): o.cell(r, j).number_format = '#,##0'
    for j in range(21, 28): o.cell(r, j).number_format = money
    for j in (4, 5):
        o.cell(r, j).hyperlink = o.cell(r, j).value; o.cell(r, j).font = Font(color="0563C1", underline="single")
    o.cell(r, 30, f"=U{r}/12").number_format = money
    o.cell(r, 31, d["req"]).number_format = '#,##0'
    o.cell(r, 32, d["rv"]); o.cell(r, 33, d["handles"])
    o.cell(r, 33).fill = PatternFill("solid", fgColor=("C6EFCE" if d["handles"].startswith("YES") else ("FFEB9C" if d["handles"].startswith("UNCERTAIN") else "FFC7CE")))
    for j in range(30, 34): o.cell(r, j).border = B
    if "ESTIMATE" in d["status"]:
        o.cell(r, 28).fill = EST
    for j in range(1, 34): o.cell(r, j).alignment = Alignment(wrap_text=True, vertical="top")
# current setup row
r = first + len(opts)
o.cell(r, 1, "—"); o.cell(r, 2, "Current setup: used Canon imageCLASS D1550 (mono) + Cartridge 120 toner"); o.cell(r, 3, "Baseline")
o.cell(r, 7, "=Assumptions!B5"); o.cell(r, 21, "=Assumptions!B4"); o.cell(r, 22, 0); o.cell(r, 23, 0)
o.cell(r, 19, "=Assumptions!B7"); o.cell(r, 20, "=Assumptions!B7")
o.cell(r, 24, "=Assumptions!B6"); o.cell(r, 25, "=Assumptions!B6"); o.cell(r, 26, "=Assumptions!B6*Assumptions!B13"); o.cell(r, 27, 0)
o.cell(r, 30, "=Assumptions!B4/12").number_format = money; o.cell(r, 31, "=Assumptions!B8/12").number_format = "#,##0"; o.cell(r, 28, "Provided by Kelly"); o.cell(r, 29, "$6,200/yr genuine Cartridge 120 toner + ~$425/yr used replacement D1550. 4.44¢/page; all black & white.")
for j in range(1, 30):
    o.cell(r, j).border = B; o.cell(r, j).font = Font(bold=True); o.cell(r, j).alignment = Alignment(wrap_text=True, vertical="top")
for j in (7,): o.cell(r, j).number_format = money2
for j in (19, 20): o.cell(r, j).number_format = cpp
for j in range(21, 28): o.cell(r, j).number_format = money
widths = [4, 34, 22, 40, 40, 6, 11, 11, 10, 10, 10, 11, 10, 10, 10, 9, 9, 10, 10, 10, 12, 12, 11, 12, 11, 12, 13, 26, 80, 12, 11, 24, 60]
for j, w in enumerate(widths, 1): o.column_dimensions[L(j)].width = w
o.freeze_panes = "C2"
CUR = r
o.cell(r+2, 2, "Legend: orange 'Price status' = estimate / typical quote (get a written Utah dealer quote). Per-page costs use genuine supplies at ISO yields.").font = Font(italic=True)

# ---------------- 5-Year Analysis ----------------
f = wb.create_sheet("5-Year Analysis")
f["A1"] = "5-Year Cumulative Cost vs. Current Setup"; f["A1"].font = Font(bold=True, size=14)
f["A3"] = "SANDY OFFICE – current printer is a used Canon imageCLASS D1550 (mono). Buy options = TWO units each; lease rows show ×1 or ×2. Volume ~139,600 B&W pages/yr (~11,600/mo), derived from D1550 toner pricing (estimate)."; f["A3"].font = Font(bold=True, color="C00000")
f["A2"] = "Cumulative cost at end of each year (upfront purchase in year 1 + annual supplies/lease). Pulled live from Options & Assumptions."
heads = ["Option", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5", "5-yr savings vs current", "Savings %", "Break-even vs current"]
for j, h in enumerate(heads, 1):
    c = f.cell(4, j, h); c.font = H; c.fill = HF; c.border = B; c.alignment = Alignment(wrap_text=True)
order = [CUR] + list(range(first, first + len(opts)))
for k, src in enumerate(order):
    rr = 5 + k
    f.cell(rr, 1, f"=Options!B{src}")
    for y in range(1, 6):
        f.cell(rr, 1 + y, f"=Options!W{src}+Options!X{src}*{y}").number_format = money
    f.cell(rr, 7, f"=$F$5-F{rr}").number_format = money
    f.cell(rr, 8, f"=IF($F$5=0,0,G{rr}/$F$5)").number_format = '0%'
    if src == CUR:
        f.cell(rr, 9, "—")
    else:
        f.cell(rr, 9, f'=IF(Options!X{src}>=Assumptions!$B$6,"Never",IF(Options!W{src}<=0,"Immediate",ROUND(Options!W{src}/(Assumptions!$B$6-Options!X{src})*12,1)&" months"))')
    for j in range(1, 10): f.cell(rr, j).border = B
    if src == CUR:
        for j in range(1, 10): f.cell(rr, j).font = Font(bold=True)
last = 5 + len(order) - 1
f.column_dimensions["A"].width = 58
for c in "BCDEFGHI": f.column_dimensions[c].width = 14
f.column_dimensions["I"].width = 20
f.cell(last + 3, 1, "D1550 purchase options removed – the D1550 is the CURRENT printer (baseline row). If cheaper/compatible toner has been bought, real volume is higher than estimated.").font = Font(bold=True, color="C00000")
f.cell(last + 2, 1, "Lowest 5-yr cost: Canon GX7120 ×2 (volume per unit uncertain – no published recommended volume; 80,000-page warranty cap per unit). Leases clearly sized for ~11,600/mo: Ricoh IM C3010 ×2 or a dealer-sized single copier (quote needed).").font = Font(bold=True)

ch = LineChart(); ch.title = "Cumulative 5-Year Printing Cost by Option"; ch.y_axis.title = "Cumulative cost ($)"; ch.x_axis.title = "Year"
ch.height = 12; ch.width = 26
data = Reference(f, min_col=1, max_col=6, min_row=5, max_row=last)
ch.add_data(data, from_rows=True, titles_from_data=True)
ch.set_categories(Reference(f, min_col=2, max_col=6, min_row=4))
ch.y_axis.number_format = '"$"#,##0'; ch.y_axis.majorGridlines = None
ch.x_axis.delete = False; ch.y_axis.delete = False
f.add_chart(ch, f"A{last+5}")

bc = BarChart(); bc.type = "bar"; bc.title = "5-Year Savings vs. Current Setup"; bc.height = 10; bc.width = 26
bc.add_data(Reference(f, min_col=7, min_row=6, max_row=last), titles_from_data=False)
bc.set_categories(Reference(f, min_col=1, min_row=6, max_row=last)); bc.legend = None
bc.y_axis.number_format = '"$"#,##0'; bc.x_axis.delete = False; bc.y_axis.delete = False
f.add_chart(bc, f"A{last+31}")

# ---------------- Sources ----------------
s = wb.create_sheet("Sources")
s["A1"] = "Sources (accessed Oct 7, 2026)"; s["A1"].font = Font(bold=True, size=14)
srcs = [
 ("Brother MFC-L8905CDW – $769.99, TN436/TN437 yields", "https://www.brother-usa.com/p/laser-printers/MFCL8905CDW"),
 ("Brother TN436BK genuine – $108.29 (6,500 pg)", "https://www.brother-usa.com/p/ink-toner/TN436BK"),
 ("Brother TN436C genuine – $227.99 (6,500 pg)", "https://www.brother-usa.com/p/ink-toner/TN436C"),
 ("Brother DR431CL drum – $184.29 (30,000 pg)", "https://www.brother-usa.com/p/drum-units/DR431CL"),
 ("HP Color LaserJet Pro MFP 4301fdw – $549.99 (reg $699.99)", "https://www.microcenter.com/product/664713/hp-color-laserjet-pro-mfp-4301fdw-wireless-printer"),
 ("HP 210X yields (BK 7,500 / CMY 5,500)", "https://www.hp.com/bd-en/products/printers/product-details/product-specifications/2102013299"),
 ("HP 210X black – $218.99 (Staples)", "https://www.staples.com/hp-210x-black-high-yield-toner-cartridge-w2100x/product_24556285"),
 ("HP 210X cyan – ~$268.99 (CDW)", "https://www.cdw.com/product/hp-210x-cyan-original-laserjet-toner-cartridge/7358837"),
 ("PCMag review HP 4301fdw – 2.3¢ mono / 14.1¢ color; 750–4,000 pg/mo", "https://www.pcmag.com/reviews/hp-color-laserjet-pro-mfp-4301fdw"),
 ("Epson WorkForce ST-C8090 product page (MSRP)", "https://epson.com/For-Work/Printers/Inkjet/WorkForce-ST-C8090-Supertank-Color-MFP-up-to-13%22-x-19%22%2C-with-PCL-PS/p/C11CH71203"),
 ("Epson ST-C8090 – $1,429 at Sun Data Supply; T542 yields", "https://www.sundatasupply.com/product-detail/epson-c11ch71203-workforce-st-c8090/workforce-stc8090-25875"),
 ("Epson ST-C8090 spec sheet – 3,300 pg/mo recommended", "https://mediaserver.goepson.com/ImConvServlet/imconv/e637ef78bc1e28b112929b427dac68ebab1a6afb/original?assetDescr=WorkForce+ST-C8090+Printer+Specification+Sheet+CPD-60585R1+Final.pdf"),
 ("Epson T542 ink bottles – BK $35.99, color $27.99", "https://epson.com/i/T542"),
 ("Canon MAXIFY GX7120 – $863.99 at Staples; GI-26 prices", "https://www.staples.com/canon-maxify-gx7120-wireless-color-all-in-one-megatank-inkjet-printer-best-for-home-office-6880c002aa/product_24631047"),
 ("Canon GX7120 – Canon USA page (no longer available at Canon store)", "https://www.usa.canon.com/shop/p/megatank-gx7120"),
 ("Canon GI-26 black bottle (Canon USA)", "https://www.usa.canon.com/shop/p/gi-26-pigment-black-ink-bottle"),
 ("Canon imageRUNNER ADVANCE DX C3930i lease + service (dealer list)", "https://copyprintscansolutions.com/products/multi-function-copiers/imagerunner-c3930i/"),
 ("Canon C3930i from $105/mo (another dealer)", "https://americancopymachines.com/products/multifunction-color-printers/canon-imagerunner-advance-dx-c3930i-53297425"),
 ("Ricoh IM C3010 – lease from $149/mo (60 mo), $6,995 purchase", "https://officeequipmentflorida.com/copiers/ricoh/ricoh-im-c3010/"),
 ("Ricoh IM C3010 – lease from $119/mo (estimate)", "https://copierpartsandtoner.com/products/ricoh-im-c3010"),
 ("Copier lease vs purchase 2026 – $275/mo example, click rates", "https://1800officesolutions.com/copier-lease-vs-purchase/"),
 ("Copier lease rates 2026 – $150–$360/mo (60-mo mid-range color)", "https://1800officesolutions.com/copier-lease-rates/"),
 ("AOP – copier cost guide 2026 ($100–$250/mo; 1–2¢ mono, 6–10¢ color)", "https://www.aopinc.com/blog/how-much-does-a-copier-cost"),
 ("Canon imageCLASS D1550 – $599.99 at Office Depot; mono; 50,000 max / 2,000 recommended pg/mo", "https://www.officedepot.com/a/products/356498/Canon-imageCLASS-D1550-Wireless-Monochrome-Black/"),
 ("Canon imageCLASS D1550 specs – Cartridge 120 (5,000 pg), single cartridge system, 50,000 pg/mo duty cycle", "https://www.usa.canon.com/support/p/imageclass-d1550"),
 ("Canon Cartridge 120 (2617B001) – $221.99 at Office Depot, 5,000 pg, toner+drum in one", "https://www.officedepot.com/a/products/775690/Canon-120-Black-Toner-Cartridge-2617B001/"),
 ("Canon Cartridge 120 – $221.99 at CDW", "https://www.cdw.com/product/canon-cartridge-120-black-original-toner-cartridge/1725900"),
 ("Canon Cartridge 120 – $178.99 at GM Supplies (lower alternative price)", "https://www.gmsupplies.com/products/canon/imageclass-d-series/canon-imageclass-d1550/toner-cartridges"),
 ("Xerox VersaLink C415 – $1,399; toner prices (alt. reference)", "https://www.xerox.com/en-us/office/multifunction-printers/versalink-c415/price"),
]
for i, (t, u) in enumerate(srcs, start=3):
    s.cell(i, 1, t); c = s.cell(i, 2, u); c.hyperlink = u; c.font = Font(color="0563C1", underline="single")
s.column_dimensions["A"].width = 70; s.column_dimensions["B"].width = 110
# --- edits: drop 'handles volume' column, blank baseline savings, center number columns ---
o.delete_cols(33)
o.cell(CUR, 27).value = None
for rr in range(5, last + 1):
    if f.cell(rr, 1).value == f"=Options!B{CUR}":
        f.cell(rr, 7).value = None; f.cell(rr, 8).value = None; f.cell(rr, 9).value = None
for r_ in range(1, CUR + 1):
    for c_ in list(range(6, 28)) + [30, 31, 32]:
        cell = o.cell(r_, c_); cell.alignment = Alignment(horizontal="center", vertical="center" if r_ == 1 else "top", wrap_text=True)
for rr in range(4, last + 1):
    for c_ in range(2, 10):
        f.cell(rr, c_).alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
wb.calculation.fullCalcOnLoad = True
wb.save("/workspace/personal/printer-comparison.xlsx")
print("saved")
