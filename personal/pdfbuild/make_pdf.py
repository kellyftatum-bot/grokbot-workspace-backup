import openpyxl, matplotlib
matplotlib.use("Agg"); import matplotlib.pyplot as plt
from matplotlib.ticker import FuncFormatter
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch

wb = openpyxl.load_workbook('/tmp/recalc/printer-comparison.xlsx', data_only=True)
o = wb['Options']
rows = []
for r in range(2, 11):
    g = lambda c: o.cell(r, c).value
    rows.append(dict(name=g(2), type=g(3), url=g(4), units=g(6), up=g(23) or 0, lease=(g(8) or 0) + (g(9) or 0),
                     sup_m=g(30), fixed=g(22) or 0, annual=g(24), y5=g(26), sav=g(27), handles=g(33)))
cur = dict(annual=o.cell(11, 24).value, y5=o.cell(11, 26).value, ink_m=o.cell(11, 30).value)
assert round(cur['y5']) == 33125

short = {
 "Canon MAXIFY GX7120 MegaTank": ("Canon MAXIFY GX7120 MegaTank (buy)", "UNCERTAIN – no published recommended volume (45,000/mo max)"),
 "Epson WorkForce ST-C8090 Supertank": ("Epson WorkForce ST-C8090 Supertank (buy)", "NO – ~157% of recommended 3,300/mo"),
 "Brother MFC-L8905CDW color laser": ("Brother MFC-L8905CDW color laser (buy)", "NO – ~129% of recommended 4,000/mo"),
 "HP Color LaserJet Pro MFP 4301fdw": ("HP Color LaserJet Pro MFP 4301fdw (buy)", "NO – ~129% of 750–4,000/mo range"),
 "Canon imageCLASS D1550 (MONO ONLY) + color kept on current printer": ("Canon imageCLASS D1550 (B&amp;W only, buy) + color on current printer", "NO – D1550 ~194% of recommended 2,000/mo"),
 "Canon imageCLASS D1550 (mono) + Canon GX7120 for color": ("Canon imageCLASS D1550 (B&amp;W only) + GX7120 for color (buy both)", "NO for D1550 (~3,875 B&amp;W/mo vs 2,000); GX7120 OK for color"),
 "Ricoh IM C3010 – 60-mo lease + service": ("Ricoh IM C3010 – 60-mo lease + service (estimate)", "YES – ~52% of 10,000/mo"),
 "Typical mid-range color MFP lease (Utah dealer quote)": ("Typical mid-range color copier lease (estimate)", "YES – dealer sizes machine to volume"),
 "Canon imageRUNNER ADVANCE DX C3930i – 60-mo lease + service": ("Canon imageRUNNER ADV DX C3930i – 60-mo lease (dealer list)", "YES, mostly – top of one dealer's range; 80,000 max"),
}
m = lambda v: f"${v:,.0f}"
for d in rows:
    d['label'], d['vol'] = short[d['name']]
    d['total_m'] = d['annual'] / 12
    if d['up']:
        d['math'] = f"{m(d['up'])} + 5 × ${d['annual']:,.2f} = {m(d['y5'])}"
    else:
        d['math'] = f"{m(d['annual'])} × 5 = {m(d['y5'])}"
order = sorted(rows, key=lambda d: d['y5'])

# ---------- grayscale chart ----------
fig, ax = plt.subplots(figsize=(7.4, 5.4))
styles = ['-', '--', '-.', ':', (0, (5, 1)), (0, (3, 1, 1, 1, 1, 1)), '-', '--', '-.']
markers = ['o', 's', '^', 'D', 'v', 'P', 'X', '*', 'h']
grays = ['0.0', '0.25', '0.45', '0.0', '0.3', '0.5', '0.15', '0.35', '0.55']
yrs = [1, 2, 3, 4, 5]
lbl = {}
for i, d in enumerate(order):
    ys = [d['up'] + d['annual'] * y for y in yrs]
    ax.plot(yrs, ys, ls=styles[i], marker=markers[i], color=grays[i], lw=1.4, ms=5, label=f"{i+1}. {d['label'].replace('&amp;','&')}")
    lbl[i] = ys[-1]
