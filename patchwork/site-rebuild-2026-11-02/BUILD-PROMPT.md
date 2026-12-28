# BUILD-PROMPT (paste into the Grok Build chat for the PatchWork site). Prepared 2026-11-02, NOT published.
Attach: public/* (robots.txt, sitemap.xml, favicon.svg, icon-180.png, og-1200x630.png, media/hear-it-answer-540.mp4, media/hear-it-answer-poster.jpg, media/examples/*-1200.webp), head-block.html, ga4-snippet.html, contact-form.html (UI reference only; its FORM_ENDPOINT is not to be wired to Apps Script), and the pages/ folder.

---
Update the PatchWork site. Keep the current visual style, colors, fonts and voice. Do not publish until I say so.

**Global rules:** No prices or dollar amounts anywhere. Don't use "local" or "Utah" anywhere, and don't use "Salt Lake City" or "West Jordan" anywhere except the single footer line in step 4 (never in the header, titles, meta, or page names). No testimonials, review counts, or statistics. Any AI person must be visibly labeled.

1. **Head/SEO (every page):** Put ga4-snippet.html first in <head> (ID G-4GRJ9JPRH0). Replace all existing title/meta/og/twitter/JSON-LD with head-block.html. Homepage title must be exactly "PatchWork | Websites that pick up when you can't". Remove the old "PatchWork — Simple sites for local businesses" title and anything pointing at patchwork.grok.me. Make sure each new page gets its own title, description and a canonical to its own https://patchworkhelp.com/<path> URL (titles and descriptions are in the page files).
2. **Static files:** Serve robots.txt, sitemap.xml, favicon.svg, icon-180.png, og-1200x630.png and /media/* from the site root (public folder).
3. **Pricing removal (homepage "The website" section):** Delete "A repair and a new site are the same price." and the paragraph starting "The basic site is $750 to $1,200…". Replace them with heading "Fix it or build it. You see it before you pay." and the text "We repair the site you have. If there isn't one, we build it. You get a written scope before any work starts." Delete the list item "Monthly updates — optional later, $50–$150". Rename "Not in the basic package" to "Not included".
4. **Header:** remove "Salt Lake City & West Jordan" from the header. **Footer:** keep exactly one place line, reading exactly "Serving Salt Lake City & West Jordan" (remove any other place mentions in the footer). Change "Most local searches happen in a pocket." to "People look you up on their phone."
5. **New hero** (replaces the current "PatchWork Assistant / When a lead comes in…" hero). Eyebrow: "For the people who keep the town running." H1: "You built this with your hands. Your website should work as hard as you do." Sub: "PatchWork fixes the site you have, builds the one you don't, and picks up every lead, even at 2 a.m." Two buttons: "See what we'd fix" (scrolls to #start) and "Hear it answer" (scrolls to #hear-it-answer). Keep the 2:00 AM lead phone card as the hero visual.
6. **"Hear it answer" section, directly under the hero** (id hear-it-answer): heading "Hear it answer", line "A missed call is someone calling somebody else. Here's what picking up sounds like.", a 9:16 <video controls playsinline preload="none"> using /media/hear-it-answer-540.mp4 with poster /media/hear-it-answer-poster.jpg (no autoplay), and visible text right under it: "AI-generated presenter, dramatization".
7. **Four offer cards, one button each** (replace the "No website / Broken link / Bad on a phone" area's intro, keep those three problem cards below if they fit):
   - PatchWork Assistant: "Never miss the job that keeps the lights on." / "It answers, writes it down, books the time." / [Hear it answer] → #hear-it-answer
   - Site Repair: "Broken, slow, or 'not secure'? We patch it." / "Your site works again on every phone." / [Show us what's broken] → #start, topic=repair
   - New Site: "No website? Let's tell your story." / "Real photos, your hours, tap-to-call, found on Google." / [Start my site] → #start, topic=new
   - Custom Systems: "Your business doesn't fit a template. Your tools shouldn't either." / "Booking, quotes, job tracking built around how you work." / [Tell us how your day runs] → #start, topic=custom
8. **Keep "How a job actually goes" and the Dale limerick exactly where they are**, with the limerick text unchanged, between that section and the Start here form. Keep all three step texts exactly as they are live now, including "No deposit until you like the direction." and "Half up front, the rest when it goes live. Typical turnaround is 7–14 days after the deposit, with the scope written down." Do not reword them.
9. **Start here section (id start):** Eyebrow "Start here", H2 "Tell us the shop. We'll show you what's possible.", body "Send your business name and what's not working, or that there's no site at all. You'll see a preview before you pay a thing. If it doesn't feel like you, we stop." Replace the "Open email to send" mailto form with the form in contact-form.html (name, business, phone, email, topic, message, hidden honeypot). The offer buttons preselect the topic. Show "A real person reads every message." under the button and a thank-you message after sending. **Form storage: first tell me whether this project has its own built-in form or database storage that saves submissions for free and lets me read them. If it does, wire the form to that. If it does NOT, build the form UI only as a clearly non-working placeholder: the Send button is disabled, it shows "Form coming soon. Email us for now." next to a plain mailto link, and nothing gets submitted anywhere. Do not connect Google Apps Script, Google Forms, or any third-party or paid form service (that waits on Kelly).** Don't add a Call or text button or any tel: link.
10. **New pages** with the same header and footer. Use the text in pages/ exactly: /plumbers, /electricians, /landscapers, /auto-repair, /shops, plus /help and six articles (/help/no-website-yet, /help/not-secure-warning, /help/site-broken-on-phone, /help/missed-calls-after-hours, /help/get-found-on-google-maps, /help/what-to-put-on-a-small-business-site). Each trade page shows one image below the "What we'd fix" text: /media/examples/<page>-1200.webp (1200x750; set width/height, loading="lazy"), using the alt text in that page's file. Directly under each image there must be a visible caption reading exactly "Example design. Made-up business, not a real client." Every CTA button goes to /#start or /#hear-it-answer. Add a footer row with "Who we help" (the 5 trade pages) and "Help". These must be real routes that return 200 on direct load or refresh, not hash routes.
11. Show me a preview. Don't publish.
---

## Verify after publish (only after Kelly approves publishing)
- [ ] https://patchworkhelp.com shows the title "PatchWork | Websites that pick up when you can't" (check the tab and View Source). There's exactly one <title>, one canonical and one JSON-LD block.
- [ ] Ctrl+F on the homepage and all 12 new pages finds no "$", "750", "1,200", "50–150", "local", "Utah", or "neutral".
- [ ] "Salt Lake City" and "West Jordan" appear only once, in the footer line "Serving Salt Lake City & West Jordan". They aren't in the header, titles, or meta.
- [ ] "People look you up on their phone." replaces the old pocket line.
- [ ] The "How a job actually goes" steps match the live text word for word, including "No deposit until you like the direction." and "Half up front, the rest when it goes live…".
- [ ] The limerick is still between "How a job actually goes" and Start here, with its text unchanged.
- [ ] The hero H1 and both buttons scroll correctly. The four cards each have exactly one button.
- [ ] The video plays inline on iPhone Safari and Android Chrome, the poster shows before play, and "AI-generated presenter, dramatization" is visible.
- [ ] Form: if the builder has storage, a test submission is saved and readable, and the thank-you message shows. If it doesn't, the Send button is disabled, shows "Form coming soon", and nothing is sent. Either way, no Apps Script or third-party endpoint is in View Source.
- [ ] There's no Call or text button and no tel: link.
- [ ] Each of the 5 trade pages shows its /media/examples/*-1200.webp image (loads with 200, no broken image), has alt text starting "Example design, made-up business", and shows the visible caption "Example design. Made-up business, not a real client." directly under it.
- [ ] /robots.txt and /sitemap.xml return 200, and all 13 sitemap URLs return 200 on a direct load.
- [ ] GA4 Realtime (G-4GRJ9JPRH0) shows the visit.
- [ ] Each new page has its own title and canonical. Mobile layout checked at 375px.
- [ ] patchworkslc.com still 301s. Don't touch DNS, and don't add www.

---
## LATER, only after Jared confirms the Google Voice ID check is done (NOT part of this publish)
Paste into the build chat only at that point:
> In the Start here section, next to the "Send it" button, add two buttons: "Call (385) 419-1332" linking to tel:+13854191332, and "Text us" linking to sms:+13854191332 (markup in 07-call-text-button.md). Use the same button styles as the rest of the site. Don't add the number anywhere else. Show me a preview, and don't publish.
After that publish, replace the checklist line "There's no Call or text button and no tel: link." with: "Call and Text buttons appear in Start here only; tel: opens the dialer and sms: opens messages on a phone."
