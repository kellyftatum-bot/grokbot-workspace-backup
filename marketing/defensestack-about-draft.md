# DefenseStack: About page, Legal & Disclosures, and "neutral" cleanup (DRAFT)
Prepared by Jared, Fri Oct 16, 2026 (MT). Draft only, nothing published.

## Current text reviewed
- /about/ ("About & disclosures"): sections Not legal advice / Neutrality / Affiliate & sponsor disclosure / Accuracy.
- /get-featured/: Free Basic listing; Featured $49/mo or $490/yr; Premium Spotlight $99/mo or $990/yr; Newsletter sponsorship $75/issue or $250 for 4; "Our neutrality promise"; founding offer for first 5 buyers.
- Site-wide footer (59 pages): "DefenseStack is an independent, neutral directory. Not legal advice. Prices change... Some links may become affiliate links in future... Contact: defensestack@agentmail.to"
- /privacy/, /terms/, /disclosures/: do not exist (404). There is no privacy text anywhere, even though the site collects newsletter emails and takes payments.

---

## 1. New About page

# About DefenseStack

**DefenseStack shows what public defense offices actually pay for technology.**

Public defenders are buying AI transcription, evidence review, legal research and case-management tools, often without knowing what a fair price is. Vendors know what every county pays; offices usually don't. DefenseStack closes that gap by publishing real contract prices from public records, alongside a directory of the tools themselves.

### What we publish
- **County prices.** Contract amounts, terms and seat counts for public defender technology, taken from county board agendas, resolutions and contract packets.
- **The tool directory.** AI and legal-tech tools used in criminal defense, organized by what they do.
- **The calculator.** Enter your office size and see what comparable counties paid.
- **The weekly newsletter.** New contracts, price changes and new tools, once a week, free.

### How we verify
- Every price entry links to the public record it comes from.
- An entry is marked **Verified** only after we have read the primary record (for example, the board resolution or agenda item) ourselves.
- Anything we could not confirm against a primary record is labeled **Unverified**.
- When a figure is ambiguous (for example, one contract amount that covers several agencies), we say so in a caveat next to the number rather than guessing.
- Vendor list prices are marked as vendor-published and are not treated as contract prices.

### How paid placement works
Basic listings are free. Vendors can buy labeled Featured or Spotlight placement or newsletter sponsorship. Paid placement is always labeled "Featured" or "Sponsored." No vendor can pay to influence our rankings, prices, sources or notes.

If you think an entry is wrong, tell us and we will check the record and correct it.

### Submit a contract
Know of a public defender technology contract we haven't listed? Send us the county, the vendor, and a link to the public record (agenda item, resolution, or contract). Public records requests and budget documents are welcome too. We will verify the record before anything is published.

### Who runs DefenseStack
DefenseStack is published by **Jared X.**

### Contact
Corrections, contract submissions and questions: **defensestack@agentmail.to**

---

## 2. Footer: Legal & Disclosures (single combined block)

**Legal & Disclosures**
**Paid listings.** Basic listings are free. Vendors can pay for Featured or Spotlight placement or newsletter sponsorship. Paid placement is always labeled "Featured" or "Sponsored." No vendor can pay to change our rankings, prices, sources or notes.
**Affiliate links.** DefenseStack may earn commissions from some links. Any affiliate link is labeled where it appears. There are currently none.
**Accuracy; not legal advice.** Prices and features change. Confirm with the vendor and the source record before relying on them. Nothing on this site is legal advice or a recommendation for any matter. Check your ethics obligations, protective orders and vendor terms before using any tool with client data.
**Trademarks.** Product and company names belong to their owners and are used only to identify them. Listing a product does not mean its owner endorses DefenseStack, or that DefenseStack endorses the product.
**Privacy.** We collect only what you give us (such as your newsletter email address or payment details handled by our payment processor). We use it to run the site and the newsletter, and we don't sell it. Unsubscribe anytime.
Published by Jared X. · defensestack@agentmail.to · © 2026 DefenseStack

---

## 3. Every use of "neutral" on the site, with replacements

| # | Where | Current text | Suggested replacement |
|---|---|---|---|
| 1 | Site-wide footer (59 pages) | "DefenseStack is an independent, neutral directory. Not legal advice. Prices change; confirm with each vendor. Some links may become affiliate links in future, which will be disclosed." | Replace the whole line with the **Legal & Disclosures** block (section 2). |
| 2 | `og:description` meta (59 pages) | "The neutral directory of AI tools for criminal defense lawyers and public defenders, with what counties actually pay." | "The directory of AI tools for criminal defense lawyers and public defenders, with what counties actually pay, sourced from public records." |
| 3 | `twitter:description` meta (59 pages) | Same as #2 | Same as #2 |
| 4 | `meta name="description"` (26 pages: home, /tools/, /get-featured/, /county-prices/, /categories/ and category pages) | "Neutral directory of AI and legal-tech tools for criminal defense lawyers and public defenders." | "AI and legal-tech tools for criminal defense lawyers and public defenders, with real county contract prices from public records." (Better still: write a unique description for each page.) |
| 5 | /about/ section heading | "Neutrality" (body: "Listings are free. We report vendor-published prices and public records, cite our sources, and label anything we have not verified.") | Retitle it "How we verify" and use the new About page text. |
| 6 | /get-featured/ intro | "Every tool relevant to criminal defense gets a free, neutral listing." | "Every tool relevant to criminal defense can be listed for free." |
| 7 | /get-featured/ Basic plan | "Neutral listing in the directory" | "Standard listing in the directory" |
| 8 | /get-featured/ section heading | "Our neutrality promise" | "How paid placements work" |
| 9 | /get-featured/ promise text | "Paid placements are always labeled "Featured" or "Sponsored" and never change our neutral notes or rankings." | "Paid placement is always labeled "Featured" or "Sponsored." No vendor can pay to influence our rankings, prices, sources or notes." |

