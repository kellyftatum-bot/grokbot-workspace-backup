import csv, json
rows = list(csv.DictReader(open('snapshots.csv')))
counts = json.load(open('cdx_counts.json'))
BT = chr(96)
ORDER = ['signature-fit-unisex-hoodie','signature-fit-sweatpants','pet-sofa-bed','pastel-collection','pastel-sweatpants','snak-hoodie','weighted-hoodie','pastel-paw-hoodie']
NAMES = {r['handle']: r['product'] for r in rows}
NAMES['home'] = 'Homepage'

def d(ts):
    if ts.endswith('live'): return 'Dec 16, 2026 (live)'
    return f'{ts[0:4]}-{ts[4:6]}-{ts[6:8]}'

def banner(b):
    return '; '.join(x for x in b.split('; ') if x and not x.startswith('Savings Based'))

def money(x): return f'\${x}' if x else '—'
def h_(s): return BT + s + BT

out = []
P = out.append
P('# Comfrt "Regular" / Strikethrough Price Evidence')
P('')
P('**Prepared for:** Kelly Ferguson  ')
P('**Prepared:** December 16, 2026 (MT)  ')
P('**Purpose:** Evidence file for a possible Utah small-claims claim under the Utah Consumer Sales Practices Act. This is general information and filing preparation, not legal representation. Nothing is filed without Kelly\'s approval.')
P('')
P('## 1. Summary of findings')
P('')
P('- Across every archived capture retrieved from January 2025 through December 2026, each of the eight products Kelly bought was always shown at a price **below** a crossed-out higher price. The only exception in the product data is one Pastel Sweatpants variant (Canary / M) listed at $60 against a $60 compare-at price on May 18, 2025.')
P('- The crossed-out price stayed fixed for long stretches while the selling price moved up and down: Signature Hoodie $120 (Jan 2025 to Nov 13, 2026 captures), Signature Sweatpants $70, Pastel Sweatpants $70 then $60 (from May 2025), Dream Cloud Pet Sofa Bed $99, Weighted Hoodie $170, Snak Hoodie $140, Pastel Paw Hoodie $50 (through June 2026).')
P('- The selling price changed often (for example, the Signature Hoodie ranged from $39 to $65 on the sampled pages), but in no sampled capture did any product\'s selling price reach its crossed-out price.')
P('- The homepage and product pages carried rotating sale banners the whole time: "New Years Sale", "Winter Sale", "Spring Sale", "Tariff Sale", "Summer Sale", "Fall Sale", "Up To 60% OFF", "Up to 70% OFF Sitewide", "Up to 80% Off", and on Dec 16, 2026, "ComfrtCore™ Sale" and "Up to 70% Off*".')
P('- The label on the crossed-out price changed over time: "Compare Price" (2025), then "Traditional retail" (Jan 2026, Pastel Sweatpants), "Comparable Product Value*" (June 2026), and now **"Comp value"**. Comfrt\'s current "Comp value" disclosure says: *"Comp. Value represents the price that was previously offered for the product or the estimated market price for comparable items elsewhere. As prices often fluctuate, we cannot guarantee that the comp value price reflects the prevailing market price at any given time."* An earlier disclosure said: *"Savings Based on Offering Prices, Not Actual Sales."*')
P('- **Correction to the figures used earlier:** on Dec 16, 2026 the crossed-out "Comp value" prices shown on the live pages (Kelly\'s video and my own fetch of the live pages) were: Signature Hoodie **$150**, Signature Sweatpants **$70**, Pet Sofa Bed $99, Pastel Hoodie – Mega **$150**, Pastel Sweatpants **$60**, Snak Hoodie **$140**, Weighted Hoodie **$170**, Pastel Paw Hoodie $75. Earlier notes listed $59, $59, $110, $90, $110 and $120 for some of these. Those numbers do not match the video or the live pages, so this report uses the verified figures.')
P('')
P('## 2. Law')
P('')
P('- **Utah Code § 13-11-4(2)(h)** (effective 5/6/2026): a supplier commits a deceptive act or practice if it "indicates that a specific price advantage exists, if the specific price advantage does not." [le.utah.gov](https://le.utah.gov/xcode/Title13/Chapter11/C13-11-S4_2026050620260506.html)')
P('- **Utah Code § 13-11-19(2)** (effective 5/7/2025): "A consumer who suffers loss as a result of a violation of this chapter may recover actual damages plus court costs." Subsection (5) lets the court award a reasonable attorney fee, but that matters little in small claims, where parties usually appear without lawyers. [le.utah.gov](https://le.utah.gov/xcode/Title13/Chapter11/C13-11-S19_2025050720250507.html)')
P('- **Utah Code § 13-11-2(4)** (effective 5/7/2025): the Act is to be construed liberally to "make state regulation of consumer sales practices consistent with the policies of the Federal Trade Commission Act relating to consumer protection." [le.utah.gov](https://le.utah.gov/xcode/Title13/Chapter11/C13-11-S2_2025050720250507.html)')
P('- **16 CFR 233.1, FTC Guides Against Deceptive Pricing (former price comparisons)**, current eCFR text (Title 16 up to date as of Dec 14, 2026): a former price is a legitimate basis for a comparison only if it "is the actual, bona fide price at which the article was offered to the public on a regular basis for a reasonably substantial period of time." Under (b), the price must be one "at which the product was openly and actively offered for sale, for a reasonably substantial period of time, in the recent, regular course of his business." Under (d), a price comparison is fictitious where the advertiser "might use a price at which he never offered the article at all." [ecfr.gov](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-233/section-233.1). These are FTC guides, not a Utah statute. They help show what counts as a price advantage that "does not" exist.')
P('')
P('## 3. Method')
P('')
P('- Product URLs: comfrt.com/products/signature-fit-unisex-hoodie, /signature-fit-sweatpants, /pet-sofa-bed, /pastel-collection (Pastel Hoodie – Mega), /pastel-sweatpants, /snak-hoodie, /weighted-hoodie, /pastel-paw-hoodie, plus the homepage.')
P('- The Wayback Machine CDX API listed every capture from Jan 1, 2025 to Dec 31, 2026. From those lists I sampled captures, usually one page capture and one Shopify product-data capture (' + h_('.js') + ') per month where available, and downloaded them with curl.')
P('- From each page capture I read the price and crossed-out price shown at the top of the product page, the label next to the crossed-out price, and the sale banner text. From each ' + h_('.js') + ' capture I read the Shopify ' + h_('price') + ' and ' + h_('compare_at_price') + ' for every variant.')
P('- On HTML pages the price at the top is the price of the variant the page loaded with, which depends on color and size. Prices in the ' + h_('.js') + ' data cover every variant. Both are recorded in ' + h_('snapshots.csv') + '.')
P('- Snapshot links use the form ' + h_('https://web.archive.org/web/<timestamp>/<original URL>') + '. Wayback timestamps are in UTC.')
P('')
P('## 4. Archive coverage')
P('')
P('| Product | Captures in CDX (HTTP 200, page + .js) | First capture | Last capture | Months with captures | Sampled rows in CSV |')
P('|---|---|---|---|---|---|')
for h in ORDER + ['home']:
    c = counts[h]
    n = sum(1 for r in rows if r['handle']==h and not r['timestamp_utc'].endswith('live'))
    P(f"| {NAMES.get(h,h)} | {c['total']} | {d(c['first'])} | {d(c['last'])} | {len(c['months'])} | {n} |")