ys = [cur['annual'] * y for y in yrs]
ax.plot(yrs, ys, color='black', lw=3, marker='o', ms=6, label="Current setup")
# end labels with manual de-overlap
ends = sorted([(v, f"#{i+1}  {m(v)}") for i, v in lbl.items()] + [(ys[-1], f"Current  {m(ys[-1])}")])
placed = []
for v, t in ends:
    y = v
    if placed and y - placed[-1] < 1300: y = placed[-1] + 1300
    placed.append(y)
    ax.annotate(t, xy=(5, v), xytext=(5.12, y), fontsize=7, va='center', arrowprops=dict(arrowstyle='-', lw=0.5, color='0.4'))
ax.set_xlim(0.8, 5.95); ax.set_xticks(yrs); ax.set_xticklabels([f"Year {y}" for y in yrs], fontsize=8)
ax.yaxis.set_major_formatter(FuncFormatter(lambda v, p: f"${v:,.0f}")); ax.tick_params(labelsize=8)
ax.set_ylabel("Cumulative cost", fontsize=9); ax.grid(color='0.85', lw=0.6)
ax.set_title("Cumulative 5-Year Cost – Sandy office, one unit per option", fontsize=10)
ax.legend(fontsize=6.6, loc='upper center', bbox_to_anchor=(0.45, -0.08), ncol=2, frameon=True, edgecolor='0.6')
for s in ['top', 'right']: ax.spines[s].set_visible(False)
plt.tight_layout(); plt.savefig('/workspace/personal/pdfbuild/chart_gray.png', dpi=220); plt.close()

# ---------- PDF ----------
ss = getSampleStyleSheet()
T = ParagraphStyle('t', parent=ss['Title'], fontSize=18, spaceAfter=2, textColor=colors.black)
H = ParagraphStyle('h', parent=ss['Heading2'], fontSize=12, spaceBefore=8, spaceAfter=4, textColor=colors.black)
N = ParagraphStyle('n', parent=ss['Normal'], fontSize=9, leading=11.5)
S = ParagraphStyle('s', parent=N, fontSize=7, leading=8.4)
SB = ParagraphStyle('sb', parent=S, fontName='Helvetica-Bold')
B = ParagraphStyle('b', parent=N, leftIndent=10, bulletIndent=0)
doc = SimpleDocTemplate('/workspace/personal/printer-comparison-sandy.pdf', pagesize=letter, leftMargin=0.5*inch, rightMargin=0.5*inch,
                        topMargin=0.5*inch, bottomMargin=0.55*inch, title='Sandy Office Printer Comparison', author='Kelly Ferguson')
def footer(c, d):
    c.saveState(); c.setFont('Helvetica', 7.5); c.setFillGray(0.3)
    c.drawString(0.5*inch, 0.32*inch, "Bonneville Equipment – Sandy Office Printer Comparison – Oct 7, 2026")
    c.drawRightString(8.0*inch, 0.32*inch, f"Page {d.page}"); c.restoreState()
