# DefenseStack App: Build Instructions for a Coding Agent

Source of truth: the live site https://defensestackhq.com (reviewed Oct 30, 2026) and its generator (`build.py`, `tools.csv`). Do **not** invent tools, prices, counties, or sources. All data you need is in the appendices.

## 1. Goal and product summary
DefenseStack is a directory of AI and legal-tech tools for criminal defense lawyers and public defenders, plus a **county contract price tracker** (real public-defender contract prices from public records), a **"What should my office pay?" calculator**, a free list of **free and grant-funded tools**, and a weekly **beehiiv newsletter**. Revenue: labeled Featured ($49/mo or $490/yr) and Premium Spotlight ($99/mo or $990/yr) listings (waitlist only, by email), newsletter sponsorship ($75/issue or $250 for 4 issues, Stripe links), and labeled affiliate links (Sonix).

Build an installable web app (PWA) that recreates every page and feature, keeps every content rule in §9, keeps existing URLs, and adds the extensions in §11.

## 2. Recommended stack
- **Next.js (App Router) + TypeScript**: static generation (SSG) of every route for SEO parity with today's static site; React for the interactive pages.
- **Tailwind CSS** with the design tokens in §8 (or CSS variables).
- **Data as typed JSON in the repo** (`data/tools.json`, `data/contracts.json`, `data/categories.json`, `data/free-programs.json`), validated with **Zod** at build. Optional later: Cloudflare D1 (SQLite) for admin import/alerts.
- **Hosting: Cloudflare** (Workers via `@opennextjs/cloudflare`, or static export to Workers Static Assets). The current site is a single Cloudflare Worker named `defensestack` serving static files; keep the domain defensestackhq.com, apex canonical, https.
- **PWA**: web manifest + service worker (e.g. Serwist) for offline caching of data JSON and pages.
- Testing: Vitest (calculator/filter logic) + Playwright (pages), Lighthouse CI.

## 3. Routes (keep all URLs, trailing slash)
| Route | Screen |
|---|---|
| `/` | Home: county price tracker hero + table, calculator promo, category list, newsletter |
| `/tools/` | All tools, search + filters |
| `/tools/[slug]/` | Tool detail (40 tools; slugs = lowercase name, non-alphanumerics to `-`, e.g. `cocounsel-thomson-reuters`, `otter-ai`, `redo-io`) |
| `/categories/` | Category index |
| `/categories/[slug]/` | Category page with buyer intro, Featured box/waitlist, tool list |
| `/county-prices/` | Full county contract tracker with category filter |
| `/calculator/` | "What should my office pay?" |
| `/free-and-grant-funded-tools/` | Free/grant programs |
| `/get-featured/` | Pricing / waitlist |
| `/about/`, `/privacy/` (has `#affiliate-links` anchor), `/thanks/` (post-purchase), 404 page |
| `/sitemap.xml`, `/robots.txt`, `/<indexnow-key>.txt` (currently `b7e4c2d9a1f34e6c8d5a0b3f9e2c7d41.txt`), `/og-image.png` |

Category slugs: `ai-drafting`, `ai-legal-assistants`, `digital-evidence-review`, `ediscovery`, `legal-research`, `practice-management`, `public-defender-ai`, `public-defense-case-management`, `transcript-summaries`, `transcription`.
Category display names (home shows counts): AI drafting (motions & discovery) (2), AI legal assistants (5), Body-cam, jail-call & digital evidence review (3), Legal research (6), Practice management & billing (5), Public defender AI platforms (1), Public defender case management (5), Transcript & deposition summaries (1), Transcription & redaction (5), eDiscovery (7). Note `tools.csv` uses shorter raw category labels (e.g. "Body-cam/jail-call evidence review", "Transcription/redaction", "Public defender AI"); build a mapping raw label → {slug, display name} by reading `build.py` (CATS mapping) rather than guessing.

## 4. Data schemas
```ts
type Tool = {
  slug: string; name: string; url: string;          // official site
  category: CategorySlug;
  publicPricing: string;          // verbatim, e.g. "No public price; see county contracts"
  cjisNote: string;               // CJIS / confidentiality note, verbatim
  pricingSource: string;          // one or more URLs separated by " ; "
  urlStatus: string;              // e.g. "200 OK 2026-10-26"
  cjisStated: boolean;            // csv "yes"/"no"
  lastChecked: string;            // ISO date
  hasPublicPrice: boolean;        // derived (19 of 40 true on live site); derive exactly as build.py does
  affiliateUrl?: string;          // Sonix only today; read from build.py
  featured?: boolean;             // paid; none live today
};
type Contract = {
  county: string; tool: string; cat: ContractCategory; // "AI legal assistant" | "AI transcription / digital evidence" | "Case management" | "Legal research"
  amount: string; term: string;   // verbatim text
  src: string; url: string;       // source label + link (REQUIRED)
  ver: boolean;                   // verified against primary county record
  annual: number | null;          // comparable one-year figure, else null (excluded from range)
  seats: number | null;           // office size if stated
  note: string; caveat: string;   // caveat shown in red when non-empty
  date?: string; seatsText?: string; status?: string; // county-prices table columns ("Not stated" when unknown); take from build.py contract rows
};
type FreeProgram = { tool: string; category: string; summary: string; sourceLabel: string; sourceUrl: string; checked: string };
```
Sample tool (from tools.csv):
```json
{"name":"Reduct","url":"https://reduct.video","category":"Transcription/redaction","publicPricing":"Personal $12/editor/mo and Professional $40/editor/mo (annual billing saves 20%); Enterprise seat-based plans from $75/editor/mo, plus project- and utilization-based pricing","cjisNote":"SOC 2 Type II certified; HIPAA-compliant transcription available. CJIS not stated","pricingSource":"https://reduct.video/pricing ; https://reduct.video/security","urlStatus":"200 OK 2026-10-26","cjisStated":false,"lastChecked":"2026-10-26"}
```
Sample contracts (verified, unverified, caveat):
```json
[
 {
  "county": "Riverside County, CA",
  "tool": "JusticeText",
  "amount": "$150,000 (FY25/26); renewals up to $165,000/yr; $645,000 total",
  "term": "Site-wide PD license, Jul 2025 to Jun 2026, 3 optional renewals to Jun 2029",
  "src": "Board of Supervisors item 3.33, Aug 26, 2025",
  "url": "https://media.rivcocob.org/proceeds/2025/p2025_08_26_files/03.33001.pdf",
  "ver": true,
  "annual": 150000,
  "seats": null,
  "note": "FY25/26 amount; renewals up to $165,000/yr",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Cumberland County, PA",
  "tool": "JusticeText",
  "amount": "$17,300",
  "term": "One-year PD contract, indigent defense grant, approved Jul 2025",
  "src": "News report (GovTech / The Sentinel), not a county record",
  "url": "https://www.govtech.com/artificial-intelligence/cumberland-county-pa-turns-to-ai-to-handle-caseload",
  "ver": false,
  "annual": 17300,
  "seats": null,
  "note": "One-year contract",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Rensselaer County, NY",
  "tool": "Westlaw (Thomson Reuters)",
  "amount": "~$89.67 per user per month; $140,000 listed in contract schedule",
  "term": "May 1, 2025 to Apr 2028 (3 yrs)",
  "src": "County Legislature contracts packet resolution",
  "url": "https://www.rensselaercounty.org/wp-content/uploads/Contracts-Packet-38.pdf",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Excluded from yearly comparison",
  "caveat": "The $140,000 figure may cover more than this one agreement.",
  "cat": "Legal research"
 }
]
```
Totals today: 36 contracts, 17 tools, 4 categories (AI legal assistant 1; AI transcription / digital evidence 21; Case management 9; Legal research 5); 33 verified, 3 not primary-verified; 18 have a comparable `annual`; 5 state `seats`. Compute these counts from data, never hard-code them.

