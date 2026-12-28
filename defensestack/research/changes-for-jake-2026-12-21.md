# DefenseStack change list for Jake: weekly run Dec 21, 2026

I didn't deploy anything, and I didn't touch DNS, Cloudflare, the repo, `build.py` or `deploy.js`. Only the data files changed. Backups are `tools.csv.bak-weekly-20261221` and `research/new-contracts.csv.bak-weekly-20261221`. Any significant change goes to Gerard first.

**Counts.** `tools.csv` went from **57 to 60**. `research/new-contracts.csv` went from **55 to 57** rows (+2 primary-verified).
- After applying both Dec 14 (currently on the noindex preview) and this Dec 21 list, the site would show **60 tools** and **55 contracts, 50 verified** (live production today still shows the Dec 7 build: 55 tools / 49 contracts / 45 verified).
- Keep **St. Clair, IL** and **Jefferson, NY** hidden (still unconfirmed).

## 0. Live site (checked ~9:20 AM MT Dec 21). Healthy
- `https://defensestackhq.com/` → **200**. `https://www.defensestackhq.com/` → **301/200** to apex.
- `/tools/`, `/county-prices/`, `/county-prices.csv`, `/calculator/`, `/sitemap.xml`, `/robots.txt`, `/tools/justicetext/` → all **200**.
- `/tools/nope-xyz/` → **404** (correct).
- Live production still displays "Data as of Dec 7, 2026" and "55 tools" (Dec 14 update is waiting on preview). Nothing is broken.

