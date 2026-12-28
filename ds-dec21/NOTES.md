# DefenseStack Dec 21, 2026 data update (Jake, 2026-12-21)

## PR #8 status (checked ~11:07 AM MT and again after the work)
- Open, not merged. Head 5bc018929104a9be9989ab0a8c1408c7bfff9e19 on branch jake/dec-14-data-57-tools-53-contracts; base main 21311ae. Unchanged.
- The Dec 14 local working tree (/workspace/ds-dec14/repo) matches the PR #8 head exactly: all 67 tracked files have identical blob hashes.

## Working copy
- /workspace/ds-dec21/repo, copied from /workspace/ds-dec14/repo (Dec 14 data + SOC 2 follow-up, uncommitted). Local-only preview files preview-worker.js and wrangler.preview.jsonc copied too; never for the repo.
- Backups of the Dec 14 state, taken before editing: /workspace/ds-dec21/backups/{app_county-prices_page.tsx, data_site.json, lib_data.ts, public_county-prices.csv, tests_site.test.ts} (named <file>.bak-jake-20261221 originally; moved out of the repo tree so they are not built into the site or committed).
- Read-only copies of Gerard's data: tools.csv.ro, new-contracts.csv.ro. Nothing under /workspace/defensestack was modified.
- apply.py applies the data changes to data/site.json. public/county-prices.csv regenerated with scripts/write-csv.ts (not hand-edited).

## Changes
- New tools (3): Saruman Legal AI (ediscovery, hasPublicPrice false, "Not published"), First Chair (ai-legal-assistants; privilege caveat in its CJIS/confidentiality note: "CAVEAT: Terms Section 4 and FAQ state user inputs may not be covered by attorney-client privilege"), Acquittify (ai-legal-assistants). Text from Gerard's tools.csv; each has its primary-source pricing link.
- New verified contracts (2): Allegany County NY, NYSDA PDCMS Pro (upgrade), $33,360 total ($13,680 annual + $19,680 one-time upgrade), Res. 425-26, Oct 28, 2026; Humboldt County CA, Journal Technologies eDefender, with caveat "AB109 realignment funding approval by the Community Corrections Partnership Executive Committee, not a Board of Supervisors contract award."
  - Both rows have annual = null (left out of the yearly comparison): Allegany because the term is not stated and the total mixes an annual fee with a one-time upgrade; Humboldt because it is a 5-fiscal-year schedule ($83,811 in FY26/27 rising to $101,873). Question for Gerard if he wants either in the yearly comparison.