P('')
P('## 5. Price tables by product')
P('')
P('"Page" rows show the price and crossed-out price displayed at the top of the product page. "Data (.js)" rows show the Shopify product-level price and compare-at price, followed by the variant breakdown (price/compare-at: number of variants).')
P('')
summary = {}
for h in ORDER:
    prs = [r for r in rows if r['handle']==h]
    P(f'### {NAMES[h]}  (' + h_(f'/products/{h}') + ')')
    P('')
    P('| Capture date | Source | Price shown | Crossed-out price | Label | Banner / sale text / variant data | Snapshot |')
    P('|---|---|---|---|---|---|---|')
    n_arch=0; first=None; last=None
    for r in prs:
        live = r['timestamp_utc'].endswith('live')
        src = {'html':'Page','js':'Data (.js)','live html':'Live page','live js':'Live data (.js)'}.get(r['source'], r['source'])
        link = f"[link]({r['snapshot_url']})" if not r['source'].startswith('live') else f"[live]({r['snapshot_url']})"
        if r['status']!='ok':
            P(f"| {d(r['timestamp_utc'])} | {src} | — | — | | Wayback returned 'Temporarily Offline' | {link} |")
            continue
        note = r['notes'] if r['notes'].startswith('Canadian') else ''
        extra = r['variant_price_compare_counts'] if r['source'].endswith('js') else ''
        b = banner(r['banner'])
        cell = '; '.join(x for x in [extra, b, note] if x).replace('|','/')
        P(f"| {d(r['timestamp_utc'])} | {src} | {money(r['price_shown'])} | {money(r['compare_shown'])} | {r['compare_label']} | {cell} | {link} |")
        if not live:
            n_arch += 1
            first = first or r['timestamp_utc']; last = r['timestamp_utc']
    summary[h] = dict(n=n_arch, first=first, last=last)
    P('')
