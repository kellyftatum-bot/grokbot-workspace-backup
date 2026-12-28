# DefenseStack change list for Jake: weekly run Nov 2, 2026

Prepared in the Nov 2 weekly run. Nothing was deployed, and DNS and Cloudflare were not touched. The data files are already updated (backups: `*.bak-weekly-20261102`). Please apply these changes to the Grok/Next.js app, change "Data as of" to **Nov 2, 2026**, and log the deploy. Significant changes go to Gerard first.

## 0. Live-site problem (fix first)
- **www is broken.** `https://www.defensestackhq.com` fails TLS because the certificate is `CN=defensestackhq.com` only and has no SAN for www. `http://www.defensestackhq.com` returns **500**.
  - Likely fix: add `www.defensestackhq.com` as a domain in the Grok project / Vercel domain settings, set to redirect 308 to the apex. Don't change DNS without Kelly's OK. The www A record already points at the new host (set Oct 30).
- Everything else checks out: all 61 sitemap URLs return 200. `/`, `/tools/`, `/county-prices/`, `/calculator/`, `/free-and-grant-funded-tools/` and `/about/` are fine.
- Stale data: the site says "Data as of Oct 30, 2026", 40 tools, and 36 contracts (33 verified). The files now have 43 tools and 4 more contract rows (3 verified, 1 unverified).

## 1. New tools (3). Rows are in tools.csv
| Tool | Category | Public price | Source |
|---|---|---|---|
| Evidence Copilot (https://evidencecopilot.com/) | Body-cam, jail-call & digital evidence review | Solo $39/user/mo (15 media hrs); Firm $99/user/mo, 2-seat min (60 hrs); PD Office $750/attorney/yr (100 hrs); overage $4/$3/$2.50 per hr; 7-day trial | /pricing, /security |
| Caseflow (https://www.caseflow.me/) | Body-cam, jail-call & digital evidence review | Solo $49.99/mo; Practice $199.99/mo (up to 5); Firm $599.99/mo (up to 25); Enterprise custom; +$10/GB processed ($100 included); first case up to 2.5 GB free | /pricing, /security |
| Conseal (https://conseal.ai/) | **New category: "Confidentiality / redaction before AI"** (or file it under "Transcription & redaction" if you'd rather not add a category) | $29.99/device/mo after 7-day trial; Teams/Enterprise on request | /pricing, /privacy |

None of the three states CJIS, so set CJIS stated = no for all.

## 2. Price, link and label fixes (existing tools)
- **Otter.ai:** Pro $16.99/user/mo monthly or $8.33 annual; Business $30 monthly or $19.99 annual. The site only shows annual prices.
- **CaseSearch:** add the monthly prices $49/$109/$249/$498 next to the yearly $24/$54/$124/$249.
- **Spellbook:** replace "See pricing page (no figures captured)" with "Custom pricing per team member (not published; book a demo); 7-day free trial". The note now says it states SOC 2 Type II, GDPR, CCPA and ZDR. The source URL changes to https://spellbook.com/pricing (spellbook.legal redirects).
- **Rocket Matter:** keep $59/$95/$115/$145, and add the note that the same page's FAQ says "plans start at $49/user/mo billed annually".
- **Rev:** CJIS is listed on the custom "Unlimited" plan, which was formerly "Custom".
- **Clio:** "Clio Duo" is gone from Clio's site. The category text is now "Clio Manage; Clio Work legal AI" (source: clio.com/blog/cliocon-2026-highlights/). The price is still "From $49/user/mo".
- **Redirects** (update the stored URLs if you like): justicetext.com → www.justicetext.com; www.casemark.com → casemark.com; spellbook.legal → spellbook.com.
- Every tool's last_checked is now 2026-11-02. All 43 links are live. Clio and Axon return 403 to bots, but both sites exist and were read.

## 3. County contracts (append from research/new-contracts.csv)
New **verified** rows:
1. **Albany County, NY, Public Defender: Axon Justice Premier Plus, NTE $800,765, Oct 1 2026 to Dec 31 2034.** Resolution 358 (26-358), passed 10/13/2026. Consolidates two earlier PD Axon agreements. https://albanycounty.legistar.com/LegislationDetail.aspx?GUID=27A1C6D5-B65D-48F7-934A-BEC4FEE19907&ID=8252590&Options=&Search=
2. **Eaton County, MI, Public Defender: Axon Justice Premier Plus, $283,980 total (2026 to 2035), year one $23,624.65.** Resolution #26-7-122, Jul 15 2026; carried with 3 nays. The same resolution gave the Prosecutor $496,500; add that only if PD-only rows aren't a rule. https://www.eatoncounty.org/ArchiveCenter/ViewFile/Item/1817
3. **Lancaster County, NE, Public Defender: Longeye, $0 to the county ($50,000 product grant; 5 felony-attorney licenses), 12 months from Aug 17 2026, auto-renewing.** Minutes item 4L (C-26-0601), approved 5-0 on Aug 25 2026. https://www.lancaster.ne.gov/AgendaCenter/ViewFile/Minutes/_08252026-2647 and https://www.lancaster.ne.gov/DocumentCenter/View/33338/C-26-0601-PDF
   - Show the amount as "$0 (vendor product grant, $50,000 value)". Leave it out of the calculator's yearly price comparison.
   - Also add a line to /free-and-grant-funded-tools/ under Longeye: "Lancaster County, NE accepted this grant in Aug 2026 (C-26-0601)".

**Unverified** row (show as "Not primary-verified" if you add it at all):
4. **Shasta County, CA, Public Defender: Axon.** County agenda item C5 (7/14/2026) is marked Completed, but the NTE $565,535.85 and 90-month term come only from a secondary AI news summary (sidekick.news). Leave the amount off until someone reads the staff report.

**Caveat fix:**
- **Fresno County, CA (Axon, NTE $1,400,544).** Remove "final board vote not confirmed". Legistar shows the 10/6/2026 Board of Supervisors consent agenda approved, result **Pass**, Agreement No. A-26-497.

**Counts after:**
- Verified goes from 33 to **36**: the 3 new rows. Fresno was already counted as verified, so clearing its caveat doesn't change the count.
- Entries go from 36 to **39**, or 40 if Shasta is added as unverified.
- Update the "33 of 36" and "33 verified" text on the home page and /county-prices/.

Still open, not changed:
- **Kane IL.** Primary minutes for the Oct 13 County Board vote haven't been found, so keep the caveat.
- Douglas County OR ($529,298.40, Axon, Oct 14) and Sutter CA ($219,552, Axon) are **District Attorney** purchases. Don't add them.

## 4. Copy
- "Search 40 tools" becomes "Search 43 tools" everywhere it appears (home, /tools/, newsletter footer).
