# PatchWork site preview — Dec 4 audit brief (Jared)

Built Fri Dec 4, 2026, ~2:15 PM MT by Jake. **Preview only. Nothing is live.**

**Preview URL:** https://patchwork-preview.kelly-f-tatum.workers.dev
(Cloudflare Worker `patchwork-preview`, workers.dev only, 0 routes, 0 custom domains, `X-Robots-Tag: noindex, nofollow` on every response, robots.txt `Disallow: /`.
Preview-only extras that never ship: a black "PREVIEW ONLY" ribbon at the bottom, and a CSP that blocks the GA4 loader + Grok extensions.js so preview clicks never reach the real GA4 property; `gtag()` still writes into `window.dataLayer`, which is how the click_call wiring was tested.)

## How it was built
Live site is a Grok app-builder project (TanStack Start/React SSR on Vercel, project 01a130ce-0c61-7e81-9f7f-7bbec0de3649). I have no access to that project's source, so the preview is a mirror of the live Dec 4 HTML + JS bundles with every change made in **both** the SSR HTML and the hydrating JS (`index`, `site-shell`, `routes` bundles). `tools/build_preview.py` does exact-match replacements (128, each asserted to match exactly once) from `site/` (pristine live mirror) into `preview-site/`.
Checked in headless Chrome (local and on the deployed preview): all 13 sitemap pages hydrate with no React/console errors, and every change below is still in the DOM after hydration. ALL PASS.

## Items
1. **Call/Text (385) 313-8272** — `tel:+13853138272` / `sms:+13853138272` in header (all pages: "Call" / "Text" pills, aria-labels carry the number), home hero ("Call (385) 313-8272", "Text (385) 313-8272"), footer (all pages, same labels). GA4 handler extended: `if (h.indexOf('tel:') === 0 || h.indexOf('sms:') === 0) gtag('event','click_call',…)` (no click_text event exists). Browser test: 4 clicks → 4 click_call events (2 tel, 2 sms). **PENDING KELLY'S OK that the number can be public — do not ship until she confirms.**
   - Note: at 390px wide the header "Start here" pill wraps to two lines (site CSS has no `whitespace-nowrap`; a real source rebuild can fix it). No horizontal overflow.
2. **Contact form** — "Form coming soon. Email us for now." → "Or email us:" (same backup mailto, needhelp.scout@mail.grokbot.com, unchanged). Submit enabled. Added "Website URL" field (`name=website`, plain text so "joesplumbing.com" is accepted). Submit shows the existing line "Got it. You'll hear back with a short, specific reply." **Nothing is delivered anywhere** — no network request on submit (verified). Honeypot `company_website` kept. No destination chosen; Jared says PatchWork inbox is admin.patchwork@agentmail.to and Celeste or Kelly confirms where submissions go.
   - Field question for Jared: live form has Name, Business, Phone, **Email**, **What do you need? (topic)**, "What's going on with the site?". Brief lists name, business, phone, website URL, what's broken. Preview keeps Email + topic and uses the existing "What's going on with the site?" box as "what's broken". Keep or drop Email/topic? Relabel the textarea "What's broken?"?
   - Don't ship the success line without a real destination: the existing GA submit listener fires `generate_lead` on submit, so production would count leads that go nowhere.