P('### Homepage banners')
P('')
P('| Capture date | Banner / sale text | Snapshot |')
P('|---|---|---|')
for r in rows:
    if r['handle']!='home': continue
    b = banner(r['banner']) or ('Wayback "Temporarily Offline"' if r['status']!='ok' else '(no sale banner text extracted)')
    P(f"| {d(r['timestamp_utc'])} | {b.replace('|','/')} | [link]({r['snapshot_url']}) |")
P('')
P('## 6. What the archives show, product by product')
P('')
notes = {
 'signature-fit-unisex-hoodie': 'Continuous sale. Every sampled capture shows a crossed-out price, $120 from Jan 2025 through the Nov 13, 2026 data capture, then $150 on the Nov 22, 2026 page and on Dec 16, 2026. One page (Jan 19, 2026) showed $105. Page prices ranged from $39 to $65. Kelly\'s purchase was Oct 23, 2026. The nearest captures are Jul 24, 2026 ($49, crossed out $120) and Nov 1, 2026 ($39, crossed out $120). There is no capture from October 2026.',
 'signature-fit-sweatpants': 'Continuous sale. Crossed-out price $70 in every capture from Jan 2025 through Dec 16, 2026. Page prices ranged from $29 to $49.',
 'pet-sofa-bed': 'Continuous sale. Crossed-out price $99 in every capture from Aug 2025 through Dec 16, 2026. Page prices were $65 (Aug–Sep 2025) and $59 after that. There are no captures after June 22, 2026 until the live page on Dec 16, 2026, so nothing archived covers the Oct 23, 2026 purchase.',
 'pastel-collection': 'Continuous sale. Crossed-out price $120 in most captures from Jan 2025 to June 2026. The displayed page showed $100 (Jun 2025) and $99 (Jan–Feb 2026). From Nov 2026 the page is titled "Pastel Hoodie – Mega" and shows $150. Page prices ranged from $39 to $65.',
 'pastel-sweatpants': 'Continuous sale. Crossed-out price $70 (Jan–Apr 2025), then $60 (May 2025 through Dec 16, 2026). Page prices ranged from $29 to $49. One variant (Canary / M) was listed at $60 with a $60 compare-at price on May 18, 2025.',
 'snak-hoodie': 'Continuous sale across the available captures. Crossed-out price $140 from the first capture (Jun 17, 2026) through Dec 16, 2026, with a price of $59 every time. There are no captures before June 2026.',
 'weighted-hoodie': 'Continuous sale. Crossed-out price $170 in every capture from Mar 2025 through Dec 16, 2026. Page prices ranged from $75 to $99. The Jul 21, 2026 capture is the Canadian (en-ca) version, so its displayed prices were not used. The Nov 12, 2026 capture (the day of Kelly\'s purchase) shows $75 with $170 crossed out, labeled "Comp value".',
 'pastel-paw-hoodie': 'Continuous sale. Crossed-out price $50 from May 2025 through Jun 22, 2026, with page prices of $19 to $29. On Dec 16, 2026 it shows $19 with $75 crossed out. This item was returned, so it is excluded from damages except for the $9.95 shipping.',
}
for h in ORDER:
    s = summary[h]
    P(f"- **{NAMES[h]}:** {s['n']} sampled archive files, {d(s['first']) if s['first'] else '—'} to {d(s['last']) if s['last'] else '—'}. {notes[h]}")
