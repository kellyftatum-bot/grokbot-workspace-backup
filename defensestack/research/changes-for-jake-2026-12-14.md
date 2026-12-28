# DefenseStack change list for Jake: weekly run Dec 14, 2026

I didn't deploy anything, and I didn't touch DNS, Cloudflare, the `defensestackhq` Worker, the repo, build.py or deploy.js. Only the data files changed. Backups are `tools.csv.bak-weekly-20261214` and `research/new-contracts.csv.bak-weekly-20261214`. Any significant change goes to Gerard first.

**Counts.** tools.csv went from **55 to 57**. research/new-contracts.csv went from **44 to 55** rows:
- 8 rows were synced in from the live `/county-prices.csv`. Those rows were already on the site but missing locally: Riverside ×2, DuPage JusticeText ×2, Wayne NY JusticeText, Cumberland $17,300, McLean, Blair. Local and live now match.
- 3 rows are new this week (below).

After this list the site would show **57 tools and 53 contracts, 48 verified** (live today: 55 / 49 / 45). Keep **St. Clair and Jefferson hidden**. **Allegany can now be shown as verified.**

## 0. Live site (checked ~9:25 AM MT Dec 14 from the box). Healthy
- `https://defensestackhq.com/` → **200**. `https://www.defensestackhq.com/` → **301** to the apex, and `www/tools/` → 301 to `/tools/`.
- `/tools/`, `/county-prices/`, `/county-prices.csv`, `/calculator/`, `/sitemap.xml`, `/robots.txt`, `/tools/justicetext/`, `/tools/discorev/`, `/tools/alarion/`, `/tools/casesuite-ai-casecam/` → all **200**. A made-up `/tools/nope-xyz/` → **404** (correct).
- The pages show "Data as of Dec 7, 2026", "Browse 55 tools" and "45 of 49 entries verified". Last week's list is live.
- Nothing is broken.

## 1. New tools (2): tools.csv 55 → 57
| Tool | Category | Public price | Source |
|---|---|---|---|
| Crimson Blaze Texas Trial Strategist (https://crimsonblazelegaltech.com/) | Judge analytics plus motion/brief/writ drafting (Texas only) | **Trial tier:** $399/mo in Potter/Randall, $249/mo in other counties. **Appellate tier:** $449/mo. **Bundle:** $549/mo in Potter/Randall, $499/mo elsewhere. Annual prepay saves 15%. **Founding Bundle** for the first 25 Texas attorneys: $299/mo for the first 10, $349/mo for the next 15. | Pricing section on crimsonblazelegaltech.com |
| Exculpata (https://github.com/Exculpata/exculpata) | AI discovery review (open source, self-hosted) | **Free**, Apache-2.0 | GitHub README |

Notes for the listing:
- **Crimson Blaze** is defense-only (registrations are checked; prosecutors are barred). Judge analytics cover Potter and Randall counties only so far. It launched statewide in Nov 2026. SOC 2 and CJIS aren't stated.
- **Exculpata** is a community beta. The project itself says to use synthetic data only and that the software is not production-certified for confidential casework. Please show that caveat. It's local-first and works offline, and a cloud AI model is optional.

## 2. County contracts
**New (3):**
- **Bay County, MI: JusticeText. VERIFIED.** **$7,600 per year** for attorneys and support staff in the Department of Criminal Defense and the Public Defender's Office. It's paid from the MIDC grant, with no General Fund money. Renewals are allowed for up to 5 years. Resolution 2026-196 was **adopted 7-0 on Oct 20, 2026**. Sources: [resolution, agenda p. 28](https://www.baycountymi.gov/Documents/BOC/Agendas/10-20-26%20Board%20Agenda.pdf) · [Oct 20 minutes, in the Nov 17 packet, minutes p. 100](https://www.baycountymi.gov/11-17-26%20Board%20Agenda.pdf). Both are scanned PDFs.
- **City of Jacksonville / Duval County, FL: JusticeText site license. VERIFIED (price).** **$60,000**, renewed annually. It's PO 717640-27, dated Nov 16, 2026. The same $60,000 was paid in Nov 2025 and Sep 2024. Source: [City single-source PO list](https://jaxprocure.coj.net/). The PO doesn't name the agency. The vendor says it's the 4th Circuit Public Defender (80 attorneys) ([JusticeText update](https://justicetext.substack.com/p/justicetext-update-112124-a-massive)), so please label the agency "per vendor".
- **Schoharie County, NY: JusticeText renewal. APPROVAL ONLY.** The minutes record Motion #305 on Nov 20, 2026, carried, with "No County cost". No price or agency is given. Show it as Not primary-verified and leave it out of price comparisons. [Minutes](https://schohariecounty-ny.gov/11202026%20%2011th%20Regular%20Board%20Meeting.pdf)

**Status changes:**
- **Allegany County, NY: LexisNexis Protégé → VERIFIED. Show it.** Resolution 306-25 was **adopted by roll call 14-0 (1 absent) on Jul 17, 2025**, at a maximum of $14,832 per year through Jun 30, 2027. Source: [2025 Legislative Board Minutes, PDF pp. 278–279](https://www.alleganyco.gov/wp-content/uploads/2025-Legislative-Board-Minutes.pdf).
- **St. Clair, IL (Karpel, $223,046): still hidden.** The Nov 2026 minutes folder has no County Board 11-30 minutes, and the Dec folder is empty.
- **Jefferson, NY (PDCMS Pro, Res. 317): still hidden.** The November Board Session minutes aren't posted. New detail: the Nov 4 General Services Committee minutes show the committee sponsored the resolution ([link](https://www.jeffersoncountyny.gov/media/Administration/2026%20Board%20and%20Committee%20Minutes/November%204%20General%20Services%20Minutes.pdf)). The full-board vote is still unconfirmed.
- Not added: **Polk County, IA** Axon Justice ($1.58M extension). That's the County Attorney's office, not the defense. **Allegan, MI** JusticeText: still no county record found.

## 3. Price and link checks
- All **55 existing tool links resolve**. 53 return 200, and Clio and Axon return 403 to bots only, as before.
- I rechecked 30 pricing pages. **There's one real change:**
  - **Deliberately.ai now publishes pricing** (page "Updated December 2026"). It's usage-based per active matter: from **$45/mo**, capped at **$135/mo** per matter. A quiet matter is $5/mo. The first matter is free for its first month. Users are unlimited, it's month to month, and the page lists SOC 2. Replace "Not published". Source: https://www.deliberately.ai/pricing
- One text addition: **DiscoRev** credit packs now come in 2,500 for $125 and 5,000 for $250, in addition to 1,000 for $50. Source: app.discorev.com/billing-policy.
- **Axon Justice** note: Brief One for Justice became generally available to U.S. public defenders on Dec 4, 2026 ([Axon](https://www.axon.com/newsroom/announcements/axon-brief-one-justice)).

## 4. Copy
- "55 tools" → **57 tools**. "Data as of" → **Dec 14, 2026**. Contracts → **48 of 53 verified**.
- Optional: a **JusticeText price ladder** on /county-prices/, using annual cost from primary records. Bay MI $7,600 · Wayne NY $13,500 · Kane IL $43,650 · DuPage IL $45k–$50k (NTE) · Jacksonville FL $60,000 · Santa Barbara CA NTE $345,000 over 5 years · Cuyahoga OH $98,400 (2026) · Riverside CA $150,000–$175,000. Newsletter issue 10 uses this.