Free programs (verbatim from live page, "Checked Oct 30, 2026"):
- **Longeye** (Body-cam/jail-call evidence review): Public Defense Grant: approved offices receive a $50,000 grant that covers a full year of the full Longeye platform, with no obligation. Open to public defender offices and legal-defense nonprofits, among others. Source: longeye.com/public-defense-grant (vendor page). Eligibility and approval are decided by Longeye.
- **FrameCounsel** (Public defender AI): Public Defender Pilot Program: qualified PD offices get 6 months of full access free, then $49 per seat per month. Offices with 8 or more seats are told to contact FrameCounsel about volume pricing. Source: framecounsel.com/pricing (vendor page).

## 5. Components
`SiteHeader` (logo "DEFENSESTACK" + nav: Tools, Categories, County prices, Calculator, Get featured, About; horizontally scrollable on mobile) · `SiteFooter` (Legal & Disclosures, §6.12) · `NewsletterEmbed` (beehiiv) · `ToolCard` · `ToolFilters` · `ToolDetail` · `AffiliateDisclosure` · `CategoryIntro` · `FeaturedBox` / `WaitlistCallout` · `ContractTable` (+ `SourceCell`, `StatusBadge`, `CaveatText`) · `CategoryFilter` · `Calculator` (`CalcInputs`, `CalcSummary`, `CalcTable`) · `PricingCard` grid · `FreeProgramCard` · `Breadcrumbs` + JSON-LD · `Analytics` (GA4) · `Seo` (meta/OG/canonical).

## 6. Page-by-page spec (copy is verbatim from the live site)
### 6.1 Home `/`
- H1 **"What counties actually pay for defense AI"**. Intro: "Real public-defender contract prices, sourced from county agendas and board records. 33 verified against primary records." (count computed). CTAs: "Get new county contracts weekly (free)" (scroll to newsletter) or "check what your office should pay" (→ /calculator/).
- Contract table (columns: County, Tool, Category, Amount, Term / scope, Seats, Date, Source, Status), then link "Full tracker, including unverified entries" → /county-prices/.
- Promo card: "New: What should my office pay? Free calculator. Enter your office size and see what comparable counties paid, with every figure linked to its public record. Made by DefenseStack" button "Open the calculator".
- "Browse 40 tools" → "Search and filter all tools"; list of categories with counts.
- Spotlight slot (paid, labeled) only if a Spotlight exists (none today).
- Newsletter: "The DefenseStack weekly" — "New tools, price changes, and public county contracts, once a week. Free."
- Meta description: "AI and legal-tech tools for criminal defense lawyers and public defenders, with real county contract prices from public records."

### 6.2 All tools `/tools/`
H1 "All tools"; link "Free and grant-funded tools for public defender offices". Controls: text search (`q`), category select ("All categories / tasks" + 10 categories), checkbox "Has public price", checkbox "CJIS stated", live count "N tools". Cards show name, category, pricing text (or "Quote / check site", plus "(see county contracts)" when the tool has contracts), "CJIS stated" tag. Newsletter form here (one per page).

### 6.3 Tool detail `/tools/[slug]/`
Category label, H1 name. If affiliate: disclosure box first: "Disclosure: DefenseStack earns a commission if you sign up for Sonix through the link below, at no extra cost to you. It doesn't affect our listing, prices, sources or notes." Details: Official site (URL), "Affiliate link" label on affiliate button, Public pricing, Pricing source (linked), CJIS / confidentiality note + "Ask the vendor about CJIS compliance, data retention and whether your data trains models before uploading discovery." "Pricing and security notes read from the vendor's official pages. Last checked {date}." Contracts for this tool (if any) with sources. "Are you {Name}? Claim or correct this listing." (mailto defensestack@agentmail.to).

### 6.4 Categories
Index lists all categories. Category page: H1 display name, `CategoryIntro` (buyer intro + "Key buying questions" bullets + "What counties have paid (verified public records)" paragraph — copy per category lives in `build.py`; port it verbatim), waitlist callout "Featured spots are limited. Waitlist open. Join the waitlist", then "All {Category} tools" list. If any Featured tools exist, render them in a separate red-bordered box labeled "Featured" ABOVE the regular list; the regular list order must not change.

### 6.5 County prices `/county-prices/`
H1 "What counties actually pay for defense AI". Intro: "Public contract prices for AI and legal-tech tools bought by public defender offices. {33} of {36} entries, covering {17} tools in {4} categories, are verified against the county's own agenda, minutes or board document; the rest are clearly marked. Unknown dates and seat counts are shown as "Not stated". Rows with caveats are flagged in red." Category filter (All categories + 4). Table as home. Status: "Verified (primary record)" or a visible not-primary-verified label. Every Source cell is a link (`target=_blank rel="nofollow noopener"`). Plus the extension: CSV download (approved): county prices with source URLs, verification status, and a not-legal-advice note.

### 6.6 Calculator `/calculator/` — see §7.2
H1 "What should my office pay?" sub "Made by DefenseStack". "Free. No vendor pays to influence these results. Every figure comes from a public contract and links to its source." Then the "Honest limits" warning box (computed counts): "we now have 36 public contracts covering 17 tools across 4 categories (…). Only 18 state a one-year, per-year or monthly figure we can compare; the rest are multi-year totals, contract increases, per-user rates or have caveats, so they are listed but left out of the yearly range and per-seat figures. Office size is stated in only 5 comparable contracts, and most tools have just one to three data points. Many dates and seat counts are not stated in the records. 3 of the 36 are not verified against a primary county record and are flagged. We don't yet have county population or caseload data, so "closest match" is by office size where known. Treat this as a starting point for negotiation, not a quote." JSON-LD `WebApplication`, free offer.

### 6.7 Free and grant-funded tools
H1 "Free and grant-funded AI tools for public defender offices". Intro: "Some vendors listed on DefenseStack offer free access or grants to public defender offices. Each entry below links to the vendor's own page, where we read the terms. Checked Oct 30, 2026." Cards (§4). Closing: "Terms can change. Confirm eligibility and terms with the vendor before applying. No vendor paid to appear on this page. Nothing here is legal advice; check your ethics obligations, protective orders and vendor terms before using any tool with client data." "Know of another free program or grant for a listed tool? Send it to us with a link to the source. See also what counties actually pay and the calculator."