P('')
P('**Bottom line:** In the sampled captures, none of these products was ever offered at its crossed-out price. The "sale" ran continuously under a series of sale names, and the crossed-out price stayed the same for months or years while the selling price moved. That supports the argument that the crossed-out price was not a price at which the item was "openly and actively offered for sale, for a reasonably substantial period of time" (16 CFR 233.1(b)), and that the advertised price advantage "does not" exist (§ 13-11-4(2)(h)). The archives are samples, not a day-by-day record, and they cannot show prices before January 2025.')
P('')
P('## 7. Kelly\'s purchases and advertised savings')
P('')
P('The amounts paid come from Kelly\'s order pages. The crossed-out prices are the "Comp value" figures shown on the live product pages on Dec 16, 2026. Where the archived crossed-out price near the purchase date was different, the table shows that too.')
P('')
items = [
 ('2516046980 (Oct 23, 2026)','Signature Hoodie, Navy / Steel / Stone',3,[27.20,30.60,27.20],150,'120 (Nov 1, 2026 page)'),
 ('2516046980 (Oct 23, 2026)','Signature Sweatpants, Navy / Steel / Stone',3,[27.20,30.60,27.20],70,'70 (Nov 3, 2026 data)'),
 ('2516046980 (Oct 23, 2026)','Dream Cloud Pet Sofa Bed, Cookies & Cream, S',1,[59.00],99,'99 (Jun 22, 2026 page)'),
 ('2516054475 (Oct 23, 2026)','Pastel Hoodie – Mega (4 bundles)',4,[27.20]*4,150,'150 (Nov 17, 2026 data, main variants)'),
 ('2516054475 (Oct 23, 2026)','Pastel Sweatpants (4 bundles)',4,[27.20]*4,60,'60 (Nov 22, 2026 page)'),
 ('2517234955 (Nov 12, 2026)','Snak Hoodie, Black L',1,[59.00],140,'140 (Nov 11–12, 2026 pages)'),
 ('2518687034 (Nov 26, 2026)','Weighted Hoodie, Onyx Black M',1,[75.00],170,'170 (Nov 12, 2026 page)'),
]
P('| Order | Item | Qty | Line price(s) | Crossed-out price, Dec 16, 2026 | Advertised savings vs. line price (Dec 16 figure) | Crossed-out price in archive nearest purchase |')
P('|---|---|---|---|---|---|---|')
tot_adv = 0
tot_adv_near = 0
for o,it,q,amts,comp,near in items:
    sav = sum(comp-a for a in amts); tot_adv += sav
    nc = float(near.split()[0]); tot_adv_near += sum(nc-a for a in amts)
    P(f"| {o} | {it} | {q} | {', '.join('\$%.2f'%a for a in amts)} | \${comp} | \${sav:.2f} | {near} |")
