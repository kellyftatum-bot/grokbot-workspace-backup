import openpyxl, matplotlib
matplotlib.use("Agg"); import matplotlib.pyplot as plt
from matplotlib.ticker import FuncFormatter
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image, PageBreak, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch

wb = openpyxl.load_workbook('/tmp/recalc/printer-comparison.xlsx', data_only=True)
o = wb['Options']
rows = []
r = 2
while o.cell(r, 2).value:
    g = lambda c: o.cell(r, c).value
    rows.append(dict(name=g(2), url=g(4), units=g(6) or 1, unitp=g(7) or 0, up=g(23) or 0, lease=((g(8) or 0) + (g(9) or 0)) * (g(6) or 1),
                     sup_m=g(30), annual=g(24), y5=g(26), sav=g(27), handles=g(33) or ''))
    r += 1
cur = [d for d in rows if d['name'].startswith('Current')][0]
opts = [d for d in rows if not d['name'].startswith('Current')]
assert round(cur['y5']) == 33125
buy = sorted([d for d in opts if 'lease' not in d['name'].lower()], key=lambda d: -d['sav'])
lease = sorted([d for d in opts if 'lease' in d['name'].lower()], key=lambda d: -d['sav'])
m = lambda v: ("−$" if v < 0 else "$") + f"{abs(v):,.0f}"
yn = lambda h: "Yes" if h.startswith("YES") else ("Uncertain" if h.startswith("UNCERTAIN") else "No")

def chart(items, fn, title):
    fig, ax = plt.subplots(figsize=(7.4, 3.9))
    styles = ['-', '--', '-.', ':', (0, (5, 1)), (0, (3, 1, 1, 1, 1, 1))]
    markers = ['o', 's', '^', 'D', 'v', 'P']; grays = ['0.0', '0.3', '0.5', '0.15', '0.4', '0.6']
    yrs = [1, 2, 3, 4, 5]; ends = []
    for i, d in enumerate(items):
        ys = [d['up'] + d['annual'] * y for y in yrs]
        ax.plot(yrs, ys, ls=styles[i], marker=markers[i], color=grays[i], lw=1.5, ms=5, label=f"{i+1}. {d['name']}")
        ends.append((ys[-1], f"#{i+1}  {m(ys[-1])}"))
    ys = [cur['annual'] * y for y in yrs]
    ax.plot(yrs, ys, color='black', lw=3, marker='o', ms=6, label="Current setup (used D1550)")
    ends.append((ys[-1], f"Current  {m(ys[-1])}"))
    top = max(e[0] for e in ends); gap = top * 0.045; placed = []
    for v, t in sorted(ends):
        y = v if not placed or v - placed[-1] >= gap else placed[-1] + gap
        placed.append(y)
        ax.annotate(t, xy=(5, v), xytext=(5.12, y), fontsize=7, va='center', arrowprops=dict(arrowstyle='-', lw=0.5, color='0.4'))
    ax.set_xlim(0.8, 5.95); ax.set_xticks(yrs); ax.set_xticklabels([f"Year {y}" for y in yrs], fontsize=8)
    ax.set_ylim(0, top * 1.08)
    ax.yaxis.set_major_formatter(FuncFormatter(lambda v, p: f"${v:,.0f}")); ax.tick_params(labelsize=8)
    ax.set_ylabel("Cumulative cost", fontsize=9); ax.grid(color='0.85', lw=0.6); ax.set_title(title, fontsize=10)
    ax.legend(fontsize=6.8, loc='upper center', bbox_to_anchor=(0.45, -0.1), ncol=2, frameon=True, edgecolor='0.6')
    for s_ in ['top', 'right']: ax.spines[s_].set_visible(False)
    plt.tight_layout(); plt.savefig(fn, dpi=220); plt.close()
chart(buy, '/workspace/personal/pdfbuild/chart_buy.png', "Buying – cumulative 5-year cost (2 printers each)")
chart(lease, '/workspace/personal/pdfbuild/chart_lease.png', "Leasing – cumulative 5-year cost")

