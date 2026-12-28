# Independent verification — Dec 7, 2026 PatchWork website-lead list

Verified 2026-12-07 afternoon America/Denver. No outreach, no CSV rewrite, no seen-businesses rows removed.

Routine claimed 4 of 5 qualified. Independent result: 2 QUALIFY, 2 DROP, 0 HOLD.

## 1. T.c. maintenance and properties (Scott Thayn) — DROP

- Type: landscape contractor / handyman / property maintenance
- Location: Nextdoor lists 3650 S 2400 E, Salt Lake City, UT 84109. Independent listings (Coldwell Banker, Ashbrook, Salty Homes) place that same street address in **Millcreek, UT 84109**. Millcreek is out of area.
- Website: no own site. Nextdoor `websiteUrl` is null. tcmaint.com is a Network Solutions parked ad page (A 208.91.197.27 NETSOL; HTTPS uses a self-signed "testexample" cert from 2020; insecure fetch is ads/"Do Not Sell" with no Thayn content). tcpropertyservicesco.com is a different "TC Property Services" fence business. tc-maintenance.com is a GoDaddy /lander stub. No evidence those domains belong to Scott Thayn.
- Email: t.c.prop84109@gmail.com — seen on claimed Nextdoor page (mailto + ContactEmailFeature). Not independently re-seen on a second live page (directory fetches 403'd).
- Phone: (801) 574-1986 on the page. (801) 833-5085 appears only in a feed recommendation post, not as the business PhoneNumberFeature.
- Nextdoor: claimed. `"owner": {"__ref": "UserProfile:user_156008019"}`. Owner-written "Our story." No "Claim page." https://nextdoor.com/pages/scott-thayn-salt-lake-city-ut/ HTTP 200.
- Dedup: no prior SENT or earlier handoff. Only today's seen-businesses row (2026-12-07, qualified) plus this handoff. **That qualified row should not have been marked qualified** (Millcreek). Do not remove it.

## 2. Guitar Lessons By Steve Watson — QUALIFY

- Type: in-home/studio guitar lessons
- Location: 2002 S 1700 E, Salt Lake City, UT 84108 (Yalecrest, 1 block north of Sugarhouse Park). This is Salt Lake City proper.
- Website: no own site. Nextdoor `websiteUrl` is null. BandMix profile https://www.bandmix.com/stevejwatson/ is a directory (SLC 84108, screen name stevejwatson, 16 Strings Jazz Trio) — not an owned site.
- Important false match: https://stevewatsonguitar.com/ is a working Bandzoogle site (HTTPS 200, A 172.65.197.38) for a **different** Steve Watson in Greenville, SC (bio: lives with wife Susan in Greenville; contact swatsonguitar@aol.com; no Utah, no 575 number, no stevejwatson@yahoo.com). Registered 2014, Sitezoogle NS.
- Email: stevejwatson@yahoo.com — seen on claimed Nextdoor ContactEmailFeature / mailto. Not visible on the public BandMix page.
- Phone: (575) 202-1451 on the Nextdoor page and in the owner story.
- Nextdoor: claimed. `"owner": {"__ref": "UserProfile:user_159033829"}`. Owner-written "Our story." https://nextdoor.com/pages/guitar-lessons-by-steve-watson-salt-lake-city-ut/ HTTP 200.
- Dedup: seen-businesses.csv line 293, 2026-11-27, **skipped** for stevewatsonguitar.com (working) — that skip was a name collision with the Greenville musician, not a prior handoff or SENT. No send-schedule or speed-to-lead hit. Today's qualified row (line 323) is appropriate. Leave the Nov 27 skip row in place.

## 3. Castle Carpentry — DROP

- Type: trim carpentry, millwork, custom built-ins
- Location: 803 Dalton Avenue South, Salt Lake City, UT 84104 (Nextdoor). Directories also show 800 W Dalton Ave, SLC 84104. In area (Glendale neighborhood of SLC).
- Website: **own working site** https://castlecarpentryutah.com/ — HTTPS 200, title "Castle Carpentry · Custom Trim, Millwork & Built-Ins", Netlify (www CNAME to castlecarpentryutah.netlify.app; apex A 75.2.60.5). Same phone (801) 318-9803, same email castlecarpentry801@gmail.com, founder Kory, Northern Utah. Domain registered 2026-05-16 at GoDaddy. Compass & Chisel and TradieCorner point at this site. Nextdoor `websiteUrl` is only a KSL classifieds listing, which is how the routine missed the real site.
- Email: castlecarpentry801@gmail.com on Nextdoor and on the owned site. exa.ai also lists kory@castlecarpentryutah.com; that address was **not** on the owned site or Nextdoor (directory-only). Not used as a reason to drop; the working site is.
- Phone: (801) 318-9803
- Nextdoor: claimed. `"owner": {"__ref": "UserProfile:user_176134633"}`. Owner-written "Our story." https://nextdoor.com/pages/castle-carpentry/ HTTP 200.
- Dedup: no prior SENT or earlier handoff. Today's seen-businesses row (2026-12-07, qualified) **should not have been marked qualified**. Do not remove it.
- castlecarpentry.com NS is parkingcrew.net; not a substitute for the working utah.com site.

## 4. Salt Lake Valley Mobile & Online Notary (Gloria Simkins) — QUALIFY

- Type: mobile / remote online notary, loan signing (Lic. 736220 on Nextdoor)
- Location: West Jordan, UT (Nextdoor hides the street; city is West Jordan). Directories: West Jordan, UT 84081. In area.
- Website: no own site. Nextdoor `websiteUrl` is null. Searches and obvious domains turned up only notary directories. slvnotary.com redirects to alamosanotary.com (Alamosa, not this practice). utahmobilenotary.com is a GoDaddy /lander stub.
- Email: simkins.gloria@gmail.com — seen on claimed Nextdoor and confirmed on MobileNotaryNet (https://mobilenotarynet.com/notary/west-jordan-ut/gloria-simkins). No email conflict.
- Phone: (801) 558-7613 (Nextdoor and MobileNotaryNet)
- Nextdoor: claimed. `"owner": {"__ref": "UserProfile:user_175877560"}`. Owner-written "Our story." Street hidden. https://nextdoor.com/pages/salt-lake-valley-mobile-online-notary/ HTTP 200.
- Dedup: no prior SENT, speed-to-lead, or earlier handoff. Today's qualified row is appropriate.

## Summary for Kelly

2 of 4 qualify (Guitar Lessons By Steve Watson; Salt Lake Valley Mobile & Online Notary). Castle Carpentry already has a working site. T.c. maintenance and properties is at a Millcreek address. Volume was already thin (~60 categories swept; most had real sites; the rest were unclaimed-Nextdoor-only or outside SLC/West Jordan).
