# DefenseStack Workers preview (local + workers.dev)

This is a review copy of the GitHub/Next.js site (`kellyftatum-bot/defensestackhq`): **`main` @ `093658f` plus the unmerged soft-404 PR #4** (https://github.com/kellyftatum-bot/defensestackhq/pull/4, branch `cursor/real-404-dynamic-routes-bd86`, head `c804d73`) **plus the unmerged Nov 23 data PR #5** (https://github.com/kellyftatum-bot/defensestackhq/pull/5, branch `cursor/nov-23-data-regula-coherence-73e2`, head `7a421b9`). It is set up for Cloudflare Workers with `@opennextjs/cloudflare`. It is **not** the Grok/Vite app that currently serves defensestackhq.com.

The local `.git` here is a scratch snapshot with no remote. None of these changes are committed to or pushed to GitHub. No DNS, routes, custom domains, or Cloudflare production settings are touched. The workers.dev preview Worker is named `defensestackhq-preview` only.

## Live preview URL (workers.dev only)

Deployed Nov 30, 2026, 9:21 AM MT via the user-Cloudflare connector (Workers assets upload session, then script upload, then workers.dev subdomain enable for this script only). Account `a288af43db93bdcf70073a55c7f5feea`. Account workers.dev hostname unchanged: `kelly-f-tatum`.

**URL:** https://defensestackhq-preview.kelly-f-tatum.workers.dev

- Worker name: `defensestackhq-preview`
- `wrangler.jsonc` sets `workers_dev: true`, `preview_urls: false`, and **no** `routes`/`custom_domains`
- After upload, script subdomain was set to `enabled: true`, `previews_enabled: false`
- Routes on this Worker: none. Custom domains on this Worker: none
- Other Workers in the account were not changed (`alexa-relay`, `defensestack`, `patchwork`, `stripe-n8n-ghl-demo`)

## Deploy again (only after Kelly OKs it)

Prefer the already-connected Cloudflare connector rather than minting a token. If a token is ever provided at deploy time (never write it to a file here):

```bash
cd /workspace/defensestackhq-preview
export CLOUDFLARE_ACCOUNT_ID=a288af43db93bdcf70073a55c7f5feea
export CLOUDFLARE_API_TOKEN=<token with Workers Scripts:Edit>
npx opennextjs-cloudflare build && npx opennextjs-cloudflare deploy
# same as: npm run cf:deploy
```

- Don't use `npx @opennextjs/cloudflare migrate`. It can create an R2 bucket in the account.

Deploy also runs OpenNext's cache population step. With the static-assets cache used here, that step only copies `.open-next/cache` into `.open-next/assets/cdn-cgi/_next_cache` on disk, and the copy is uploaded as part of the normal assets. No R2, KV, or D1 is created. For local testing, run `npx opennextjs-cloudflare populateCache local` before `npx wrangler dev`, or use `npm run cf:preview`.

The unminified wrangler bundle is 5.3 MB, which is over the Cloudflare connector's 4 MB request limit. The Nov 30 deploy uploaded an esbuild-minified ESM build of the same entry (`preview-worker.js` noindex wrapper plus OpenNext), 3.3 MB, with the same exports (`default`, `DOQueueHandler`, `DOShardedTagCache`, `BucketCachePurge`).

## What PR #4 adds to this preview

The preview includes PR #4's 6 changed files, copied from the PR head `c804d73`: `app/categories/[slug]/page.tsx`, `app/not-found.tsx`, `app/tools/[slug]/page.tsx`, `lib/seo.ts`, `tests/http.test.ts`, and `tests/site.test.ts`. PR #4 is **not merged** on GitHub.

## What PR #5 adds to this preview

PR #5's 5 text files were copied from head `7a421b9` on Nov 30, 2026: `app/county-prices/page.tsx`, `data/site.json`, `lib/data.ts`, `public/county-prices.csv`, and `tests/site.test.ts`. No binaries were in the PR. The only overlap with PR #4 was `tests/site.test.ts`; PR #5's data assertions were applied and PR #4's soft-404 tests (`isPublishedPath`, `dynamicParams = false`, noindex not-found page) were kept. The resulting diff was 153 insertions and 18 deletions, matching the GitHub PR. Local commit: `453c0dd`. PR #5 is **not merged** on GitHub.

Counts after PR #5: 49 tools, 47 contract rows, 43 primary-verified. Added REGULA, Coherence, Santa Cruz ZLS, Cuyahoga JusticeText, and NC IDS Axon (labeled "rate reported in commission minutes, not a contract"). Data as of Nov 23, 2026.

## Preview-only noindex

- `public/_headers` has `/*  X-Robots-Tag: noindex, nofollow`. This covers static files served directly from the assets. The same `_headers` contents are also set in the Worker assets config.
- `_headers` doesn't apply to responses the Worker produces, so `preview-worker.js` (the Worker entry, set in `wrangler.jsonc` as `main`) wraps `.open-next/worker.js` and sets `X-Robots-Tag: noindex, nofollow` on every Worker response. That includes pages, prerendered pages, `/api/health`, `/sitemap.xml`, redirects, and 404s.
- Canonicals, sitemap, robots.txt, data, and copy are unchanged. Page `<meta name="robots">` still says `index, follow` on tool pages, as in the repo. The header is what keeps the workers.dev copy out of search engines.

## Env vars / bindings