## 1. New tools (3): tools.csv 57 → 60
| Tool | Category | Public price | Source |
|---|---|---|---|
| **Saruman Legal AI** (https://app.sarumanlegal.com/) | Criminal eDiscovery | **Not published** (access by request and short call; no self-service sign-up) | https://app.sarumanlegal.com/public-defender-ai |
| **First Chair** (https://firstchairdefense.com/) | Criminal defense research assistant | **Attorney plans:** Solo Practitioner $149/mo (up to 15 active cases); Law Practice $299/mo (unlimited active cases). **Per-case (consumer):** Free $0, $39.98/mo or $350/yr per case | Homepage Pricing section (/pricing returns 404) |
| **Acquittify** (https://acquittify.io/) | Criminal defense research assistant | **Explore** $0 (limited monthly questions); **Standard** $19.99/mo; **Pro** $199/mo; **Enterprise** custom (coming soon) | https://acquittify.io/#pricing |

Notes / caveats for listings:
- **Saruman Legal AI:** Ohio only at launch (Ohio state courts + N.D. Ohio / S.D. Ohio federal; federal sentencing marked "coming"). Bar number verified on request. Private workspace per office, MFA required, pilot files deleted on request with certificate of deletion. SOC 2 and CJIS not stated.
- **First Chair:** All 50 states + DC; Clio integration; launched Oct 20, 2026. Primarily consumer-facing (defendants/families) with secondary attorney plans. **Show caveat:** Terms Section 4 and FAQ state user inputs may not be covered by attorney-client privilege. SOC 2 and CJIS not stated.
- **Acquittify:** Federal criminal law only; defense-only (states it does not work with prosecutors or government). Structured memoranda with Bluebook citations. States SOC 2 and GDPR compliant; CJIS not stated.

## 2. County contracts (+2 primary-verified): new-contracts.csv 55 → 57
- **Allegany County, NY — Public Defender: NYSDA PDCMS Pro (upgrade). VERIFIED.** **$33,360 total** ($13,680 annual + $19,680 one-time upgrade). Funded by ILS Hurrell-Harring grant at no county cost. Term and seats not stated. Resolution No. **425-26** (numbered 432-26 in packet) **adopted 14-0 (1 absent) on Oct 28, 2026**. Separate from Allegany's LexisNexis Protégé row (Res. 306-25). Sources: [Oct 28 minutes](https://www.alleganyco.gov/wp-content/uploads/102826-Board-Meeting-Minutes-final.pdf) · [Oct 28 packet](https://www.alleganyco.gov/wp-content/uploads/October-28-2026-Board-Packet.pdf).
- **Humboldt County, CA — Public Defender: Journal Technologies eDefender. VERIFIED (funding approval).** **$83,811 in FY26/27**, rising to $88,002 / $92,402 / $97,022 / $101,873 in FY30/31 (**$463,110 sum over 5 fiscal years**, FY26/27–FY30/31; current contract has 1.05% annual CPI increase). **38 users** ($1,551.34/user license & maintenance + $498.67/user hosting + $5,911.01 for 1 TB storage). Unanimously approved **Apr 15, 2026** by the Humboldt County Community Corrections Partnership Executive Committee. **Caveat to show:** AB109 realignment funding approval by the partnership committee, not a Board of Supervisors contract award. Sources: [Apr 15 minutes](https://humboldtgov.org/AgendaCenter/ViewFile/Minutes/_04152026-2815) · [Memo & invoice](https://humboldtgov.org/AgendaCenter/ViewFile/Item/9197?fileID=170910).

**Pending / still hidden (no status change):**
- **St. Clair County, IL (Karpel, $223,046):** Nov 30 County Board minutes still unposted. Board meets tonight (Dec 21, 7:30 PM) with approval of Nov 30 minutes on the agenda — recheck next week.
- **Jefferson County, NY (NYSDA PDCMS Pro, Res. 317):** Nov 10 Board Session minutes still unposted.
- **Allegan County, MI (JusticeText):** Still no primary county record; Govlaunch describes deployment as helping law enforcement/prosecutors.
- **Not added:** Otsego County, NY (PDCMS Pro $16,760) — Citizen Portal summary only, not in county's 2026 official documents.

## 3. Existing tool link & pricing updates (57 links checked; 31 pricing pages rechecked)
- **Links:** 56 of 57 return **200 OK**; Clio returns **403** to bots only (unchanged).
- **Sonix** (https://sonix.ai/pricing): Annual prices dropped (now "2 months free" instead of 1): Core $275 → **$250/yr**, Advanced $550 → **$500/yr**, Pro $880 → **$800/yr**, extra seats +$275 → **+$250/yr**. Monthly unchanged ($25/$50/$80).
- **Evidence Copilot** (https://evidencecopilot.com/pricing): Included media hours increased at same prices: Solo 15 → **60 hrs**, Firm 60 → **200 hrs**. PD Office unchanged ($750/attorney/yr, 100 hrs).
- **Brady** (https://bradyai.app/): Prices unchanged ($45/$85), allowances updated: Basic now **up to 15 videos (20 hrs), 15 Ask Wilson credits, 150 doc pages/mo**; Advanced now **up to 30 videos (40 hrs), 30 Ask Wilson credits, 400 doc pages/mo**.
- **CaseMark** (https://casemark.com/pricing): Restructured pay-as-you-go items: Deposition bundle **$69** (up to 3 hrs) / **$99** (up to 7 hrs); Transcription **$5 + $5/hr**; Video sync **$5 + $5/hr**; Video clips **$5/clip** (capped at $25/video); Certified bundle **$5**; OCR/merge/Bates **$5 + $0.02/page**; Translation **$5 + $0.10/page**. Legal summaries still $25. Remove "Para plans from $20/mo" (no longer on page).
- **Conseal** (https://conseal.ai/pricing): Free trial doubled from 7 to **14 days** ($29.99/device/mo unchanged).
- **CaseSuite.ai (CaseCam)** (https://casesuite.ai/pricing): Remove the old "FAQ uses older plan names" caveat — FAQ now matches Solo/Firm/Practice (20/50/200 credits).
- **Deliberately.ai (resolves your Dec 17 Q#4):** Both the pricing page and the security page (https://www.deliberately.ai/main/security, updated Dec 2026) now explicitly state **SOC 2 compliant** (report via Vanta Trust Center). Please update the site copy so it no longer says "no SOC 2 claim on its security page." CJIS still not stated.
- *(FYI only, not a list-price change)* **Otter.ai** is running a promotional banner ("2027 Head Start Sale: 40% off Pro/Business annual").

## 4. Copy
- "57 tools" → **60 tools**. "Data as of" → **Dec 21, 2026**. Contracts → **50 of 55 verified** (keeping St. Clair and Jefferson hidden).
