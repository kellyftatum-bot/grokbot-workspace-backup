# DefenseStack change list for Jake: weekly run Dec 28, 2026

I didn't deploy anything, and I didn't touch DNS, Cloudflare, the repo, `build.py` or `deploy.js`. Only the data files changed. Backups are `tools.csv.bak-weekly-20261228` and `research/new-contracts.csv.bak-weekly-20261228`. Scratch files are in `research/weekly-20261228/`.

**Counts.** `tools.csv` went from **60 to 64**. `research/new-contracts.csv` went from **57 to 60** rows (+3 primary-verified), and **St. Clair County, IL is now primary-verified**.
- After this list, the site would show **64 tools** and **59 contracts, 54 verified** (60 rows minus Jefferson NY, which stays hidden).
- Live production today still shows the Dec 7 build: 55 tools / 49 contracts / 45 verified.

## 0. Live site (checked ~9:30 AM MT Dec 28). Healthy
- `https://defensestackhq.com/` → **200**. `https://www.defensestackhq.com/` → **301** to apex (then 200).
- `/tools/`, `/county-prices/`, `/county-prices.csv`, `/sitemap.xml`, `/robots.txt`, `/tools/justicetext/`, `/calculator/` → all **200** (www versions 301 to apex, except `/county-prices.csv`, which serves 200 directly).
- `/tools/nope-xyz-bogus/` → **404** (correct, on both apex and www).
- `defensestackhq.grok.me` → 200.
- Live production displays **"Data as of Dec 7, 2026"**, **"55 tools"**, and "45 verified against primary records". `/county-prices.csv` has 49 rows. Sitemap: 78 URLs, 73 with lastmod 2026-12-07. Nothing is broken; the Dec 14 and Dec 21 updates still aren't on production.