st = []
st.append(Paragraph("Sandy Office Printer Comparison", T))
st.append(Paragraph("Bonneville Equipment &nbsp;|&nbsp; Prepared for Kelly Ferguson &nbsp;|&nbsp; October 7, 2026", ParagraphStyle('c', parent=N, alignment=1)))
st.append(Spacer(1, 6))
st.append(Paragraph("Recommendation", H))
g, ri = rows[0], rows[6]
for t in [
 f"<b>Lowest cost: Canon MAXIFY GX7120 MegaTank.</b> {m(g['up'])} one-time, about {m(g['sup_m'])}/month in ink. 5-year total <b>{m(g['y5'])}</b> vs. {m(cur['y5'])} for the current setup – about <b>{m(g['sav'])} saved</b>. Caveat: Canon publishes no recommended monthly volume for it (45,000-page max), and its warranty ends at 80,000 pages (~15–16 months at our volume). If one unit struggles, a second GX7120 in the office still totals only about $4,023 over 5 years.",
 f"<b>One machine sized for the volume: Ricoh IM C3010 lease (estimate).</b> About {m(ri['lease'])}/month lease + ~{m(ri['sup_m'])}/month page charges = ~{m(ri['total_m'])}/month, with toner, parts and service included. 5-year total <b>{m(ri['y5'])}</b>, saving about <b>{m(ri['sav'])}</b>. Lease and page rates are typical figures – get a written quote from a Utah dealer.",
 "The Canon imageCLASS D1550 prints <b>black &amp; white only</b> and needs a separate color printer; neither D1550 setup is recommended.",
]:
    st.append(Paragraph(t, B, bulletText='•'))

st.append(Paragraph("Cost breakdown – one unit per option (ranked by 5-year total)", H))
hdr = ["#", "Option", "Printer\none-time", "Lease\n/month", "Ink/toner\nor page\ncharges /mo", "Total\n/month*", "Per year*", "5-year total (math)", "5-yr savings\nvs current", "Does ONE unit handle\n~5,170 pages/mo?"]
data = [[Paragraph(h.replace("\n", "<br/>"), SB) for h in hdr]]
for i, d in enumerate(order, 1):
    data.append([str(i), Paragraph(d['label'], S), m(d['up']) if d['up'] else "–", m(d['lease']) if d['lease'] else "–",
                 m(d['sup_m']) + (" + $425/yr\nused printer" if 'current printer' in d['name'] else ""), m(d['total_m']), m(d['annual']),
                 Paragraph(d['math'], S), m(d['sav']), Paragraph(d['vol'], S)])
data.append(["", Paragraph("<b>Current setup</b> (used printer + cartridges)", S), "$425/yr", "–", m(cur['ink_m']), m(cur['annual']/12), m(cur['annual']),
             Paragraph(f"{m(cur['annual'])} × 5 = {m(cur['y5'])}", S), "–", Paragraph("Baseline (~62,000 pages/yr)", S)])
for row in data[1:]:
    for j in (4,):
        if isinstance(row[j], str): row[j] = Paragraph(row[j].replace("\n", "<br/>"), S)
cw = [0.2, 1.55, 0.55, 0.5, 0.65, 0.5, 0.55, 1.2, 0.65, 1.15]
tb = Table(data, colWidths=[w*inch for w in cw], repeatRows=1)
tb.setStyle(TableStyle([
 ('FONT', (0, 0), (-1, -1), 'Helvetica', 7), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
 ('ALIGN', (2, 1), (6, -1), 'RIGHT'), ('ALIGN', (8, 1), (8, -1), 'RIGHT'), ('ALIGN', (0, 0), (0, -1), 'CENTER'),
 ('LINEBELOW', (0, 0), (-1, 0), 1.2, colors.black), ('LINEABOVE', (0, 0), (-1, 0), 1.2, colors.black),
 ('BACKGROUND', (0, 0), (-1, 0), colors.Color(0.92, 0.92, 0.92)),
 ('LINEBELOW', (0, 1), (-1, -2), 0.4, colors.Color(0.6, 0.6, 0.6)),
 ('LINEABOVE', (0, -1), (-1, -1), 1.2, colors.black), ('LINEBELOW', (0, -1), (-1, -1), 1.2, colors.black),
 ('FONT', (0, -1), (-1, -1), 'Helvetica-Bold', 7),
 ('BOX', (0, 1), (-1, 1), 1.0, colors.black), ('FONT', (0, 1), (-1, 1), 'Helvetica-Bold', 7),
 ('TOPPADDING', (0, 0), (-1, -1), 2.5), ('BOTTOMPADDING', (0, 0), (-1, -1), 2.5), ('LEFTPADDING', (0, 0), (-1, -1), 3), ('RIGHTPADDING', (0, 0), (-1, -1), 3),
]))
st.append(tb)
st.append(Spacer(1, 3))
st.append(Paragraph("*Total per month and per year are ongoing costs (ink/toner or page charges + lease, plus the $425/yr used printer for the current setup and option #6). The one-time printer price is added once in year 1, as shown in the 5-year math. Current setup: $517/mo ink + $425/yr used printer = $6,625/yr. Row #1 boxed = lowest cost.", S))

