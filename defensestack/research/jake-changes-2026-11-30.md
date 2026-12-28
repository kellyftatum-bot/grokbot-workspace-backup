# DefenseStack change list for Jake: weekly run Nov 30, 2026

Nothing deployed. DNS, Vercel, Cloudflare, GitHub and your workers.dev preview files untouched (repo `main` and the live site were read only). Backups: `tools.csv.bak-weekly-20261130`, `research/new-contracts.csv.bak-weekly-20261130`. Significant changes go to Gerard first.

**Counts.** tools.csv **49 → 52**. research/new-contracts.csv **40 → 43** rows (primary-verified 38 → 39; approval-only 2 → 4). Repo `main` `data/site.json` today: 47 tools, 44 contracts (40 verified). With last week's PR #5 rows (Santa Cruz, Cuyahoga, NC) it's 47 contracts / 43 verified. Adding Napa makes it **48 / 44**. St. Clair, Jefferson and Allegany stay hidden.

## 0. Live site (checked 9:28 AM MT Nov 30 from the box). Nothing new, all known
- `https://defensestackhq.com/` → **307** to `https://www.defensestackhq.com/` (Vercel). Inner apex URLs also 307. Canonical/sitemap still apex.
- `https://www.defensestackhq.com/` → 200. Still the **Oct 30 build**: "Data as of Oct 30, 2026", "Browse 40 tools", "33 verified". `/county-prices/` → 200, still says **"Checked Oct 26, 2026"**.
- `/tools/justicetext/` → 200. `/tools/regula/` (not in the live build) and `/tools/this-does-not-exist/` → **200 with "Tool not found"** (soft 404, the Grok app).
- `http://` apex and www → 500 `Server: Pingora`. That's the **box proxy** (http://example.com gives the same 500), not the site.
- `defensestackhq.grok.me` → 200 (cloudflare). Same app.
- All of the above go away with the Cloudflare move. No new action beyond that.