## 1. New tools (4): tools.csv 60 → 64
| Tool | Category | Public price | Source |
|---|---|---|---|
| **NexLaw** (https://www.nexlaw.ai/) | AI research/drafting | Professional **$375/license/mo** billed monthly, or **$2,999/license/yr**; Enterprise custom; 7-day free trial (card required) | https://www.nexlaw.ai/pricing |
| **OurFirm.ai** (https://ourfirm.ai/) | AI research/drafting | Professional **$150/user/mo + usage**; Enterprise **$600/user/mo + $600 one-time prepaid usage** | https://ourfirm.ai/pricing |
| **Casefleet** (https://www.casefleet.com/) | Case management | Advanced AI **$140/user/mo billed annually** or **$180 billed monthly**; extra credits $1/1,000; extra storage $10/GB/mo; Enterprise custom; 14-day free trial, no card | https://www.casefleet.com/pricing |
| **TimeNet Law** (https://www.timenetlaw.com/) | Practice management/billing | **$39.99/user/mo** subscription, or **$479.99/user one-time** license; Oasis local-AI unlock **$199.99** one-time; Complete + Oasis $679.98 one-time | https://www.timenetlaw.com/pricing/ |

Notes / caveats for listings:
- **NexLaw:** Criminal-defense practice page at https://www.nexlaw.ai/solutions/practice-areas/criminal-defense-law/. States SOC 2 Type II and ISO 27001:2022 audited, HIPAA-aligned, never used to train AI. CJIS not stated. (Last week listed it as "evaluate"; now verified and added.)
- **OurFirm.ai:** Criminal-defense page at https://ourfirm.ai/solutions/criminal-defense (discovery and body-cam review, suppression motions, citation verification). States SOC 2 Type 2 complete (report under NDA), 24-hour data purge on request, no training on inputs. CJIS not stated.
- **Casefleet:** Criminal-law page says "for defense and prosecution", so it's not defense-only. Security page lists AWS, AES-256, TLS, 2FA, audit logs; SOC 2 and CJIS not stated there.
- **TimeNet Law:** Mac-only (macOS 11+). Criminal-defense page pitches on-device AI that keeps privileged data off cloud AI, and says it does not review body-cam footage or draft motions. SOC 2 and CJIS not stated.
- Considered, not added: Justice Works defenderData, GovAI, LegalEdge, NiCE Justice (PD products but no public price and no new info); Citadel (AI receptionist for intake/marketing, not case work); SNT Labs "Arabella" (litigation AI, no public price); LexText AI (litigation AI, no pricing page).

## 2. County contracts (+3 primary-verified, +1 newly verified): new-contracts.csv 57 → 60
- **Nueces County, TX: Public Defender, JusticeText site-wide license. VERIFIED.** **$29,070 total for 3 years ($9,690/yr)**, Oct 1, 2025 to Sep 30, 2028. Site-wide: roughly 9 attorneys, 1 investigator, plus paralegals and support staff; up to 240 hrs/yr audio/video per person. Paid from TIDC grant MHPB-22-178. Commissioners Court **approved Sep 24, 2025** (item 5; 4 for, 1 absent). First Texas row. Sources: [Sep 24, 2025 minutes](https://public.destinyhosted.com/nuecedocs/2025/CC-REG/20251008_889/20900_09242025_MINUTES.pdf) · [agenda memo](https://public.destinyhosted.com/print_ag_memo.cfm?seq=20835&rev_num=0&mode=External&reloaded=true&id=68323) · [agreement in packet (unsigned copy)](https://public.destinyhosted.com/nuecedocs/2025/CC-REG/20250924_884/20835_JusticeText_Software_License_Agreement_-_Nueces_County_Public_Defender_-_2025.pdf).
- **Wayne County, PA: Public Defender, GovAI Software Solutions case management. VERIFIED.** **$7,500 for one year**, Jan 1 to Dec 31, 2026. Approved unanimously by the County Commissioners on **Feb 26, 2026**. Source: [Feb 26, 2026 minutes](https://www.waynecountypa.gov/AgendaCenter/ViewFile/ArchivedMinutes/_02262026-258). (Earlier lead came only from Citizen Portal.)
- **Harris County, TX: Public Defender, LegalServer amendment. VERIFIED.** **+$27,544** for additional software and data storage, Jan 1 to Dec 31, 2026. File 26-5565, status **Passed**, final action **Aug 25, 2026**. The record doesn't state the base contract amount; the fiscal summary lists $90,268 existing budget (grant). Source: [Legistar file 26-5565](https://harriscountytx.legistar.com/LegislationDetail.aspx?ID=8183061&GUID=7FFF6131-C7C6-433C-A0D0-2526698557C0). (Resolves the Dec 7 lead; the secondary $38,648 figure was not used.)

**St. Clair County, IL (Karpel, $223,046 / 3 yrs): NOW VERIFIED. Can be shown.** The Nov 30, 2026 County Board minutes are now posted. Under Management Information Committee item 9-e-1 ("Approval of a 3-Year Contract with Karpel Solutions ... DEFENDERbyKarpel in the Amount of $223,046") they record: "Motion to Approve 9-e-1, B. Allen made, S. Gruberman seconded, M/C - RC - Unanimous." Row changed from `approval-only` to `yes`, with the minutes link added. Source: [Nov 30, 2026 County Board minutes](https://www.stclaircountyil.gov/webdocuments/meetings/Minutes/2026/Nov/County%20Board%2011-30-26.pdf).

**Still hidden:**
- **Jefferson County, NY (NYSDA PDCMS Pro, Res. 317, NTE $17,720 first year):** Nov 10 Board Session minutes still not posted. The 2026 agendas/minutes page has moved to https://www.jeffersoncountyny.gov/departments/legislature/agendasandminutes2026; the latest Board Session minutes listed are October 2026. Keep hidden.

**Leads not added:**
- **Santa Cruz County, CA (JusticeText):** The FY2026-27 PD budget workshop deck lists "$69,000 · Justice Text" as a program line. That's a budget figure, not a contract approval, so it's held. [Budget workshop PDF](https://content.civicplus.com/api/assets/54523e17-f0e0-4191-a082-37fed6749b38)
- **Otsego County, NY (PDCMS Pro, $16,760):** Still only a Citizen Portal summary. The newly posted Nov 4 and Dec 2, 2026 draft board minutes and Nov/Dec PS&LA committee minutes don't mention PDCMS.
- **Sarpy County, NE (JusticeText):** Vendor blog only (Dec 11); no county record found.
- **Allegan County, MI (JusticeText):** Still no primary county record.

## 3. Existing tool link & pricing updates (60 links checked; ~40 pricing pages rechecked)
- **Links:** 58 of 60 return 200. **Clio** returns 403 to bots (unchanged). **Axon Justice** now returns a Cloudflare 403 challenge to browser user-agents but loads (200) with a plain client, so it's bot protection, not a dead link. Worth a manual check in a normal browser.
- **Reduct** (https://reduct.video/pricing): Enterprise wording changed from "seat-based plans starting at $75/ed/mo (billed annually)" to "**Starting at $900/editor per year**". Same price ($75 × 12 = $900); CSV text updated. Personal $12 and Professional $40 unchanged.
- **Evidence Copilot** (https://evidencecopilot.com/pricing): Prices unchanged. The PD Office tier now reads "100 media hours **a month** each, **for offices with five or more attorneys**". CSV updated to say hours are monthly and note the 5+ attorney condition.
- **CaseSearch** (https://casesearch.ai/pricing): Prices unchanged. Feature change: the pricing page no longer claims "still-good-law treatment checks". It now says opinions run "through about 2018 to 2020" and "an answer carries no good-law signal". If any site copy mentions CaseSearch citator/good-law checks, remove it.
- **CaseSuite.ai:** Prices unchanged. New modules (Case Investigator, Case Precedent, Workflows) are on paid plans only, not in the free trial.
- **Crimson Blaze:** Prices unchanged; feature copy updated (motion library 65 → 66).
- No other price changes found.

## 4. Copy
- "60 tools" → **64 tools**. "Data as of" → **Dec 28, 2026**. Contracts → **54 of 59 verified** (St. Clair now shown; Jefferson still hidden).
