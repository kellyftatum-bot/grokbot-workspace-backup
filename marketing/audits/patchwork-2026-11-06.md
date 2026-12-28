# PatchWork marketing audit — Fri Nov 6, 2026 (Jared)
Site: https://patchworkhelp.com (checked about 9:15–9:20 AM MT). Locked direction: emotional, Nike-style (feeling/identity/story; no prices, specs, competitors, results, testimonials in ads). Organic may name Salt Lake City / West Jordan; ads stay city-free. Audience focus: trades (plumbers, electricians, landscapers, auto repair, shops). Nothing posted, spent, or sent by this audit.

## Summary
- **Fixed since Oct 23:** Live domain is patchworkhelp.com (Vercel, ~0.3–0.4s, ~24.7 KB HTML). Title/meta/robots/canonical present; H1 is the trades hero ("You built this with your hands…"); robots.txt and a 13-URL sitemap.xml return 200; ProfessionalService JSON-LD is live; trade + help pages (/plumbers, /electricians, /landscapers, /auto-repair, /shops, /help + 6 articles) all return 200; GA4 snippet present (G-4GRJ9JPRH0); patchworkslc.com 301s to apex; homepage prices like "$750" are gone; footer keeps one place line "Serving Salt Lake City & West Jordan"; social footer links FB / TikTok @thegrumpyecogirl / IG @patchwork.sites.
- **Still broken / incomplete SEO:** `og:image` still points at `https://patchwork.grok.me/og.jpg` (should be `https://patchworkhelp.com/og-1200x630.png`, which already 200s). Missing live: og:url, og:type, og:site_name, twitter:title / description / image (twitter:card and twitter:site are present). JSON-LD `areaServed` is Country "United States" only (no city/state). www.patchworkhelp.com SSL cert does not match (curl fails verify; with insecure check it 307s to apex) — keep linking bare domain until cert exists. Old `patchwork.grok.me` still serves 200 with `x-robots-tag: noindex` (does **not** 301 to the new domain). Contact form is still "Form coming soon" + mailto. Google Voice Call/Text buttons are staged off-page (07-call-text-button.md); number (385) 313-8272 is not on the live page. Web search for `site:patchworkhelp.com` returned **no results** this morning — indexing still blocked until Search Console verify + sitemap submit + Request indexing (Kelly).
- **Made Here vs Small Business Saturday (Nov 28):** Ep1 (dough) and Ep2 (pipe) posted Oct 27 / Oct 30 on TikTok + X. Ep3 (planing) **not posted** — blocked Nov 3 and again Nov 6 because the box browser's TikTok Studio is signed into a different account than @thegrumpyecogirl (122 unrelated posts; captcha on Nov 3). X held in step with TikTok. Ep4 ready as file; Ep5 held for Tue Nov 24 per posting-log. Made Here captions.md still say patchwork.grok.me — swap to patchworkhelp.com before any further posts. Series is ~2 episodes behind the original weekly plan with 22 days to SBS.
- **Assistant (CallRail-style talking-head):** Concept C talking-head v5 posted TikTok Nov 1 (https://tiktok.com/@thegrumpyecogirl/video/7703299639138700557). A/B/D motion + C voice-only assets exist; Buffer drafts for Nov 4 / Nov 6 / Nov 9 / Nov 11 sit as drafts (IDs in drafts-2026-11-02-to-15.md). Continue talking-head / voice concepts without inventing performance numbers.
- **Distribution blockers:** (1) TikTok Studio wrong account on box → Made Here stalled; (2) Buffer free plan locks X and IG channels → X drafts file-only, IG Reels need native app + Kelly sign-in; (3) site not indexed; (4) GBP exists/verified per drafts but website-link + weekly posts/reviews need her sign-in; (5) routine Fri Nov 6 static "Bad on a phone" is built and waiting Jared → Blake (not Ryan).
- **Open campaigns unchanged:** DefenseStack "Know What Counties Pay" through Nov 15; PatchWork "Made Here" through Nov 28 / SBS. No paid SBS boost (Kelly already said no Oct 23).

## Research (sources)
### Live site check (this audit, ~9:15 AM MT, curl)
- Apex https://patchworkhelp.com → HTTP 200, ~0.32–0.40s, 24,667 bytes, server Vercel.
- Title: `PatchWork | Websites that pick up when you can't`. Meta description present. `robots: index, follow`. Canonical: `https://patchworkhelp.com/`.
- H1: `You built this with your hands. Your website should work as hard as you do.`
- OG: og:title + og:description present; **og:image = https://patchwork.grok.me/og.jpg** (stale); og:url / og:type / og:site_name missing vs staged head-block.
- JSON-LD: one ProfessionalService block; sameAs IG/TikTok/FB; areaServed = United States only.
- /robots.txt 200 — Allow all, Sitemap pointing at sitemap.xml.
- /sitemap.xml 200 — 13 URLs, lastmod 2026-11-02 (home + 5 trades + help hub + 6 help articles).
- Trade/help paths above all 200 on direct load.
- www: SSL subject mismatch (no valid cert for www); insecure follow shows 307 → apex. Do not use www in links.
- patchworkslc.com → 301 → https://patchworkhelp.com/.
- patchwork.grok.me → 200, `x-robots-tag: noindex`, no redirect to new domain.
- No live tel:/sms: Call or text buttons; GA4 tracks `click_call` if tel: is added later. Form placeholder + mailto needhelp.scout@mail.grokbot.com.
- `site:patchworkhelp.com` web search (Nov 6 AM MT): no results returned.

### Social timing & trades reach (late Oct–Nov 2026 studies)
- **Instagram (Buffer, Sep 2026 update, 9.6M posts):** best slots Thu 9 a.m., Wed 12 p.m., Wed 6 p.m. local; Wed strongest day; evenings 6–11 p.m. strong most weekdays; Reels lean evening Wed/Thu. Source: https://buffer.com/resources/when-is-the-best-time-to-post-on-instagram/
- **Instagram (Sprout Social 2026, ~2B engagements / 307k profiles):** midweek afternoons; Mon 2–4p, Tue 1–7p, Wed 12–9p, Thu 12–2p. Source: https://sproutsocial.com/insights/best-times-to-post-on-instagram/
- **TikTok (Sprout Social, updated Mar 2026):** Tue–Thu 2–6 p.m. local peak; weekends weak in their set. Source: https://sproutsocial.com/insights/best-times-to-post-on-tiktok/
- **TikTok (Buffer, 7M+ posts, 2026):** evenings 6–11 p.m. generally strong; single best slot in their set Sun 9 a.m. — conflicts with Sprout on weekends, so **use our own analytics** and treat midweek as the safe default for trades owners. Source: https://buffer.com/resources/best-time-to-post-on-tiktok/
- **Trades reach (Postdom Short-Form Benchmarks, collected 10–11 Oct 2026, 691 accounts):** median small-biz TikTok 1,024 views vs Reel 2,696. **Plumbers and trades: TikTok median 493 views (fewest of groups ≥30); Reels median 5,530 (most).** Implication unchanged from Oct 23: prioritize Instagram Reels for the trades audience; keep TikTok for consistency and Assistant talking-heads, not as the only bet. Source: https://postdom.com/research/social-media-benchmarks
- Hashtags (organic): keep 3–5; rotate #SmallBusiness #smallbusinessowner #ShopLocal #SaltLakeCity #WestJordan #UtahSmallBusiness; niche #missedcalls #tradesbusiness #contractorlife #websitetips; SBS week add #SmallBusinessSaturday #ShopSmall. Ads stay city-free / no local hashtags.

### Small Business Saturday — Sat Nov 28, 2026 (organic only)
- National Shop Small day after Thanksgiving. Tip sheets stress: save-the-date early, real behind-the-scenes / owner craft, correct hours + how to find you, thank-you after, #ShopSmall / #SmallBusinessSaturday — not a discount war. Sources: CFIB SBS 2026 social tip sheet (https://www.cfib-fcei.ca/hubfs/sbed/2026-kits/sbs/SBS-2026_Guide-to-using-Social-Media.pdf); NFIB tips (https://www.nfib.com/news/news/5-tips-to-help-local-shops-restaurants-make-the-most-of-small-business-saturday/).
- PatchWork fit (no paid boost, per Kelly Oct 23): Made Here Ep5 morning of Nov 28 + Sunday thank-you card; organic captions that celebrate valley shops without prices/results; optional "shop small → be found" feeling line; bio/link hygiene so strangers land on patchworkhelp.com. Do **not** invent SBS offers or boost.

### Competitor / local SEO norms (for site work, not ad attacks)
- Designers serving trades push: service-area GBP (hide street address if customers don't visit), specific primary category (e.g. Website designer), up to ~20 service areas, NAP consistency, one real page per service/trade (not doorway city spam), click-to-call, LocalBusiness / ProfessionalService + service schema, reviews from real jobs. Sources illustrative of the category: NexaCraft / Codivox / Elgrith contractor-SEO pages (fetched Nov 6); Google GBP service-area guidance as cited in those writeups. **We already have trade pages and ProfessionalService JSON-LD; gaps are indexing, GBP link hygiene, Call button, and OG cleanup — not new ad claims.**

## Plan (Nov 6 – Nov 28, through Made Here / SBS)
1. **Unblock Made Here this week (Blake + Kelly sign-in):** Get @thegrumpyecogirl signed into the posting path (box browser **or** phone-native via Blake/Ryan). Post Ep3 as soon as unblocked (TikTok + X same day, custom cover, AI-generated label on, captions with **patchworkhelp.com** not grok.me). Then Ep4 Tue Nov 10–11. Ep5 Tue Nov 24 morning hold. Optional: ship preview-first-reel as an IG Reel once IG sign-in works.
2. **SEO fixes → Blake (routine site, no Kelly spend):**
   - Fix og:image to `https://patchworkhelp.com/og-1200x630.png`; add og:url, og:type, og:site_name, full twitter:title/description/image from site-rebuild head-block.
   - Optionally enrich JSON-LD areaServed with State Utah + cities SLC / West Jordan (footer already names them).
   - Add Call (385) 313-8272 + Text buttons in Start here per 07-call-text-button.md (Google Voice ID check already done Nov 2 per memory) — Jared OK to ship as routine.
   - Prefer a 301 from patchwork.grok.me → patchworkhelp.com when Build allows; until then leave noindex.
   - www cert: add/fix www host when ready; until then never link www.
   - After Kelly does GSC: confirm sitemap coverage for all 13 URLs.
3. **Cadence (MT), through Nov 28:**
   - TikTok @thegrumpyecogirl: Made Here + Assistant talking-head / motion, target **Tue + Fri ~7–8 AM** (our existing habit) **or** midweek 2–6 PM (Sprout); pick one window and stick for 2 weeks, then read analytics.
   - IG Reels @patchwork.sites: **Wed or Thu 6–8 PM** (Buffer Reels evening window) — 2–3 Reels/week once Kelly signs in. This is the trades-priority channel per Postdom.
   - X @KitKat111086: same-day mirror of TikTok/Made Here when channel access exists; native poll/replies by hand if Buffer stays locked.
   - Facebook page: mirror Reels when page sign-in works.
   - Fri static angle continues (Nov 6 "Bad on a phone" → Jared approve → Blake). Next Tue Nov 10 idea: "Live in about two weeks" timeline **stripped of deposit/pricing wording**, or Assistant refresh that doesn't repeat the Oct 20 2 a.m. static.
4. **Assistant content:** Keep shipping CallRail-style talking-head / voice concepts (A Hands Full, B Evening Back, C Missed Call, D One-Person Shop). Label AI presenters. No booking claims in ads beyond what the locked creative already allows; site may keep "books the time." Rotate Buffer drafts Nov 9 / 11; re-cut best hook Nov 13 from real watch-time once we have it (do not invent numbers).
5. **SBS week (Nov 23–29), organic only:**
   - Nov 23–24: soft save-the-date + Made Here Ep5 (montage + SBS end card already in /made-here/).
   - Sat Nov 28 AM: Ep5 live + Story-style "Shop small. Be seen." end card.
   - Sun Nov 29: thank-you card (Marley SBS variant). Hashtags add #SmallBusinessSaturday #ShopSmall. No boost, no invented offers.
6. **Measurement (Blake, every Friday):** TikTok/IG views, avg watch, profile visits, link clicks, site GA4 sessions, GSC impressions once indexed, emails/form starts. No vanity targets invented here — compare to Postdom medians only as context (trades Reel ~5.5k / TikTok ~493 typical for *established* accounts; we are earlier-stage).

## Brief — Marley (imagery)
- **Still needed / refresh:**
  - SBS thank-you card (9:16 + 4:5 + 1:1): "Shop small. Be seen." / "Thank you for shopping small." + logo + patchworkhelp.com (not grok.me). Due **Wed Nov 12**.
  - Optional "Not Secure" phone-hook 9:16 (reach-plan asset still marked NEEDED) — only if Blake will post it; else skip.
  - Before/after **example** phone frames for Nov 12 X thread: labeled EXAMPLE, no real client, no results numbers. Due **Tue Nov 11**.
  - If Call button goes live: one 1200×630 og refresh check that still matches brand (og-1200x630.png already exists; only rebuild if Blake reports crop/brand drift).
- **Formats:** 9:16 (1080×1920), 4:5 (1080×1350), 1:1 (1080×1080); paper #f6f1e8, purple/lime per brand.md, official logo unaltered.
- **Rules:** hands / craft OK; AI people only as clearly fictional + labeled; no real storefronts/names/logos; no prices, results, testimonials; no lime text on paper; nothing Nike-derived; URL always https://patchworkhelp.com.
- **Not needed:** new Made Here episode covers (Ep1–5 covers already built).

## Brief — Blake (posting / video / site)
- **Today / this week:**
  1. After Jared approves: post Fri Nov 6 "Bad on a phone" static (posts/2026-11-06/) to TikTok + X; return live links to posts-log.
  2. Unblock Made Here Ep3 (and then Ep4): post only from @thegrumpyecogirl; update captions to patchworkhelp.com; custom covers; AI label on; keep TikTok and X in step.
  3. Site SEO patch list above (OG tags, optional areaServed, Call/Text buttons once Jared confirms ship). Route site changes to Blake (not Gerard).
  4. Advance Assistant Buffer drafts (Nov 9 B, Nov 11 D); delete the `[PLANNED:…]` draft prefix before any schedule. Do not repost the Nov 1 C talking-head.
- **Cadence:** as in Plan §3. IG Reels only after Kelly IG sign-in — native upload, not Buffer link-share. Cross-post Made Here to IG when possible (trades reach).
- **Captions:** first line = service + city on organic; feeling line; CTA → patchworkhelp.com; 3–5 hashtags; alt text on IG. Ads/city-free creative stays city-free.
- **No Kelly go-live needed for:** routine Jared-approved posts (per Oct 30 rule), SEO tag fixes, Call button after Jared OK, Made Here episode posts once the correct TikTok account is available.
- **Still needs Kelly (do not DIY):** GSC, Buffer plan/spend, IG/FB/GBP sign-ins, new public directory accounts, bio edits on her accounts, any paid boost.
- **Weekly numbers every Friday** to Jared (views, watch, clicks, GA4).

## Flags for Kelly
Only items that need her judgment, sign-in, or spend. **Not re-asking** Oct 23 approvals (GBP concept, TikTok display name, booking claim accuracy, no SBS paid boost).

1. **TikTok @thegrumpyecogirl sign-in path:** Made Here Ep3 blocked Nov 3 and Nov 6 because the box browser TikTok Studio is a different account (122 unrelated posts). Please sign @thegrumpyecogirl into the posting path (box browser and/or confirm Blake/Ryan post only from your phone). Without this, Ep3–Ep5 and SBS morning land late or miss.
2. **Google Search Console for patchworkhelp.com:** Domain verify (Cloudflare TXT) + submit sitemap.xml + Request indexing on `/` and key trade/help URLs. `site:patchworkhelp.com` returned no results this morning. ~2–5 min on kelly.f.tatum@gmail.com.
3. **Instagram @patchwork.sites sign-in:** Buffer IG channel is locked on the free plan. Blake needs you signed into the app so Reels can post natively 2–3×/week. Postdom Oct 2026: trades median Reels views (~5,530) dwarf trades TikTok (~493) — this is the highest-leverage free channel we are not using.
4. **Buffer free 3-channel limit:** X @KitKat111086 is locked → X drafts are file-only. Options: (a) pick which 3 channels stay on free Buffer, (b) Essentials upgrade = **spend**, or (c) Blake posts X by hand. Your call.
5. **GBP hygiene (profile already exists/verified per drafts — not a new listing):** Confirm the website field is https://patchworkhelp.com; sign in so Blake can do weekly posts/photos; Nov 10-ish, text/email 3–5 real past contacts the review link (no fakes, no incentives). Optional later: Bing Places / Apple Business Connect / Nextdoor / Yelp free listings (you verify codes) — say the word and Blake drafts.
