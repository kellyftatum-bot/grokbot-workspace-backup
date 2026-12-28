# 5. Free contact form options (replaces mailto-only form; nothing set up yet)

Current live form: fields Your name / Business name / Phone / What's going on with the site?, button "Open email to send", note "This opens your email app. Nothing is stored on this page."

| # | Option | Cost | New account? | Notes |
|---|---|---|---|---|
| A | **Grok Build's own backend/storage**, if the project supports it | Free (part of Kelly's existing plan) | No | Unverified: public docs (x.ai/grok/build-mode, Appwrite write-up, Jul 2026) say Build apps have "state and logic" but don't document a server-side store for public form posts. BUILD-PROMPT asks the build chat first; use only if it confirms submissions persist server-side and Kelly can read them. |
| B | **Google Apps Script web app → Google Sheet** (Kelly's existing Google account) | Free | No | Form POSTs (fetch, no-cors) to a deployed Apps Script URL that appends a row and optionally emails Kelly via MailApp. Recommended fallback. Needs Kelly to create/deploy the script in her account (or approve an agent doing it). Code in apps-script-form.gs. |
| C | Google Form embedded/linked | Free | No | Easiest, but looks off-brand and leaves the site. |
| D | Cloudflare Worker (Kelly's existing Cloudflare account, zone already there) | Free tier | No | Worker on patchworkhelp.com/api/lead; store in Workers KV or forward via Email Routing. More moving parts; touches the production zone, so needs Kelly's OK. |
| E | Airtable form / Firebase Firestore (connectors already connected) | Free tiers | No (existing) | Workable; Airtable form is off-site; Firestore needs security rules. |
| F | Formspree, Web3Forms, Getform, Basin, Netlify Forms | Free tiers | **YES, new account** | Kelly must approve a new account. Not used. |

DECISION (Jared, 2026-11-02): use A if the builder has it. Otherwise ship the form as a non-working placeholder (Send disabled, "Form coming soon. Email us for now." plus a mailto link). B, and everything else, is NOT wired; it waits on Kelly. Keep a small "or email us" mailto link as a backup. The GA4 snippet already fires `generate_lead` on submit.

## Call or text button: LEFT OUT
No free number exists today. Google Voice (free) needs Kelly to claim a number in her Google account, so it's a new service signup. Twilio, OpenPhone, and the PatchWork Assistant phone line all cost money or need a new account. Showing Kelly's personal cell wasn't requested. Add `<a href="tel:...">Call or text</a>` only after Kelly provides or approves a number.