- Runtime env vars: none. The app reads no `process.env` values and has no secrets.
- Bindings: `ASSETS` (static files) and `WORKER_SELF_REFERENCE` (service binding to itself, as OpenNext requires). There's no R2/KV/D1. The site data is bundled at build time.
- `.dev.vars` (`NEXTJS_ENV=development`) is only for local `wrangler dev`.

## Local-only files added

`wrangler.jsonc` (main = `preview-worker.js`), `preview-worker.js` (noindex wrapper), `open-next.config.ts` (static-assets incremental cache, see below), `public/_headers` (noindex plus an immutable cache for `/_next/static/*`), `.dev.vars`, and `PREVIEW.md`. Also changed: `package.json` (adds devDeps `@opennextjs/cloudflare` 1.20.18 and `wrangler` 4.166.0, plus `cf:build`/`cf:preview`/`cf:deploy` scripts), `package-lock.json`, and `.gitignore` (`.open-next`, `.wrangler`, `.dev.vars`).

## Results (Nov 30, 2026, ~9:21 AM MT, main + PR #4 + PR #5)

Local, before deploy:

- `npm test`: 12 of 12 pass (including PR #4 404 tests and PR #5 data assertions: 49 tools, 47 contracts, 43 primary-verified, REGULA, Coherence, Santa Cruz, Cuyahoga, NC IDS).
- `npm run lint`: no ESLint warnings or errors.
- `opennextjs-cloudflare build`: success. Next.js 15.5.29, 79 static pages, 47 contracts written to `/county-prices.csv`.
- Local Workers runtime (`populateCache local` + `wrangler dev --local` on 127.0.0.1:8787): all 72 sitemap URLs return 200; unknown paths return a real 404 with "Page not found" and `X-Robots-Tag: noindex, nofollow`; homepage shows "Data as of Nov 23, 2026" and "Browse 49 tools"; `/tools/regula/` and `/tools/coherence/` return 200.

Live workers.dev (https://defensestackhq-preview.kelly-f-tatum.workers.dev), 44 of 44 checks passed:

- `/`, `/tools/`, `/tools/regula/`, `/tools/coherence/`, `/tools/justicetext/`, `/categories/ai-drafting/`, `/categories/digital-evidence-review/`, `/county-prices/`, `/about/`, `/sitemap.xml`, `/robots.txt`, `/api/health`, `/county-prices.csv`, and `/favicon.svg` all return 200 with `X-Robots-Tag: noindex, nofollow`.
- `/tools/does-not-exist/`, `/categories/nope/`, and `/nope/` return a real 404 with "Page not found" and `X-Robots-Tag: noindex, nofollow`.
- All 72 sitemap URLs return 200 and carry `X-Robots-Tag: noindex, nofollow`.
- Homepage shows "Data as of Nov 23, 2026" and "Browse 49 tools". County prices show Santa Cruz, Cuyahoga, and North Carolina IDS. CSV has 47 data rows.
- The 6 missing images still 404, as expected.

## Workers compatibility note (PR #4)

PR #4 sets `export const dynamicParams = false` on `/tools/[slug]` and `/categories/[slug]`. With OpenNext's default config (no incremental cache), **every known tool and category page returned 404** in the Workers runtime (`Uncaught Error: Internal: NoFallbackError`). Under `next start`, those pages work. The smallest fix, kept local in `open-next.config.ts`, is OpenNext's read-only `staticAssetsIncrementalCache` with `enableCacheInterception: true`. Prerendered pages are then served from the Worker's own assets, and no Cloudflare resources are needed. Any future Cloudflare setup for this repo with PR #4 merged needs the same config.


## Results (Nov 30, 2026, ~10:12 AM MT weekly update)

Redeployed the same workers.dev Worker after applying Gerard's Nov 30 change list in this preview repo only (local commit `7ca7d23`). No DNS, routes, custom domains, production, GitHub merges/pushes, or other Workers were changed.

- Tools 49 → 52: RuleX, CaseDesk, Deliberately.ai (none Featured/Spotlight).
- Contracts 47 → 48, primary-verified 43 → 44: added verified Napa County, CA Axon Justice Premier Plus only. St. Clair, Jefferson, and Allegany stay hidden.
- REGULA: CamBrief tiers removed; Digital Evidence $0.25/min on every plan; trial requires a card on file.
- Data as of Nov 30, 2026.
- Local: 12/12 tests, lint clean, OpenNext build 82 static pages, CSV 48 rows.
- Live (https://defensestackhq-preview.kelly-f-tatum.workers.dev): 49/49 checks passed, including all 75 sitemap URLs 200 with `X-Robots-Tag: noindex, nofollow`; new tool pages 200; Napa present; hidden counties absent; REGULA new pricing with no CamBrief; unknown paths 404.

## Known issues

1. **6 binary images are still missing**: `public/og.jpg`, `icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, and `apple-touch-icon.png`. `cursor-github` `get_file_contents` returns raw bytes as text, which corrupts binaries. `user-GitHub-xai` gets `404 Not Found` on this private repo. On the preview, these images 404.
2. `/admin/` is in the repo and is served (a client-only review UI with no secrets). robots.txt disallows it, and the noindex header now covers it too.
3. This is a snapshot. Refreshing means re-fetching the files (the box has no GitHub git credentials).
4. File backups from the PR #5 apply are in `/workspace/defensestackhq-preview-backups/` (moved out of `public/` so a `.bak-jake-20261130` copy of the CSV would not be published).
