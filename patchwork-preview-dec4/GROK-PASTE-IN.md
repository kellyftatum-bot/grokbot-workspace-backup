# PatchWork: paste-in steps for Kelly's Grok project

Project: Grok Build project `01a130ce-0c61-7e81-9f7f-7bbec0de3649` (live at https://patchworkhelp.com)
Written Dec 4, 2026, ~3:00 PM MT by Jake. The exact strings come from the approved preview build
(`/workspace/patchwork-preview-dec4/tools/build_preview.py`, `preview-site/`), which is live as a preview at
https://patchwork-preview.kelly-f-tatum.workers.dev.

## Summary
These steps make the live app match the approved preview. They add Call/Text buttons for (385) 419-1332, keyword-first trade
titles, Salt Lake City and West Jordan in the structured data, the sitemap date, correct share tags, a patchwork.grok.me →
patchworkhelp.com redirect, and a working contact form that delivers to admin.patchwork@agentmail.to.
Do each step in the Build chat, check it on the Grok builder preview, then move on. Publish once, at step 8.

**Don't publish until Kelly says to publish.**

### Do NOT change
- No prices and no new claims. Change only the strings listed below.
- Keep the "always-on" wording exactly as it is.
- Don't touch DNS, domains, or the domain settings for patchworkhelp.com or www. www already 301s to the apex through Cloudflare (done Dec 4).
- Do not use (385) 313-8272 anywhere. It is the wrong number.
- The Cloudflare apex rewrite worker is **not used**. Jared did not approve it.

---

## Step 1: Call/Text buttons with (385) 419-1332
Paste into the Build chat:
```
Add Call and Text links for PatchWork's phone number (385) 419-1332. Use tel:+13854191332 and sms:+13854191332. Do not change any other copy.

1) Site header (every page): put the existing "Start here" link in a wrapper <div class="flex items-center gap-2"> and add two links before it:
   <a href="tel:+13854191332" aria-label="Call PatchWork at (385) 419-1332" class="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-3 text-sm font-semibold">Call</a>
   <a href="sms:+13854191332" aria-label="Text PatchWork at (385) 419-1332" class="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-3 text-sm font-semibold">Text</a>
   Also add the class whitespace-nowrap to the "Start here" link so it stays on one line on phones. That is a class addition only, with no other style changes. Its classes become:
   inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-purple px-4 text-sm font-semibold text-paper

2) Home page hero: right after the row of buttons that ends with "Hear it answer", add a new row:
   <div class="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
     <a href="tel:+13854191332" class="inline-flex min-h-12 items-center justify-center rounded-full border border-line bg-card px-6 font-semibold">Call (385) 419-1332</a>
     <a href="sms:+13854191332" class="inline-flex min-h-12 items-center justify-center rounded-full border border-line bg-card px-6 font-semibold">Text (385) 419-1332</a>
   </div>
   (These are the same classes as the existing "Hear it answer" button.)

3) Site footer (every page): right after the line "Serving Salt Lake City & West Jordan", add:
   <a href="tel:+13854191332" class="text-sm font-semibold text-lime">Call (385) 419-1332</a>
   <a href="sms:+13854191332" class="text-sm font-semibold text-lime">Text (385) 419-1332</a>

4) GA4: in the existing inline analytics script (gtag config G-4GRJ9JPRH0), change exactly this line:
   if (h.indexOf('tel:') === 0) gtag('event', 'click_call', { link_url: h, link_text: (a.textContent||'').trim().slice(0,80) });
   to:
   if (h.indexOf('tel:') === 0 || h.indexOf('sms:') === 0) gtag('event', 'click_call', { link_url: h, link_text: (a.textContent||'').trim().slice(0,80) });
   Do not add a new event name.

Make the changes in the React components, so the server HTML and the hydrated page match. The number (385) 313-8272 / 3138272 must not appear anywhere in the project.
```
**Check on the Grok preview:**
- Every page shows Call/Text in the header and footer, and the home hero shows "Call (385) 419-1332" and "Text (385) 419-1332".
- On a phone-width view (about 390px), "Start here" stays on one line and nothing scrolls sideways.
- Search the page source (view-source) and the browser's developer-tools Sources search for `3138272` and `313-8272`. There should be 0 results.
- Optional: in the developer-tools console, clicking a Text link adds a `click_call` entry with `sms:+13854191332` to `dataLayer`.

## Step 2: Trade page titles
```
Change only the <title> on these five trade pages. Keep everything else, including the descriptions.
/plumbers      -> Websites for plumbers | PatchWork
/electricians  -> Websites for electricians | PatchWork
/landscapers   -> Websites for landscapers | PatchWork
/auto-repair   -> Websites for auto repair shops | PatchWork
/shops         -> Websites for small shops | PatchWork
Each trade page's og:title and twitter:title must equal that page's own title (today the trade pages repeat the home page og:title).
```
**Check:** open each trade page on the preview. The browser tab title matches the list exactly, and view-source shows `og:title` and `twitter:title` with the same text.

## Step 3: JSON-LD areaServed
```
In the site's JSON-LD (the block with "serviceType"), replace the areaServed value with exactly:
"areaServed":[{"@type":"Country","name":"United States"},{"@type":"City","name":"Salt Lake City","containedInPlace":{"@type":"State","name":"Utah"}},{"@type":"City","name":"West Jordan","containedInPlace":{"@type":"State","name":"Utah"}}]
Change nothing else in the JSON-LD.
```
**Check:** view-source on any page and search for `West Jordan","containedInPlace"`. Optionally paste the page into https://validator.schema.org and confirm there are no errors.

## Step 4: Sitemap lastmod
```
In sitemap.xml set <lastmod>2026-12-04</lastmod> on all 13 URLs (currently 2026-11-02). Keep the same 13 URLs:
https://patchworkhelp.com/
https://patchworkhelp.com/plumbers
https://patchworkhelp.com/electricians
https://patchworkhelp.com/landscapers
https://patchworkhelp.com/auto-repair
https://patchworkhelp.com/shops
https://patchworkhelp.com/help
https://patchworkhelp.com/help/no-website-yet
https://patchworkhelp.com/help/not-secure-warning
https://patchworkhelp.com/help/site-broken-on-phone
https://patchworkhelp.com/help/missed-calls-after-hours
https://patchworkhelp.com/help/get-found-on-google-maps
https://patchworkhelp.com/help/what-to-put-on-a-small-business-site
```
**Check:** open `/sitemap.xml` on the preview. It lists 13 `<loc>` entries, each with lastmod 2026-12-04.

## Step 5: Share tags (og/twitter)
The app's code already sets these tags. On live, the Grok hosting layer strips them and injects its own block
(`og:image` = `https://patchwork.grok.me/og.jpg`, and the home og:title on every page).
First, look in the Grok project for a share image, social image, or metadata setting. **We have not verified what that setting is called, or that it exists.**
If you find one, set the image to `https://patchworkhelp.com/og-1200x630.png`. Then paste:
```
The published site's HTML is missing our own Open Graph and Twitter tags. Hosting replaces them with og:image https://patchwork.grok.me/og.jpg and the home og:title on every page. Please stop overriding the app's og:/twitter: tags, or set the project's share image to https://patchworkhelp.com/og-1200x630.png, so the server-rendered HTML of every page has exactly one of each:
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="PatchWork"/>
<meta property="og:url" content="{that page's canonical URL, e.g. https://patchworkhelp.com/plumbers}"/>
<meta property="og:title" content="{that page's <title>}"/>
<meta property="og:description" content="{that page's meta description}"/>
<meta property="og:image" content="https://patchworkhelp.com/og-1200x630.png"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:site" content="@KitKat111086"/>
<meta name="twitter:title" content="{that page's <title>}"/>
<meta name="twitter:description" content="{that page's meta description}"/>
<meta name="twitter:image" content="https://patchworkhelp.com/og-1200x630.png"/>
Keep the existing og:image:alt. The tags must be in the server HTML that crawlers fetch, not only added after JavaScript runs.
```
**Check:** this step may only be verifiable after publishing, because the override happens at hosting.
- After publish, run `curl -s https://patchworkhelp.com/plumbers | grep -E 'og:|twitter:'`. It must show `og-1200x630.png` and must not show `patchwork.grok.me/og.jpg`.
- Test the home page and one trade page at https://www.opengraph.xyz.
- If the grok.me image is still there after publish, this needs Grok support. Don't work around it.

## Step 6: patchwork.grok.me → patchworkhelp.com redirect
```
Add server request middleware (run before rendering) that permanently redirects the grok.me hostname to the real domain, keeping path and query:

const url = new URL(request.url);
if (url.hostname === 'patchwork.grok.me') {
  return new Response(null, { status: 301, headers: { Location: 'https://patchworkhelp.com' + url.pathname + url.search } });
}

Apply it only to that exact hostname. Do not redirect patchworkhelp.com itself or the builder's own preview host.
```
**Caveat:** Grok may use the grok.me address for its own builder preview. Check that the builder preview still loads after this change. If it breaks, or the preview loops, remove the middleware (roll back) and skip this step.
**Check after publish:** `curl -sI https://patchwork.grok.me/plumbers?x=1` should return 301 with Location `https://patchworkhelp.com/plumbers?x=1`.

## Step 7: Contact form (ready: 7a and 7b are done)
**7a. Done.** `admin.patchwork@agentmail.to` is a verified Email Routing destination (verified Dec 4, 2026, 3:03 PM MT; destination id d18e10e0186f49c984b807ea3bdaab0f).
The sending zone, **patchworkslc.com**, has Email Routing enabled and ready, and its DNS records were already in place.

**7b. Done (Jake).** The endpoint is live and tested at `https://patchwork-form.kelly-f-tatum.workers.dev/submit`
(Worker `patchwork-form`, workers.dev only, no routes or custom domains, no API key). It was deployed Dec 4, 2026, 3:04 PM MT.
- **Test, Dec 4, 3:04 PM MT:** one labeled TEST submission with Origin https://patchworkhelp.com returned `{"ok":true}` and arrived in admin.patchwork@agentmail.to from `forms@patchworkslc.com` (SPF, DKIM and DMARC pass).
- **Rejections:** other or missing origins get 403. A filled honeypot gets a quiet `{"ok":true}` and no email is sent.
- **Result:** the form paste-in below can go in with the other steps before publish.

**7c. Paste into the Build chat:**
```
Turn on the home page contact form (#contact). Change only what's listed:
1) Remove disabled from the Send button and remove opacity-60 from its classes, so the classes are:
   inline-flex min-h-12 w-full items-center justify-center rounded-full bg-purple font-semibold text-paper
2) Keep the fields exactly: Your name (name), Business name (business), Phone (phone), Email (email), the "What do you need?" topic picker (topic), and the textarea labeled "What's going on with the site?" (message). Keep the hidden honeypot input company_website and the hidden page input.
3) Add a Website URL field right after Email, using the same classes as the other inputs:
   <label class="block text-sm font-semibold" for="website">Website URL</label>
   <input id="website" name="website" autocomplete="url" class="mt-1 mb-4 w-full rounded-xl border border-line bg-paper px-3 py-3 outline-none focus:border-purple"/>
   (plain text, not type=url, so "joesplumbing.com" is accepted)
4) Replace the text "Form coming soon. Email us for now." with "Or email us:" and keep the same mailto link (needhelp.scout@mail.grokbot.com).
5) Keep the existing hidden success line <p class="ok mt-3 text-sm text-lime-deep" hidden>Got it. You'll hear back with a short, specific reply.</p>. Add a hidden error line after it:
   <p class="err mt-3 text-sm font-semibold" hidden>That didn't send. Please email us at <a class="font-semibold text-purple" href="mailto:needhelp.scout@mail.grokbot.com">needhelp.scout@mail.grokbot.com</a>.</p>
6) Replace the form's onSubmit (currently e => e.preventDefault()) with:

async (e) => {
  e.preventDefault();
  const f = e.currentTarget;
  const ok = f.querySelector('.ok'); const err = f.querySelector('.err'); const btn = f.querySelector('button[type=submit]');
  ok.hidden = true; err.hidden = true;
  const data = Object.fromEntries(new FormData(f));
  btn.disabled = true;
  try {
    const r = await fetch('https://patchwork-form.kelly-f-tatum.workers.dev/submit', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.ok) {
      ok.hidden = false; f.reset();
      if (window.gtag) gtag('event', 'generate_lead', { form_id: f.id || 'contact', page_location: location.href });
    } else { err.hidden = false; }
  } catch { err.hidden = false; }
  finally { btn.disabled = false; }
}

7) In the inline analytics script, delete the document 'submit' listener that fires generate_lead on every submit. generate_lead must fire only on a successful send (step 6).
```
**Check on the Grok preview:**
- The fields and labels are as listed, Send is enabled, and "Or email us:" shows with the same email link.
- A test send from the preview will show the error line, because the endpoint only accepts https://patchworkhelp.com. That proves the failure path, and "Got it" must not appear. If you want a real send tested on the preview, give Jake the preview's address so he can allow it temporarily.
- After publish, send one test labeled "TEST - Jake/Kelly" from https://patchworkhelp.com. "Got it" appears, and the email arrives in admin.patchwork@agentmail.to.

## Step 8: Publish (only when Kelly says to publish)
Publish the project in Grok. Then check each live URL:

| URL | Must show |
|---|---|
| https://patchworkhelp.com/ | 200; header and footer Call/Text (419-1332); hero "Call (385) 419-1332" / "Text (385) 419-1332"; og:image og-1200x630.png; form per step 7 (or unchanged if 7 was skipped) |
| https://patchworkhelp.com/plumbers | 200; title "Websites for plumbers \| PatchWork"; og:title the same; og:url /plumbers |
| https://patchworkhelp.com/electricians | 200; "Websites for electricians \| PatchWork" |
| https://patchworkhelp.com/landscapers | 200; "Websites for landscapers \| PatchWork" |
| https://patchworkhelp.com/auto-repair | 200; "Websites for auto repair shops \| PatchWork" |
| https://patchworkhelp.com/shops | 200; "Websites for small shops \| PatchWork" |
| https://patchworkhelp.com/help and the 6 /help/... articles | 200; Call/Text in header and footer; og:image png |
| https://patchworkhelp.com/sitemap.xml | 13 URLs, all lastmod 2026-12-04 |
| https://patchworkhelp.com/og-1200x630.png | 200 image/png |
| https://www.patchworkhelp.com/anything?q=1 | 301 → https://patchworkhelp.com/anything?q=1 (already done; valid certificate) |
| http://patchworkhelp.com/ | redirects to https |
| https://patchwork.grok.me/plumbers | 301 → https://patchworkhelp.com/plumbers (if step 6 was kept) |
| Any page source and JS | `3138272` / `313-8272`: **0 matches**; `4191332` present |

Quick command checks:
`for p in / /plumbers /electricians /landscapers /auto-repair /shops /help; do curl -s https://patchworkhelp.com$p | grep -oE '<title>[^<]*|og:image" content="[^"]*|tel:\+1[0-9]+|3138272' | sort -u; done`

Then tell Jake. He will re-run the full 13-page headless check, after hydration, against the live site.