3. **OG/Twitter** — every page: og:image https://patchworkhelp.com/og-1200x630.png, og:url = page canonical, og:type=website, og:site_name=PatchWork, og:title/description = the page's own title/description (trade pages were showing the home og:title), twitter:title/description/image. twitter:card and twitter:site appear once each.
   - **Important finding:** the app's own code already sets all of these (the `mv()` head helper in index-BtMvim8H.js has og-1200x630.png, og:url, twitter:title…). The served HTML is missing them because the Grok hosting layer strips the app's og:/twitter tags and injects its own block (og:image https://patchwork.grok.me/og.jpg, home og:title everywhere). So a code change alone may not fix production; it probably needs the Grok project's share/social image setting (or Grok support). Crawlers only see the server HTML.
4. **patchwork.grok.me — NOT CHANGED.** Current: `https://patchwork.grok.me/<path>` → 200, `x-robots-tag: noindex`, served through Cloudflare (Grok's domain) to Vercel, canonical already points to patchworkhelp.com. We don't control grok.me DNS. Proposed change (in the Grok project source, request middleware/server entry, before rendering):
   ```js
   const url = new URL(request.url);
   if (url.hostname === 'patchwork.grok.me') {
     return new Response(null, { status: 301, headers: { Location: 'https://patchworkhelp.com' + url.pathname + url.search } });
   }
   ```
   or a Grok project domain setting that redirects/disables the grok.me subdomain if one exists. Access needed: edit + publish on Kelly's Grok project 01a130ce-… (Kelly's grok.com login), plus Jared's/Kelly's OK. Risk: the grok.me URL may be what the Grok builder uses for its own preview, so turning it off could break that.
5. **www — NOT CHANGED.** Current: DNS is on Cloudflare (chase/gina.ns.cloudflare.com); apex and www both A 216.150.1.1 (Vercel), DNS-only. Cert served for www.patchworkhelp.com is CN=patchworkhelp.com, SAN only DNS:patchworkhelp.com → browser name-mismatch error. Ignoring the cert, www answers **307** (temporary) to https://patchworkhelp.com/. http://www and http://apex both return **500** from `Server: Pingora`. Proposed fix: in the Grok/Vercel project domains, add/verify www.patchworkhelp.com as a redirect domain to the apex with a permanent (301/308) redirect so the host issues a cert covering www; keep www pointing where the host says (A 216.150.1.1 or the CNAME it gives). The http→https 500 is the host's port-80 handling; fix on the host side, or (bigger change, needs Kelly's OK) proxy through Cloudflare with an http→https + www→apex 301 redirect rule. Access needed: Kelly's Grok project domain settings and/or her Cloudflare zone for patchworkhelp.com; Kelly's OK for any DNS/cert change.
6. **Titles / JSON-LD / sitemap** — "Websites for plumbers | PatchWork", "Websites for electricians | PatchWork", "Websites for landscapers | PatchWork", "Websites for auto repair shops | PatchWork", "Websites for small shops | PatchWork" (kept the existing nouns "auto repair shops" and "small shops"; Jared can shorten to "auto repair"/"shops"). areaServed: kept Country United States, added City Salt Lake City and City West Jordan (each containedInPlace State Utah). Sitemap lastmod 2026-11-02 → 2026-12-04 on all 13 URLs.
7. **No new claims, no prices.** "always-on" wording untouched. No other copy changed. New text is only the button labels ("Call", "Text", "Call (385) 313-8272", "Text (385) 313-8272"), "Website URL", and "Or email us:".

## Not changed on purpose
patchwork.grok.me behavior, www/DNS/certs, form destination (none chosen, nothing delivered), phone number not cleared for public (pending Kelly), production Grok/Vercel project. Verified after deploy: live https://patchworkhelp.com/ HTML matches the pre-work snapshot (same hash, ignoring the router timestamp).

## Going live later (needs Jared's preview approval + Kelly's OK)
Apply the same edits in the Grok project source (site-shell header/footer, home route hero + form, root GA snippet, trade route titles, JSON-LD areaServed, sitemap) and publish there. Don't upload these patched bundles to production. Wire the form to the confirmed destination first.

## Files
- `site/` live mirror (pristine) · `preview-site/` patched files · `preview-vs-live.diff`
- `tools/build_preview.py` build · `build-log.txt`
- `preview-worker/` (worker.js, wrangler.jsonc, public/, make_deploy_code.py; deploy-code.js is generated)
- `testenv/browser-test.js` headless Chrome checks · `screenshots-preview/`