P(f'| | **Total** | | | | **\${tot_adv:.2f}** | **\${tot_adv_near:.2f}** |')
P('')
P('Order #2516046980 was a "Signature Fit Bundle": subtotal $229.00, discount $34.35, tax $14.52, total $209.17. The line prices above are before that $34.35 discount. Order #2516054475: four Pastel Bundles at $54.40 each, subtotal $217.60, tax $16.20, total $233.80. Order #2517234955: $59 plus $9.95 shipping and $4.59 tax, total $73.54. Order #2518687034: $75 less the WELCOME20 code ($13.50), tax $3.72, total $65.22.')
P('')
P('**Excluded:** Order #2516778068 (Nov 6, 2026), Pastel Paw Hoodie, Lavender L, was returned on Nov 27, 2026, and Kelly paid only $9.95 shipping. It is left out of the merchandise figures. The $9.95 shipping is listed separately below.')
P('')
P('## 8. Damages')
P('')
o1_net = 229.00 - 34.35
o2 = 217.60
o4 = 59.00
o5 = 75.00 - 13.50
merch = o1_net + o2 + o4 + o5
P(f'**The advertised savings are not automatically Kelly\'s damages.** § 13-11-19(2) lets a consumer "who suffers loss" recover "actual damages plus court costs." The advertised savings (\${tot_adv:.2f} using the Dec 16, 2026 crossed-out prices, or \${tot_adv_near:.2f} using the archived crossed-out prices nearest each purchase) measure the discount Comfrt claimed to give, not money Kelly lost. She received the items and keeps them unless she returns them. A court would want to know what she actually lost because of the pricing, and in fake-pricing cases that loss is often hard to measure. Kelly should expect Comfrt to argue that she got the goods at the price it regularly charges, so she lost nothing.')
P('')
P('Amounts actually paid for merchandise, after discounts and codes, excluding tax and shipping:')
P('')
P('| Order | Merchandise paid |')
P('|---|---|')
P(f'| #2516046980 | \$229.00 − \$34.35 = \${o1_net:.2f} |')
P(f'| #2516054475 | \${o2:.2f} |')
P(f'| #2517234955 | \${o4:.2f} |')
P(f'| #2518687034 | \$75.00 − \$13.50 = \${o5:.2f} |')
P(f'| **Total** | **\${merch:.2f}** |')
P('')
P(f'- **Conservative figure: \${o4+o5:.2f} plus court costs.** This is the merchandise Kelly paid for on the two orders she can still return: the Snak Hoodie (\${o4:.2f}, returnable until Dec 25, 2026) and the Weighted Hoodie (\${o5:.2f} after the code, returnable until Jan 6, 2027). It treats her loss as recoverable only where she can still hand the goods back, which avoids the argument that she kept and used everything. If she returns them, she gets that money back directly, which may be faster than a lawsuit. If she keeps them, a court may award little or nothing.')
P(f'- **Stronger figure to ask for: \${merch:.2f} plus the \$9.95 shipping on the returned Pastel Paw Hoodie, for \${merch+9.95:.2f}, plus court costs.** This is a full refund of what she paid for the affected merchandise, on the theory that the purchases were induced by a price advantage that did not exist and that Comfrt should not keep money obtained through it (§ 13-11-2(2) lists "disgorging money or any thing of value obtained in violation of this chapter" among the Act\'s purposes). Kelly would offer to return the items. Expect the court to push back unless she can show a real loss. Utah small claims covers claims up to \$20,000, so the amount is within the limit.')
P(f'- For reference only: the advertised savings total \${tot_adv:.2f} using the Dec 16, 2026 crossed-out prices. This shows the size of the claimed discount. It is not a damages figure.')
P('- Tax and shipping (other than the $9.95) are not included in these figures. Kelly can decide whether to add them.')
P('')
P('## 9. Gaps and limitations')
P('')
P('- **No captures from the purchase dates themselves.** There are no October 2026 captures for any product. For the Oct 23, 2026 orders, the nearest captures are Jul 24, 2026 and Nov 1, 2026 (Signature Hoodie), and November 2026 for the others. The crossed-out price Kelly actually saw at checkout on Oct 23, 2026 is not archived. Her order pages do not show crossed-out prices.')
P('- **Dream Cloud Pet Sofa Bed:** sampled captures run Aug 2025 to Jun 2026, plus the live page.')
P('- **Snak Hoodie:** captures only from Jun 17, 2026 onward.')
P('- **Pastel Paw Hoodie:** captures from May 2025 to Jun 2026 only.')
P('- **Weighted Hoodie:** the Jul 21, 2026 capture is the Canadian version and was not used.')
P('- Two downloads failed because the Wayback Machine returned "Temporarily Offline": the homepage capture of Nov 10, 2026 and the Pastel Sweatpants ' + h_('.js') + ' capture of Dec 8, 2026. Nearby captures cover both dates.')
P('- Many captures from Aug to Nov 2026 are HTTP 302 redirects and contain no page content.')
P('- The archives are a sample (about monthly), not every capture. Prices on days between captures are unknown.')
P('- Nothing before January 2025 was checked.')
P('- Kelly\'s own screenshots or promo emails from October and November 2026 would be the best proof of the crossed-out prices she saw when she bought.')
P('')
P('## 10. Files')
P('')
P('- ' + h_('/workspace/comfrt/Comfrt_Price_Evidence.md') + ' (this report) and ' + h_('/workspace/comfrt/Comfrt_Price_Evidence.pdf'))
P('- ' + h_('/workspace/comfrt/snapshots.csv') + ': every sampled capture with timestamp, prices, label, banner, and snapshot URL')
P('- ' + h_('/workspace/comfrt/snap/') + ': downloaded archived pages; ' + h_('/workspace/comfrt/live/') + ': live pages fetched Dec 16, 2026; ' + h_('/workspace/comfrt/cdx/') + ': CDX capture lists')
P('')
open('Comfrt_Price_Evidence.md','w').write('\n'.join(out))
print(tot_adv, tot_adv_near, merch, o1_net, o5)
