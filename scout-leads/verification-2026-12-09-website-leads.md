# Independent verification: Dec 9, 2026 PatchWork website-lead list

Verified Wed Dec 9, 2026, about 10:50 AM to 11:15 AM MT. Read-only: no outreach, no new scanning. admin-handoff-2026-12-09.csv and seen-businesses.csv were not modified. Fresh fetches are saved in /tmp/dec9v/.

Result: 4 QUALIFIED, 1 DROPPED (Ari Construction has a working own website).

Method notes:
- Nextdoor pages were fetched fresh over HTTPS (all HTTP 200). Claimed test: the JSON "owner" is a UserProfile ref and there is no "Claim page" prompt.
- Domains were fetched over HTTPS only, because plain http from the box always returns the proxy's fake 500. DNS was checked with https://dns.google/resolve.
- The Ari site is a client-rendered Lovable/React app: the raw HTML has an empty `<div id="root">`. I rendered it with headless Chrome (`--dump-dom` and `--screenshot`) to see what visitors see.
- Locations were checked with the Census geocoder where a street address exists.

## 1. Roofing Center Salt Lake City — QUALIFIED (broken listed site; identity caveat)

- Type: roofer (Nextdoor category "Roofer").
- Location: 8018 Welby Park Drive, West Jordan, UT 84088. Census geocoder: "8018 WELBY PARK DR, WEST JORDAN, UT, 84088", place West Jordan city. In area.
- Nextdoor (nextdoor.com/pages/roofing-center-salt-lake-city-west-jordan-ut/): claimed. owner UserProfile:user_154538675, no Claim page. It has an owner-written "Our story" ("Our team are well experience when it comes to roofing..."). Email, phone and address all appear on the page.
- Site: the listed site is broken, and no working own site was found.
  - websiteUrl "https://roofing-center-salt-lake-city.business.site/": HTTPS 404, Google "Error 404 (Not Found)". CNAME to www3.l.google.com. Wayback has no captures.
  - roofingcenter.com: HTTPS 200. This is the multi-state "The Roofing Center" (Utah office 208 Cottage Ave, Sandy; also Colorado, Montana and Idaho). Phones are 888-229-4448, 801-810-4937, 970-718-2221, 406-318-5006 and 208-918-0695, and the email is office@roofingcenter.com. None of these match this lead's (385) 263-1496 or dobbinsteve101@. No mention of Dobbin or Welby Park.
  - roofingcenter.net: Cloudflare nameservers but no A record, and www is NXDOMAIN. It doesn't resolve.
  - roofingcenterslc.com, roofingcentersaltlakecity.com, roofingcenterslc.net: NXDOMAIN.
  - MerchantCircle and aubreypughroofing (directory pages) list the same West Jordan address and phone, and the same dead business.site link.
- Email: dobbinsteve101@gmail.com, in the Nextdoor ContactEmailFeature and mailto. No second public source.
- Phone: (385) 263-1496 on Nextdoor and MerchantCircle.
- Caveat (flag, not a drop): Birdeye (unclaimed, 117 Google reviews) and RoofingDirect list "Roofing Center Salt Lake City" at 208 Cottage Ave, Sandy, UT 84070. RoofingDirect shows (385) 462-1470 and CityUtah@roofingcenter.net and links roofingcenter.net. A search-engine summary of a Salesflow profile says "Steve Dobbin, Business Owner, Roofing Center Salt Lake City, West Jordan" and, in the same summary, ties him to The Roofing Center in Sandy (801-810-4937). Nothing I fetched confirms the two are the same business, and the West Jordan listing has its own phone, email and address. If they are the same company, it already has a working site (roofingcenter.com). Celeste should know about this before any send.
- Dedup: only today's rows (seen-businesses line 331 and the 12-09 handoff). The Dec 8 cache also holds a copy of the Nextdoor page (dec8/live-roofing-center...), but it's not in a handoff or send record. No other hits.

## 2. Just Junk It and Pressure Washing — QUALIFIED (broken own site)

