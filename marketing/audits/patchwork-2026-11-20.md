# PatchWork marketing audit: Fri Nov 20, 2026 (Jared)
Site: https://patchworkhelp.com (checked about 9:15–9:25 AM MT). Locked direction unchanged: emotional, Nike-style (feeling, identity, story; no prices, specs, competitors, results, or testimonials in ads). Organic captions may name Salt Lake City / West Jordan; ads and brand names stay city-free (no "local" or "Utah" in naming). Audience: the trades (plumbers, electricians, landscapers, auto repair, shops). AI people are fine in ads but always labeled and never shown as customers. **This audit was read-only. Nothing was posted, published, spent, signed up for, or sent.**

## Summary
- **Made Here is 3 episodes behind with 8 days to Small Business Saturday (SBS).** Ep1 and Ep2 went live Oct 27 and Oct 30. Ep3 was blocked six times (Nov 3, 6, 10, 13, 17, 20) because the box browser's TikTok is signed in as @honey.im.home56, not @thegrumpyecogirl.
- **NEW, and it unblocks Made Here without Kelly:** Buffer's **@thegrumpyecogirl TikTok channel is connected and unlocked** (read-only check today). Two posts already went out through it: Nov 4 at 7:52 AM MT and Nov 9 at 10:59 AM MT ("Bad on a phone"). Blake can post Ep3, Ep4, and Ep5 through Buffer now. The box-browser sign-in is no longer the critical path.
- **NEW, and it has to be fixed before posting:** every remaining Made Here asset still has **patchwork.grok.me burned into the video** (the Ep3/4/5 end cards, the Ep1–5 covers, the SBS end card, and the preview-first reel). captions.md has the same problem. patchwork.grok.me still serves its own copy of the site with `noindex` and does **not** 301 to patchworkhelp.com, so these posts would send traffic to a dead-end copy. Marley re-renders (small job: build.py line 49, reel.py lines 6/14, make.py) and Blake swaps the captions.
- **Posting has stalled:** the last PatchWork TikTok was Nov 9. Angles G ("Written down first", Nov 10), H ("Custom Systems", Nov 13), and I ("A missed call is someone calling somebody else", Nov 17) are built and went to Jared, but none are live.
- **Brand risk on live posts:** Buffer shows two sent TikTok posts with pricing ("Simple sites for local shops. $750–$1,200": Oct 15 and Oct 28), plus a leftover Buffer draft with the same text. There's no standing rule that allows pricing in posts.
- **Site: mostly unchanged since Nov 6.** It's up and fast. The gaps are the same as last time: og:image still points at patchwork.grok.me, og:url/type/site_name and twitter title/description/image are missing, areaServed is "United States" only, there's no Call/Text button (385-313-8272 isn't on the page), the form still says "Form coming soon", the www certificate fails, and grok.me doesn't redirect. `site:patchworkhelp.com` still returns **no results**, so Google Search Console (GSC) is still not done.
- **Timely local hook:** Salt Lake City got its first freeze on Nov 17, tied for the latest on record (KUTV), and the valley is getting 1–4 in of snow today (Salt Lake Tribune / NWS). Winter calls for trades are starting right now, so this is a ready-made bridge from SBS into a December winter series.

## Live site check (curl, ~9:17–9:20 AM MT)
| Check | Result |
|---|---|
| https://patchworkhelp.com/ | 200, ~0.54 s, 24,667 B (unchanged since Nov 6) |
| Title | `PatchWork \| Websites that pick up when you can't` |
| Meta description | "Phone-friendly websites, website fixes and an always-on assistant that answers your calls, for small businesses that need to be found and trusted." |
| robots meta / canonical | `index, follow` / `https://patchworkhelp.com/` |
| H1 | "You built this with your hands. Your website should work as hard as you do." |
| Viewport (mobile) | `width=device-width, initial-scale=1`. All `<img>` tags have alt text |
| OG / Twitter | og:title + og:description OK. **og:image = https://patchwork.grok.me/og.jpg (stale).** `https://patchworkhelp.com/og-1200x630.png` returns 200 and is ready to use. Missing: og:url, og:type, og:site_name, twitter:title/description/image (twitter:card + twitter:site present) |
| JSON-LD | ProfessionalService. areaServed = Country "United States" only |
| /robots.txt | 200, Allow all, Sitemap line points at apex |
| /sitemap.xml | 200, 13 URLs (home + 5 trades + /help + 6 help articles), lastmod 2026-11-02 |
| Trade + help pages | All 12 return 200, each with a self-canonical. Trade titles read "PatchWork for plumbers \| …" (see SEO note below) |
| 404 handling | Unknown path returns a real 404 |
| www.patchworkhelp.com | **TLS fails** (cert has no www name). With an insecure fetch it 307s to apex. Never link www |
| http://patchworkhelp.com | Returned 500 (Pingora) from the box. The box egresses through a proxy, so this may be a box artifact. Blake should confirm from a normal network that http→https redirects |
| patchworkslc.com | 301 → https://patchworkhelp.com/ ✅ |
| patchwork.grok.me | **200, serves a copy, `x-robots-tag: noindex`, no redirect** ❌ |
| Contact | "Form coming soon" + mailto needhelp.scout@mail.grokbot.com. No tel:/sms: links (the GA4 click_call handler is already wired) |
| GA4 | G-4GRJ9JPRH0 present |
| Index | WebSearch `site:patchworkhelp.com`: **no results** (Nov 20 AM) |

**SEO note (low-risk, for Blake):** the trade page titles lead with the brand. Searchers type the service, so put the keyword first, e.g. "Websites for plumbers | PatchWork" and "Website repair for auto repair shops | PatchWork". Keep cities in the body/footer, not the titles (expansion plan). The help articles are the right shape: Google shows AI Overviews on homeowner and owner questions, and plain Q&A pages get cited.

## Research (sources; numbers are as each source reports them)
### Small Business Saturday (Sat Nov 28, 2026) / holiday
- SBS is Sat Nov 28, 2026 (Amex Shop Small hub https://www.americanexpress.com/us/merchant/shop-small.html; SBA https://www.sba.gov/about-sba/organization/observances/small-business-saturday/). Amex provides free Shop Small social assets (1080×1080 posts, 1080×1920 Stories) and says not to alter them (https://www.americanexpress.com/us/merchant/shop-small/materials.html). **We don't use them:** PatchWork isn't a storefront offering an SBS deal, and our brand rules say to keep our own look. #ShopSmall is a hashtag, so we can use it.
- Two-week SBS plan (Blue Heron Weekly, https://blueheronweekly.beehiiv.com/p/small-business-saturday-social-media-plan): announce Nov 16–18, behind-the-scenes Nov 19–21, reminder Nov 23–24, light "see you Saturday" Nov 25/27, **keep Thanksgiving Day to a simple thank-you or nothing**, live morning post on Nov 28, thank-you Nov 29/30. It also says to use one or two platforms well and to add a GBP Event/Update post. Note from Google's own guidance, as quoted there: posts with a phone number in the text can be rejected.
- SBAM 2026 toolkit (https://www.sbam.org/wp-content/uploads/2026/11/00-START-HERE-Toolkit-Guide.pdf): use 3–5 hashtags, and it says #SmallBusinessSaturday "peaks Nov 25 to 29". Tagging real businesses is "the single most useful thing", which is a reason to celebrate trades by **category, not by name** (we have no permission to tag real shops). It also frames Cyber Monday as "online, but local", which fits PatchWork's Cyber Monday angle: "your shop is open online too."
- Holiday scale (context only, not for posts): NRF forecasts Nov–Dec retail up 4.2% (https://nrf.com/media-center/press-releases/nrf-forecasts-2026-holiday-sales-growth-as-consumers-remain-resilient). Adobe forecasts Cyber Monday 2026 at $15.1B online (https://news.adobe.com/news/2026/09/adobe-us-holiday-shopping-season-to-hit-record). Cyber Monday is Mon Nov 30.

### Winter trades (bridge content after SBS)
- Local: SLC's first freeze came Tue Nov 17, tied for the latest on record (normal is around Oct 20) (KUTV, https://kutv.com/news/local/winter-storm-brings-first-freeze-of-year-several-inches-of-snow-to-wasatch-front). NWS expects 1–4 in of valley snow Fri Nov 20 (Salt Lake Tribune, https://www.sltrib.com/news/2026/11/20/snow-expected-friday-salt-lake/). NOAA's Dec–Feb outlook for Utah is a coin flip (KSL, https://www.ksl.com/article/51647037/weather-services-final-winter-outlook-is-a-coin-flip-for-utah-but-there-are-positive-signs).
- Demand timing: 99 Calls (their client sites, Sep 2025–Aug 2026) reports that heating/"no heat" lead requests roughly doubled Sep→Oct and stayed high through February, that 45% of frozen/burst-pipe requests land in Jan–Feb, and that 72% of snow/plow/ice-dam requests come Dec–Feb (https://99calls.com/blog/cold-weather-services-invest-now). OnlineGrowthMarketing reports US searches for "how to prevent frozen pipes" went from 1,600 (Oct 2025) to 135,000 (Jan 2026) (https://onlinegrowthmarketing.com/blog/plumbing-marketing-before-the-freeze).
- **What this means for PatchWork:** the trades' busiest call season is starting. The message is: "When the pipes freeze, they'll call whoever picks up," which leads to the Assistant and tap-to-call. We sell to the trade owner, not the homeowner. Don't promise outcomes.

### Local SEO / AI answers for trades sites
- Semrush (https://www.semrush.com/blog/ai-overviews-are-taking-over-the-map-pack/): AI Overviews appeared on 99% of high-intent local searches in its last test round, sometimes replacing the map pack, and the business cards inside them are pulled from Google Business Profile.
- RankScope (691 AI answers, 20 cities, https://rankscope.ai/blog/local-seo-for-plumbers): Google AI Mode linked GBP cards in 152 of 198 plumber answers and linked straight to booking pages in 58. Cheers (1,117 contractor sites, fetched Nov 1, 2026, https://www.cheers.tech/geo-academy/contractor-website-design-map-pack-sites) found that top map-pack contractors were more likely to offer online scheduling. **Use carefully as content** ("found, trusted, bookable"). These are third-party studies, so only cite them with the source named, and never as PatchWork results.
- DemandConvert (https://demandconvert.com/learn/blog/10-social-media-trends-2026-you-need-to-know/): short job videos, GBP used as a social channel, fewer and more local hashtags, real crews over stock. Of 61 page-one contractor sites it checked, only 7% linked TikTok and 30% linked YouTube.

### Platforms, timing, hashtags
- Instagram now allows **up to 5 hashtags** per post/Reel (Instagram Help, https://help.instagram.com/351460621611097; the change dates to Dec 18, 2025 per Later, https://help.later.com/hc/en-us/articles/360044473954). Keep every caption at 5 or fewer. **Live PatchWork TikToks have used 7** (Nov 4, Nov 9); trim to 3–5.
- Reels timing: Aubrium (240k+ viral reels from small accounts, updated Nov 12, 2026, https://aubrium.com/blog/best-time-to-post-on-instagram) found 6 PM local was the busiest posting hour and 25.2% went up between 5–8 PM. Weekdays beat weekends, and the hour barely changed how far a reel went. Earlier studies (Buffer Sep 2026, Sprout 2026, cited in the Nov 6 audit) point midweek, with evenings strong for Reels.
- TikTok timing: sources still conflict (Sprout Tue–Thu 2–6 PM; Buffer evenings and Sun 9 AM; Virev 6–9 AM). Our only data points are sends at 7:52 AM and 10:59 AM MT. Pick one window and keep it steady, since consistency matters more than the slot.
- Trades reach (Postdom Oct 2026, from the Nov 6 audit): trades get the most median Reel views (~5,530) and the fewest TikTok views (~493). **Instagram Reels is still our biggest unused channel.** Buffer shows the @patchwork.sites IG channel connected but **locked** (free plan, 3 unlocked channels).
- Hashtag bank (organic, 3–5 per post): core #SmallBusiness #ShopLocal #SaltLakeCity #WestJordan. Trades: #TradesBusiness #ContractorLife #PlumbingLife #SkilledTrades. SBS week (Nov 25–29): #SmallBusinessSaturday #ShopSmall. Cyber Monday: #ShopSmallOnline. Winter: #WinterReady. Ads: no city tags.

## Plan: Nov 20 – Dec 4
**Rule for every post:** URL is https://patchworkhelp.com, never grok.me. Hashtags 3–5. AI label on for AI people. "Dramatization." super stays. No prices, deposits, results, testimonials, or named real businesses.

| Date (MT) | Channel | Post | Notes |
|---|---|---|---|
| **Today Fri Nov 20** | — | Marley re-renders Ep3/4/5 end cards + covers + SBS end card with patchworkhelp.com. Jared clears angle I for posting | Blocker for everything below |
| Sat Nov 21, 7:30 AM | TikTok via Buffer + X by hand | **Made Here Ep3 "The plane"** | Behind-the-scenes window per SBS plan |
| Mon Nov 23, 7:30 AM | TikTok via Buffer + X | **Made Here Ep4 "The faucet"** (leak → fix) | Winter tie-in caption (pipes/cold) |
| Tue Nov 24, 7:30 AM | TikTok + X | **SBS save-the-date static/9:16** "Shop small. Be seen. Sat Nov 28." (SBS end card, fixed URL) | Reminder window. GBP Update post same day if Kelly has signed in |
| Wed Nov 25, 6 PM | TikTok + X (+ IG Reel if unlocked) | **Angle I** "A missed call is someone calling somebody else." (Nov 17 build) | Lead-in to the holiday. Hands-full framing. Evening slot per Aubrium |
| Thu Nov 26 (Thanksgiving) | — | **No post** (or a one-line thank-you text card if Jared wants) | Per the SBS plan: no selling on the holiday |
| **Sat Nov 28, 7:30 AM** | TikTok + X (+ IG) | **Made Here Ep5 "Shop small"** montage, SBS end card | Campaign finale. #SmallBusinessSaturday #ShopSmall |
| Sun Nov 29, ~10 AM | TikTok + X | **Thank-you card** "Thank you for shopping small. Made here, every day." | Marley builds (still owed from the Nov 6 brief) |
| Mon Nov 30 (Cyber Monday), 7:30 AM | TikTok + X | **"Your shop is open online too."** Feeling line: "On a phone, your website is your front door." CTA patchworkhelp.com | No offers or discounts. Repurposes angle F's "Bad on a phone" ideas with new visuals |
| Tue Dec 1, 7:30 AM | TikTok + X | **Winter series #1 "When the pipes freeze"**: talking-head (CallRail-style, AI presenter, labeled) | Script below. Starts a 3-week December series, "Ready for the cold" |
| Thu Dec 3, 6 PM | TikTok + X (+ IG) | **Angle H** "Your business doesn't fit a template…" (Custom Systems, Nov 13 build) | Evergreen |
| Fri Dec 4 | — | Next PatchWork audit is Dec 4 (DefenseStack is Nov 27, Thanksgiving week; Jared may move it) | |

Also on hold for later: angle G "Written down first" (ship the first week of December after angle H) and the preview-first reel (IG-first once IG is unlocked; it also needs the URL fix).

**Site fixes (Blake, routine, no Kelly needed per the Nov 6 list; do them in this order):**
1. og:image → `https://patchworkhelp.com/og-1200x630.png`, and add og:url/og:type/og:site_name/twitter:title/description/image. This matters now because SBS posts will be shared as link previews.
2. Make patchwork.grok.me 301 to patchworkhelp.com, path for path (if the build allows). This also rescues every old post that links grok.me.
3. Add the Call/Text (385) 313-8272 buttons in "Start here" (07-call-text-button.md is staged; GA4 click_call is already wired).
4. Put the keyword first in trade page titles (see SEO note). Refresh sitemap lastmod.
5. Fix the www certificate, or leave it and never link www. Confirm http→https from a non-box network.
6. Optional: add State Utah + SLC/West Jordan to JSON-LD areaServed (fine while those are the actual service areas; expand later).

**Measurement (Blake, every Friday):** TikTok views, average watch time, profile visits, link clicks; GA4 sessions/referrers; email/form starts. Nothing is indexed yet, so GSC numbers start only after Kelly submits. No targets are invented here.

## Brief: Marley (imagery). Due Fri Nov 20 EOD (URL fixes) / Mon Nov 23 (new cards)
1. **URL swap re-render (urgent, blocks Ep3):** replace `patchwork.grok.me` with `patchworkhelp.com` in build.py (line 49 end-card pill), reel.py (lines 6 and 14), and make.py covers/end cards. Re-export made-here-ep3/4/5.mp4 end frames, cover-ep3/4/5 (9:16/4:5/1:1), endcard-seen + endcard-sbs (9:16/4:5), and preview-first-reel.mp4. Run the phone-check at 360 px. Keep the "Dramatization." label area clear. Hand the files to Blake and Jared.
2. **SBS thank-you card** (9:16, 4:5, 1:1): "Thank you for shopping small." Subline "Made here, every day." Logo unaltered, patchworkhelp.com pill, paper #f6f1e8, purple headline, lime corner circles. No dates other than SBS. Due Mon Nov 23.
3. **Cyber Monday card** (9:16 + 4:5 + 1:1): "Your shop is open online too." over a phone frame showing an **EXAMPLE** trade site (placeholder business name like "Example Plumbing", no real logos), lime pill "ON A PHONE, IT'S YOUR FRONT DOOR". No discount or "deal" language. Due Tue Nov 24.
4. **Winter series kit "Ready for the cold"** (9:16 cover + 4:5 static template): frost or snow texture lightly over paper, a hands-only cold-weather trade image (wrench on a frosty pipe, gloved hands on a snow shovel, furnace filter swap) from Pexels-licensed sources logged in notes.md. Title slot "Ready for the cold · Pt 1". Due Mon Nov 30.
- Rules (unchanged): hands and objects only, or clearly fictional AI people with a label. No real storefronts, names, or logos. No prices, results, testimonials, or Amex Shop Small artwork. No lime text on paper. Nothing Nike-derived. Official logo unaltered.

## Brief: Blake (posting, video, site)
**Posting path:** use **Buffer → @thegrumpyecogirl TikTok** (channel 6acd56e6778b240e2fed55e4, unlocked, last sent Nov 9). This bypasses the box-browser account problem. Custom cover, and turn the AI-generated label on in TikTok where it applies. X @KitKat111086 is locked in Buffer, so post X by hand the same day. Jared-approved routine posts don't need Kelly's go-live (Oct 30 rule). Ep3–Ep5 only go out **after** Marley's URL re-render. Also delete or keep the leftover pricing draft in Buffer ("Simple sites… $750–$1,200") as Kelly decides; don't schedule it.

**Captions (3–5 hashtags; first line = service + city on organic):**
- **Ep3 (Sat Nov 21):** "Simple websites for Salt Lake City makers. One slow pass at a time. Your work deserves to be seen. 👉 patchworkhelp.com #SmallBusiness #SaltLakeCity #ShopLocal #SkilledTrades"
- **Ep4 (Mon Nov 23):** "Website repair for West Jordan trades. First freeze is here. Small leaks, steady hands. 👉 patchworkhelp.com #SmallBusiness #WestJordan #TradesBusiness #ShopLocal"
- **SBS save-the-date (Tue Nov 24):** "Saturday is Small Business Saturday. To every plumber, electrician, landscaper, mechanic and shop in Salt Lake City and West Jordan: shop small, and be seen. 👉 patchworkhelp.com #SmallBusinessSaturday #ShopSmall #SaltLakeCity #WestJordan"
- **Angle I (Wed Nov 25):** use the Nov 17 captions.md as written. Trim to 5 hashtags or fewer.
- **Ep5 (Sat Nov 28):** "Simple websites for West Jordan and Salt Lake City shops. Made here, by hand. Happy Small Business Saturday. 👉 patchworkhelp.com #SmallBusinessSaturday #ShopSmall #WestJordan #SaltLakeCity"
- **Thank-you (Sun Nov 29):** "Thank you for shopping small yesterday. The valley runs on people who work with their hands. 👉 patchworkhelp.com #ShopSmall #SmallBusiness #SaltLakeCity"
- **Cyber Monday (Mon Nov 30):** "Phone-friendly websites for Salt Lake City trades. Today a lot of people shop from their phone, and your website is your front door. Is yours open? 👉 patchworkhelp.com #ShopSmallOnline #SmallBusiness #SaltLakeCity #TradesBusiness"
- Alt text on every image/Reel. Don't name or tag real businesses.

**Video script: Winter #1 "When the pipes freeze" (Tue Dec 1, 9:16, ~20 s, CallRail-style talking head, AI presenter labeled "AI-generated. Dramatization.", no CallRail name or footage)**
- 0–3 s (presenter in a work jacket, garage or van background, phone buzzing): "First freeze hit last week."
- 3–9 s: "When pipes freeze, people don't leave a voicemail. They call the next plumber on the list."
- 9–15 s (cut to phone screen, EXAMPLE call card: Answered → Written down → Time booked): "PatchWork Assistant picks up, writes down the job, and books the time while your hands are full."
- 15–20 s (end card): "Ready for the cold? patchworkhelp.com"
- Caption: "PatchWork Assistant for Salt Lake City plumbers and HVAC. When the cold hits, someone picks up. 👉 patchworkhelp.com #PlumbingLife #TradesBusiness #SaltLakeCity #WinterReady"
- Claim check: "answers, writes it down, books the time" is the site's own wording (confirmed by Kelly Oct 23). No "never miss a call", no stats, no 24/7 promise unless Kelly confirms it.

**Site fixes:** items 1–6 in the Plan above, starting with og:image and the grok.me 301 before Tue Nov 24.

**Report each Friday:** live links in posts-log.md and made-here/posting-log.md, plus numbers. Also try to capture the missing Ep2 TikTok URL (Buffer shows a network-sent Oct 30 video, ID 7702454787715042590).

## Needs Kelly
Not re-asked: the Oct 23 approvals (GBP concept, TikTok display name, booking claim, no SBS paid boost) and the Oct 30 go-live rule.

1. **Live posts with pricing (brand risk / public claim):** two sent TikToks on @thegrumpyecogirl say "$750–$1,200" (Oct 15 and Oct 28, per Buffer), and a Buffer draft repeats it. There's no rule that allows pricing in posts, and the site dropped prices. Do you want those posts deleted or set to private (your account, your call), and the draft removed? Recommend: make them private and delete the draft.
2. **Google Search Console (still open since Oct 30):** `site:patchworkhelp.com` still shows nothing. Verify the domain (Cloudflare TXT), submit sitemap.xml, and Request indexing on / plus the 5 trade pages. About 5 minutes on kelly.f.tatum@gmail.com. This matters more now that AI Overviews pull from GBP plus the site.
3. **Instagram Reels (still open):** @patchwork.sites is connected in Buffer but **locked** on the free plan (3-channel limit). Options: (a) swap which 3 channels are unlocked (unlocked now: thegrumpyecogirl TikTok, bonneville.equipme TikTok, Bonneville Facebook; you could swap the Bonneville TikTok for IG), (b) pay for a Buffer plan (**spend**), or (c) sign IG in on your phone and Blake hands you the Reels. Trades get the most reach on Reels, so this is the biggest free win before SBS.
4. **TikTok sign-in on the box (downgraded):** this no longer blocks anything, because Buffer can post to @thegrumpyecogirl. Only needed if you want native TikTok Studio features. The box browser is signed into @honey.im.home56. Do you know whose account that is?
5. **GBP (still open):** confirm the website field says https://patchworkhelp.com (not grok.me). Sign in so Blake can add an SBS Update post on Tue Nov 24 (no phone number in the post text, per Google's rules) and set holiday hours for Thu Nov 26. Ask 3–5 **real** past contacts for reviews (no fakes, no incentives). Not done as far as I can tell.
6. **Buffer X lock (still open):** X stays hand-posted unless you pick option (a) or (b) above. Recommend hand-posting.
7. **24/7 claim check (new, for the winter script):** the site meta says "always-on assistant". Before any winter post says "even at 2 a.m." or "24/7", confirm the Assistant really answers calls around the clock on the Google Voice number. Until you confirm, scripts avoid that claim.
8. **Spend:** none proposed. SBS stays organic with no boost, per your Oct 23 decision.