st.append(KeepTogether([Paragraph("5-year cumulative cost", H),
 Image('/workspace/personal/pdfbuild/chart_gray.png', width=7.0*inch, height=5.11*inch),
 Paragraph("Numbers in the legend match the ranking in the table. Line styles and markers distinguish options; the thick solid line is the current setup.", S)]))

st.append(Paragraph("Key assumptions and caveats", H))
for t in [
 "<b>Page volume is an estimate:</b> ~62,000 pages/yr (~5,170/month), 75% black &amp; white, derived from the $6,200/yr ink spend at an assumed ~10¢ average per page. Checking the current printer's page counter would firm this up.",
 "<b>Current costs are for the Sandy office:</b> $6,200/yr ink + ~$425/yr used replacement printer = $6,625/yr; $33,125 over 5 years.",
 "<b>Lease prices are estimates:</b> Ricoh and typical-lease figures are dealer-advertised or industry-typical rates; the Canon C3930i is one Miami dealer's list price. All need a written quote from a Utah dealer.",
 "<b>Canon GX7120:</b> 3-year warranty ends at 80,000 pages (reached in ~15–16 months at this volume); no published recommended monthly volume; listed as no longer available at Canon's own US store – buy from a retailer (Staples price used).",
 "<b>Over-spec printers:</b> Epson, Brother, HP and D1550 run above their recommended monthly volume with one unit, which can shorten life and hurt print quality; a second unit in the office would fix that.",
 "<b>Excluded:</b> paper, sales tax, electricity, small maintenance parts and extended warranties. Ink/toner uses genuine supplies at manufacturer-rated (ISO) yields; no printer replacement assumed within 5 years. Prices checked Oct 2026 and can change.",
]:
    st.append(Paragraph(t, B, bulletText='•'))

st.append(Paragraph("Product links", H))
links = [
 ("Canon MAXIFY GX7120 (Staples)", rows[0]['url']),
 ("Epson WorkForce ST-C8090 (Epson)", rows[1]['url']),
 ("Brother MFC-L8905CDW (Brother)", rows[2]['url']),
 ("HP Color LaserJet Pro MFP 4301fdw (Micro Center)", rows[3]['url']),
 ("Canon imageCLASS D1550 (Office Depot)", rows[4]['url']),
 ("Ricoh IM C3010 lease pricing (JR Copier)", "https://officeequipmentflorida.com/copiers/ricoh/ricoh-im-c3010/"),
 ("Typical copier lease rates (1-800 Office Solutions)", rows[7]['url']),
 ("Canon imageRUNNER ADVANCE DX C3930i lease (Copy Print Scan Solutions)", rows[8]['url']),
]
for n_, u in links:
    st.append(Paragraph(f"<b>{n_}:</b> <link href='{u}'><font size=7>{u.replace('&','&amp;')}</font></link>", ParagraphStyle('l', parent=S, fontSize=7.5, leading=9.5, leftIndent=8)))
doc.build(st, onFirstPage=footer, onLaterPages=footer)
for d in order: print(d['label'], m(d['up']), m(d['lease']), m(d['sup_m']), m(d['total_m']), m(d['annual']), d['math'], m(d['sav']))
