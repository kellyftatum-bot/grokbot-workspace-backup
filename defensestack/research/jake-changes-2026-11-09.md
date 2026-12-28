# DefenseStack change list for Jake: weekly run Nov 9, 2026

Prepared in the Nov 9 weekly run. Nothing was deployed, and DNS and Cloudflare were not touched. Data files are updated (backups: `tools.csv.bak-weekly-20261109`, `research/new-contracts.csv.bak-weekly-20261109`). **The Nov 2 list (research/jake-changes-2026-11-02.md) is still not live**, so apply it first, then this one. Change "Data as of" to **Nov 9, 2026** and log the deploy. Significant changes go to Gerard first.

## 0. Live-site problems (fix first)
- **www still broken (unchanged since Oct 30).** `https://www.defensestackhq.com` fails TLS: `curl: (60) SSL: no alternative certificate subject name matches target hostname 'www.defensestackhq.com'`. Cert is `CN=defensestackhq.com`, SAN `DNS:defensestackhq.com` only (valid Oct 31 2026 to Jan 29 2027). `http://www.defensestackhq.com` returns **500** (confirmed from an outside fetcher, not just the box).
  - Fix: add `www.defensestackhq.com` in the Grok project / Vercel domain settings and set it to redirect (308) to the apex. DNS already points www at 216.150.1.1. Don't change DNS without Kelly's OK.
- Apex is fine: `https://defensestackhq.com` 200 (Vercel); `http://defensestackhq.com` loads (redirects to https). `/tools` 307 to `/tools/`; `/`, `/tools/`, `/county-prices/`, `/calculator/`, `/free-and-grant-funded-tools/`, `/about/`, `/sitemap.xml` all 200. All 61 sitemap URLs 200.
- **Stale content:** site still says "Data as of Oct 30, 2026", "Browse 40 tools", "33 verified", and still shows Fresno's "final board vote not confirmed" caveat. Albany, Eaton, Lancaster-Longeye, Evidence Copilot, Caseflow and Conseal are not on the site. (Blocked on Kelly giving you GitHub repo access.)

## 1. New tools (3). Rows are in tools.csv (43 to 46)
| Tool | Category | Public price | Source |
|---|---|---|---|
| Brady (https://bradyai.app/), by Courthouse Digital | Body-cam/jail-call evidence review | First 3 videos free; Basic $45/attorney/mo (20 hrs/30 videos); Advanced $85/attorney/mo (40 hrs/60 videos); billed monthly; bundle pricing for 5+ attorneys | bradyai.app (pricing section), /security |
| Advocate (https://theadvocate.ai/) | Body-cam/jail-call evidence review | Defender $65, Litigator $200, Lead Counsel $800 per attorney/mo; overage $5/GB video/audio, $10/GB docs; annual = two months free; 7-day trial | /pricing, /privacy |
| Passim AI (https://passimai.com/) | **New category: "Crimmigration / immigration-consequences research"** (or put it under Legal research) | $29/seat/mo or $299/yr; 14-day trial | /pricing.html, /about.html |

All three: CJIS stated = no. Advocate's privacy page says it holds no SOC 2/ISO certification. Brady says it is hosted on SOC 2 Type II providers (not itself certified).

## 2. Price/link fixes
- No price changes found on any vendor pricing page this week. **All 46 links are live** (Clio and Axon return 403 to bots, but the sites are up).
- **FrameCounsel:** add "all plans include a 30-day free trial" (new on /pricing).
- Every tool's last_checked is now 2026-11-09.

## 3. County contracts (append from research/new-contracts.csv)
**Upgrade Shasta from unverified to verified, with new detail:**
1. **Shasta County, CA, Public Defender: Axon, NTE $565,535.85, 90 months from Aug 1, 2026, 45 users.** Year 1 $82,287.71 (incl. $15,000 deployment), then about $73,404.78/yr. Quote net price: Justice Premier **$100.06/user/mo** (23 months), then Justice Premier Plus **$148.25/user/mo** (67 months). Approved on consent 7/14/2026 (item C5, unanimous). Minutes: https://shastacounty.primegov.com/Public/CompiledDocument/19247 · Staff report: https://shastacounty.primegov.com/api/compilemeetingattachmenthistory/historyattachment/?historyId=f76ddddd-9acf-474b-a4c0-40aef8356b52 · Quote: https://shastacounty.primegov.com/api/compilemeetingattachmenthistory/historyattachment/?historyId=a7da1269-ca8b-4724-80f4-7eba04cdf9e8

**New verified rows:**
2. **Nevada County, CA, Public Defender: Axon Justice Premier Plus renewal, NTE $140,584.40, Jul 1 2026 to Jun 30 2031** (year 1 $25,956). Resolution 26-381, adopted 5-0 on 7/28/2026. https://legistar.granicus.com/nevco/attachments/ca080157-9ee9-48a9-833e-c6256b88c8f7.pdf
3. **Alameda County, CA, Public Defender: ZLS (Kodify LLC dba ZLS.app) case management with embedded AI, $750,000, Jul 1 2026 to Jun 30 2029.** Item 60, 6/30/2026, "Approved as recommended" (C-30531). Sole source; Byrne JAG-funded. Minutes: https://alamedacounty.granicus.com/DocumentViewer.php?file=alamedacounty_5eba4fb812a4782a24dc8bad0f5331df.pdf&view=1
   - Also add a "County contracts" link on the ZLS tool card pointing to this row.
4. **Santa Barbara County, CA, Public Defender: Box Enterprise Advanced + Box AI (via reseller CompuWave), NTE $510,675, Oct 31 2026 to Oct 30 2031, 165 user licenses.** File 26-00879, passed 5-0 on 9/22/2026. Minute order: https://legistar1.granicus.com/SantaBarbara/attachments/db1c814a-b9d6-4561-b11a-57753f2d00da.pdf
   - Category is "Document management / AI workflow". Add it to the category filter, or file it under Case management if you'd rather not add a category.

**Caveat update (no count change):** Kane IL JusticeText. The Executive Committee moved Res. 26-476 forward on Oct 7 and it went on the Oct 13 Board consent agenda. The Oct 13 minutes aren't posted yet (they're up for approval Nov 10), so keep the caveat and change the wording to "On Oct 13 County Board consent agenda; final minutes pending".

**Counts after both lists are applied:** 43 entries (was 36 live), **40 verified** (was 33 live). Update the "33 of 36" and "33 verified" text on the home page and /county-prices/.

## 4. Copy
- "Browse/Search 40 tools" becomes **"46 tools"** everywhere it appears (home, /tools/, newsletter footer).
- Optional new page, Gerard to approve: **/axon-pricing/**, "What Axon Justice costs a public defender, per user". It builds on the Shasta quote plus the other 13 PD Axon rows. See growth idea #1.