ss = getSampleStyleSheet()
T = ParagraphStyle('t', parent=ss['Title'], fontSize=18, spaceAfter=2)
H = ParagraphStyle('h', parent=ss['Heading2'], fontSize=12, spaceBefore=8, spaceAfter=4)
N = ParagraphStyle('n', parent=ss['Normal'], fontSize=9, leading=11.5)
S = ParagraphStyle('s', parent=N, fontSize=7.5, leading=9)
SB = ParagraphStyle('sb', parent=S, fontName='Helvetica-Bold')
SBC = ParagraphStyle('sbc', parent=SB, alignment=1)
SC = ParagraphStyle('sc', parent=S, alignment=1)
Bl = ParagraphStyle('b', parent=N, leftIndent=10, bulletIndent=0)
doc = SimpleDocTemplate('/workspace/personal/printer-comparison-sandy-2printers.pdf', pagesize=letter, leftMargin=0.5*inch, rightMargin=0.5*inch,
                        topMargin=0.5*inch, bottomMargin=0.55*inch, title='Sandy Office Printer Comparison – Two Printers')
def footer(c, d):
    c.saveState(); c.setFont('Helvetica', 7.5); c.setFillGray(0.3)
    c.drawString(0.5*inch, 0.32*inch, "Bonneville Equipment – Sandy Office Printer Comparison (two printers) – Oct 7, 2026")
    c.drawRightString(8.0*inch, 0.32*inch, f"Page {d.page}"); c.restoreState()

def table(items, kind):
    hdr = ["Option", "Printer cost", "Lease /month", "Ink/toner or page charges /month", "Total /month*", "Per year*", "5-year total", "5-year savings vs current"]
    data = [[Paragraph(h, SB if i == 0 else SBC) for i, h in enumerate(hdr)]]
    data.append([Paragraph("<b>Current setup:</b> used Canon imageCLASS D1550 (B&amp;W laser) + Cartridge 120 toner", S), "$425/yr", "NA", m(cur['sup_m']),
                 m(cur['annual']/12), m(cur['annual']), m(cur['y5']), ""])
    for d in items:
        if kind == 'buy':
            pc = Paragraph(f"{m(d['up'])}<br/>(2 × ${d['unitp']:,.2f})", SC); ls = "NA"
        else:
            pc = "NA"; ls = m(d['lease'])
        data.append([Paragraph(d['name'], S), pc, ls, m(d['sup_m']), m(d['annual']/12), m(d['annual']), m(d['y5']), m(d['sav'])])
    cw = [2.3, 0.9, 0.7, 0.95, 0.7, 0.65, 0.7, 0.8]
    tb = Table(data, colWidths=[w*inch for w in cw], repeatRows=1)
    tb.setStyle(TableStyle([
     ('FONT', (0, 0), (-1, -1), 'Helvetica', 7.5), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
     ('ALIGN', (1, 0), (-1, -1), 'CENTER'),
     ('LINEABOVE', (0, 0), (-1, 0), 1.2, colors.black), ('LINEBELOW', (0, 0), (-1, 0), 1.2, colors.black),
     ('BACKGROUND', (0, 0), (-1, 0), colors.Color(0.92, 0.92, 0.92)),
     ('FONT', (0, 1), (-1, 1), 'Helvetica-Bold', 7.5), ('LINEBELOW', (0, 1), (-1, 1), 1.2, colors.black),
     ('LINEBELOW', (0, 2), (-1, -1), 0.4, colors.Color(0.6, 0.6, 0.6)),
     ('BOX', (0, 2), (-1, 2), 1.0, colors.black),
     ('TOPPADDING', (0, 0), (-1, -1), 3), ('BOTTOMPADDING', (0, 0), (-1, -1), 3), ('LEFTPADDING', (0, 0), (-1, -1), 3), ('RIGHTPADDING', (0, 0), (-1, -1), 3),
    ]))
    return tb

