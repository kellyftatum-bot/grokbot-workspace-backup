# Independent verification: Dec 8, 2026 PatchWork website-lead list

Verified Tue Dec 8, 2026, about 10:50 AM to 11:05 AM MT. No outreach. Handoff CSV and seen-businesses.csv not modified. Fresh fetches saved under /tmp/dec8/.

Result: 5 QUALIFY, 0 DROP, 0 HOLD. Caveats are listed per lead.

Method notes:
- Plain http:// from the box always returns "HTTP/1.1 500, Server: Pingora" (also for example.com and neverssl.com). So the routine's "HTTP 500 over http" for thedecadentdawg.business.site is the box egress proxy, not the origin. HTTPS results are used instead.
- DNS via https://dns.google/resolve. Wayback CDX was "Temporarily Offline" for amethystventures.me and decadentdawg.com.
- Claimed test used: JSON "owner" is a UserProfile ref and there is no "Claim page" prompt. The pageOwners connection is empty (edges []) on all six pages, including Amethyst, which has an owner story.

## 1. Amethyst Remodeling — QUALIFY

- Type: handyman / remodeling (Nextdoor category "Handyman"; owner story "I've been remodeling and have been on call for 30 years. Licensed and insured"; reviews name Monty).
- Location: 9093 S Granada Hills Dr, West Jordan, UT 84088. Page title "Amethyst Remodeling - West Jordan, UT - Nextdoor". AddressFeature fullAddress "9093 S Granada Hills Dr, West Jordan, UT". Census geocoder: "9093 GRANADA HILLS DR, WEST JORDAN, UT, 84088", place West Jordan city. The "sandy" in the slug is stale. The other slug, amethyst-remodeling-sandy-ut-1, redirects to -2 and is the same page (same business_31093982). In area.
- Site: none found.
  - Nextdoor websiteUrl: null.
  - amethystventures.me (the email domain): A 216.40.34.41 (Tucows/Hover block, RDAP TUCOW-BLK01); NS ns1/ns2.hover.com; MX mx.hover.com.cust.hostedemail.com. HTTPS from the box: TLS handshake ends with "unexpected eof" (curl and openssl). WebFetch timed out. host.io lists the page title as "hover" and says 552,235 domains share 216.40.34.41. That fits Hover's default parking page, not a business site. RDAP: registered 2019-02-04, expires 2027-02-04, Tucows Domains, privacy registrant.
  - amethystventures.com: GoDaddy /lander parking page.
  - amethystremodeling.com, amethystremodelingutah.com, amethystremodeling.net, amethystremodelingllc.com, montymarv.com: NXDOMAIN.
  - Web search found only Nextdoor.
- Email: montymarv@amethystventures.me, in Nextdoor ContactEmailFeature and mailto. No second public source found.
- Phone: (801) 699-5298 on the page. A neighbor comment in a Magna Nextdoor thread (nextdoor.com/p/xwZPjWRXSLDb/, 27 May) tags Amethyst Remodeling and gives (801) 448-6278. Phone conflict to flag. It's not an email conflict.
- Nextdoor: claimed. owner UserProfile:user_155451835, owner-written "Our story", no Claim page.
- Dedup: only today's rows (seen-businesses line 326 and the 12-08 handoff). It appears in the Nov 30 scan cache (nov30/summary2.txt), but that is not a handoff or send record. No speed-to-lead or send-schedule hit.

## 2. WHO THE CAP FIT MAINTENANCE AND HANDYMAN SERVICES — QUALIFY

- Type: handyman / maintenance (Nextdoor category "Handyman"; a comment from "Zack" says "jack of all trades handyman").
- Location: Nextdoor AddressFeature "West Jordan, UT", hideAddress true. Visible text "West Jordan, UT". No street address. The slug says west-jordan. In area.
- Site: none found. Nextdoor websiteUrl null. whothecapfit.com is a GoDaddy /lander parking page (A 15.197.148.33 / 3.33.130.190). whothecapfithandyman.com and whothecapfitmaintenance.com are NXDOMAIN. Web search found only the Nextdoor page.
- Email: zacharybellock@gmail.com, Nextdoor ContactEmailFeature and mailto. No second public source.
- Phone: (385) 910-5844 on the page. A May 2024 comment signed "my name is Zack" gives 385-210-8555. Phone conflict to flag.
- Nextdoor: claimed by the stated test (owner UserProfile:user_164114755, no Claim page). There is no owner story and no page posts.
- Dedup: only today's rows. No earlier hit.
- Caveat: Bellock Construction Co (Millcreek) is a different business.

## 3. JL Plumbing — QUALIFY (one unverified caveat)

