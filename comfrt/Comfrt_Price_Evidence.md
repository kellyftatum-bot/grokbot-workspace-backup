# Comfrt "Regular" / Strikethrough Price Evidence

**Prepared for:** Kelly Ferguson  
**Prepared:** December 16, 2026 (MT)  
**Purpose:** Evidence file for a possible Utah small-claims claim under the Utah Consumer Sales Practices Act. This is general information and filing preparation, not legal representation. Nothing is filed without Kelly's approval.

## 1. Summary of findings

- Across every archived capture retrieved from January 2025 through December 2026, each of the eight products Kelly bought was always shown at a price **below** a crossed-out higher price. The only exception in the product data is one Pastel Sweatpants variant (Canary / M) listed at $60 against a $60 compare-at price on May 18, 2025.
- The crossed-out price stayed fixed for long stretches while the selling price moved up and down: Signature Hoodie $120 (Jan 2025 to Nov 13, 2026 captures), Signature Sweatpants $70, Pastel Sweatpants $70 then $60 (from May 2025), Dream Cloud Pet Sofa Bed $99, Weighted Hoodie $170, Snak Hoodie $140, Pastel Paw Hoodie $50 (through June 2026).
- The selling price changed often (for example, the Signature Hoodie ranged from $39 to $65 on the sampled pages), but in no sampled capture did any product's selling price reach its crossed-out price.
- The homepage and product pages carried rotating sale banners the whole time: "New Years Sale", "Winter Sale", "Spring Sale", "Tariff Sale", "Summer Sale", "Fall Sale", "Up To 60% OFF", "Up to 70% OFF Sitewide", "Up to 80% Off", and on Dec 16, 2026, "ComfrtCore™ Sale" and "Up to 70% Off*".
- The label on the crossed-out price changed over time: "Compare Price" (2025), then "Traditional retail" (Jan 2026, Pastel Sweatpants), "Comparable Product Value*" (June 2026), and now **"Comp value"**. Comfrt's current "Comp value" disclosure says: *"Comp. Value represents the price that was previously offered for the product or the estimated market price for comparable items elsewhere. As prices often fluctuate, we cannot guarantee that the comp value price reflects the prevailing market price at any given time."* An earlier disclosure said: *"Savings Based on Offering Prices, Not Actual Sales."*
- **Correction to the figures used earlier:** on Dec 16, 2026 the crossed-out "Comp value" prices shown on the live pages (Kelly's video and my own fetch of the live pages) were: Signature Hoodie **$150**, Signature Sweatpants **$70**, Pet Sofa Bed $99, Pastel Hoodie – Mega **$150**, Pastel Sweatpants **$60**, Snak Hoodie **$140**, Weighted Hoodie **$170**, Pastel Paw Hoodie $75. Earlier notes listed $59, $59, $110, $90, $110 and $120 for some of these. Those numbers do not match the video or the live pages, so this report uses the verified figures.

## 2. Law

- **Utah Code § 13-11-4(2)(h)** (effective 5/6/2026): a supplier commits a deceptive act or practice if it "indicates that a specific price advantage exists, if the specific price advantage does not." [le.utah.gov](https://le.utah.gov/xcode/Title13/Chapter11/C13-11-S4_2026050620260506.html)
- **Utah Code § 13-11-19(2)** (effective 5/7/2025): "A consumer who suffers loss as a result of a violation of this chapter may recover actual damages plus court costs." Subsection (5) lets the court award a reasonable attorney fee, but that matters little in small claims, where parties usually appear without lawyers. [le.utah.gov](https://le.utah.gov/xcode/Title13/Chapter11/C13-11-S19_2025050720250507.html)
- **Utah Code § 13-11-2(4)** (effective 5/7/2025): the Act is to be construed liberally to "make state regulation of consumer sales practices consistent with the policies of the Federal Trade Commission Act relating to consumer protection." [le.utah.gov](https://le.utah.gov/xcode/Title13/Chapter11/C13-11-S2_2025050720250507.html)
- **16 CFR 233.1, FTC Guides Against Deceptive Pricing (former price comparisons)**, current eCFR text (Title 16 up to date as of Dec 14, 2026): a former price is a legitimate basis for a comparison only if it "is the actual, bona fide price at which the article was offered to the public on a regular basis for a reasonably substantial period of time." Under (b), the price must be one "at which the product was openly and actively offered for sale, for a reasonably substantial period of time, in the recent, regular course of his business." Under (d), a price comparison is fictitious where the advertiser "might use a price at which he never offered the article at all." [ecfr.gov](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-233/section-233.1). These are FTC guides, not a Utah statute. They help show what counts as a price advantage that "does not" exist.

## 3. Method

- Product URLs: comfrt.com/products/signature-fit-unisex-hoodie, /signature-fit-sweatpants, /pet-sofa-bed, /pastel-collection (Pastel Hoodie – Mega), /pastel-sweatpants, /snak-hoodie, /weighted-hoodie, /pastel-paw-hoodie, plus the homepage.
- The Wayback Machine CDX API listed every capture from Jan 1, 2025 to Dec 31, 2026. From those lists I sampled captures, usually one page capture and one Shopify product-data capture (`.js`) per month where available, and downloaded them with curl.
- From each page capture I read the price and crossed-out price shown at the top of the product page, the label next to the crossed-out price, and the sale banner text. From each `.js` capture I read the Shopify `price` and `compare_at_price` for every variant.
- On HTML pages the price at the top is the price of the variant the page loaded with, which depends on color and size. Prices in the `.js` data cover every variant. Both are recorded in `snapshots.csv`.
- Snapshot links use the form `https://web.archive.org/web/<timestamp>/<original URL>`. Wayback timestamps are in UTC.

## 4. Archive coverage

| Product | Captures in CDX (HTTP 200, page + .js) | First capture | Last capture | Months with captures | Sampled rows in CSV |
|---|---|---|---|---|---|
| Signature Hoodie | 399 | 2025-01-01 | 2026-12-10 | 21 | 40 |
| Signature Sweatpants | 387 | 2025-01-01 | 2026-12-10 | 21 | 40 |
| Dream Cloud Pet Sofa Bed | 28 | 2025-08-25 | 2026-06-22 | 8 | 8 |
| Pastel Hoodie (Mega) | 384 | 2025-01-01 | 2026-12-10 | 20 | 36 |
| Pastel Sweatpants | 377 | 2025-01-01 | 2026-12-10 | 20 | 36 |
| Snak Hoodie | 19 | 2026-06-17 | 2026-12-08 | 3 | 8 |
| Weighted Hoodie | 26 | 2025-03-28 | 2026-11-12 | 13 | 14 |
| Pastel Paw Hoodie | 20 | 2025-05-23 | 2026-06-22 | 11 | 11 |
| Homepage | 347 | 2025-01-01 | 2026-12-09 | 23 | 24 |

## 5. Price tables by product

"Page" rows show the price and crossed-out price displayed at the top of the product page. "Data (.js)" rows show the Shopify product-level price and compare-at price, followed by the variant breakdown (price/compare-at: number of variants).

### Signature Hoodie  (`/products/signature-fit-unisex-hoodie`)

| Capture date | Source | Price shown | Crossed-out price | Label | Banner / sale text / variant data | Snapshot |
|---|---|---|---|---|---|---|
| 2025-01-16 | Page | $55 | $120 | Compare Price | New Years Sale; Up To 60% OFF | [link](https://web.archive.org/web/20250116025012/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2025-02-17 | Page | $49 | $120 | Compare Price | Up To 60% OFF; Winter Sale | [link](https://web.archive.org/web/20250217062729/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2025-03-22 | Page | $59 | $120 | Compare Price | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250322184518/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2025-03-27 | Data (.js) | $39 | $120 |  | 65/120:81; 59/120:9; 55/120:8; 39/120:6; 49/120:6; 45/120:2 | [link](https://web.archive.org/web/20250327142842/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2025-04-12 | Page | $55 | $120 | Compare Price | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250412234403/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2025-04-14 | Data (.js) | $39 | $120 |  | 65/120:88; 39/120:6; 55/120:5; 49/120:5; 59/120:5; 45/120:3 | [link](https://web.archive.org/web/20250414075420/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2025-05-17 | Page | $45 | $120 | strikethrough (no label shown) | Spring Sale; Tariff Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250517011030/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2025-05-17 | Data (.js) | $39 | $120 |  | 65/120:35; 55/120:27; 39/120:22; 45/120:11; 49/120:9; 59/120:5; 69/120:2; 75/120:1 | [link](https://web.archive.org/web/20250517011034/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2025-06-18 | Data (.js) | $39 | $120 |  | 39/120:53; 65/120:15; 45/120:14; 55/120:13; 49/120:9; 69/120:4; 59/120:3; 100/120:1 | [link](https://web.archive.org/web/20250618123011/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2025-06-23 | Page | $39 | $120 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250623201023/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2025-07-11 | Page | $39 | $120 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250711131525/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2025-07-15 | Data (.js) | $39 | $120 |  | 39/120:77; 45/120:23; 49/120:10; 55/120:1; 100/120:1 | [link](https://web.archive.org/web/20250715071824/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2025-08-10 | Page | $49 | $120 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250810184629/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2025-08-10 | Data (.js) | $39 | $120 |  | 39/120:48; 45/120:15; 59/120:13; 49/120:13; 65/120:11; 55/120:11; 100/120:1 | [link](https://web.archive.org/web/20250810184632/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2025-09-16 | Page | $65 | $120 | strikethrough (no label shown) | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20250916063435/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2025-09-16 | Data (.js) | $39 | $120 |  | 65/120:61; 39/120:23; 49/120:11; 45/120:7; 55/120:5; 59/120:4; 100/120:1 | [link](https://web.archive.org/web/20250916063437/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2025-10-16 | Page | $49 | $120 | strikethrough (no label shown) | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251016062830/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2025-10-19 | Data (.js) | $49 | $120 |  | 49/120:126 | [link](https://web.archive.org/web/20251019101132/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2025-11-10 | Page | $49 | $120 | strikethrough (no label shown) | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251110132939/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2025-11-10 | Data (.js) | $45 | $120 |  | 49/120:112; 45/120:14 | [link](https://web.archive.org/web/20251110132941/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2025-12-09 | Page | $55 | $120 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20251209092133/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2025-12-09 | Data (.js) | $45 | $120 |  | 49/120:99; 45/120:14; 55/120:13 | [link](https://web.archive.org/web/20251209092135/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2026-01-19 | Page | $49 | $105 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260119075448/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2026-01-19 | Data (.js) | $45 | $120 |  | 49/120:103; 55/120:28; 45/120:9 | [link](https://web.archive.org/web/20260119075451/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2026-02-07 | Page | $55 | $120 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260207224204/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2026-02-15 | Data (.js) | $45 | $120 |  | 49/120:42; 65/120:35; 55/120:26; 59/120:25; 45/120:10; 69/120:2 | [link](https://web.archive.org/web/20260215101610/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2026-03-16 | Page | $49 | $120 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260316133635/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2026-03-19 | Data (.js) | $39 | $120 |  | 49/120:53; 45/120:23; 55/120:22; 69/120:14; 59/120:13; 65/120:11; 39/120:4 | [link](https://web.archive.org/web/20260319190435/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2026-04-16 | Page | $39 | $120 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260416211606/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2026-04-19 | Data (.js) | $39 | $120 |  | 39/120:66; 49/120:46; 45/120:15; 55/120:12; 69/120:10; 65/120:7; 59/120:5 | [link](https://web.archive.org/web/20260419143916/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2026-05-20 | Page | $49 | $120 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260520001340/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2026-05-20 | Data (.js) | $39 | $120 |  | 39/120:70; 49/120:66; 45/120:17; 69/120:12; 55/120:9; 65/120:5; 59/120:3 | [link](https://web.archive.org/web/20260520001355/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2026-06-29 | Page | $39 | $120 | Comparable Product Value* |  | [link](https://web.archive.org/web/20260629060624/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2026-07-24 | Page | $49 | $120 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260724011140/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2026-11-01 | Page | $39 | $120 | Comp value | Up to 70% Off | [link](https://web.archive.org/web/20261101074014/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2026-11-01 | Data (.js) | $39 | $120 |  | 39/120:185; 45/120:2; 49/120:2 | [link](https://web.archive.org/web/20261101074023/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2026-11-02 | Data (.js) | $39 | $120 |  | 39/120:185; 45/120:2; 49/120:2 | [link](https://web.archive.org/web/20261102151015/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2026-11-13 | Data (.js) | $39 | $120 |  | 39/120:185; 45/120:2; 49/120:2 | [link](https://web.archive.org/web/20261113075716/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| 2026-11-22 | Page | $39 | $150 | Comp value | Up to 80% Off | [link](https://web.archive.org/web/20261122021410/https://comfrt.com/products/signature-fit-unisex-hoodie) |
| 2026-12-10 | Data (.js) | $39 | $120 |  | 39/150:185; 45/170:2; 49/120:2 | [link](https://web.archive.org/web/20261210200729/https://comfrt.com/products/signature-fit-unisex-hoodie.js) |
| Dec 16, 2026 (live) | Live page | $39 | $150 | Comp value | ComfrtCore™ Sale; Up to 70% Off* | [live](https://comfrt.com/products/signature-fit-unisex-hoodie) |
| Dec 16, 2026 (live) | Live data (.js) | $39 | $120 |  | 39/150:185; 45/170:2; 49/120:2 | [live](https://comfrt.com/products/signature-fit-unisex-hoodie.js) |

### Signature Sweatpants  (`/products/signature-fit-sweatpants`)

| Capture date | Source | Price shown | Crossed-out price | Label | Banner / sale text / variant data | Snapshot |
|---|---|---|---|---|---|---|
| 2025-01-16 | Page | $49 | $70 | Compare Price | New Years Sale; Up To 60% OFF | [link](https://web.archive.org/web/20250116025023/https://comfrt.com/products/signature-fit-sweatpants) |
| 2025-02-17 | Page | $39 | $70 | Compare Price | Up To 60% OFF; Winter Sale | [link](https://web.archive.org/web/20250217062729/https://comfrt.com/products/signature-fit-sweatpants) |
| 2025-03-22 | Page | $39 | $70 | Compare Price | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250322114310/https://comfrt.com/products/signature-fit-sweatpants) |
| 2025-03-28 | Data (.js) | $29 | $70 |  | 55/70:39; 29/70:26; 39/70:18; 49/70:16; 45/70:9; 35/70:4 | [link](https://web.archive.org/web/20250328051949/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2025-04-12 | Page | $39 | $70 | Compare Price | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250412182609/https://comfrt.com/products/signature-fit-sweatpants) |
| 2025-04-14 | Data (.js) | $29 | $70 |  | 55/70:39; 29/70:27; 49/70:17; 39/70:15; 35/70:7; 45/70:7 | [link](https://web.archive.org/web/20250414073914/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2025-05-17 | Data (.js) | $29 | $70 |  | 29/70:48; 35/70:19; 39/70:13; 55/70:13; 45/70:10; 49/70:9 | [link](https://web.archive.org/web/20250517024300/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2025-05-18 | Page | $45 | $70 | strikethrough (no label shown) | Spring Sale; Tariff Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250518042320/https://comfrt.com/products/signature-fit-sweatpants) |
| 2025-06-18 | Page | $29 | $70 | strikethrough (no label shown) | Pre-Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250618123133/https://comfrt.com/products/signature-fit-sweatpants) |
| 2025-06-23 | Data (.js) | $29 | $70 |  | 29/70:95; 35/70:10; 39/70:5; 55/70:1; 45/70:1 | [link](https://web.archive.org/web/20250623201425/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2025-07-11 | Page | $29 | $70 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250711131929/https://comfrt.com/products/signature-fit-sweatpants) |
| 2025-07-18 | Data (.js) | $29 | $70 |  | 29/70:99; 35/70:9; 39/70:3; 49/70:1 | [link](https://web.archive.org/web/20250718173806/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2025-08-09 | Page | $49 | $70 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250809154004/https://comfrt.com/products/signature-fit-sweatpants) |
| 2025-08-10 | Data (.js) | $29 | $70 |  | 29/70:70; 39/70:15; 49/70:11; 35/70:10; 45/70:6 | [link](https://web.archive.org/web/20250810184420/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2025-09-16 | Page | $49 | $70 | strikethrough (no label shown) | Fall Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250916163523/https://comfrt.com/products/signature-fit-sweatpants) |
| 2025-09-16 | Data (.js) | $29 | $70 |  | 29/70:43; 49/70:38; 35/70:14; 45/70:10; 39/70:7 | [link](https://web.archive.org/web/20250916163525/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2025-10-12 | Page | $39 | $70 | strikethrough (no label shown) | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251012175046/https://comfrt.com/products/signature-fit-sweatpants) |
| 2025-10-19 | Data (.js) | $39 | $70 |  | 39/70:126 | [link](https://web.archive.org/web/20251019101136/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2025-11-10 | Page | $39 | $70 | strikethrough (no label shown) | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251110132918/https://comfrt.com/products/signature-fit-sweatpants) |
| 2025-11-10 | Data (.js) | $35 | $70 |  | 39/70:112; 35/70:14 | [link](https://web.archive.org/web/20251110132922/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2025-12-09 | Page | $39 | $70 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20251209093226/https://comfrt.com/products/signature-fit-sweatpants) |
| 2025-12-12 | Data (.js) | $35 | $70 |  | 39/70:86; 45/70:28; 35/70:12 | [link](https://web.archive.org/web/20251212063117/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2026-01-19 | Data (.js) | $35 | $70 |  | 39/70:100; 45/70:28; 35/70:12 | [link](https://web.archive.org/web/20260119075510/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2026-01-20 | Page | $39 | $70 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260120153622/https://comfrt.com/products/signature-fit-sweatpants) |
| 2026-02-15 | Page | $35 | $70 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260215103646/https://comfrt.com/products/signature-fit-sweatpants) |
| 2026-02-15 | Data (.js) | $29 | $70 |  | 45/70:68; 39/70:41; 29/70:23; 35/70:15 | [link](https://web.archive.org/web/20260215103648/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2026-03-24 | Page | $39 | $70 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260324082116/https://comfrt.com/products/signature-fit-sweatpants) |
| 2026-03-24 | Data (.js) | $29 | $70 |  | 29/70:60; 45/70:38; 39/70:30; 35/70:19 | [link](https://web.archive.org/web/20260324082129/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2026-04-19 | Page | $39 | $70 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260419144603/https://comfrt.com/products/signature-fit-sweatpants) |
| 2026-04-19 | Data (.js) | $29 | $70 |  | 29/70:52; 39/70:43; 45/70:39; 35/70:20 | [link](https://web.archive.org/web/20260419144615/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2026-05-10 | Page | $39 | $70 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260510172004/https://comfrt.com/products/signature-fit-sweatpants) |
| 2026-05-20 | Data (.js) | $29 | $70 |  | 29/70:76; 39/70:58; 45/70:26; 35/70:15 | [link](https://web.archive.org/web/20260520010458/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2026-06-22 | Page | $29 | $70 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260622001415/https://comfrt.com/products/signature-fit-sweatpants) |
| 2026-07-16 | Page | $39 | $70 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260716193719/https://comfrt.com/products/signature-fit-sweatpants) |
| 2026-11-03 | Data (.js) | $35 | $70 |  | 35/70:203 | [link](https://web.archive.org/web/20261103063341/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2026-11-19 | Page | $35 | $70 | Comp value | Extra 20% off $95+ with code EARLYACCESS; Up to 70% Off | [link](https://web.archive.org/web/20261119073912/https://comfrt.com/products/signature-fit-sweatpants) |
| 2026-11-22 | Page | $35 | $70 | Comp value | Black Friday: 25% off apparel & accessories $95 min.; Up to 80% Off | [link](https://web.archive.org/web/20261122021416/https://comfrt.com/products/signature-fit-sweatpants) |
| 2026-11-27 | Data (.js) | $35 | $70 |  | 35/70:203 | [link](https://web.archive.org/web/20261127071005/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2026-12-08 | Data (.js) | $35 | $70 |  | 35/70:203 | [link](https://web.archive.org/web/20261208115428/https://comfrt.com/products/signature-fit-sweatpants.js) |
| 2026-12-10 | Data (.js) | $35 | $70 |  | 35/70:203 | [link](https://web.archive.org/web/20261210104742/https://comfrt.com/products/signature-fit-sweatpants.js) |
| Dec 16, 2026 (live) | Live page | $35 | $70 | Comp value | ComfrtCore™ Sale; Up to 70% Off* | [live](https://comfrt.com/products/signature-fit-sweatpants) |
| Dec 16, 2026 (live) | Live data (.js) | $35 | $70 |  | 35/70:203 | [live](https://comfrt.com/products/signature-fit-sweatpants.js) |

### Dream Cloud Pet Sofa Bed  (`/products/pet-sofa-bed`)

| Capture date | Source | Price shown | Crossed-out price | Label | Banner / sale text / variant data | Snapshot |
|---|---|---|---|---|---|---|
| 2025-08-28 | Page | $65 | $99 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250828022109/https://comfrt.com/products/pet-sofa-bed) |
| 2025-09-10 | Page | $65 | $99 | strikethrough (no label shown) | Fall Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250910205806/https://comfrt.com/products/pet-sofa-bed) |
| 2025-11-12 | Page | $59 | $99 | strikethrough (no label shown) | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251112081932/https://comfrt.com/products/pet-sofa-bed) |
| 2026-01-14 | Page | $59 | $99 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260114140559/https://comfrt.com/products/pet-sofa-bed) |
| 2026-02-16 | Page | $59 | $99 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260216190342/https://comfrt.com/products/pet-sofa-bed) |
| 2026-04-19 | Page | $59 | $99 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260419151645/https://comfrt.com/products/pet-sofa-bed) |
| 2026-05-19 | Page | $59 | $99 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260519233433/https://comfrt.com/products/pet-sofa-bed) |
| 2026-06-22 | Page | $59 | $99 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260622001415/https://comfrt.com/products/pet-sofa-bed) |
| Dec 16, 2026 (live) | Live page | $59 | $99 | Comp value | ComfrtCore™ Sale; Up to 70% Off* | [live](https://comfrt.com/products/pet-sofa-bed) |
| Dec 16, 2026 (live) | Live data (.js) | $59 | $99 |  | 59/99:2 | [live](https://comfrt.com/products/pet-sofa-bed.js) |

### Pastel Hoodie (Mega)  (`/products/pastel-collection`)

| Capture date | Source | Price shown | Crossed-out price | Label | Banner / sale text / variant data | Snapshot |
|---|---|---|---|---|---|---|
| 2025-01-21 | Page | $65 | $120 | Compare Price | New Years Sale; Up To 60% OFF | [link](https://web.archive.org/web/20250121113000/https://comfrt.com/products/pastel-collection) |
| 2025-02-18 | Page | $65 | $120 | Compare Price | Up To 60% OFF; Winter Sale | [link](https://web.archive.org/web/20250218084851/https://comfrt.com/products/pastel-collection) |
| 2025-03-22 | Page | $65 | $120 | Compare Price | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250322205604/https://comfrt.com/products/pastel-collection) |
| 2025-03-27 | Data (.js) | $59 | $120 |  | 65/120:40; 59/120:2 | [link](https://web.archive.org/web/20250327145937/https://comfrt.com/products/pastel-collection.js) |
| 2025-04-13 | Page | $65 | $120 | Compare Price | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250413010724/https://comfrt.com/products/pastel-collection) |
| 2025-04-14 | Data (.js) | $65 | $120 |  | 65/120:42 | [link](https://web.archive.org/web/20250414092559/https://comfrt.com/products/pastel-collection.js) |
| 2025-05-18 | Page | $49 | $120 | strikethrough (no label shown) | Spring Sale; Tariff Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250518051904/https://comfrt.com/products/pastel-collection) |
| 2025-05-18 | Data (.js) | $39 | $120 |  | 55/120:56; 49/120:10; 65/120:8; 45/120:5; 59/120:2; 39/120:2; 75/120:1 | [link](https://web.archive.org/web/20250518153023/https://comfrt.com/products/pastel-collection.js) |
| 2025-06-23 | Page | $59 | $100 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250623220703/https://comfrt.com/products/pastel-collection) |
| 2025-06-23 | Data (.js) | $39 | $120 |  | 65/120:35; 39/120:25; 55/120:9; 59/120:6; 45/120:4; 49/120:3; 100/120:1; 69/120:1 | [link](https://web.archive.org/web/20250623220706/https://comfrt.com/products/pastel-collection.js) |
| 2025-07-11 | Page | $65 | $120 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250711142118/https://comfrt.com/products/pastel-collection) |
| 2025-07-11 | Data (.js) | $39 | $120 |  | 65/120:37; 39/120:18; 45/120:10; 49/120:6; 55/120:6; 59/120:5; 100/120:1; 69/120:1 | [link](https://web.archive.org/web/20250711142121/https://comfrt.com/products/pastel-collection.js) |
| 2025-08-09 | Page | $65 | $120 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250809061702/https://comfrt.com/products/pastel-collection) |
| 2025-08-09 | Data (.js) | $39 | $120 |  | 65/120:43; 55/120:15; 45/120:8; 49/120:8; 59/120:7; 39/120:1; 100/120:1; 69/120:1 | [link](https://web.archive.org/web/20250809171415/https://comfrt.com/products/pastel-collection.js) |
| 2025-09-14 | Page | $59 | $120 | strikethrough (no label shown) | Fall Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250914143204/https://comfrt.com/products/pastel-collection) |
| 2025-09-19 | Data (.js) | $39 | $120 |  | 65/120:26; 55/120:19; 39/120:16; 49/120:9; 45/120:7; 59/120:5; 100/120:1; 69/120:1 | [link](https://web.archive.org/web/20250919223806/https://comfrt.com/products/pastel-collection.js) |
| 2025-10-12 | Page | $45 | $120 | strikethrough (no label shown) | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251012180330/https://comfrt.com/products/pastel-collection) |
| 2025-10-19 | Data (.js) | $49 | $120 |  | 49/120:84 | [link](https://web.archive.org/web/20251019103341/https://comfrt.com/products/pastel-collection.js) |
| 2025-11-10 | Page | $49 | $120 | strikethrough (no label shown) | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251110134437/https://comfrt.com/products/pastel-collection) |
| 2025-11-10 | Data (.js) | $49 | $120 |  | 49/120:84 | [link](https://web.archive.org/web/20251110134439/https://comfrt.com/products/pastel-collection.js) |
| 2025-12-06 | Data (.js) | $49 | $120 |  | 49/120:81; 55/120:3 | [link](https://web.archive.org/web/20251206225641/https://comfrt.com/products/pastel-collection.js) |
| 2025-12-09 | Page | $49 | $120 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20251209105927/https://comfrt.com/products/pastel-collection) |
| 2026-01-24 | Page | $49 | $99 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260124181305/https://comfrt.com/products/pastel-collection) |
| 2026-01-24 | Data (.js) | $49 | $120 |  | 49/120:78; 55/120:6 | [link](https://web.archive.org/web/20260124181307/https://comfrt.com/products/pastel-collection.js) |
| 2026-02-08 | Page | $55 | $99 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260208022302/https://comfrt.com/products/pastel-collection) |
| 2026-02-08 | Data (.js) | $45 | $120 |  | 55/120:41; 49/120:24; 59/120:18; 45/120:1 | [link](https://web.archive.org/web/20260208022306/https://comfrt.com/products/pastel-collection.js) |
| 2026-03-15 | Page | $45 | $120 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260315025542/https://comfrt.com/products/pastel-collection) |
| 2026-03-19 | Data (.js) | $39 | $120 |  | 65/120:30; 49/120:23; 55/120:14; 59/120:10; 45/120:6; 39/120:1 | [link](https://web.archive.org/web/20260319202747/https://comfrt.com/products/pastel-collection.js) |
| 2026-04-12 | Page | $39 | $120 | strikethrough (no label shown) | Spring Sale; Spring Sale: Up to 70% Off + extra 20% Off Select Styles | [link](https://web.archive.org/web/20260412234911/https://comfrt.com/products/pastel-collection) |
| 2026-04-16 | Data (.js) | $39 | $120 |  | 65/120:35; 49/120:17; 39/120:10; 45/120:9; 59/120:7; 55/120:6 | [link](https://web.archive.org/web/20260416220631/https://comfrt.com/products/pastel-collection.js) |
| 2026-05-20 | Page | $39 | $120 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260520014202/https://comfrt.com/products/pastel-collection) |
| 2026-05-20 | Data (.js) | $39 | $120 |  | 65/120:29; 39/120:22; 49/120:19; 59/120:7; 45/120:4; 55/120:3 | [link](https://web.archive.org/web/20260520014215/https://comfrt.com/products/pastel-collection.js) |
| 2026-06-17 | Page | $49 | $120 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260617173404/https://comfrt.com/products/pastel-collection) |
| 2026-11-17 | Data (.js) | $39 | $120 |  | 39/150:83; 49/120:25; 65/120:4; 55/120:3; 45/170:2; 59/120:2 | [link](https://web.archive.org/web/20261117202804/https://comfrt.com/products/pastel-collection.js) |
| 2026-11-22 | Page | $39 | $150 | Comp value | Black Friday: 25% off apparel & accessories $95 min.; Up to 80% Off | [link](https://web.archive.org/web/20261122021425/https://comfrt.com/products/pastel-collection) |
| 2026-12-10 | Data (.js) | $39 | $120 |  | 39/150:83; 49/120:25; 65/120:4; 55/120:3; 45/170:2; 59/120:2 | [link](https://web.archive.org/web/20261210082616/https://comfrt.com/products/pastel-collection.js) |
| Dec 16, 2026 (live) | Live page | $39 | $150 | Comp value | ComfrtCore™ Sale; Up to 70% Off* | [live](https://comfrt.com/products/pastel-collection) |
| Dec 16, 2026 (live) | Live data (.js) | $39 | $120 |  | 39/150:83; 49/120:25; 65/120:4; 55/120:3; 45/170:2; 59/120:2 | [live](https://comfrt.com/products/pastel-collection.js) |

### Pastel Sweatpants  (`/products/pastel-sweatpants`)

| Capture date | Source | Price shown | Crossed-out price | Label | Banner / sale text / variant data | Snapshot |
|---|---|---|---|---|---|---|
| 2025-01-16 | Page | $29 | $70 | Compare Price | New Years Sale; Up To 60% OFF | [link](https://web.archive.org/web/20250116033922/https://comfrt.com/products/pastel-sweatpants) |
| 2025-02-18 | Page | $35 | $70 | Compare Price | Up To 60% OFF; Winter Sale | [link](https://web.archive.org/web/20250218084859/https://comfrt.com/products/pastel-sweatpants) |
| 2025-03-22 | Page | $45 | $70 | Compare Price | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250322201507/https://comfrt.com/products/pastel-sweatpants) |
| 2025-03-27 | Data (.js) | $29 | $70 |  | 55/70:21; 29/70:6; 49/70:6; 45/70:5; 35/70:4 | [link](https://web.archive.org/web/20250327144536/https://comfrt.com/products/pastel-sweatpants.js) |
| 2025-04-12 | Page | $49 | $70 | Compare Price | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250412183615/https://comfrt.com/products/pastel-sweatpants) |
| 2025-04-14 | Data (.js) | $29 | $70 |  | 55/70:21; 49/70:7; 35/70:6; 45/70:4; 29/70:4 | [link](https://web.archive.org/web/20250414095942/https://comfrt.com/products/pastel-sweatpants.js) |
| 2025-05-18 | Page | $39 | $60 | strikethrough (no label shown) | Spring Sale; Tariff Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250518052010/https://comfrt.com/products/pastel-sweatpants) |
| 2025-05-18 | Data (.js) | $29 | $60 |  | 39/60:50; 29/60:15; 35/60:8; 45/60:7; 55/60:3; 60/60:1 | [link](https://web.archive.org/web/20250518052013/https://comfrt.com/products/pastel-sweatpants.js) |
| 2025-06-18 | Page | $29 | $60 | strikethrough (no label shown) | Pre-Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250618141415/https://comfrt.com/products/pastel-sweatpants) |
| 2025-06-18 | Data (.js) | $29 | $60 |  | 29/60:56; 49/60:11; 35/60:7; 45/60:4; 39/60:4; 55/60:2 | [link](https://web.archive.org/web/20250618141418/https://comfrt.com/products/pastel-sweatpants.js) |
| 2025-07-11 | Page | $29 | $60 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250711142828/https://comfrt.com/products/pastel-sweatpants) |
| 2025-07-13 | Data (.js) | $29 | $60 |  | 29/60:52; 49/60:11; 35/60:10; 39/60:7; 45/60:4 | [link](https://web.archive.org/web/20250713065925/https://comfrt.com/products/pastel-sweatpants.js) |
| 2025-08-09 | Page | $45 | $60 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250809171626/https://comfrt.com/products/pastel-sweatpants) |
| 2025-08-09 | Data (.js) | $29 | $60 |  | 49/60:22; 29/60:21; 45/60:16; 39/60:13; 35/60:12 | [link](https://web.archive.org/web/20250809171629/https://comfrt.com/products/pastel-sweatpants.js) |
| 2025-09-14 | Page | $39 | $60 | strikethrough (no label shown) | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20250914141703/https://comfrt.com/products/pastel-sweatpants) |
| 2025-09-16 | Data (.js) | $29 | $60 |  | 49/60:42; 29/60:13; 45/60:11; 35/60:10; 39/60:8 | [link](https://web.archive.org/web/20250916175123/https://comfrt.com/products/pastel-sweatpants.js) |
| 2025-10-17 | Page | $39 | $60 | strikethrough (no label shown) | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251017061917/https://comfrt.com/products/pastel-sweatpants) |
| 2025-10-17 | Data (.js) | $29 | $60 |  | 39/60:60; 35/60:13; 29/60:11 | [link](https://web.archive.org/web/20251017061922/https://comfrt.com/products/pastel-sweatpants.js) |
| 2025-11-09 | Page | $39 | $60 | strikethrough (no label shown) | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251109184106/https://comfrt.com/products/pastel-sweatpants) |
| 2025-11-16 | Data (.js) | $29 | $60 |  | 39/60:81; 29/60:3 | [link](https://web.archive.org/web/20251116184122/https://comfrt.com/products/pastel-sweatpants.js) |
| 2025-12-09 | Data (.js) | $29 | $60 |  | 39/60:73; 45/60:8; 29/60:3 | [link](https://web.archive.org/web/20251209111316/https://comfrt.com/products/pastel-sweatpants.js) |
| 2025-12-12 | Page | $39 | $60 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20251212080652/https://comfrt.com/products/pastel-sweatpants) |
| 2026-01-16 | Page | $39 | $60 | Traditional retail | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260116065312/https://comfrt.com/products/pastel-sweatpants) |
| 2026-01-19 | Data (.js) | $29 | $60 |  | 39/60:71; 45/60:10; 29/60:3 | [link](https://web.archive.org/web/20260119104104/https://comfrt.com/products/pastel-sweatpants.js) |
| 2026-02-08 | Data (.js) | $29 | $60 |  | 45/60:64; 39/60:16; 29/60:4 | [link](https://web.archive.org/web/20260208003405/https://comfrt.com/products/pastel-sweatpants.js) |
| 2026-02-15 | Page | $45 | $60 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260215105831/https://comfrt.com/products/pastel-sweatpants) |
| 2026-03-24 | Page | $45 | $60 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260324092413/https://comfrt.com/products/pastel-sweatpants) |
| 2026-03-24 | Data (.js) | $29 | $60 |  | 45/60:50; 39/60:19; 29/60:11; 35/60:4 | [link](https://web.archive.org/web/20260324092425/https://comfrt.com/products/pastel-sweatpants.js) |
| 2026-04-16 | Page | $39 | $60 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260416221602/https://comfrt.com/products/pastel-sweatpants) |
| 2026-04-16 | Data (.js) | $29 | $60 |  | 45/60:47; 39/60:16; 29/60:13; 35/60:8 | [link](https://web.archive.org/web/20260416221614/https://comfrt.com/products/pastel-sweatpants.js) |
| 2026-05-07 | Page | $29 | $60 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260507085957/https://comfrt.com/products/pastel-sweatpants) |
| 2026-05-20 | Data (.js) | $29 | $60 |  | 45/60:39; 29/60:26; 39/60:14; 35/60:5 | [link](https://web.archive.org/web/20260520015717/https://comfrt.com/products/pastel-sweatpants.js) |
| 2026-06-17 | Page | $39 | $60 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260617173404/https://comfrt.com/products/pastel-sweatpants) |
| 2026-11-22 | Page | $35 | $60 | Comp value | Black Friday: 25% off apparel & accessories $95 min.; Up to 80% Off | [link](https://web.archive.org/web/20261122021425/https://comfrt.com/products/pastel-sweatpants) |
| 2026-12-08 | Data (.js) | — | — | | Wayback returned 'Temporarily Offline' | [link](https://web.archive.org/web/20261208121322/https://comfrt.com/products/pastel-sweatpants.js) |
| 2026-12-10 | Data (.js) | $35 | $60 |  | 35/60:119 | [link](https://web.archive.org/web/20261210092338/https://comfrt.com/products/pastel-sweatpants.js) |
| Dec 16, 2026 (live) | Live page | $35 | $60 | Comp value | ComfrtCore™ Sale; Up to 70% Off* | [live](https://comfrt.com/products/pastel-sweatpants) |
| Dec 16, 2026 (live) | Live data (.js) | $35 | $60 |  | 35/60:119 | [live](https://comfrt.com/products/pastel-sweatpants.js) |

### Snak Hoodie  (`/products/snak-hoodie`)

| Capture date | Source | Price shown | Crossed-out price | Label | Banner / sale text / variant data | Snapshot |
|---|---|---|---|---|---|---|
| 2026-06-17 | Page | $59 | $140 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260617173404/https://comfrt.com/products/snak-hoodie) |
| 2026-11-11 | Page | $59 | $140 | Comp value | Extra 20% off $95+ with code EARLYACCESS; Up to 70% Off | [link](https://web.archive.org/web/20261111141202/https://comfrt.com/products/snak-hoodie?) |
| 2026-11-12 | Page | $59 | $140 | Comp value | Extra 20% off $95+ with code EARLYACCESS; Up to 70% Off | [link](https://web.archive.org/web/20261112052523/https://comfrt.com/products/snak-hoodie?) |
| 2026-11-22 | Page | $59 | $140 | Comp value | Black Friday: 25% off apparel & accessories $95 min.; Up to 80% Off | [link](https://web.archive.org/web/20261122021425/https://comfrt.com/products/snak-hoodie) |
| 2026-11-27 | Data (.js) | $59 | $140 |  | 59/140:35 | [link](https://web.archive.org/web/20261127065821/https://comfrt.com/products/snak-hoodie.js) |
| 2026-12-08 | Data (.js) | $59 | $140 |  | 59/140:35 | [link](https://web.archive.org/web/20261208115139/https://comfrt.com/products/snak-hoodie.js) |
| 2026-12-08 | Page | $59 | $140 | Comp value | Up to 70% Off* | [link](https://web.archive.org/web/20261208162716/https://comfrt.com/products/snak-hoodie?) |
| 2026-12-08 | Page | $59 | $140 | Comp value | Up to 70% Off* | [link](https://web.archive.org/web/20261208210007/https://comfrt.com/products/snak-hoodie?) |
| Dec 16, 2026 (live) | Live page | $59 | $140 | Comp value | ComfrtCore™ Sale; Up to 70% Off* | [live](https://comfrt.com/products/snak-hoodie) |
| Dec 16, 2026 (live) | Live data (.js) | $59 | $140 |  | 59/140:35 | [live](https://comfrt.com/products/snak-hoodie.js) |

### Weighted Hoodie  (`/products/weighted-hoodie`)

| Capture date | Source | Price shown | Crossed-out price | Label | Banner / sale text / variant data | Snapshot |
|---|---|---|---|---|---|---|
| 2025-03-28 | Page | $99 | $170 | Compare Price | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250328084803/https://comfrt.com/products/weighted-hoodie) |
| 2025-04-22 | Page | $95 | $170 | Compare Price | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250422035954/https://comfrt.com/products/weighted-hoodie) |
| 2025-05-19 | Page | $85 | $170 | strikethrough (no label shown) | Spring Sale; Tariff Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250519002233/https://comfrt.com/products/weighted-hoodie) |
| 2025-08-14 | Page | $79 | $170 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250814055229/https://comfrt.com/products/weighted-hoodie) |
| 2025-12-19 | Page | $75 | $170 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20251219122738/https://comfrt.com/products/weighted-hoodie) |
| 2026-01-29 | Page | $75 | $170 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260129132102/https://comfrt.com/products/weighted-hoodie) |
| 2026-02-19 | Page | $89 | $170 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260219083156/https://comfrt.com/products/weighted-hoodie) |
| 2026-03-16 | Page | $79 | $170 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260316171018/https://comfrt.com/products/weighted-hoodie) |
| 2026-04-18 | Page | $85 | $170 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260418204535/https://comfrt.com/products/weighted-hoodie) |
| 2026-05-29 | Page | $75 | $170 | strikethrough (no label shown) | Pre-Summer Sale | [link](https://web.archive.org/web/20260529030143/https://comfrt.com/products/weighted-hoodie) |
| 2026-05-29 | Data (.js) | $75 | $170 |  | 75/170:24; 85/170:2; 79/170:2 | [link](https://web.archive.org/web/20260529030157/https://comfrt.com/products/weighted-hoodie.js) |
| 2026-06-29 | Page | $75 | $170 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260629060621/https://comfrt.com/products/weighted-hoodie) |
| 2026-07-21 | Page | — | — |  | Canadian (en-ca) version of the page; displayed prices not used | [link](https://web.archive.org/web/20260721041512/https://comfrt.com/products/weighted-hoodie) |
| 2026-11-12 | Page | $75 | $170 | Comp value | Extra 20% off $95+ with code EARLYACCESS; Up to 70% Off | [link](https://web.archive.org/web/20261112135755/https://comfrt.com/products/weighted-hoodie) |
| Dec 16, 2026 (live) | Live page | $75 | $170 | Comp value | ComfrtCore™ Sale; Up to 70% Off* | [live](https://comfrt.com/products/weighted-hoodie) |
| Dec 16, 2026 (live) | Live data (.js) | $75 | $170 |  | 75/170:28 | [live](https://comfrt.com/products/weighted-hoodie.js) |

### Pastel Paw Hoodie  (`/products/pastel-paw-hoodie`)

| Capture date | Source | Price shown | Crossed-out price | Label | Banner / sale text / variant data | Snapshot |
|---|---|---|---|---|---|---|
| 2025-05-23 | Page | $29 | $50 | Compare Price | Memorial Day Sale; Up To 70% OFF | [link](https://web.archive.org/web/20250523222429/https://comfrt.com/products/pastel-paw-hoodie) |
| 2025-06-24 | Page | $29 | $50 | Compare Price | Memorial Day Sale; Up To 70% OFF | [link](https://web.archive.org/web/20250624045314/https://comfrt.com/products/pastel-paw-hoodie) |
| 2025-09-08 | Page | $19 | $50 | strikethrough (no label shown) | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250908112043/https://comfrt.com/products/pastel-paw-hoodie) |
| 2025-10-09 | Page | $25 | $50 | strikethrough (no label shown) | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251009204930/https://comfrt.com/products/pastel-paw-hoodie) |
| 2025-11-12 | Page | $25 | $50 | strikethrough (no label shown) | 50% Off; Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251112175030/https://comfrt.com/products/pastel-paw-hoodie) |
| 2025-12-21 | Page | $25 | $50 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20251221153902/https://comfrt.com/products/pastel-paw-hoodie) |
| 2026-02-14 | Page | $29 | $50 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260214231642/https://comfrt.com/products/pastel-paw-hoodie) |
| 2026-03-14 | Page | $29 | $50 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260314131723/https://comfrt.com/products/pastel-paw-hoodie) |
| 2026-04-17 | Page | $25 | $50 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260417093026/https://comfrt.com/products/pastel-paw-hoodie) |
| 2026-05-19 | Page | $29 | $50 | strikethrough (no label shown) | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260519233433/https://comfrt.com/products/pastel-paw-hoodie) |
| 2026-06-22 | Page | $19 | $50 | strikethrough (no label shown) |  | [link](https://web.archive.org/web/20260622001415/https://comfrt.com/products/pastel-paw-hoodie) |
| Dec 16, 2026 (live) | Live page | $19 | $75 | Comp value | ComfrtCore™ Sale; Up to 70% Off* | [live](https://comfrt.com/products/pastel-paw-hoodie) |
| Dec 16, 2026 (live) | Live data (.js) | $19 | $75 |  | 19/75:48 | [live](https://comfrt.com/products/pastel-paw-hoodie.js) |

### Homepage banners

| Capture date | Banner / sale text | Snapshot |
|---|---|---|
| 2025-01-16 | New Years Sale; Up To 60% OFF | [link](https://web.archive.org/web/20250116025026/https://comfrt.com/) |
| 2025-02-14 | Up To 60% OFF; Winter Sale | [link](https://web.archive.org/web/20250214171232/https://comfrt.com/) |
| 2025-03-22 | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250322184749/https://comfrt.com/) |
| 2025-04-12 | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250412182713/https://comfrt.com/) |
| 2025-05-18 | Spring Sale; Up To 65% OFF | [link](https://web.archive.org/web/20250518053803/https://comfrt.com/) |
| 2025-06-18 | Pre-Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250618124440/https://comfrt.com/) |
| 2025-07-10 | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250710153937/https://comfrt.com/) |
| 2025-08-07 | Summer Sale; Up to 70% OFF | [link](https://web.archive.org/web/20250807200921/https://comfrt.com/) |
| 2025-09-15 | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20250915122416/https://comfrt.com/) |
| 2025-10-12 | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251012174913/https://comfrt.com/) |
| 2025-11-09 | Up to 70% OFF Sitewide | [link](https://web.archive.org/web/20251109182722/https://comfrt.com/) |
| 2025-12-12 | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20251212064724/https://comfrt.com/) |
| 2026-01-16 | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260116221127/https://comfrt.com/) |
| 2026-02-07 | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260207223002/https://comfrt.com/) |
| 2026-03-15 | (no sale banner text extracted) | [link](https://web.archive.org/web/20260315165055/https://comfrt.com/) |
| 2026-04-13 | Extra 20% Off select styles with code SPRINGSALE; Spring Sale; Spring Sale: Up to 70% Off + extra 20% Off Select Styles; The Spring Sale is Here | [link](https://web.archive.org/web/20260413000921/https://comfrt.com/) |
| 2026-05-19 | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260519232009/https://comfrt.com/) |
| 2026-06-12 | Up to 70% Off Sitewide | [link](https://web.archive.org/web/20260612170709/https://comfrt.com/) |
| 2026-07-22 | Up to 70% Off | [link](https://web.archive.org/web/20260722050254/https://comfrt.com/) |
| 2026-08-29 | Up to 70% Off | [link](https://web.archive.org/web/20260829061025/https://comfrt.com/) |
| 2026-10-24 | Up to 70% Off | [link](https://web.archive.org/web/20261024104617/https://comfrt.com/) |
| 2026-11-10 | Wayback "Temporarily Offline" | [link](https://web.archive.org/web/20261110174927/https://comfrt.com/) |
| 2026-11-12 | Extra 20% off $95+ with code EARLYACCESS; Take an extra 10% off styles you love; Take an extra 15% off farewell styles; Up to 70% Off | [link](https://web.archive.org/web/20261112135750/https://comfrt.com/) |
| 2026-12-09 | Take an extra 10% off styles you love; Take an extra 15% off farewell styles; Up to 70% Off* | [link](https://web.archive.org/web/20261209143351/https://comfrt.com/) |

## 6. What the archives show, product by product

- **Signature Hoodie:** 40 sampled archive files, 2025-01-16 to 2026-12-10. Continuous sale. Every sampled capture shows a crossed-out price, $120 from Jan 2025 through the Nov 13, 2026 data capture, then $150 on the Nov 22, 2026 page and on Dec 16, 2026. One page (Jan 19, 2026) showed $105. Page prices ranged from $39 to $65. Kelly's purchase was Oct 23, 2026. The nearest captures are Jul 24, 2026 ($49, crossed out $120) and Nov 1, 2026 ($39, crossed out $120). There is no capture from October 2026.
- **Signature Sweatpants:** 40 sampled archive files, 2025-01-16 to 2026-12-10. Continuous sale. Crossed-out price $70 in every capture from Jan 2025 through Dec 16, 2026. Page prices ranged from $29 to $49.
- **Dream Cloud Pet Sofa Bed:** 8 sampled archive files, 2025-08-28 to 2026-06-22. Continuous sale. Crossed-out price $99 in every capture from Aug 2025 through Dec 16, 2026. Page prices were $65 (Aug–Sep 2025) and $59 after that. There are no captures after June 22, 2026 until the live page on Dec 16, 2026, so nothing archived covers the Oct 23, 2026 purchase.
- **Pastel Hoodie (Mega):** 36 sampled archive files, 2025-01-21 to 2026-12-10. Continuous sale. Crossed-out price $120 in most captures from Jan 2025 to June 2026. The displayed page showed $100 (Jun 2025) and $99 (Jan–Feb 2026). From Nov 2026 the page is titled "Pastel Hoodie – Mega" and shows $150. Page prices ranged from $39 to $65.
- **Pastel Sweatpants:** 35 sampled archive files, 2025-01-16 to 2026-12-10. Continuous sale. Crossed-out price $70 (Jan–Apr 2025), then $60 (May 2025 through Dec 16, 2026). Page prices ranged from $29 to $49. One variant (Canary / M) was listed at $60 with a $60 compare-at price on May 18, 2025.
- **Snak Hoodie:** 8 sampled archive files, 2026-06-17 to 2026-12-08. Continuous sale across the available captures. Crossed-out price $140 from the first capture (Jun 17, 2026) through Dec 16, 2026, with a price of $59 every time. There are no captures before June 2026.
- **Weighted Hoodie:** 14 sampled archive files, 2025-03-28 to 2026-11-12. Continuous sale. Crossed-out price $170 in every capture from Mar 2025 through Dec 16, 2026. Page prices ranged from $75 to $99. The Jul 21, 2026 capture is the Canadian (en-ca) version, so its displayed prices were not used. The Nov 12, 2026 capture (the day of Kelly's purchase) shows $75 with $170 crossed out, labeled "Comp value".
- **Pastel Paw Hoodie:** 11 sampled archive files, 2025-05-23 to 2026-06-22. Continuous sale. Crossed-out price $50 from May 2025 through Jun 22, 2026, with page prices of $19 to $29. On Dec 16, 2026 it shows $19 with $75 crossed out. This item was returned, so it is excluded from damages except for the $9.95 shipping.

**Bottom line:** In the sampled captures, none of these products was ever offered at its crossed-out price. The "sale" ran continuously under a series of sale names, and the crossed-out price stayed the same for months or years while the selling price moved. That supports the argument that the crossed-out price was not a price at which the item was "openly and actively offered for sale, for a reasonably substantial period of time" (16 CFR 233.1(b)), and that the advertised price advantage "does not" exist (§ 13-11-4(2)(h)). The archives are samples, not a day-by-day record, and they cannot show prices before January 2025.

## 7. Kelly's purchases and advertised savings

The amounts paid come from Kelly's order pages. The crossed-out prices are the "Comp value" figures shown on the live product pages on Dec 16, 2026. Where the archived crossed-out price near the purchase date was different, the table shows that too.

| Order | Item | Qty | Line price(s) | Crossed-out price, Dec 16, 2026 | Advertised savings vs. line price (Dec 16 figure) | Crossed-out price in archive nearest purchase |
|---|---|---|---|---|---|---|
| 2516046980 (Oct 23, 2026) | Signature Hoodie, Navy / Steel / Stone | 3 | $27.20, $30.60, $27.20 | $150 | $365.00 | 120 (Nov 1, 2026 page) |
| 2516046980 (Oct 23, 2026) | Signature Sweatpants, Navy / Steel / Stone | 3 | $27.20, $30.60, $27.20 | $70 | $125.00 | 70 (Nov 3, 2026 data) |
| 2516046980 (Oct 23, 2026) | Dream Cloud Pet Sofa Bed, Cookies & Cream, S | 1 | $59.00 | $99 | $40.00 | 99 (Jun 22, 2026 page) |
| 2516054475 (Oct 23, 2026) | Pastel Hoodie – Mega (4 bundles) | 4 | $27.20, $27.20, $27.20, $27.20 | $150 | $491.20 | 150 (Nov 17, 2026 data, main variants) |
| 2516054475 (Oct 23, 2026) | Pastel Sweatpants (4 bundles) | 4 | $27.20, $27.20, $27.20, $27.20 | $60 | $131.20 | 60 (Nov 22, 2026 page) |
| 2517234955 (Nov 12, 2026) | Snak Hoodie, Black L | 1 | $59.00 | $140 | $81.00 | 140 (Nov 11–12, 2026 pages) |
| 2518687034 (Nov 26, 2026) | Weighted Hoodie, Onyx Black M | 1 | $75.00 | $170 | $95.00 | 170 (Nov 12, 2026 page) |
| | **Total** | | | | **$1,328.40** | **$1,238.40** |

Order #2516046980 was a "Signature Fit Bundle": subtotal $229.00, discount $34.35, tax $14.52, total $209.17. The line prices above are before that $34.35 discount. Order #2516054475: four Pastel Bundles at $54.40 each, subtotal $217.60, tax $16.20, total $233.80. Order #2517234955: $59 plus $9.95 shipping and $4.59 tax, total $73.54. Order #2518687034: $75 less the WELCOME20 code ($13.50), tax $3.72, total $65.22.

**Excluded:** Order #2516778068 (Nov 6, 2026), Pastel Paw Hoodie, Lavender L, was returned on Nov 27, 2026, and Kelly paid only $9.95 shipping. It is left out of the merchandise figures. The $9.95 shipping is listed separately below.

## 8. Damages

**The advertised savings are not automatically Kelly's damages.** § 13-11-19(2) lets a consumer "who suffers loss" recover "actual damages plus court costs." The advertised savings ($1,328.40 using the Dec 16, 2026 crossed-out prices, or $1,238.40 using the archived crossed-out prices nearest each purchase) measure the discount Comfrt claimed to give, not money Kelly lost. She received the items and keeps them unless she returns them. A court would want to know what she actually lost because of the pricing, and in fake-pricing cases that loss is often hard to measure. Kelly should expect Comfrt to argue that she got the goods at the price it regularly charges, so she lost nothing.

Amounts actually paid for merchandise, after discounts and codes, excluding tax and shipping:

| Order | Merchandise paid |
|---|---|
| #2516046980 | $229.00 − $34.35 = $194.65 |
| #2516054475 | $217.60 |
| #2517234955 | $59.00 |
| #2518687034 | $75.00 − $13.50 = $61.50 |
| **Total** | **$532.75** |

- **Conservative figure: $120.50 plus court costs.** This is the merchandise Kelly paid for on the two orders she can still return: the Snak Hoodie ($59.00, returnable until Dec 25, 2026) and the Weighted Hoodie ($61.50 after the code, returnable until Jan 6, 2027). It treats her loss as recoverable only where she can still hand the goods back, which avoids the argument that she kept and used everything. If she returns them, she gets that money back directly, which may be faster than a lawsuit. If she keeps them, a court may award little or nothing.
- **Stronger figure to ask for: $532.75 plus the $9.95 shipping on the returned Pastel Paw Hoodie, for $542.70, plus court costs.** This is a full refund of what she paid for the affected merchandise, on the theory that the purchases were induced by a price advantage that did not exist and that Comfrt should not keep money obtained through it (§ 13-11-2(2) lists "disgorging money or any thing of value obtained in violation of this chapter" among the Act's purposes). Kelly would offer to return the items. Expect the court to push back unless she can show a real loss. Utah small claims covers claims up to $20,000, so the amount is within the limit.
- For reference only: the advertised savings total $1,328.40 using the Dec 16, 2026 crossed-out prices. This shows the size of the claimed discount. It is not a damages figure.
- Tax and shipping (other than the $9.95) are not included in these figures. Kelly can decide whether to add them.

## 9. Gaps and limitations

- **No captures from the purchase dates themselves.** There are no October 2026 captures for any product. For the Oct 23, 2026 orders, the nearest captures are Jul 24, 2026 and Nov 1, 2026 (Signature Hoodie), and November 2026 for the others. The crossed-out price Kelly actually saw at checkout on Oct 23, 2026 is not archived. Her order pages do not show crossed-out prices.
- **Dream Cloud Pet Sofa Bed:** sampled captures run Aug 2025 to Jun 2026, plus the live page.
- **Snak Hoodie:** captures only from Jun 17, 2026 onward.
- **Pastel Paw Hoodie:** captures from May 2025 to Jun 2026 only.
- **Weighted Hoodie:** the Jul 21, 2026 capture is the Canadian version and was not used.
- Two downloads failed because the Wayback Machine returned "Temporarily Offline": the homepage capture of Nov 10, 2026 and the Pastel Sweatpants `.js` capture of Dec 8, 2026. Nearby captures cover both dates.
- Many captures from Aug to Nov 2026 are HTTP 302 redirects and contain no page content.
- The archives are a sample (about monthly), not every capture. Prices on days between captures are unknown.
- Nothing before January 2025 was checked.
- Kelly's own screenshots or promo emails from October and November 2026 would be the best proof of the crossed-out prices she saw when she bought.

## 10. Files

- `/workspace/comfrt/Comfrt_Price_Evidence.md` (this report) and `/workspace/comfrt/Comfrt_Price_Evidence.pdf`
- `/workspace/comfrt/snapshots.csv`: every sampled capture with timestamp, prices, label, banner, and snapshot URL
- `/workspace/comfrt/snap/`: downloaded archived pages; `/workspace/comfrt/live/`: live pages fetched Dec 16, 2026; `/workspace/comfrt/cdx/`: CDX capture lists