g = buy[0]; e = buy[1]
rx1 = [d for d in lease if d['name'] == 'Ricoh IM C3010 lease ×1'][0]; rx2 = [d for d in lease if d['name'] == 'Ricoh IM C3010 lease ×2'][0]
ty = [d for d in lease if d['name'].startswith('Typical')][0]
st = []
st.append(Paragraph("Sandy Office Printer Comparison", T))
st.append(Paragraph("Bonneville Equipment &nbsp;|&nbsp; Two printers for the Sandy office &nbsp;|&nbsp; October 7, 2026", ParagraphStyle('c', parent=N, alignment=1)))
st.append(Spacer(1, 6))
st.append(Paragraph("Recommendation", H))
for t in [
 f"<b>Buy: Canon MAXIFY GX7120 ×2.</b> {m(g['up'])} for two printers, about {m(g['sup_m'])}/month in ink. 5-year total <b>{m(g['y5'])}</b> vs. {m(cur['y5'])} for the current D1550 – about <b>{m(g['sav'])} saved</b>. Caveat: each unit would print ~5,800 pages/month; Canon publishes no recommended volume, and each unit's 3-year warranty ends at 80,000 pages (~14 months at this volume). The Epson ST-C8090 ×2 is close ({m(e['y5'])}, saves {m(e['sav'])}) but over Epson's recommended volume.",
 f"<b>Lease (estimates – get a Utah dealer quote):</b> one Ricoh IM C3010 is the cheapest lease ({m(rx1['y5'])}, saves {m(rx1['sav'])}) but ~11,600 pages/month is above its 10,000/month recommended volume. Leases clearly sized for our volume: <b>two Ricoh IM C3010s</b> ({m(rx2['y5'])}, saves {m(rx2['sav'])}) or <b>one dealer-sized copier</b> (~{m(ty['y5'])} estimated). Leases include toner, parts and service.",
 "All printers above also print color; the current D1550 prints black &amp; white only.",
]:
    st.append(Paragraph(t, Bl, bulletText='•'))
st.append(Paragraph("Key assumptions", H))
for t in [
 "<b>Current setup:</b> a used Canon imageCLASS D1550 (black &amp; white laser) using genuine Canon Cartridge 120 toner ($221.99 per 5,000 pages = 4.44¢/page). Cost: ~$6,200/yr toner ($517/month) + ~$425/yr for a used replacement D1550 = <b>$6,625/yr; $33,125 over 5 years</b>.",
 "<b>Page volume (estimate, now derived from D1550 toner pricing):</b> $6,200 ÷ 4.44¢ ≈ <b>139,600 black &amp; white pages/yr (~11,600/month)</b>, 100% B&amp;W. If cheaper or compatible toner has been bought, the real page count is <b>higher</b> than this. Checking the D1550's page counter would confirm it.",
 "That volume is ~5.8× the D1550's 2,000-page recommended monthly volume, which likely explains replacing it about once a year.",
 "<b>Buying:</b> two units of each printer in the Sandy office, sharing the volume (~5,800 pages/month each). Ink/toner costs use genuine supplies at manufacturer-rated (ISO) yields for black pages; no printer replacement assumed within 5 years.",
 "<b>Leasing:</b> 60-month terms; page charges ~1.2¢ (Ricoh, typical) or 1¢ after 2,000 included pages per copier (Canon). Lease prices are dealer-advertised or industry-typical estimates and need a written Utah quote.",
 "<b>Volume fit</b> (pages per unit vs. the manufacturer's or dealer's recommended monthly volume) is described under each table. <b>Per year</b> and <b>total per month</b> are ongoing costs; the printer cost is paid once in year 1 and is included in the 5-year total.",
 "<b>Excluded:</b> paper, sales tax, electricity, small maintenance parts and extended warranties. Prices checked Oct 2026 and can change. NA = not applicable.",
]:
    st.append(Paragraph(t, Bl, bulletText='•'))