- Type: junk removal and hauling, plus pressure washing (Nextdoor categories "Junk removal & hauling" and "Pressure washing"). SLC approved-license list for Oct 2024: "JUST JUNK IT VERIFIED JUNK REMOVAL LLC, 659 N OAKLEY ST, 8018931292", approved 10/29/2024.
- Location: 659 Oakley Street, Salt Lake City, UT 84116 on Nextdoor. The license list says 659 N Oakley St. Census geocoder: "659 N OAKLEY ST, SALT LAKE CITY, UT, 84116", place Salt Lake City city. In area.
- Nextdoor (nextdoor.com/pages/just-junk-it-verified-junk-removal-salt-lake-city-ut/): claimed. owner UserProfile:user_157312898, no Claim page. It has an owner-written "Our story" and two business activity posts (Oct 2024 and Nov 2024). Email, phone and address all appear. websiteUrl is a Thumbtack profile, which is a directory and doesn't count as an own site.
  - A second Nextdoor page, just-junk-it-verified-junk-removal-llc-salt-lake-city-ut (business_119134360), is unclaimed ("owner":null, "Is this your business? Claim page"). It has the same Oakley St address but no email or phone. It isn't the source page.
- Site: the own site is broken.
  - justjunkitutah.com and www.justjunkitutah.com: HTTPS 404 from Squarespace, "Squarespace - Website Expired". DNS A 198.49.23.144 (Squarespace).
  - Wayback snapshots from Dec 2024 and Apr 2025 show the live site "JUST JUNK IT - VERIFIED JUNK REMOVAL, SALT LAKE CITY, 801-893-1292". That confirms the domain was this business's site, and search results still index that content.
  - justjunkitllc.com is a different business in Washington state (Tukwila, WA testimonial; justjunkitllc@gmail.com). justjunkit.com is a different business (423 area code). justjunkitutah.net/.org, justjunkitverified.com and justjunkitverifiedjunkremoval.com are NXDOMAIN. justjunkitutah.square.site, .wixsite.com and .godaddysites.com all return 404.
- Email: Justjunkitutah@gmail.com, in the Nextdoor mailto. No second public source.
- Phone: (801) 893-1292 on Nextdoor, in the archived site and in the SLC license list. Consistent.
- Dedup: only today's rows (seen line 332 and the 12-09 handoff). Matt's Tree Care (Dec 8) is at 618 Oakley St, a different business.

## 3. Ari Construction — DROPPED (working own website)

- Type: fencing (Nextdoor categories "Fence builder" and "Construction").
- Location: Nextdoor AddressFeature "West Jordan, UT" (hidden address, no street). The slug is west-jordan-ut. Directory pages (experience.com, myborderfence.com) say "Salt Lake City, UT" and myborderfence gives 84123. This doesn't matter now because the lead is dropped.
- Nextdoor (nextdoor.com/pages/ari-construction-west-jordan-ut/): claimed. owner UserProfile:user_164237318, no Claim page. It has an owner-written "Our story" ("Hello everyone I own a small Fencing company with 8+ years of experience..."). Email and phone appear. websiteUrl is an Instagram invite link.
- Site: ariconstructionutah.com is a working own website.
  - HTTPS 200. The raw HTML title is "Ari web" and the meta description is "mi pagina". That's why the routine called it an unfinished starter.
  - Rendered in headless Chrome, it's a complete fencing site branded "Ari Construction Fencing". It has Home, About, Services, Testimonials and Contact pages and a quote form. It shows wood, vinyl, aluminum and Simtek fencing, three testimonials, and a footer with "Contact Us 3854393292 / ariconstructionutah@gmail.com / Serving all Utah areas / © 2026 Ari Construction Fencing". The Lovable "Edit with" badge is still in the corner. The logo image didn't load in the screenshot.
  - The phone 3854393292 and the email ariconstructionutah@gmail.com are the same as on Nextdoor, so it's this business's site.
  - RDAP: registered 2026-02-17 (IONOS). An older tools19 list (Dec 3) already tied ariconstructionutah.com to "Ari Construction, West Jordan" from Google Maps.
- Email: ariconstructionutah@gmail.com (Nextdoor and the site agree). Phone: (385) 439-3292 (Nextdoor and the site agree).
- Dedup: only today's rows in the handoff and seen lists.

