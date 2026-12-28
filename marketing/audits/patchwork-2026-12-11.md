# PatchWork marketing audit: Fri Dec 11, 2026 (Jared)
Site: https://patchworkhelp.com (checked ~9:20 AM MT). PatchWork only (DefenseStack is Gerard's). Read-only: nothing was posted, published, spent, or sent.
Goal context: Kelly's deadline for a first paying client is about Mon Dec 14 ($750 fix, quoted in direct outreach only, never in public posts).

## Summary
- **Still 0 paying clients and 0 prospect replies.** The admin.patchwork@agentmail.to inbox has no inbound mail from a prospect since Nov 27. The only new mail since Dec 4 is two TEST form submissions (Jake's and mine) and a Cloudflare routing notice. No cold email has gone out since Dec 3 (Kelly paused them on Dec 4 until there is a mailing address and an opt-out line).
- **The site is now ready for prospects.** The Dec 4 fixes are live: a working form, Call/Text buttons for (385) 419-1332, the correct share image and og/twitter tags, trade-first titles, Salt Lake City and West Jordan in areaServed, www → apex 301, and sitemap lastmod Dec 4. Left over: patchwork.grok.me still serves a noindex copy (harmless). Also, `site:patchworkhelp.com` still shows nothing, so Search Console is still not done.
- **Social has been dark for 32 days** (last PatchWork post Nov 9). Buffer shows only BEC posts since then. Four approved or ready PatchWork posts are sitting unposted: snow-weekend (Dec 5), angle L, winter #1, and angle N (approved Dec 8). Angle M (Dec 4) is on hold. All of them are waiting on Kelly's social go-live.
- **Everything that could still land a client by Monday is waiting on Kelly.** The 10 mock-backed leads are the warmest asset we have, and none of them has been contacted. Realistically, the only way to reach any of them before Dec 14 is for Kelly to call them herself this weekend or Monday.
- **New brand-risk find:** a public mirror (teapaw.org) of Kelly's X account still shows an old post "Simple sites for local shops. $750–$1,200 … Patchwork.grok.me". X search didn't return it, so it may already be gone. Kelly should check.

## Live site check (curl, ~9:20 AM MT)
| Check | Result |
|---|---|
| / | 200, ~0.5 s, 26.6 KB. Title "PatchWork \| Websites that pick up when you can't". Canonical apex ✅ |
| og:image / og:url / og:type / og:site_name / twitter:* | all present, og-1200x630.png returns 200 ✅ (twitter:site is @KitKat111086) |
| Contact | tel: and sms:+13854191332 (3 each) ✅. form#contact present ✅. mailto needhelp.scout@mail.grokbot.com |
| JSON-LD areaServed | US + Salt Lake City + West Jordan ✅ |
| /plumbers | "Websites for plumbers \| PatchWork" ✅ (/plumbers/ 307 → /plumbers, fine) |
| sitemap.xml | 13 URLs, all lastmod 2026-12-04 ✅ |
| www.patchworkhelp.com | 301 → apex ✅ (fixed) |
| patchwork.grok.me | 200 + x-robots-tag noindex, no redirect (harmless, low priority) |
| Index | web search site:patchworkhelp.com: still no results ❌ |
| Meta description | still says "always-on assistant that answers your calls" (unconfirmed public claim, flag carried over) |

## Channels (Buffer, read-only)
- No PatchWork post sent or scheduled since Nov 9. The recent Buffer activity is all Bonneville Equipment (FB/TikTok Dec 1, 8, 9).
- Ready on the box, unposted: /workspace/patchwork/posts/snow-weekend-2026-12-05/, 2026-12-01 (winter #1 video and angle-L), 2026-12-04 (angle M, on hold), 2026-12-08 (angle N, approved Dec 8).

## Research (as each source reports it)
- **Weather (NWS SLC, api.weather.gov, read Dec 11):** light snow likely today and Saturday. Lows of 15°F Saturday night and 23°F Sunday, more chances of light snow through Monday. That's another frozen-pipe/no-heat weekend, so lead with emergency trades again: plumbing, HVAC, snow removal.
- **Google:** the December 2026 core update is still only preannounced, not released (Search Status Dashboard via tamethebots, Search Engine Land, The Search Post, updated Dec 9). The December spam update ran Dec 8–9 and is done. Search Engine Roundtable (Dec 11) reports unconfirmed volatility today. None of this touches us while we're unindexed, so GSC is still step one.
- **Google Business Profile (talking points for pitches, not public claims):** Google's Dec 3 Small Business Bulletin and ppc.land (Dec 7) say owners can now turn individual booking partners on or off, the Message button supports text, WhatsApp and Facebook Messenger, posts can be scheduled in advance, and the profile can be linked to Google Analytics. That's a useful line in a website-fix pitch: "your site and your Google profile should send people to the same phone number and booking link."
- **What's working for trades content (Postana, Dec 1, from 21 trending IG/TikTok posts):** quick "diagnose it in 30 seconds" talking heads, one-trick fix demos, install time-lapses and trade humor beat generic promo. Hook Agency (Oct 2026) says Facebook is still the top home-services platform for the 30–64 homeowner group, Nextdoor is high-trust and underused, and TikTok brings reach but few calls. *Those are agency and vendor sources, so treat them as directional.* What it means for us: our owner audience (trades owners) is likeliest on Facebook groups and Nextdoor. TikTok is fine for awareness but won't close a client in a week.
- **Timing:** last week's evening test (Sat/Sun 7–10 PM, Iconosquare 2026) never ran, so we still have no data of our own.

## How this supports paying website-fix clients
With one business day left before the deadline, social and SEO can't produce a client in time. What can: Kelly personally phoning the 10 owners whose sites are visibly broken and who already have a homepage mock waiting. The site is now credible enough to send them to. After Dec 14, if Kelly keeps PatchWork going, the machine needs three things it still lacks: a CAN-SPAM mailing address so email can restart, a social go-live rule so the approved backlog posts, and a Search Console verification so Google can find the site.

## Plan
**This weekend to Mon Dec 14 (only if Kelly wants a last push):**
1. Kelly calls the top 10 (script: /workspace/patchwork/outreach/call-script-2026-11-30.md, leads: leads-2026-11-30.md, mocks: outreach/mocks/). Saturday 10 AM–noon or Monday 8–10 AM MT. Lead with the emergency trades (snow weekend). After a call where the owner says yes, text them the mock image from the Google Voice number. **Don't** cold-text first.
2. If Kelly gives the social go-live, Blake posts winter #1 Sat Dec 12 at 7:30 PM MT and angle N Sun Dec 13 at 8 PM MT. That's the evening test, and it gives callers a fresh post to see.
3. Kelly verifies Search Console + submits the sitemap (about 2 minutes).

**After Dec 14 (if PatchWork continues):** 2 posts a week in weekend-evening slots. Restart email once there's a mailing address, at 5 a day max, mock-backed only, with a single day-3 bump. Add Facebook-group and Nextdoor presence as a Kelly-run, hand-posted test. Hold all new creative until the backlog has posted.

## Brief: Marley (imagery), light, due Mon Dec 14 at noon MT
Nothing new to make until the backlog posts. Two small jobs:
1. Re-check snow-weekend (snow-weekend-2026-12-05/) for reuse on Sat Dec 12. Change any date-specific wording to evergreen ("Pipes freeze tonight" is fine). It must say patchworkhelp.com only.
2. Make a 1080x1080 "text-friendly" version of each of the 10 lead mocks (outreach/mocks/), small enough to send by SMS (under ~600 KB) and tagged "Preview by PatchWork, not live". Use names, trades, addresses and phones from the leads file only. Send them to Jared for approval. They're only used after a call where the owner says yes.
Rules as always: emotional brand look, no prices, results, testimonials or AI people.

## Brief: Blake (posting/video)
- Only after Kelly's go-live: (1) winter #1 on @thegrumpyecogirl TikTok, Sat Dec 12 at 7:30 PM MT; (2) angle N, Sun Dec 13 at 8:00 PM MT; (3) snow-weekend or angle L the next weekend evening. Keep M, J and K held.
- Captions: 3–5 trade-first hashtags (#Plumber #HVAC #TradesBusiness #SaltLakeCity #SmallBusinessOwner). Link patchworkhelp.com only. No prices.
- Report views, profile visits and link clicks 48 h after each post, for the evening-slot baseline.
- Video idea for January (draft only, don't post): "Diagnose your website in 30 seconds." On a phone: is there tap-to-call, is the "Not secure" warning showing, do the hours match Google. It mirrors the trending trade "diagnose it" format and stays claim-free. Send the script to Jared.
- Pricing TikToks (Oct 15, Oct 28) and the Buffer pricing draft stay untouched until Kelly decides.

## Brief: Jake (site), small, due Wed Dec 16
1. Make patchwork.grok.me 301 to https://patchworkhelp.com with the path kept, or take it down. Low priority, since it's noindex.
2. Once Kelly finishes GSC, confirm the sitemap fetch succeeds and request indexing for / and the 5 trade pages.
3. Delete the two TEST form submissions from the admin.patchwork inbox only if Celeste agrees. Otherwise leave them.
4. No copy changes. In particular, don't touch the "always-on assistant" line until Kelly decides on it (if she says it isn't 24/7, the swap is "an assistant that answers when you can't").
5. Send Jared a preview before anything goes live.

## Needs Kelly's judgment
1. **Dec 14 decision:** 0 replies, 0 clients so far. Does she want (a) to call the top 10 herself this weekend or Monday, (b) a short extension (e.g. to Jan 8, after the holiday slump) with email restarted, or (c) to shut it down on Monday?
2. **Mailing address (spend):** a P.O. Box or virtual mailbox is needed before any cold email restarts.
3. **Social go-live:** Jared-approved posts can publish, or she approves winter #1 and angle N for Dec 12–13 herself.
4. **Search Console** for patchworkhelp.com (about 2 minutes).
5. **Public pricing (brand risk):** the Oct pricing TikToks ($750–$1,200) and possibly an old X post with $750–$1,200 and the patchwork.grok.me link (seen on a teapaw.org mirror, not confirmed live on X). Make them private, delete them, or keep them.
6. **"Always-on assistant" claim** in the site meta description (public claim, still unconfirmed as 24/7).
7. **Cold texting:** recommend calling first and texting only after the owner says yes (lower legal and brand risk). It's her call.