st.append(Paragraph("Product links", H))
links = [("Canon MAXIFY GX7120 (Staples)", buy and [d for d in buy if 'GX7120' in d['name']][0]['url']),
         ("Epson WorkForce ST-C8090 (Epson)", [d for d in buy if 'Epson' in d['name']][0]['url']),
         ("Brother MFC-L8905CDW (Brother)", [d for d in buy if 'Brother' in d['name']][0]['url']),
         ("HP Color LaserJet Pro MFP 4301fdw (Micro Center)", [d for d in buy if 'HP' in d['name']][0]['url']),
         ("Ricoh IM C3010 lease pricing (JR Copier)", "https://officeequipmentflorida.com/copiers/ricoh/ricoh-im-c3010/"),
         ("Typical copier lease rates (1-800 Office Solutions)", ty['url']),
         ("Canon imageRUNNER ADVANCE DX C3930i lease (Copy Print Scan Solutions)", [d for d in lease if 'C3930i' in d['name']][0]['url']),
         ("Canon Cartridge 120 toner for the current D1550 (Office Depot)", "https://www.officedepot.com/a/products/775690/Canon-120-Black-Toner-Cartridge-2617B001/")]
for n_, u in links:
    st.append(Paragraph(f"<b>{n_}:</b> <link href='{u}'><font size=7>{u.replace('&','&amp;')}</font></link>", ParagraphStyle('l', parent=S, fontSize=7.5, leading=9.5, leftIndent=8)))

st.append(PageBreak())
st.append(Paragraph("Buying – two printers in the Sandy office", H))
st.append(Paragraph("Current setup first (baseline), then options from most to least 5-year savings. Boxed row = most savings.", S))
st.append(Spacer(1, 4)); st.append(table(buy, 'buy')); st.append(Spacer(1, 3))
st.append(Paragraph("*Ongoing cost (ink/toner, plus $425/yr used printer for the current setup); printer cost is added once in year 1. Volume note – each of the 2 units prints ~5,800 pages/month vs. recommended monthly volume: GX7120 – none published (45,000/month max), so uncertain; Epson (3,300), Brother (4,000) and HP (750–4,000) are over spec. The current D1550 runs at ~11,600 pages/month vs. 2,000 recommended.", S))
st.append(Spacer(1, 8)); st.append(Image('/workspace/personal/pdfbuild/chart_buy.png', width=7.2*inch, height=3.79*inch))

st.append(PageBreak())
st.append(Paragraph("Leasing – copier lease programs (estimates)", H))
st.append(Paragraph("Current setup first (baseline), then options from most to least 5-year savings. ×1 = one leased copier; ×2 = two, priced where one copier may not cover ~11,600 pages/month. Boxed row = most savings.", S))
st.append(Spacer(1, 4)); st.append(table(lease, 'lease')); st.append(Spacer(1, 3))
st.append(Paragraph("*Ongoing cost = lease (incl. Canon $20/month service base per copier) + page charges. <b>Does one leased copier cover the volume?</b> Ricoh IM C3010: <b>No</b> (~11,600 vs 10,000/month recommended) – two copiers: Yes. Canon C3930i: <b>Uncertain</b> (dealer ranges conflict: 2,000–5,000 vs 5,000–30,000; 80,000 max) – two copiers: Yes, but costs more than the current setup. Typical dealer quote: Yes, one copier sized to the volume, though the quote may exceed the $275/month example (which assumed ~8,000 pages/month). Negative savings = costs more than current. The current D1550 runs at ~11,600 vs. 2,000 pages/month recommended.", S))
st.append(Spacer(1, 8)); st.append(Image('/workspace/personal/pdfbuild/chart_lease.png', width=7.2*inch, height=3.79*inch))
doc.build(st, onFirstPage=footer, onLaterPages=footer)
for lab, it in (("BUY", buy), ("LEASE", lease)):
    print(lab)
    for d in it: print(" ", d['name'], m(d['up']), m(d['lease']), m(d['sup_m']), m(d['annual']/12), m(d['annual']), m(d['y5']), m(d['sav']), yn(d['handles']))
print("CUR", m(cur['sup_m']), m(cur['annual']/12), m(cur['annual']), m(cur['y5']))