## 1. New tools (3). tools.csv 49 → 52
| Tool | Category | Public price | Source |
|---|---|---|---|
| RuleX (https://rulex.org/united-states) | AI research/drafting | U.S.: Student $29.90/mo, Standard $39.90, Ultra $69.90 (6-mo $149.50/$199.50/$349.50; annual $239.20/$319.20/$559.20) + tax; 7-day trial | rulex.org/united-states; criminal-defense guide rulex.org/united-states/guides/criminal-defense-lawyers-legal-ai |
| CaseDesk (https://casedesk.law/) | Case management | Solo $49/mo ($490/yr), Pro $99/mo ($990/yr); founding offer first 500 Pro seats $69/mo locked; 30-day trial, no card | casedesk.law/pricing |
| Deliberately.ai (https://www.deliberately.ai/practice-areas/criminal-law) | Criminal defense research assistant | Not published; free trial, no card | deliberately.ai criminal-law page |
None of them states CJIS. RuleX says it doesn't train on firm data. CaseDesk is local-first (SQLCipher, no vendor copy unless sync is on). Deliberately has a Vanta trust center but no SOC 2 claim on its security page. RuleX is multi-market (also LatAm/Spain), so present it as a general legal AI with a criminal-defense workflow.

## 2. County contracts (research/new-contracts.csv 40 → 43)
- **Napa County, CA, Public Defender: Axon Justice Premier Plus. VERIFIED. Add.** **$548,460 over 10 years** (Aug 2026 to Jul 2036). **$161.00 per user per month net** (list $178.89) × 28 users. Year 1 is $52,557.06 (incl. $7,500 deployment), rising to $64,130.26 in year 10. The bundle lists **Axon Brief One for Justice** (AI summaries), auto-transcribe, redaction assistant and the discovery module. Consent item 5X, File 26-1479, Agreement A-270108B, passed 4-0 on Jul 28, 2026. [Minutes](https://napa.legistar.com/View.ashx?M=M&ID=1366516&GUID=EB447727-C0EA-4B5C-A97A-00958345355C) · [agreement + quote](https://napa.legistar.com/View.ashx?M=F&ID=15710437&GUID=F7EB9E16-4739-47FB-A3C9-0690236FE3E1). This is the highest per-user Axon price on file. Shasta's Premier Plus is $148.25.
- **St. Clair County, IL, Public Defender: DEFENDERbyKarpel. APPROVAL-ONLY, don't publish yet.** **$223,046 over 3 years**: $46,750/yr (subscription for up to 20 users $40,000 = $2,000/user/yr; eJail $3,000; eFiling $5,000; 10 TB $3,750; −$5,000 discount) plus $82,796 one-time. It's on the **Nov 30, 7:30 PM County Board** agenda (Mgmt Info Committee 9-e-1). [Packet](https://www.stclaircountyil.gov/webdocuments/meetings/County%20Board%20Packet%2011-30-26.pdf). The PD memo says the current Jano module can't receive or store discovery. Recheck minutes next week.
- **Jefferson County, NY, Public Defender: NYSDA PDCMS Pro. APPROVAL-ONLY (follow-up b).** **NTE $17,720 first year** (17 users, storage, setup), then **$12,240/yr**. Funded by an ILS Hurrell-Harring grant, with $35,683.30 of equipment. Resolution No. 317 is on the Nov 10 session agenda (roll call). [Agenda/resolution](https://www.jeffersoncountyny.gov/meetingfiles/102403/agendas/bfee56226a324b8491bf18fa0f8b311a.pdf). The Nov 10 minutes aren't posted yet, so the vote is unconfirmed.
- **Follow-up (a) Santa Barbara Box AI: confirmed correct.** Both tools/contracts data and repo `main` `data/site.json` use **File 26-00879, NTE $510,675**, Oct 31 2026 to Oct 30 2031, 165 users. I re-read the minute order today: 5-0 on Sep 22, 2026 (Capps/Lavagnino). No change.
- Not added: **Polk County, IA** Axon Justice extension ($1,582,030.33 net over 126 months, 100 Justice Premier bundles, approved 5-0 on Nov 17 per DSM Sentinel, citing the meeting video; packet: polkcountyia.portal.civicclerk.com/event/5157/files/agenda/17341). It's for the **County Attorney** (prosecution), so keep it for a parity page. **Franklin County, WA** Axon (~$47K/yr): prosecutor. **Centre County, PA** CARET (Abacus) $105,300 for 3 yrs, 15 PD users: practice management, not AI, and only a Citizen Portal copy so far. **LA County "PD" 3Di $1.6975M**: Civic IQ mislabeled it; the county record shows it's the Dept. of Consumer & Business Affairs, so ignore it. **North Dakota JusticeText**: still no ND primary record. **Kentucky DPA JusticeText** (statewide since 2023 per vendor blog): no amount in a primary record yet. **Cowlitz WA**: still no vendor named.

## 3. Price/link checks
- All 49 existing links resolve (200). Clio and Axon return 403 to bots only, same as before.
- Pricing pages rechecked for 23 vendors: Paxton, Briefpoint, CaseSearch, Sonix, Otter, Descript, MyCase, PracticePanther, Rocket Matter, Brady, Conseal, Passim, Legati, Rev, Reduct, CaseMark, Evidence Copilot, Caseflow, Advocate, FrameCounsel, REGULA, TrialKit, Smokeball.
- **Changed: REGULA.** The CamBrief add-on tiers ($49/$129/$299) are gone. Body-cam review is now **"Digital Evidence" on every plan at $0.25 per minute of footage**, billed by use. The trial is now **card on file** (it was "no card"). Plan prices are unchanged ($129/$299/$699/$1,499, with 100/350/1,000/3,000 credits). Per-tier case counts are no longer printed on the cards. Row updated.
- **Axon Justice row:** added a note that Brief One for Justice (AI summaries and key moments) is offered to public defenders ([Axon announcement](https://www.axon.com/newsroom/announcements/axon-brief-one-justice)). Price not published.
- No change for the other 21. Otter's promo is the same as last week; base prices are unchanged.

## 4. Copy (for the Cloudflare build)
- "49 tools" → **52 tools**. "Data as of" → Nov 30, 2026. Contracts: add Napa (verified). Keep St. Clair, Jefferson and Allegany hidden.
- Per-seat line for /county-prices/ or the calculator: Axon per user per month: NC IDS ~$70 (minutes), Shasta $100.06 Premier / $148.25 Premier Plus, **Napa $161 Premier Plus**.