- Type: plumber / drain cleaning. Nextdoor category "Plumber". The second page adds "Drainage service".
- Location: 600 N 1200 W, Salt Lake City, UT 84116. OSM/Nominatim: Fairpark/Rose Park, Salt Lake City. The second page, jl-plumbing-and-drain-cleaning-llc-salt-lake-city-ut, shows "Salt Lake City, UT" (street hidden) and the same phone (801) 809-7378. In area.
- Site: none found.
  - websiteUrl null on both Nextdoor pages.
  - The business's own posts and comments link only https://g.co/kgs/CbNwtxZ, which redirects to a Google Search knowledge panel (kgmid /g/11hfcs0yqy). That is a Google profile, not an owned site.
  - jlplumbing.com redirects to www.jlplumbing.com, "Toilet Fill Valve Manufacturer ... Jielin Plumbing", unrelated.
  - jlplumbingllc.com is a GoDaddy /lander. jlplumbingutah.com and jlplumbinganddraincleaning.com are NXDOMAIN.
  - yourbizlistings and safebizlistings show "Website: -".
- Email: ksl8015@yahoo.com on the first Nextdoor page (ContactEmailFeature and mailto). The second page's ContactEmailFeature is empty. No second public source.
- Nextdoor: both pages claimed (owner user_154504044 and user_154505320, no Claim page). Both have business-authored Activity posts (Oct 2024), for example "Hello neighbors. I own and operate a small plumbing and drain cleaning company here in salt lake."
- Dedup: only today's rows.
- Caveat (unverified): the search engine's AI summary said ZoomInfo reports All Hours Plumbing acquired JL Plumbing & Drain Cleaning. ZoomInfo, BBB and utahplumbingprices all returned 403 or 530 to me, so I could not read that claim. The All Hours site (allhoursplumbingslc.com, About page, HTTPS 200) does not mention JL or Losee. Treat this as unverified. If confirmed, this lead should be re-checked, because it could mean the business is gone or now sits under All Hours' site.

## 4. Matt's Tree Care — QUALIFY

- Type: tree service (Nextdoor category "Tree service").
- Location: 618 Oakley Street, Salt Lake City, UT 84116. Nominatim: Rose Park, Salt Lake City. In area.
- Site: none found.
  - Nextdoor websiteUrl null.
  - mattstreecare.com: HTTPS 200, title "Matt's Tree Care | Nationwide Tree Service & Land Clearing". A 88.99.28.144, NS unstoppabledomains.com. RDAP: registered 2026-03-28 at Unstoppable Domains. It is a multi-state lead-gen network: state and city pages for many states, a Django app (zeodigital.urls), and the only phone is (833) 963-0463. The home page, /ut/ and /ut/salt-lake-city/ contain no 702-9561, no Oakley and no rfrosty. Confirmed: generic, not this business.
  - mattstreecareutah.com and mattstreecarellc.com are NXDOMAIN.
- Email: rfrosty116@gmail.com, Nextdoor ContactEmailFeature and mailto. No second public source.
- Phone: (801) 702-9561.
- Nextdoor: claimed by the stated test (owner user_163592084, no Claim page). No story, no posts.
- Dedup: only today's rows.

## 5. The Decadent Dawg — QUALIFY (broken listed site)

- Type: dog / pet groomer. Nextdoor category "Dog groomer". West Jordan Dec 2023 commercial business-license PDF: "Decadent Dawg Llc, 4904 W Aerie Hill Dr, 84081, Pet Care Services - 812910". A July 2021 Nextdoor comment says it is "a mobile grooming business that comes to your house with a grooming trailer ... Tara is the owner".
- Location: 4904 W Aerie Hill Dr, West Jordan, UT 84081. Census geocoder: West Jordan city. In area.
- Site: listed site broken, no working replacement found.
  - Nextdoor websiteUrl "http://thedecadentdawg.business.site".
  - HTTPS: 404 from Google ("Error 404 (Not Found)"). DNS CNAME to www3.l.google.com.
  - HTTP: 500 from the box proxy (not meaningful, see method notes).
  - thedecadentdawg.com and thedecadentdawg.net: NXDOMAIN. decadentdawg.square.site, decadentdawg.wixsite.com, thedecadentdawg.wixsite.com and thedecadentdawg.square.site: 404. decadentdawg.godaddysites.com: 404.
  - dogdog.org is a directory with no business website link. No Facebook or Instagram profile found.
- Email: decadentdawg@gmail.com, Nextdoor ContactEmailFeature and mailto. No second public source.
- Phone: (801) 896-7292 on Nextdoor. dogdog and the 2021 neighbor comment say (801) 896-7297. One-digit difference, flagged.
- Nextdoor: claimed by the stated test (owner user_160453650, no Claim page). No story.
- Dedup: only today's rows.

## Summary

5 of 5 QUALIFY. Caveats: JL Plumbing has an unverified third-party acquisition mention. Amethyst, Cap Fit and Decadent Dawg each have a phone-number mismatch in secondary comments or directories. None of the five emails was confirmed by a second public source, but every Nextdoor page is claimed under the stated test.