### 6.8 Get featured
H1 "Get featured on DefenseStack". "Every tool relevant to criminal defense can be listed for free. Paid options put your tool in front of defense lawyers and public defenders." Four cards (grid auto-fit min 220px):
1. **Basic listing — Free**: Standard listing in the directory; Claim and correct your listing. Button "Claim your listing".
2. **Featured — $49/mo or $490/yr (2 months free)** (red top border): Shown in a labeled Featured box at the top of your category; "Featured" label. "Featured spots are limited. Waitlist open." Button "Join the waitlist".
3. **Premium Spotlight — $99/mo or $990/yr (2 months free)**: Everything in Featured; Homepage spotlight slot; Mention in the newsletter. "Spots are limited. Waitlist open." "Join the waitlist".
4. **Newsletter sponsorship — $75/issue or $250 for 4 issues**: Sponsor slot in the newsletter; Clearly labeled "Sponsored". Buttons "Buy 1 issue" → https://buy.stripe.com/fZuaEX584bFqdmA53p0x204, "Buy 4-issue pack" → https://buy.stripe.com/8x228r7gcfVGfuI9jF0x205.
Then dark callout: "Featured spots are limited. Waitlist open. Featured placement is capped in each category. Join the waitlist and we'll email you when your category opens." "How paid placements work: Paid placement is always labeled "Featured" or "Sponsored." No vendor can pay to influence our rankings, prices, sources or notes. Featured tools appear in a separate labeled box above the regular list, which stays in the same order." "Prices in USD; sales tax added at checkout where applicable. Prefer an invoice? Invoices are available on request." Contact (#contact): "Questions, invoices, or custom sponsorships: email us. defensestack@agentmail.to".
**Waitlist flow:** all waitlist buttons are `mailto:defensestack@agentmail.to?subject=Featured%20waitlist` (use subject "Spotlight waitlist" for Spotlight only if the owner approves; live site uses the Featured subject). Never show spot counts or "N left". No checkout for Featured/Spotlight.

### 6.9 About
H1 "About DefenseStack", "DefenseStack shows what public defense offices actually pay for technology." Sections: problem paragraph ("Vendors know what every county pays; offices usually don't…"), "What we publish" (County prices, The tool directory, The calculator, The weekly newsletter), "How we verify" (every price entry links to its public record; Verified only after reading the primary record; otherwise labeled Unverified; ambiguous figures get a caveat; vendor list prices marked vendor-published and not treated as contract prices), "How paid placement works", corrections invite, "Submit a contract". Port full copy from site/about.

### 6.10 Privacy (with `#affiliate-links`), Thanks ("Thanks! We'll set up your placement within 1 business day and email you to confirm details. Questions? defensestack@agentmail.to · Back to DefenseStack"), 404.

### 6.12 Footer (every page), dark
"Legal & Disclosures": **Paid listings.** Basic listings are free. Vendors can pay for Featured or Spotlight placement or newsletter sponsorship. Paid placement is always labeled "Featured" or "Sponsored." No vendor can pay to change our rankings, prices, sources or notes. **Affiliate links.** Some links on DefenseStack are affiliate links, including links to Sonix. If you sign up or buy through one, we may earn a commission at no extra cost to you. Affiliate links are always labeled "Affiliate link" where they appear, with a disclosure next to them. Commissions never affect which tools we list, how we rank or describe them, or the prices, sources and notes we publish. See how we handle this (→/privacy/#affiliate-links). **Accuracy; not legal advice.** Prices and features change. Confirm with the vendor and the source record before relying on them. Nothing on this site is legal advice or a recommendation for any matter. Check your ethics obligations, protective orders and vendor terms before using any tool with client data. **Trademarks.** … **Privacy.** We collect only what you give us … we don't sell it. Unsubscribe anytime. Privacy policy. "Follow DefenseStack: LinkedIn (https://www.linkedin.com/company/defensestackhq) · YouTube (https://www.youtube.com/@defensestackhq) · TikTok (https://www.tiktok.com/@defensestackhq)" (target=_blank rel=noopener). "Published by Jared X. · defensestack@agentmail.to · About · Privacy · © 2026 DefenseStack".

## 7. Interactive features (exact logic)
### 7.1 Tool search/filter (`/tools/`)
Visible iff: (query empty OR lowercase searchable text `includes(query.toLowerCase())`) AND (category empty OR equal) AND (!hasPublicPrice filter OR tool.hasPublicPrice) AND (!cjis filter OR tool.cjisStated). Update on every `input` event; show "{n} tools". Order: alphabetical by name (as live). Sort control is an optional extension (name / category / last checked) — never sort by "best".

### 7.2 Calculator (ported from live JS; keep identical)
Inputs: Category select `cc` (All + 4 contract categories), Tool select `ct` (All + distinct contract tool names, sorted), number "Attorneys / users in your office" `cs` (s = number or 0), checkbox "Verified only" `cv`. Recompute on any input.
1. `r = D.filter(d => (!c || d.cat===c) && (!t || d.tool===t) && (!v || d.ver))`. If empty: card "No public contracts match yet. Know of one? Send it in" (mailto).
2. `rc = r.filter(annual !== null)`; `a = rc.annual` sorted ascending; median = middle or mean of two middles.
3. Card "What comparable counties paid": if a.length: "**Annual range:** {f(min)} to {f(max)} across {n} comparable contract(s) (median {f(mid)}). Some are not-to-exceed caps or year-1 figures, not final spend." else muted "None of these contracts state a comparable one-year figure, so no annual range is shown." If r.length > a.length: "{k} more matching contract(s) is/are listed below but left out of the range (multi-year totals, increases, per-user rates or caveats)."
4. Per-seat: `ps = rc.filter(seats).map(p = annual/seats)`. If any: list "{f(p)} per attorney/user per year: {county} ({seats} seats, {f(annual)}). Source: {link + Verified / Not primary-verified}". If s>0: lo=min p, hi=max p → "**For {s} attorney(s):** applying those per-seat rates gives roughly {f(lo*s)}[ to {f(hi*s)}] a year. This is a simple extrapolation from only {n} data point(s); vendors often price site-wide, so your real quote may differ." If no ps: "None of these contracts state office size, so no per-seat figure is available."
5. Table heading "Closest matches first" (s>0) or "All matching contracts". Sort: rows with annual null last; if s>0 then by `seats ? |ln(seats/s)| : 99` ascending; then annual ascending. Columns: County | Tool / category | Per year (f(annual) or "Not compared", note, red "Caveat: …") | Office size ("{n} seats" or "Not stated") | Contract amount / term | Source.
`f(n) = '$' + Math.round(n).toLocaleString('en-US')`. Escape all text.

### 7.3 County prices filter: category select filters rows; counts in intro computed from full data.
### 7.4 Newsletter: beehiiv embed `<script async src="https://subscribe-forms.beehiiv.com/v3/loader.js" data-beehiiv-form="ccd65dc6-1206-4927-b209-539f530ed1be">` heading "Get new county contracts weekly (free)", "New tools, price changes, and public county contracts, once a week. Free. Unsubscribe anytime." Max one form per page; currently on home, calculator, free tools, /tools/, /about/. Lazy-load client-side.
### 7.5 Analytics: GA4 `G-J8EC6J8GPT` via gtag on every page (next/script afterInteractive). Suggested events: calculator_run, waitlist_click, affiliate_click, newsletter_view.
### 7.6 Affiliate links: `rel="sponsored nofollow noopener"`, "Affiliate link" label beside the link, disclosure box above on tool page.

## 8. Design tokens (from live style.css)
- Colors: header/footer bg `#1f1f1f`, header bottom border `4px #d62828`; primary red `#d62828` (buttons, H1 left border 6px, card top border 3px, featured box 2px border); link `#c1121f`; header link hover `#ff4d4d`; footer link `#ff6b6b`, footer text `#bbb`; page bg `#f4f4f4`; text `#1e1e1e`; headings `#1f1f1f`; table header bg `#2b2b2b` text `#fff`; borders `#ddd`/`#e3e6eb`; muted `#5b6573`; warning box bg `#fff6e0` border `#f0d58a`; warning text `#9a6700` (600); tag bg `#eef1f5`; cards `#fff`.
- Font: `system-ui, -apple-system, Segoe UI, Roboto, sans-serif`, line-height 1.6; H1 line-height 1.2; logo bold 1.15rem uppercase letter-spacing .5px.
- Layout: container max-width 1040px, padding 1rem; cards radius 10px padding 1rem margin .6rem 0; grid `repeat(auto-fill,minmax(260px,1fr))` gap .8rem; pricing grid `auto-fit,minmax(220px,1fr)` gap 16px, pricing card radius 8px, top border 4px (`#1f1f1f`, hot = `#d62828`), price 1.6rem/800; buttons red, white, bold, radius 6px, padding .6rem 1rem; pills radius 99px .8rem.
- Tables: full width, collapse, .92rem, cell padding .5rem, wrapped in horizontal-scroll container on mobile. Nav: no wrap, horizontal scroll. Mobile-first; all grids collapse to 1 column naturally.

## 9. Content rules (must be preserved; add automated checks)
1. Every price (contract or vendor) links its source; build fails if `url`/`pricingSource` is missing.
2. Anything not primary-verified shows a visible "Not primary-verified"/"Unverified" label; offer "Verified only" filters.
3. No vendor can pay to change prices, rankings, sources, or notes; Featured/Sponsored is always labeled and in a separate box; regular list order is unaffected by payment.
4. Never use the word "neutral" anywhere (add a lint/test that greps built output).
5. No county-vs-county ranking (no "cheapest county", leaderboards, or ordinal ranks); sorting by office-size similarity/amount in the calculator is allowed as on the live site.
6. Not-legal-advice notes stay in the footer, calculator, free-tools page, and CSV.
7. Affiliate links labeled with disclosure. No spot counts on waitlists. Don't invent data.

## 10. SEO
Per-page unique `<title>` "{Page} | DefenseStack" and unique meta descriptions; canonical https apex; OG image `/og-image.png`; JSON-LD Organization (`email defensestack@agentmail.to`), BreadcrumbList on every page, WebApplication on calculator; `sitemap.xml` of all routes; `robots.txt` (Allow all + Sitemap); serve the IndexNow key file and ping IndexNow (api.indexnow.org) with changed URLs after each deploy; 301 http→https and www→apex; favicon.

## 11. App extensions (new; not on the live site)
- **Saved tools / favorites** (localStorage, no account).
- **Compare view**: pick 2–4 tools; side-by-side pricing text, source, CJIS note, last checked, linked contracts. No "winner".
- **Offline**: PWA caches pages + data JSON; "data as of {date}" banner.
- **New-contract alerts**: opt-in via the existing beehiiv newsletter first; later web push by category/tool, driven by a `contracts.json` diff.
- **Admin data import**: protected route (Cloudflare Access) to upload tools CSV / contracts CSV, validate with Zod (source URL required, `ver` required), preview diff, commit; review-only, no auto-publish.
- CSV export of county prices (approved), "last verified" dates and link-health status (approved in principle).

## 12. Acceptance criteria
- All sitemap URLs return 200 at the same paths; nav/footer identical in copy.
- Tool filter and calculator produce the same output as the live site for the same inputs (write unit tests from `contracts.json`, e.g. All/All/0/unchecked → 18 comparable contracts in the range).
- Every price cell has a working link; 3 unverified rows labeled; caveats in red.
- No occurrence of "neutral"; no ranking language; no spot counts.
- GA4 fires; beehiiv form renders once per page; Stripe links correct; waitlist mailto correct.
- Lighthouse ≥ 90 performance/accessibility/SEO/best practices; installable PWA; works offline after first visit; responsive at 360px.

## 13. Build order
1. Scaffold Next.js + TS + Tailwind, tokens, header/footer. 2. Import data (appendices) with Zod schemas and build-time rule checks. 3. Static pages (about, privacy, thanks, get-featured, free tools). 4. Tools list + detail + categories. 5. County prices table + CSV. 6. Calculator with tests. 7. Newsletter, GA4, SEO, sitemap, IndexNow, redirects. 8. PWA/offline. 9. Extensions (favorites, compare, alerts, admin). 10. Lighthouse/a11y pass; deploy to Cloudflare preview; owner approval before switching production.

## Appendix A: contracts.json (36 rows, from live calculator data)
```json
[
 {
  "county": "Riverside County, CA",
  "tool": "JusticeText",
  "amount": "$150,000 (FY25/26); renewals up to $165,000/yr; $645,000 total",
  "term": "Site-wide PD license, Jul 2025 to Jun 2026, 3 optional renewals to Jun 2029",
  "src": "Board of Supervisors item 3.33, Aug 26, 2025",
  "url": "https://media.rivcocob.org/proceeds/2025/p2025_08_26_files/03.33001.pdf",
  "ver": true,
  "annual": 150000,
  "seats": null,
  "note": "FY25/26 amount; renewals up to $165,000/yr",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Riverside County, CA",
  "tool": "JusticeText",
  "amount": "$175,000",
  "term": "Site-wide PD license (~200 attorneys + staff, up to 240 hrs media/person/yr), Aug 2024 to Jun 2025",
  "src": "Board of Supervisors item 3.55, Aug 27, 2024",
  "url": "https://media.rivcocob.org/proceeds/2024/p2024_08_27_files/03.55001.pdf",
  "ver": true,
  "annual": 175000,
  "seats": 200,
  "note": "Aug 2024 to Jun 2025 term; ~200 attorneys per board item",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "DuPage County, IL",
  "tool": "JusticeText",
  "amount": "Not to exceed $50,000",
  "term": "PD audiovisual evidence software, Jul 2025 to Jun 2026 (sole source)",
  "src": "Judicial & Public Safety Committee minutes, Jun 3, 2025 (JPS-P-0026-25)",
  "url": "https://dupage.legistar.com/View.ashx?GUID=737142A8-7F90-4561-9E25-CD51AF891005&ID=1249780&M=MADA",
  "ver": true,
  "annual": 50000,
  "seats": null,
  "note": "Not-to-exceed cap for 1 year",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "DuPage County, IL",
  "tool": "JusticeText",
  "amount": "Not to exceed $45,000",
  "term": "PD licenses, Jul 2024 to Jun 2025 (sole source)",
  "src": "County Legistar agenda document",
  "url": "https://dupage.legistar.com/View.ashx?GUID=FFA8423B-8986-4B79-80F1-66412330C3BC&ID=1133767&M=A",
  "ver": true,
  "annual": 45000,
  "seats": null,
  "note": "Not-to-exceed cap for 1 year",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Wayne County, NY",
  "tool": "JusticeText",
  "amount": "$13,500/yr",
  "term": "Office-wide license renewal, Dec 2025 to Nov 2027 (state discovery grant)",
  "src": "Public Safety Committee agenda, Oct 7, 2025 (PD10RES03)",
  "url": "https://www.waynecountyny.gov/AgendaCenter/ViewFile/Agenda/_10072025-1408",
  "ver": true,
  "annual": 13500,
  "seats": null,
  "note": "Per year",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Cumberland County, PA",
  "tool": "JusticeText",
  "amount": "$17,300",
  "term": "One-year PD contract, indigent defense grant, approved Jul 2025",
  "src": "News report (GovTech / The Sentinel), not a county record",
  "url": "https://www.govtech.com/artificial-intelligence/cumberland-county-pa-turns-to-ai-to-handle-caseload",
  "ver": false,
  "annual": 17300,
  "seats": null,
  "note": "One-year contract",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "McLean County, IL",
  "tool": "JusticeText",
  "amount": "$3,600/yr (3 users) per casesearch.ai",
  "term": "Software License Agreement approved; amount not shown in minutes",
  "src": "Justice Committee minutes, Feb 6, 2024 (approval only)",
  "url": "https://www.mcleancountyil.gov/ArchiveCenter/ViewFile/Item/10077",
  "ver": false,
  "annual": 3600,
  "seats": 3,
  "note": "Per year, 3 users (secondary figure)",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Blair County, PA",
  "tool": "JusticeText",
  "amount": "$8,000 per casesearch.ai",
  "term": "Site-wide, Mar 2026 to Feb 2027",
  "src": "Secondary: casesearch.ai (county record not located)",
  "url": "https://casesearch.ai/blog/justicetext-pricing",
  "ver": false,
  "annual": 8000,
  "seats": null,
  "note": "Mar 2026 to Feb 2027 (secondary figure)",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Rensselaer County, NY",
  "tool": "Westlaw (Thomson Reuters)",
  "amount": "~$89.67 per user per month; $140,000 listed in contract schedule",
  "term": "May 1, 2025 to Apr 2028 (3 yrs)",
  "src": "County Legislature contracts packet resolution",
  "url": "https://www.rensselaercounty.org/wp-content/uploads/Contracts-Packet-38.pdf",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Excluded from yearly comparison",
  "caveat": "The $140,000 figure may cover more than this one agreement.",
  "cat": "Legal research"
 },
 {
  "county": "Rensselaer County, NY",
  "tool": "CoCounsel (Thomson Reuters)",
  "amount": "$603/month first 12 months, +5% annually",
  "term": "May 2025 to Apr 2028 (3 yrs)",
  "src": "County Legislature contracts packet resolution (same as Westlaw)",
  "url": "https://www.rensselaercounty.org/wp-content/uploads/Contracts-Packet-38.pdf",
  "ver": true,
  "annual": 7236,
  "seats": 3,
  "note": "Year 1: $603/month x 12; +5% annually after",
  "caveat": "",
  "cat": "AI legal assistant"
 },
 {
  "county": "Wayne County, NY",
  "tool": "Westlaw (Thomson Reuters)",
  "amount": "$126,181.08 total ($3,401.95/month yr 1, +3%/yr)",
  "term": "Nov 1, 2025 to Oct 31, 2028",
  "src": "Public Safety Committee agenda (PD10RES01)",
  "url": "https://www.waynecountyny.gov/AgendaCenter/ViewFile/Agenda/_10072025-1408",
  "ver": true,
  "annual": 40823.4,
  "seats": null,
  "note": "Year 1: $3,401.95/month x 12; +3%/yr after",
  "caveat": "",
  "cat": "Legal research"
 },
 {
  "county": "Wayne County, NY",
  "tool": "NYSDA case management system",
  "amount": "$28,265 (one year)",
  "term": "Dec 5, 2025 to Dec 4, 2026",
  "src": "Public Safety Committee agenda",
  "url": "https://www.waynecountyny.gov/AgendaCenter/ViewFile/Agenda/_10072025-1408",
  "ver": true,
  "annual": 28265,
  "seats": 23,
  "note": "One year; includes support and cloud storage",
  "caveat": "",
  "cat": "Case management"
 },
 {
  "county": "Warren County, NY",
  "tool": "Westlaw (Thomson Reuters)",
  "amount": "Monthly fee for all 30 licenses: $474.22 (to Jan 2027), then $3,816.00 to $4,627.86/month; PD pays 15 of 30",
  "term": "Oct 17, 2025 to Jan 31, 2029 (+2-yr option to 2031)",
  "src": "Board of Supervisors Resolution 348 of 2025",
  "url": "https://public.warrencountyny.gov/home/dynamicfolders/BOS/2025/Board%20Meetings-Resolutions/10.17.2025/R348%202025.pdf",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Excluded from yearly and per-seat comparison",
  "caveat": "The fee covers all 30 licenses (shared with DA, County Attorney, DSS); the public defender has 15.",
  "cat": "Legal research"
 },
 {
  "county": "Warren County, NY",
  "tool": "Lexis+ (LexisNexis)",
  "amount": "$774/mo (2025), $813/mo (2026), $854/mo (2027)",
  "term": "Jan 1, 2025 to Dec 31, 2027",
  "src": "Board of Supervisors Resolution 456 of 2024",
  "url": "https://public.warrencountyny.gov/home/dynamicfolders/BOS/2024/Board%20Meetings-Resolutions/12.20.2024/R456%202024.pdf",
  "ver": true,
  "annual": 9288,
  "seats": null,
  "note": "2025: $774/month x 12. Lexis+ AI not included",
  "caveat": "",
  "cat": "Legal research"
 },
 {
  "county": "Ulster County, NY",
  "tool": "Axon",
  "amount": "$216,688.80",
  "term": "2026-2030 appropriations",
  "src": "County Legislature Resolution 591",
  "url": "https://legislature.ulstercountyny.gov/wp-content/uploads/2025/11/591-25-1.pdf",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Multi-year total; no yearly figure stated. Axon product not named",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Steuben County, NY",
  "tool": "Axon Justice Premier",
  "amount": "$247,115",
  "term": "60 months",
  "src": "County resolution (August, year not shown)",
  "url": "https://www.steubencountyny.gov/DocumentCenter/View/7813/August-Resolution-7-PDF",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "60-month total; no yearly figure stated",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Franklin County, OH",
  "tool": "Axon Evidence",
  "amount": "$953,672.80 NTE (initial PO $190,735)",
  "term": "5 years",
  "src": "Board of Commissioners Resolution R17276",
  "url": "https://crms.franklincountyohio.gov/RMSWeb/pdfs/R17276.pdf",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "5-year not-to-exceed; no yearly figure stated",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Lake County, IL",
  "tool": "Axon (cloud digital evidence storage)",
  "amount": "$66,527.74",
  "term": "Not stated",
  "src": "County Board joint resolution 24-0677",
  "url": "https://lakecounty.legistar.com/LegislationDetail.aspx?From=RSS&FullText=1&GUID=7609F2BD-B818-4943-B94C-34BCE050AD3D&ID=6699282",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Term not stated, so no yearly figure",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Fresno County, CA",
  "tool": "Axon Justice Premier",
  "amount": "NTE $1,400,544",
  "term": "Oct 6, 2026 to Oct 5, 2031",
  "src": "Board of Supervisors file 26-0819",
  "url": "https://fresnocounty.legistar.com/LegislationDetail.aspx?FullText=1&GUID=ABE5E689-EC78-406E-8E2F-6B937C5B4C3D&ID=8255741&Options=&Search=",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Excluded from yearly comparison",
  "caveat": "Recommended action; final board vote not confirmed.",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Stanislaus County, CA",
  "tool": "Axon Attorney Premier (incl. Transcription Assistant)",
  "amount": "$612,012 ($104,220 yr 1; $126,948/yr after)",
  "term": "Jul 1, 2025 to Jun 30, 2030",
  "src": "Board of Supervisors agenda item B13",
  "url": "https://www.stancounty.com/bos/agenda/2025/20250520/B13.pdf",
  "ver": true,
  "annual": 126948,
  "seats": null,
  "note": "Per year after year 1 ($104,220 in yr 1)",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Cook County, IL",
  "tool": "Journal Technologies eDefender / case mgmt",
  "amount": "Increase $1,301,572.34; prior authority $2,999,077.96",
  "term": "Extension Oct 21, 2023 to Oct 20, 2026",
  "src": "Board of Commissioners file 23-4243",
  "url": "https://cook-county.legistar.com/LegislationDetail.aspx?GUID=D574D390-4AD6-46C1-A9BC-58B2D3BAD6E1&ID=6351309&Options=&Search=",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Excluded from yearly comparison",
  "caveat": "Contract increase (maintenance extension), not a full price.",
  "cat": "Case management"
 },
 {
  "county": "DuPage County, IL",
  "tool": "Journal Technologies eDefender / case mgmt",
  "amount": "$245,240",
  "term": "Dec 1, 2024 to Nov 30, 2025",
  "src": "County Board resolution JPS-P-0042-24",
  "url": "https://dupage.legistar.com/LegislationDetail.aspx?GUID=4825D0FE-7F69-4624-98C8-F380406BCC1A&ID=7022668&Options=&Search=",
  "ver": true,
  "annual": 245240,
  "seats": null,
  "note": "One year; case management + storage",
  "caveat": "",
  "cat": "Case management"
 },
 {
  "county": "DuPage County, IL",
  "tool": "Journal Technologies eDefender / case mgmt",
  "amount": "+$32,000; amended total $306,024",
  "term": "Not stated",
  "src": "County Board resolution JPS-CO-0007-26",
  "url": "https://dupage.legistar.com/LegislationDetail.aspx?GUID=725F853B-2F7E-45F2-BAB6-3C45C532720F&ID=8207923&Options=&Search=",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Excluded from yearly comparison",
  "caveat": "Storage change order: a contract increase, not a full price.",
  "cat": "Case management"
 },
 {
  "county": "El Dorado County, CA",
  "tool": "Filevine",
  "amount": "+$57,403; NTE $182,700 total",
  "term": "Extended one year (FY 2026-27)",
  "src": "Board of Supervisors file 26-0920",
  "url": "https://eldorado.legistar.com/LegislationDetail.aspx?GUID=4C3D2E8A-A0C8-4A19-80BB-EF2065AD3F2A&ID=8169598",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Extension amount and cumulative cap; not compared as a yearly price",
  "caveat": "",
  "cat": "Case management"
 },
 {
  "county": "El Dorado County, CA",
  "tool": "Karpel DEFENDERbyKarpel",
  "amount": "Hosting fee raised from $100 to $150 per user per year",
  "term": "Perpetual agreement 4040",
  "src": "Board of Supervisors file 24-1719",
  "url": "https://eldorado.legistar.com/LegislationDetail.aspx?GUID=0128804B-014F-49CC-8474-D7E08F2C7CF5&ID=6890241",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Excluded from yearly and per-seat comparison",
  "caveat": "Only a per-user hosting rate is given; user count not stated.",
  "cat": "Case management"
 },
 {
  "county": "Monterey County, CA",
  "tool": "Karpel DEFENDERbyKarpel",
  "amount": "$47,500",
  "term": "Jun 1, 2026 to May 31, 2027, auto-renews",
  "src": "Board of Supervisors file A 26-334",
  "url": "https://monterey.legistar.com/LegislationDetail.aspx?FullText=1&G=8138BA54-6F95-4EAC-8386-489031174587&GUID=85119AEF-4803-4C1B-A69D-B10EBF3D4B6B&ID=8155290&Options=&Search=",
  "ver": true,
  "annual": 47500,
  "seats": null,
  "note": "One year",
  "caveat": "",
  "cat": "Case management"
 },
 {
  "county": "Ingham County, MI",
  "tool": "Axon Justice Premier",
  "amount": "$261,806.37 total ($46,950.37 yr1; $51,301.12; $52,394.57; $54,490.35; $56,669.96)",
  "term": "5 years",
  "src": "Board of Commissioners Resolution 24-512 (adopted)",
  "url": "https://resolutions.ingham.org/storage/Portals/BC/2024%20Resolutions/24-512.doc",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "5-year total; MIDC funded; not compared",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Ingham County, MI",
  "tool": "Lexis+ with Prot\u00e9g\u00e9 (LexisNexis)",
  "amount": "$380 the first year (term unspecified in source); then approximately $3,800/month yr 2, $3,990/month yr 3, $4,190/month yr 4, $4,400/month yr 5",
  "term": "Sep 1, 2026 to Aug 31, 2031",
  "src": "Board of Commissioners Resolution 26-334 (adopted)",
  "url": "https://resolutions.ingham.org/storage/Portals/BC/2026%20Resolutions/26-334.doc",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Excluded from yearly comparison (year-1 term unspecified in source)",
  "caveat": "Resolution wording for year 1: \"$380 the first year (after a ninety percent discount)\".",
  "cat": "Legal research"
 },
 {
  "county": "Kane County, IL",
  "tool": "JusticeText",
  "amount": "$43,650 per year (3-year site-wide license; includes 3% multi-year discount)",
  "term": "Sep 1, 2026 to Aug 31, 2029",
  "src": "Judicial/Public Safety Committee packet, Resolution TMP-26-1130 (agreement attached)",
  "url": "https://www.kanecountyil.gov/Lists/Events/Attachments/7992/AG%20PKT%2026-09%20JPS.pdf",
  "ver": true,
  "annual": 43650,
  "seats": 40,
  "note": "Per year; site-wide, ~40 attorneys, up to 240 hrs media/person/yr",
  "caveat": "Committee packet; the final County Board vote (scheduled Oct 13, 2026) is not yet confirmed in a primary record.",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Lancaster County, NE",
  "tool": "Axon (software and services)",
  "amount": "Not to exceed $876,900",
  "term": "5 years from effective date (potential 5-year renewal)",
  "src": "Board of Commissioners minutes, item 7I (C-26-0642), approved 5-0",
  "url": "https://www.lancaster.ne.gov/AgendaCenter/ViewFile/Minutes/_09082026-2659",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Multi-year not-to-exceed; no yearly figure stated",
  "caveat": "Unclear whether the cap covers only the first 5 years or a potential 10-year term with renewal. Axon product not named.",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Sangamon County, IL",
  "tool": "Axon Justice",
  "amount": "$110,577 (resolution and purchase order)",
  "term": "Not stated",
  "src": "County Board Resolution 12, Sep 1, 2026, with purchase order",
  "url": "https://sangamondepartments.blob.core.windows.net/dnnfiles/Clerk/County-Board/Resolutions/2026%20Resolutions/Res%208-17%20Sept%202026.pdf?sv=2017-04-17&sr=b&si=DNNFileManagerPolicy&sig=1Sq2lcFjezl4ZJwrUhCxnwQfGfwTToOUSPTDdF6itBM%3D",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Term not stated, so no yearly figure",
  "caveat": "The board agenda lists $110,557; the resolution and purchase order say $110,577. Final board vote not shown in the scanned resolution.",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "DuPage County, IL",
  "tool": "Journal Technologies eDefender / case mgmt",
  "amount": "$372,680",
  "term": "Dec 1, 2026 to Nov 30, 2027 (fourth renewal)",
  "src": "County Board, JPS-P-0048-26 (adopted)",
  "url": "https://dupage.legistar.com/LegislationDetail.aspx?ID=8259103&GUID=EC6DE87A-6612-404D-B8A0-421B83628F7D",
  "ver": true,
  "annual": 372680,
  "seats": null,
  "note": "One year; licenses, maintenance, hosting, storage, upgrades",
  "caveat": "",
  "cat": "Case management"
 },
 {
  "county": "Santa Barbara County, CA",
  "tool": "JusticeText",
  "amount": "Not to exceed $345,000 (site-wide license)",
  "term": "Mar 1, 2026 to Feb 28, 2031 (5 years)",
  "src": "Board of Supervisors file 26-00205 (passed; minute order)",
  "url": "https://santabarbara.legistar.com/LegislationDetail.aspx?ID=7940495&GUID=CC944A79-D660-4BF5-B6C4-00FC7CE9D652",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "5-year not-to-exceed; no yearly figure",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "DuPage County, IL",
  "tool": "JusticeText",
  "amount": "Not to exceed $50,000",
  "term": "Jul 1, 2026 to Jun 30, 2027 (sole source)",
  "src": "County Board, JPS-P-0037-26 (adopted)",
  "url": "https://dupage.legistar.com/LegislationDetail.aspx?ID=8070148&GUID=F75170D3-0F03-4A14-9896-C5FDC71D07C1",
  "ver": true,
  "annual": 50000,
  "seats": null,
  "note": "Not-to-exceed cap for 1 year",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Monterey County, CA",
  "tool": "Axon (digital evidence management)",
  "amount": "$1,214,803",
  "term": "Jul 1, 2026 to Jul 31, 2035",
  "src": "Board of Supervisors file A 26-333 (passed)",
  "url": "https://monterey.legistar.com/LegislationDetail.aspx?ID=8144308&GUID=165A1C49-AA6E-4287-9D1B-41E6295255CC",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Multi-year total through Jul 2035; no yearly figure",
  "caveat": "",
  "cat": "AI transcription / digital evidence"
 },
 {
  "county": "Cook County, IL",
  "tool": "Journal Technologies eDefender / case mgmt",
  "amount": "Increase $1,004,022.22 (eDefender maintenance and support)",
  "term": "Extension Oct 21, 2026 to Oct 20, 2028",
  "src": "Board of Commissioners file 26-2213 (approved)",
  "url": "https://cook-county.legistar.com/LegislationDetail.aspx?ID=8217033&GUID=D9DDCE65-6D0F-4AC8-832D-429EEFEE4611",
  "ver": true,
  "annual": null,
  "seats": null,
  "note": "Excluded from yearly comparison",
  "caveat": "Contract increase for an extension, not a full price. Record lists FY2027 impact $502,001.11.",
  "cat": "Case management"
 }
]
```
Note: the county-prices table also shows Date, Seats text and Status columns that are stored in `build.py` contract rows; extract those from build.py when porting.

## Appendix B: tools.csv (40 tools, verbatim)
```csv
name,url,category,public_pricing,cjis_confidentiality_note,pricing_source,url_status,cjis_stated,last_checked
JusticeText,https://justicetext.com,Body-cam/jail-call evidence review,No public price; see county contracts,Not stated on public homepage (security page 404),https://www.justicetext.com/,200 OK 2026-10-26,no,2026-10-26
Reduct,https://reduct.video,Transcription/redaction,"Personal $12/editor/mo and Professional $40/editor/mo (annual billing saves 20%); Enterprise seat-based plans from $75/editor/mo, plus project- and utilization-based pricing",SOC 2 Type II certified; HIPAA-compliant transcription available. CJIS not stated,https://reduct.video/pricing ; https://reduct.video/security,200 OK 2026-10-26,no,2026-10-26
Rev,https://www.rev.com,Transcription,Essentials $29.99/seat/mo ($25.49 annual); Pro $59.99 ($47.99 annual); human $1.99/min; legal transcripts from $2.25/page,"Security page states CJIS, HIPAA, SOC 2 Type II compliance; CJIS listed on Custom plan",https://www.rev.com/pricing ; https://www.rev.com/security,200 OK 2026-10-26,yes,2026-10-26
CaseMark,https://www.casemark.com,Transcript/deposition summaries,"Summaries from $25 (medical chronologies $25 + $0.01/page, max $100); transcription $5/hr; new Para AI assistant: Standard $20/seat/mo, Pro $100/seat/mo",SOC 2 Type II; HIPAA; AES-256; states data never used for training. CJIS not stated,https://casemark.com/summaries ; https://casemark.com/pricing ; https://casemark.com/security,200 OK 2026-10-26,no,2026-10-26
Westlaw Edge,https://legal.thomsonreuters.com/en/westlaw,Legal research,"From $107.25/mo one state (3-yr term), $132 on 1-yr",Not stated in source,casesearch.ai (secondary),200 OK 2026-10-26,no,2026-10-26
CoCounsel (Thomson Reuters),https://legal.thomsonreuters.com/en/c/cocounsel,AI research/drafting,Quote / check site,Not stated in source,,200 OK 2026-10-26,no,2026-10-26
Lexis+ AI,https://www.lexisnexis.com/en-us/products/lexis-plus-protege.page,AI research/drafting,"Lexis+ Essential from $114/mo (3-yr), $152 on 1-yr",Not stated in source,casesearch.ai (secondary),200 OK 2026-10-26,no,2026-10-26
CaseSearch,https://casesearch.ai,Legal research,"Solo $24/mo, Firm $54/mo, Practice $124/mo, Enterprise $249/mo (billed yearly)",States queries are not used to train a product for others. CJIS not stated,https://casesearch.ai/pricing,200 OK 2026-10-26,no,2026-10-26
vLex / Vincent AI,https://vlex.com,Budget legal research,From ~$65/mo,Not stated in source,owlesq.com (secondary),200 OK 2026-10-26,no,2026-10-26
Fastcase (vLex),https://www.fastcase.com,Legal research,Free with many state bar memberships,Not stated in source,owlesq.com (secondary),200 OK 2026-10-26,no,2026-10-26
Paxton AI,https://www.paxton.ai,AI research/drafting,"$499/user/mo or $2,999/user/yr","States SOC 2, ISO 27001, HIPAA. CJIS not stated",https://www.paxton.ai/pricing,200 OK 2026-10-26,no,2026-10-26
Briefpoint,https://briefpoint.ai,Motion/discovery drafting,"$150/mo per attorney billed annually ($1,800/yr)",States SOC 2 Type II and HIPAA-compliant. CJIS not stated,https://briefpoint.ai/pricing,200 OK 2026-10-26,no,2026-10-26
Harvey,https://www.harvey.ai,Enterprise legal AI,Enterprise quote,Not stated in source,,200 OK 2026-10-26,no,2026-10-26
Bearister AI,https://bearister.ai,Criminal defense research assistant,Quote / check site,Not stated in source,UC Berkeley library (secondary),200 OK 2026-10-26,no,2026-10-26
MateyAI,https://www.matey.ai,Criminal eDiscovery,Quote / check site,Not stated in source,UC Berkeley library (secondary),200 OK 2026-10-26,no,2026-10-26
FrameCounsel,https://framecounsel.com,Public defender AI,"Public Defender pilot: 6 months free, then $49/seat/mo ($490/yr billed annually); Solo $149/mo or $1,490/yr; Firm (up to 10 users) $399/mo or $3,990/yr","States 100% on-device processing, zero cloud API calls, air-gapped mode. CJIS not stated",https://framecounsel.com/pricing ; https://framecounsel.com/,200 OK 2026-10-26,no,2026-10-26
Everlaw,https://www.everlaw.com,eDiscovery,Quote,"States encryption in transit and at rest, MFA, SSO. CJIS not stated",https://www.everlaw.com/security/,200 OK 2026-10-26,no,2026-10-26
Relativity,https://www.relativity.com,eDiscovery,Quote,Not stated in source,,200 OK 2026-10-26,no,2026-10-26
Logikcull,https://www.logikcull.com,eDiscovery,Quote / check site,Not stated in source,,200 OK 2026-10-26,no,2026-10-26
DISCO,https://csdisco.com,eDiscovery,Quote,Not stated in source,,200 OK 2026-10-26,no,2026-10-26
Clio,https://www.clio.com,Practice management (Clio Duo AI),"From $49/user/mo (Starter); Core, Signature and Elite plans via sales quote","States SOC 2 Type II certified, encryption in transit and at rest, and that firm data is never used for AI training. CJIS not stated",https://www.clio.com/pricing/,"403 to automated check (bot-blocked; site exists, pricing page read 2026-10-26)",no,2026-10-26
MyCase,https://www.mycase.com,Practice management,"Basic $60, Pro $120, Advanced $150 /user/mo billed monthly ($50/$100/$130 billed annually)","States 256-bit AES at rest, SSL in transit. CJIS not stated",https://www.mycase.com/pricing/,200 OK 2026-10-26,no,2026-10-26
PracticePanther,https://www.practicepanther.com,Practice management,"Solo $59, Essential $79, Business $99, Business Pro $124 /user/mo monthly ($49/$69/$89/$114 annual)",States 256-bit encryption. CJIS not stated,https://www.practicepanther.com/pricing/,200 OK 2026-10-26,no,2026-10-26
Smokeball,https://www.smokeball.com,Practice management,Per-firm quote,Not stated in source,owlesq.com (secondary),200 OK 2026-10-26,no,2026-10-26
Rocket Matter,https://www.rocketmatter.com,Practice management/billing,"Essentials $59, Pro $95, Premier $115, Elite $145 /user/mo (annual)",Not stated on pricing page,https://www.rocketmatter.com/pricing/,200 OK 2026-10-26,no,2026-10-26
Filevine,https://www.filevine.com,Case management,Quote,Not stated in source,,200 OK 2026-10-26,no,2026-10-26
LegalServer,https://www.legalserver.org,Public defense case management,Quote,"States SOC 2 Type II, CJIS, NIST compliance; AWS GovCloud option",https://www.legalserver.org/,200 OK 2026-10-26,yes,2026-10-26
JusticeServer,https://justiceserver.techbridge.org/,Public defense case management,Quote,Not stated in source,,200 OK 2026-10-26,no,2026-10-26
Sonix,https://sonix.ai,Transcription,Pay as you go $10/hr; Core $25/mo ($275/yr); Advanced $50/mo ($550/yr); Pro $80/mo ($880/yr); extra seats +$25/mo,"States SOC 2 Type 2, HIPAA, encrypted storage. CJIS not stated",https://sonix.ai/pricing,200 OK 2026-10-26,no,2026-10-26
Otter.ai,https://otter.ai,Transcription,Free Basic; Pro $8.33/user/mo (annual); Business $19.99/user/mo (annual),"AES-256, TLS; HIPAA add-on on Enterprise. CJIS not stated",https://otter.ai/pricing,200 OK 2026-10-26,no,2026-10-26
Descript,https://www.descript.com,Audio/video transcription & editing,"Free $0; Hobbyist $16, Creator $24, Business $50 per person/mo billed annually ($24, $35, $65 billed monthly)",States SOC 2 Type II; training opt-out on enterprise. CJIS not stated,https://www.descript.com/pricing,200 OK 2026-10-26,no,2026-10-26
Spellbook,https://www.spellbook.com/,AI drafting,See pricing page (no figures captured),States Zero Data Retention agreements preventing training use. CJIS not stated,https://www.spellbook.legal/pricing,200 OK 2026-10-26,no,2026-10-26
CrossLogic Intelligence,https://crosslogicintel.com/,Criminal eDiscovery,Quote / check site (tiered by active caseload; public defender offices on Enterprise plan),States SOC 2 Type 2 is in progress. CJIS not stated,https://crosslogicintel.com/pricing/,200 OK 2026-10-26,no,2026-10-26
ZLS (ZLS.ai),https://zls.app/,Public defense case management,Quote / check site (per-user subscription tiers; no figures published),"Describes ""Secure GenAI"" integration. CJIS not stated",https://zls.app/,200 OK 2026-10-26,no,2026-10-26
Axon Justice,https://www.axon.com/products/justice,Body-cam/jail-call evidence review,Quote / check site (see county contracts),States Axon maintains CJIS and FedRAMP certifications,https://www.axon.com/products/justice,"403 to automated check (bot-blocked; site exists, page read 2026-10-26)",yes,2026-10-26
Journal Technologies eDefender,https://www.journaltech.com/edefender,Public defense case management,Quote / check site (see county contracts),Not stated in source,,200 OK 2026-10-26,no,2026-10-26
SentencingStats,https://www.sentencingstats.com/,Legal research,"Federal sentencing analytics. Sentence Intelligence Report from $399 ($299 for CJA counsel and Federal Defenders); subscription $399/mo for up to 3 reports. Products page lists some reports at $899, so confirm with vendor",Not stated in source,https://www.sentencingstats.com/ ; https://www.sentencingstats.com/products/,200 OK 2026-10-26,no,2026-10-26
Redo.io,https://getredo.io/,Legal research,"Free (official site: no fees, contracts or setup). California prison-sentence database for resentencing and Racial Justice Act review",Not stated in source,https://getredo.io/,200 OK 2026-10-26,no,2026-10-26
Longeye,https://www.longeye.com/public-defenders,Body-cam/jail-call evidence review,"Not published. Vendor offers a $50,000 Public Defense Grant covering one year of the platform for eligible public defender offices",States case files are stored on AWS infrastructure that meets the FBI CJIS 6.0.0 Security Policy; FIPS 140-3 encryption at rest and in transit; SOC 2 Type II report on request,https://www.longeye.com/public-defense-grant,200 OK 2026-10-26,yes,2026-10-26
TrialKit,https://www.trialkit.ai/,Criminal eDiscovery,Custom pricing (not published; demo required),CJIS not stated,https://www.trialkit.ai/,200 OK 2026-10-26,no,2026-10-26
```