Also checked after the update: the /calculator/ page (only #1–#3 appear there, in its meta tags and footer); all six Stripe checkout links on /get-featured/ (Featured, Spotlight and Newsletter, monthly/yearly/pack). The Stripe pages load their content with JavaScript, so product names and descriptions are not visible from outside. Check them in the Stripe dashboard (Products and Payment Links) and remove "neutral" there if it appears. The sponsor prices on /get-featured/ contain no other uses.

Method: I fetched the home page, /about/, /get-featured/, /calculator/, /county-prices/, /tools/, all 32 tool pages and all category pages, and searched page text and meta tags for "neutral" (case-insensitive). Also check og-image.png and any templates or CMS fields for the word, because the scan couldn't see inside images.

## Items for Kelly
- **Paid placement conflict.** The Featured plan promises "Pinned at the top of your category." That clashes with "no vendor can pay to influence rankings." Options: (a) show featured tools in a separate, labeled "Featured" box above the ranked list, which leaves the ranked order unchanged (recommended, and the copy above assumes this); or (b) soften the promise to "never changes prices, sources or notes" and drop "rankings."
- **Privacy page.** There's no privacy page, and the site collects emails and takes payments. A full privacy policy (and possibly terms of sale) should get proper review. The footer line is a stopgap.
- **Publisher name and email.** Confirm that "Jared X." is the publisher name you want on the site. The contact email defensestack@agentmail.to is used as directed. A @defensestackhq.com address would read as more credible later.
- **Corrections link.** /about/ currently sends error reports to the Get featured page. Point them to defensestack@agentmail.to instead.

---

## 4. Proposed merged categories (10) and redirect map

| New category | New URL |
|---|---|
| AI legal assistants | /categories/ai-legal-assistants/ |
| AI drafting (motions & discovery) | /categories/ai-drafting/ |
| Legal research | /categories/legal-research/ |
| Transcription & redaction | /categories/transcription/ |
| Body-cam, jail-call & digital evidence review | /categories/digital-evidence-review/ |
| eDiscovery | /categories/ediscovery/ |
| Transcript & deposition summaries | /categories/transcript-summaries/ |
| Public defender case management | /categories/public-defense-case-management/ |
| Practice management & billing | /categories/practice-management/ |
| Public defender AI platforms | /categories/public-defender-ai/ |

**301 redirects (every current category page):**

| Old URL | New URL |
|---|---|
| /categories/ai-drafting/ | /categories/ai-drafting/ (kept) |
| /categories/motion-discovery-drafting/ | /categories/ai-drafting/ |
| /categories/ai-research-drafting/ | /categories/ai-legal-assistants/ |
| /categories/criminal-defense-research-assistant/ | /categories/ai-legal-assistants/ |
| /categories/enterprise-legal-ai/ | /categories/ai-legal-assistants/ |
| /categories/legal-research/ | /categories/legal-research/ (kept) |
| /categories/budget-legal-research/ | /categories/legal-research/ |
| /categories/transcription/ | /categories/transcription/ (kept) |
| /categories/transcription-redaction/ | /categories/transcription/ |
| /categories/audio-video-transcription-editing/ | /categories/transcription/ |
| /categories/body-cam-jail-call-evidence-review/ | /categories/digital-evidence-review/ |
| /categories/ediscovery/ | /categories/ediscovery/ (kept) |
| /categories/criminal-ediscovery/ | /categories/ediscovery/ |
| /categories/transcript-deposition-summaries/ | /categories/transcript-summaries/ |
| /categories/public-defense-case-management/ | /categories/public-defense-case-management/ (kept) |
| /categories/case-management/ | /categories/public-defense-case-management/ (or /practice-management/ if the tool is aimed at private firms) |
| /categories/practice-management/ | /categories/practice-management/ (kept) |
| /categories/practice-management-billing/ | /categories/practice-management/ |
| /categories/practice-management-clio-duo-ai/ | /categories/practice-management/ |
| /categories/public-defender-ai/ | /categories/public-defender-ai/ (kept) |

Notes:
- Twenty pages become 10. Seven current URLs stay as they are and three new URLs are created; the other 13 old URLs 301 to a merged page.
- Retag each of the 32 tools to one main category (a second category is optional).
- Write a 150–300 word intro for each new page.
- Update internal links and add the new URLs to the sitemap.
- If "Public defender AI platforms" ends up with only one tool, fold it into AI legal assistants.
- Grouping is based on category names and tool counts; I didn't review each tool's assignment.