## 4. Aiga Removal Co — QUALIFIED (no own website)

- Type: junk removal and hauling (Nextdoor category "Junk removal & hauling"; story says "Aiga Removal Co.(ARC) is a hardworking family business").
- Location: Nextdoor AddressFeature "West Jordan, UT", hideAddress true. Visible text "West Jordan, UT". No street address. In area per Nextdoor.
- Nextdoor (nextdoor.com/pages/aiga-removal-co/): claimed. owner UserProfile:user_184424362, no Claim page. It has an owner-written "Our story". Email and phone appear. websiteUrl null, no external links.
- Site: none found. aigaremovalco.com, aigaremoval.com, aigaremovalco.net and aigaremovalcoutah.com are NXDOMAIN. aigaremovalco.business.site and aigaremovalco.wixsite.com return 404. Web searches for the name and the phone found no listing for this business.
- Email: aigaremovalco@gmail.com, in the Nextdoor mailto. No second public source.
- Phone: (801) 918-8076 on Nextdoor. No other source.
- Dedup: only today's rows (seen line 334 and the 12-09 handoff). The slug is in the Nov 13 slug cache, which isn't a handoff or send record.

## 5. Vanessa's house cleaning — QUALIFIED (no own website; owner set, no story)

- Type: house cleaning (Nextdoor category "House cleaning service"; the duplicate page says "Housekeeper or maid service").
- Location: 191 1330 West, Salt Lake City, UT 84116. Census geocoder: "191 N 1330 W, SALT LAKE CITY, UT, 84116", place Salt Lake City city. In area.
- Nextdoor (nextdoor.com/pages/vanessas-house-cleaning-y8x39l/): claimed by the stated test. owner UserProfile:user_195005036, no Claim page. There is no owner story and no activity.
  - A second Nextdoor page, vanessas-house-cleaning-pa17ld (business_93400507, owner user_195005031), is also claimed and shows the same address, phone and email. It's a duplicate listing, not a conflict.
- Site: none found.
  - vanessahousecleaning.com: HTTPS 200. It's a different business: "Vanessa's House Cleaning", Phoenix East Valley, AZ, (480) 818-0591.
  - vanessahousecleaningslc.com, vanessascleaning.com, vanessascleaningslc.com, vanessashousecleaningslc.com and vanessahousecleaning.net are NXDOMAIN. vanessas-house-cleaning.business.site and vanessahousecleaning.wixsite.com return 404.
  - Web search found only the Nextdoor pages.
- Email: marroquinlesli@icloud.com on both Nextdoor pages. No second public source. The email name (Lesli Marroquin) is different from the business name (Vanessa). That's not a conflict, but it's worth knowing before writing a greeting.
- Phone: (385) 424-9987 on both Nextdoor pages.
- Dedup: only today's rows (seen line 335 and the 12-09 handoff).

## Summary

| # | Lead | Result | Email (Nextdoor) | Claim / story | Flags |
|---|------|--------|------------------|---------------|-------|
| 1 | Roofing Center Salt Lake City | QUALIFIED | dobbinsteve101@gmail.com | Claimed, owner story | Possible link to The Roofing Center (Sandy, roofingcenter.com) via a "Steve Dobbin" search summary; unverified |
| 2 | Just Junk It and Pressure Washing | QUALIFIED | Justjunkitutah@gmail.com | Claimed, owner story + posts | Second Nextdoor LLC page is unclaimed (not the source) |
| 3 | Ari Construction | DROPPED | ariconstructionutah@gmail.com | Claimed, owner story | ariconstructionutah.com is a working own site (JS-rendered) |
| 4 | Aiga Removal Co | QUALIFIED | aigaremovalco@gmail.com | Claimed, owner story | No street address; no second source at all |
| 5 | Vanessa's house cleaning | QUALIFIED | marroquinlesli@icloud.com | Claimed, no story | Duplicate claimed Nextdoor page; email name differs from business name |

No email conflicts found. No phone conflicts found. None of the five builds websites or sells lead tools.