- Pricing/security: Sonix annual $250/$500/$800, extra seats +$250/yr, "annual billing includes 2 months free"; Evidence Copilot Solo 60 media hrs, Firm 200 hrs; Brady new allowances; CaseMark restructured pay-as-you-go, "Para plans from $20/mo" and the Para pricing-page source link removed; Conseal 14-day trial; CaseSuite.ai old FAQ caveat removed; Deliberately.ai cjisNote = "Pricing page and security page both list SOC 2 (report via Vanta Trust Center). CJIS not stated". Otter promo ignored.
- Weekly link check (same as Dec 14): urlStatus and lastChecked set to 2026-12-21 for all tools (Clio keeps the site's "403 to bots (loads in browser)" wording with the new date).
- Copy: DATA_AS_OF "Dec 21, 2026" (ISO 2026-12-21), "Newest rows checked Dec 21, 2026". Counts come from the data: 60 tools; 50 of 55 entries verified.
- Hidden: St. Clair IL, Jefferson NY, Allegan County MI absent; Otsego NY not added.
- Tests: older weekly tests updated to current counts/dates; CaseMark assertions updated for the new pay-as-you-go text; Deliberately SOC 2 assertion updated; new "Dec 21 weekly data" test added.

## Tests / lint
- npm test: 15/15 pass. npm run lint: no ESLint warnings or errors.

## Build
- npm run cf:build OK; opennextjs-cloudflare populateCache local (static-assets cache copied into assets); wrangler dry-run --minify for the preview bundle. open-next.config.ts unchanged.

## Preview deploy: NOT DONE
- Prepared /workspace/ds-dec21/deploy/deploy-preview.js (same Cloudflare-connector method as Dec 14, preview Worker defensestackhq-preview only, refuses production by name).
- The Cloudflare execute call that would deploy it needed approval, and the approval card expired before anyone answered. It did not run. Not retried.
- Preview Worker defensestackhq-preview is still deployment 7c5a0c8f-64f1-4178-b55d-eeb6d87fc1c0, version 2a1f98c7-616a-477d-ad99-dd13797706a0 (Dec 17, 8:54 PM MT). /tools/first-chair/ returns 404 there.
- Production Worker defensestackhq untouched: deployment 158c25cc-09b5-49fe-8dd5-c0492d01decc, version 7a3c3d92-12ab-4785-a69e-269b34bdb75e (Dec 8). No DNS changes.

## Local verification (next start on the built app, check.py, output in check-local.txt)
- Sitemap: 83 URLs, all 200 (80 on Dec 14 + 3 new tool pages).
- Unknown URLs /tools/nope-xyz/, /categories/nope/, /nope/: 404.
- Home: "60 tools", "Data as of Dec 21, 2026". /county-prices/: "50 of 55 entries", "Newest rows checked Dec 21, 2026".
- /tools/saruman-legal-ai/, /tools/first-chair/, /tools/acquittify/: 200, in sitemap, prices and sources shown; First Chair privilege caveat shown.
- Allegany PDCMS Pro (upgrade) and Humboldt rows present, both "Verified (primary record)"; Humboldt caveat shown.
- Sonix, Evidence Copilot, Brady, CaseMark, Conseal, CaseSuite.ai, Deliberately.ai updates present; old values gone; Otter unchanged.
- St. Clair, Jefferson NY, Allegan County MI, Otsego absent from page and CSV. CSV: 55 rows, 50 verified.
- "neutral" not found on any page.
- noindex: cannot be checked locally; the X-Robots-Tag header comes from the preview wrapper and preview _headers, both unchanged from Dec 14. Check on the preview after deploy.

## Patches
- dec21-data.patch: main 21311ae -> Dec 21 state (5 files, +555/-150). Applies cleanly to main; result identical to repo/.
- dec21-incremental.patch: PR #8 head 5bc0189 -> Dec 21 state. Applies cleanly; result identical to repo/.
- cloud-prompt.txt: cloud-agent prompt embedding dec21-incremental.patch (extracted copy applies cleanly to 5bc0189; tests 15/15, lint clean). Not launched; nothing pushed.

## Preview deploy (Jake, 2026-12-22, approved by Kelly: "Yes, deploy the Dec 21 update to the DefenseStack preview and push it to PR #8.")
- Ran deploy/deploy-preview.js through the Cloudflare connector at 8:39 AM MT. Preview Worker defensestackhq-preview only.
- New preview deployment a7e563b7-3891-4999-9373-59afa83ba066, version b7075bd9-28cb-4959-9772-0bc3857ffc30 (created 2026-12-22 15:39:12 UTC = 8:39 AM MT). workers.dev enabled, preview URLs off. Asset buckets uploaded: 34, 34, 33.
- Production defensestackhq untouched: deployment 158c25cc, version 7a3c3d92. Production still shows the Dec 7 data; /tools/first-chair/ is 404 there. No DNS changes.
- Checks on https://defensestackhq-preview.kelly-f-tatum.workers.dev (check-preview-dec21.txt):
  - /tools/ links 60 distinct tools; home "60 tools"; /county-prices/ "50 of 55 entries". PASS
  - "Data as of Dec 21, 2026" on home/footer. PASS
  - /tools/saruman-legal-ai/, /tools/first-chair/ (privilege caveat shown), /tools/acquittify/: 200, in sitemap. PASS
  - First Chair source link: FAIL. The href is "https://firstchairdefense.com/ (Pricing section; /pricing returns 404)", so the note text is part of the link and it does not open the homepage. The homepage itself returns 200 and has a pricing anchor. Needs a data fix (pricingSource -> "https://firstchairdefense.com/").
  - CaseMark: no product=para link, no "Para" text. PASS
  - Allegany PDCMS Pro (upgrade) and Humboldt listed and verified; annual blank in CSV, so both are "Not compared" and outside the yearly range. PASS
  - X-Robots-Tag: noindex, nofollow on all 83 sitemap URLs, robots.txt, CSV and static assets. PASS
  - All 83 sitemap URLs return 200; unknown URLs 404. PASS
  - "neutral": 0 occurrences across the 83 pages. Featured/Spotlight: waitlist-only ("Waitlist open. Join the waitlist"), no spot counts; no tool is featured or spotlight. PASS
- PR #8: now head 362561f592791f7f0ad6a07e78ca4e71bee4dab2 "Dec 21 data: 60 tools, 55 contracts, 50 verified" by Cursor Agent at 8:39 AM MT (3 commits). Its 5 files match /workspace/ds-dec21/repo blob for blob. Still open, not merged. I did not push; this push was not done by me.
