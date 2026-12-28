# Affiliate disclosure draft (Oct 19, 2026). NOT LIVE.

Don't publish until at least one affiliate program (Sonix and/or PracticePanther) has approved us AND a real affiliate link is on the site. Until then the current "There are currently none." line is accurate and should stay.

## A) Site line (shown next to any affiliate link, e.g. on a tool page)
Replace nothing here. This is new text, added right after the "Official site:" link on a tool page that carries an affiliate link:

> **Affiliate link:** DefenseStack may earn a commission if you sign up through this link, at no extra cost to you. It doesn't affect our listing, prices, sources or notes.

Short inline label for the link itself: `(affiliate link)`

## B) Footer, "Affiliate links." paragraph (replaces the current one)
Current (build.py line 45, inside the footer string in `page()`):
> **Affiliate links.** DefenseStack may earn commissions from some links. Any affiliate link is labeled where it appears. There are currently none.

Replacement:
> **Affiliate links.** Some links on DefenseStack are affiliate links, including links to Sonix and PracticePanther. If you sign up or buy through one, we may earn a commission at no extra cost to you. Affiliate links are always labeled "affiliate link" where they appear. Commissions never affect which tools we list, how we rank or describe them, or the prices, sources and notes we publish. [See how we handle this](/privacy/#affiliate-links).

(Update the named programs to whichever ones actually approve us.)

## C) /privacy/ section (new, inserted before "<h2>Public records</h2>")
> **Affiliate links** (id="affiliate-links")
> Some tool links are affiliate links, and each one is labeled. When you click one, you leave DefenseStack and go to the vendor's site. The vendor or its affiliate program may set a cookie or use a referral code to credit us for the referral. That tracking happens on the vendor's site under its own privacy policy, not ours. DefenseStack doesn't receive your name, payment details or anything else you enter on the vendor's site. We may see referral totals and the commissions earned. Commissions never change our listings, rankings, prices or notes.

Also edit the existing /privacy/ "Browsing the site" sentence:
- Current: "The site doesn't set its own cookies and doesn't use advertising trackers or analytics scripts."
- Keep it as is (still true: affiliate cookies are set by the vendor after you leave), but add: "Affiliate links (see below) may lead to vendor sites that set their own cookies."
- And bump "Last updated" (build.py line 183) to the publish date.

## Where it goes in build.py (/workspace/defensestack/build.py)
1. **Footer:** line 45, the `<p><b>Affiliate links.</b> ... There are currently none.</p>` segment of the footer HTML string. Swap in B.
2. **/privacy/:** `P['privacy/index.html']=page(...)` starting at line 183. Add the C section before `<h2>Public records</h2>` (~line 191), give the heading `id="affiliate-links"`, update the "Browsing the site" paragraph (~line 185), and bump the "Last updated" date on line 183.
3. **Tool pages:** line 157, the `<p><b>Official site:</b> ...` card in the `tools/{slug}/index.html` builder (line 156). Add an optional per-tool `affiliate_url` field. When present, link to it, append `(affiliate link)` and add the line from A, using `rel="sponsored nofollow noopener"`.
4. No other "affiliate" or "commission" wording exists in build.py (checked /about/ and /get-featured/).

## Program-specific notes that affect the wording
- **Sonix** requires FTC-compliant disclosure (sonix.ai/affiliates/disclosure-requirements) and tracks referrals with a cookie-based link, so the A/B/C wording fits.
- **PracticePanther's** entry level ("Simple Referral") does NOT give you a link. You submit each referred lead's name, phone and email through a form. Tracked links and a co-branded landing page only come at "Certified Preferred Partner," after 3 referrals become customers within 12 months. So joining PracticePanther alone won't put an affiliate link on the site, and the footer shouldn't name PracticePanther until we have a Preferred Partner link.
