# DefenseStack change list for Jake: weekly run Nov 16, 2026

Nothing deployed; DNS/Cloudflare untouched. Backups: `tools.csv.bak-weekly-20261116`, `research/new-contracts.csv.bak-weekly-20261116`. Significant changes go to Gerard first.

## 0. Live-site problems (fix first)
1. **PR #2 merged Nov 9 but production never updated.** Live site (checked 9:17 AM MT Nov 16, box + outside fetcher) still says "Data as of Oct 30, 2026", "33 verified", Fresno and Kane "not confirmed" caveats, and `/tools/brady/` returns "Tool not found". So merging to `main` on github.com/kellyftatum-bot/defensestackhq does not deploy the Grok/Vercel project. Please confirm how production deploys (Grok project publish vs. GitHub-connected Vercel) and get main live. If it needs a click in Kelly's Grok project, tell Gerard exactly what she needs to do.
2. **Host redirect is backwards vs. canonical.** `https://defensestackhq.com/` → **307** → `https://www.defensestackhq.com/` (Vercel domain setting). But canonical, sitemap (61 URLs) and robots all point to the apex, so every sitemap URL 307s. This is the likely cause of the Search Console "Alternate page with proper canonical tag" notice. Fix in Vercel Domains: make apex primary and redirect www → apex with 308 (PR #3 assumes apex). No DNS change needed.
3. **http now returns 500** for both `http://defensestackhq.com/` and `http://www.defensestackhq.com/` (server Pingora, empty body) from the box at 9:17 AM MT. An outside fetcher got content for `http://defensestackhq.com/`, so it may be intermittent/region-specific; please check the host's http→https handling. (PR #3 notes it was 308 on Nov 13.)
4. **PR #3 (Kane adoption + apex lock) is open.** Gerard approves it: I confirmed the Oct 13 Kane County Board minutes show 26-476 (JusticeText) on the consent agenda, "APPROVED THE CONSENT AGENDA" (mover Penesis, second Iqbal). Merge once item 1 is understood so it actually ships.

## 1. New tool (1). tools.csv 46 → 47
| Tool | Category | Public price | Source |
|---|---|---|---|
| Legati AI (https://www.legatiai.com/criminal-defense) | Body-cam/jail-call evidence review | $200/attorney/mo incl. paralegal, unlimited cases; AI processing ~$5 per 1,000 pages; storage $0.024/GB/mo; recordings/phone extractions/AI search billed per use; month to month | legatiai.com/criminal-defense |
CJIS stated = no. States no training on customer documents. Note it started in construction/commercial litigation.

## 2. Price/link checks
- All 47 links live (Clio, Rocket Matter, Axon return 403 to bots only).
- Spot-checked pricing pages for Evidence Copilot, Advocate, FrameCounsel, Caseflow: no changes. FrameCounsel's page now displays Firm as "$333/mo" = the $3,990/yr annual plan ÷ 12; monthly $399 unchanged. Optional: show "$333/mo billed annually".
- Other vendors' prices were not re-verified this week (links only).

## 3. County contracts (research/new-contracts.csv)
- **New, approval-only row: Cumberland County, PA, Public Defender, JusticeText.** Board of Commissioners approved the contract unanimously Aug 26, 2026 (item 23) and first approved it Aug 14, 2025. **Minutes give no price.** News (Sentinel/GovTech, Aug 2025) reported $17,300 for one year, grant-funded; that's secondary. Show it as "Price not published" (or hold it) and **exclude from the calculator and the "verified price" count.** Minutes: https://www.cumberlandcountypa.gov/AgendaCenter/ViewFile/Minutes/_08262026-318
- Kane: covered by PR #3.
- Not added (no primary record/price): Minnesota Board of Public Defense statewide Vincent by Clio (Clio press release Jun 24, 2026, ~950 defenders, no price); LA County PD "Ask PD" on Box AI (NACo Nov 17 session listing only).

## 4. Copy
- "46 tools" → **47 tools** after Legati is added. "Data as of" → Nov 16, 2026 when this ships.
