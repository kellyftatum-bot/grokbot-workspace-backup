# DefenseStack change list for Jake: weekly run Dec 7, 2026

I didn't deploy anything, and I didn't touch DNS, Cloudflare, the `defensestackhq` Worker, build.py or deploy.js. Only the data files changed. Backups are `tools.csv.bak-weekly-20261207` and `research/new-contracts.csv.bak-weekly-20261207`. Any significant change goes to Gerard first.

**Counts.** tools.csv went from **52 to 55**. research/new-contracts.csv went from **43 to 44** rows: primary-verified 39 → 40, approval-only still 4. The live site shows 52 tools and 48 contracts, 44 of them verified. After this list it would show **55 tools and 49 contracts, 45 verified**. Keep St. Clair, Jefferson and Allegany hidden.

## 0. Live site (checked 9:20 AM MT Dec 7 from the box). Healthy
- `https://defensestackhq.com/` → **200** (Cloudflare Worker, OpenNext cache HIT). `https://www.defensestackhq.com/` → **301** to the apex, and inner www paths 301 to the apex path. Canonicals point to the apex. Good.
- `/county-prices/`, `/calculator/`, `/free-and-grant-funded-tools/`, `/tools/`, `/tools/justicetext/`, `/tools/rulex/`, `/robots.txt`, `/sitemap.xml` → all **200**. All **75 sitemap URLs return 200**. A made-up `/tools/this-does-not-exist/` → **404**, so the soft-404 bug is fixed.
- Pages show "Data as of Nov 30, 2026", "Browse 52 tools", "44 of 48 entries verified", and Napa is present.
- `http://` apex and www → 500 `Pingora`. That's the box's outbound proxy, the same as in earlier weeks, not the site.
- Outbound source links on /county-prices/ (56): every non-Legistar link returns 200, except Lancaster NE's three links, which give 403 to bots as usual. **The 22 Legistar/Granicus links couldn't be checked today** because legistar.com dropped every connection from the box and from the fetch tool, including Legistar's own API. That looks like a Legistar-side or network block, not dead links. I'll recheck next week.
- Small suggestion: sitemap.xml has no `<lastmod>`. Adding it (the data date) helps recrawl.

## 1. New tools (3): tools.csv 52 → 55
| Tool | Category | Public price | Source |
|---|---|---|---|
| DiscoRev (https://discorev.com/) | AI discovery review | Credits: Solo $100/mo (2,000 credits), Practice $250 (6,000), Firm $500 (14,000), Firm Plus $1,000 (33,000). Packs are 1,000 credits for $50. New firms get 2,000 free credits ($100) and half price for 3 months. **Closed beta, Florida criminal-defense firms only.** | app.discorev.com/billing-policy; discorev.com/security/ |
| CaseSuite.ai (CaseCam) (https://casesuite.ai/) | Body-cam/jail-call evidence review | Solo $44/mo ($42 billed annually), Firm $199 ($183), up to 5 users; Practice $629 ($583), up to 20 users; free trial, no card | casesuite.ai/pricing |
| Alarion (https://alarion.ai/) | AI discovery review | Not published; demo required | alarion.ai; alarion.ai/security.html |
None of them states CJIS or SOC 2. DiscoRev reads from Box only and says it doesn't train on your data. CaseSuite says it stores data in the US only and doesn't train on your data. Alarion offers on-premises deployment and is run by former Cellebrite leaders. CaseSuite's pricing FAQ uses older plan names, which the row notes.

## 2. County contracts (research/new-contracts.csv 43 → 44)
- **Cortland County, NY, Public Defender: Axon Justice Premier Plus. VERIFIED. Add.** **$72,229.60 for 5 years** (Jan 2026 to Dec 2030), **prepaid in a single Jan 2026 invoice**. That covers **8 users at $145.27 per user per month net** (list $161.41, unbundled $264.74) plus a $2,500 "Fast Pass" (list $5,000). The bundle includes Brief One for Justice, auto-transcribe, the redaction assistant, the discovery module and Investigate Pro. Funded by the state DCJS discovery-reform grant. Resolution No. 41-26 **passed 16-0 on Feb 26, 2026.** [Session minutes](https://cortlandcony.api.civicclerk.com/v1/Meetings/GetMeetingFileStream(fileId=4378,plainText=false)) · [Committee packet with the Axon quote Q-764579-45974MK](https://cortlandcony.api.civicclerk.com/v1/Meetings/GetMeetingFileStream(fileId=240,plainText=false))
- **St. Clair, IL (Karpel)**: the Nov 30 minutes aren't posted yet. **Jefferson, NY (PDCMS Pro)**: the Nov 10 minutes still aren't posted. **Allegany, NY**: unchanged. All three stay hidden. Notes updated.
- Not added: **McHenry County, IL** Axon Justice for the PD ($38,000/yr over 5 years) is only a FY27 budget request; no approved contract has been found yet. **Harris County, TX** PD LegalServer renewal ($38,648 per a secondary summary): I couldn't open Legistar to verify it. **Allegan County, MI** uses JusticeText according to a case study, but I haven't found a county record yet.

## 3. Price and link checks
- All 52 existing tool links resolve: 50 return 200, and Clio and Axon return 403 to bots only (same as before).
- I rechecked 35 vendors' pricing pages. **No price changes.** Two text additions:
  - **Passim AI**: users who joined before Nov 1, 2026 keep $25/mo. New users still pay $29/mo or $299/yr.
  - **Briefpoint**: a new Enterprise tier, by quote. The $150/mo plan is unchanged.
- Otter's promo is the same as last week (Business $30 → $24 for 3 months).

## 4. Copy
- "52 tools" → **55 tools**. "Data as of" → **Dec 7, 2026**. Contracts: add Cortland (verified) → **45 of 49 verified**.
- Axon per-seat line or table: add **Cortland $145.27 (Premier Plus, 8 users, 5 yr, prepaid)**. The full ladder is NC IDS ~$70 (from minutes), Shasta $100.06 Premier, **Cortland $145.27**, Shasta $148.25 Premier Plus, Napa $161.
- Optional "list vs net" note (each figure is from the county's own quote): in every Axon quote we hold, net = **list − 10%**. Shasta is $111.18→$100.06 and $164.72→$148.25. Cortland is $161.41→$145.27. Napa is $178.89→$161.00. The Premier Plus list price itself ranges from $161.41 to $178.89.
