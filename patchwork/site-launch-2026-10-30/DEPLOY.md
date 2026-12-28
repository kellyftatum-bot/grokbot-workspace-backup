# PatchWork site launch: deploy steps (prepared 2026-10-30, nothing deployed)

Supersedes the SEO tags in `../site-seo-staged-2026-10-23/` (that copy still names Salt Lake City/West Jordan and lists cities in areaServed). Reuse its `og-1200x630.png`, `favicon.svg`, `icon-180.png` (copied here). Its `index.html` is a full rendered page and should NOT be uploaded as-is; use it only as reference.

## Files
| File | Goes where | Resolves at |
|---|---|---|
| head-block.html | inside `<head>` of the app's root HTML/layout | n/a |
| ga4-snippet.html | first thing in `<head>` | n/a |
| robots.txt | project `public/` folder (static root) | https://patchworkhelp.com/robots.txt |
| sitemap.xml | `public/` | https://patchworkhelp.com/sitemap.xml |
| og-1200x630.png, favicon.svg, icon-180.png | `public/` | /og-1200x630.png etc. |

## 1. Grok Build (Kelly signed in at grok.com, project 01a130ce-0c61-7e81-9f7f-7bbec0de3649)
1. Open the project. Easiest path is the Build chat: "Add these files to the public/static folder so they serve from the site root: robots.txt, sitemap.xml, og-1200x630.png, favicon.svg" and attach/paste them. Then: "Replace the head meta tags with this block" (paste head-block.html), and "Add this script at the top of <head> on every page" (paste ga4-snippet.html with the real ID).
2. Remove the old tags so nothing is duplicated: old title/description/og/twitter naming Salt Lake City & West Jordan, any og:image on patchwork.grok.me, old JSON-LD.
3. Replace the long grokbot email CTA with a "Get a quote" button (form or `mailto:`); the snippet tracks either. Add a `tel:` link only if Kelly wants a phone number shown.
4. FLAG, not changed: homepage prices and SLC/West Jordan body copy stay until Kelly answers on the pricing lines.
5. Publish → Domain tab: add `www.patchworkhelp.com` (fixes the cert), verify, Publish.
6. Check: /robots.txt and /sitemap.xml return 200 text; View Source shows one canonical, gtag, JSON-LD. Validate at https://search.google.com/test/rich-results and https://www.opengraph.xyz.

## 2. GA4 (Kelly's Google account, free)
1. https://analytics.google.com → Admin → Create → Account "PatchWork" → Property "patchworkhelp.com", time zone America/Denver, USD.
2. Business details → objective "Generate leads".
3. Data stream → Web → URL `https://patchworkhelp.com`, name "PatchWork site", Enhanced measurement ON.
4. Copy Measurement ID `G-…` → replace both `G-4GRJ9JPRH0` in ga4-snippet.html → republish.
5. Verify: Reports → Realtime, open the site, click the email link / submit form; `click_email` / `generate_lead` appear (DebugView too).
6. Admin → Events → mark `generate_lead` (and `click_email`, `click_call`) as Key events.

## 3. Search Console domain property (Cloudflare DNS TXT)
Zone confirmed read-only 2026-10-30: `patchworkhelp.com`, id 66a9de384f1be79bd5989a20f519649f, active, NS chase/gina.ns.cloudflare.com, account "Kelly.f.tatum@gmail.com's Account". Records today: A `@` → 216.150.1.1 (DNS only), A `www` → 216.150.1.1 (DNS only). No TXT yet.
1. https://search.google.com/search-console → Add property → **Domain** → `patchworkhelp.com` → copy `google-site-verification=…`.
2. Cloudflare dash → patchworkhelp.com → DNS → Add record: Type TXT, Name `@`, Content = that string, TTL Auto. (Or the agent adds it via connector once Kelly approves.) Do not touch the A records.
3. Back in Search Console → Verify (usually minutes).
4. Sitemaps → enter `sitemap.xml` → Submit.
5. URL Inspection → `https://patchworkhelp.com/` → Request indexing.
6. Optional: also add the old patchworkslc.com property so Google sees the 301.
Note: Gerard said a sitemap was submitted Oct 27 (likely for the old domain); unverified.

## 4. Free listings (after site is live)
Google Business Profile as a service-area business (hide address), Bing Places (import from GBP), Apple Business Connect. See ../reach-plan-2026-11.md.
