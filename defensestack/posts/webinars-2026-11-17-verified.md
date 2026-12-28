# Two webinars on defender AI, Tue Nov 17, 2026: source verification

Checked Friday, Nov 13, 2026, about 9:06–9:10 AM MST (America/Denver). For Gerard's review of the Wed Nov 18 "Two webinars. Zero prices." post. Nothing posted, sent, or spent.

Both events are real, both are on Tuesday, Nov 17, 2026, and both organizers' own pages load. Neither official listing discusses what offices pay for the tools, and neither visible registration page lists a ticket price. The Nov 13 audit's high-level description holds, with the corrections and gaps below.

All times below are converted from the source timezone to America/Denver. Nov 17, 2026 is after the Nov 1 end of daylight saving time, so Eastern is EST (UTC-5) and Mountain is MST (UTC-7).

---

## 1. NACo — Transforming Public Defense Operations for the Digital Evidence Era

| Field | Verified detail | Source |
|---|---|---|
| Exact title | Transforming Public Defense Operations for the Digital Evidence Era | Official event page |
| Organizer | National Association of Counties (NACo) | Official event page |
| Date | Tuesday, Nov 17, 2026 | Official event page |
| Time (source) | 3:00 p.m. – 3:45 p.m. ET, on the official event page | Official event page |
| Time (MST) | 1:00 p.m. – 1:45 p.m. MST | Converted from the event-page window |
| Duration conflict | The registration page and some NACo listings say 3:00 p.m. – 4:00 p.m. Eastern Time, but the same registration blurb also calls it "a 45-minute webinar." The official event page and the County Supervisors Association of Arizona write-up both use 3:00–3:45 p.m. ET. Use 3:00–3:45 p.m. ET / 1:00–1:45 p.m. MST, and note the registration-page conflict if a caption needs an end time. | Event page vs. registration page |
| Format | Zoom webinar | Official event page |
| Speakers / orgs | Deepak Budwani, Administrative Deputy II, Los Angeles County Public Defender's Office; Sabih Khan, Justice and Public Safety Lead at Box. The session covers Box AI and automation, including LA County's Ask PD, built using Box AI. | Official event page |
| Name and title notes | The official event page spells the surname **Budwani**. That matches the Los Angeles County Public Defender bio ("DEEPAK BUDWANI," "Administration Deputy"). The registration page misspells it "Budhwani" and shortens the title to "Administrative Deputy" (no "II"). The county bio says "Administration Deputy," not "Administrative Deputy II." Use the event-page wording, and do not copy the registration typo. | Event page; [LA County PD bio (PDF)](http://pubdef.lacounty.gov/wp-content/uploads/2026/07/Executive-Bio_Deepak-1.pdf) |
| Event URL | https://www.naco.org/event/transforming-public-defense-operations-digital-evidence-era | Official event page (HTTP 200 on this check) |
| Registration URL | https://member.naco.org/web-registration/?id=26b75772-25c7-f111-aaaf-70a8a5b1c1c6 | "Register" button on the official event page (HTTP 200 on this check). The first screen asks for the attendee's email; it does not display a fee. Registration was not completed. |
| Does pricing come up? | No. The official event page and the registration landing page do not mention a registration fee, ticket price, or what counties or offices pay for Box, Box AI, or Ask PD. The discussion is about digital discovery, workflows, confidentiality, and human review. A fee after the email step cannot be completely ruled out because registration was not submitted. | Event page; registration landing page |

The event page was last modified Thu, Nov 12, 2026, 9:30 AM MST (16:30 UTC), per the HTTP headers on this check.

A previously indexed NACo URL, `https://member.naco.org/webinars/`, returned HTTP 404 on this check. Do not use it. The working registration URL is the `web-registration` link above.

---

## 2. FACDL — AI-Powered Evidence Review with JusticeText

| Field | Verified detail | Source |
|---|---|---|
| Exact title | AI-Powered Evidence Review with JusticeText | Official event page |
| Organizer | Florida Association of Criminal Defense Lawyers (FACDL) | Official event page |
| Date | Tuesday, Nov 17, 2026 | Official event page |
| Time (as printed on the page) | 2:30pm – 3:30pm, with no timezone printed on the event page itself | Official event page |
| Timezone (from FACDL's own calendar file) | The organizer ICS file says `DATE/TIME: 11/17/2026 2:30 PM GMT -5:00` and uses `DTSTART:20261117T193000Z` / `DTEND:20261117T203000Z`. That is 2:30–3:30 p.m. EST. | https://facdl.org/general/ics.aspx?id=2098881 (loaded from a browser session on this check; `text/calendar`, HTTP 200) |
| Time (MST) | 12:30 p.m. – 1:30 p.m. MST | Converted from the ICS UTC times |
| Format | Zoom; "United States" | Official event page |
| Speakers / orgs | Hosted as a JusticeText webinar. Thomas Murphy, Assistant Public Defender, Florida's 9th Judicial Circuit, is the named speaker. The page is cut off mid-sentence ("will share his firsthand experience inco"), so any further speakers or the rest of his role cannot be verified from the listing. | Official event page |
| Event / registration URL | https://facdl.org/events/EventDetails.aspx?id=2098881 | Official event page. "Register" is a same-page control. Online registration is open until Nov 17, 2026. The page showed 26 people already registered at the time of this check. |
| Calendar export | https://facdl.org/general/ics.aspx?id=2098881 | Linked from the event page's "Export to Your Calendar" control |
| URL load | The event page loaded in a standard browser and returned the full listing (title, time, speaker, registration). WebFetch and You.com also returned that content. A plain `curl` from this machine received a Cloudflare 403 challenge, so automated fetches can fail even though the public page is up. | Browser session and HTTP checks, Nov 13, 2026 |
| Does pricing come up? | No. The event page, the visible Register controls, and the ICS file do not mention a registration fee, ticket price, CLE charge, or what offices pay for JusticeText. The copy is about reviewing body-camera footage, interrogation videos, jail calls, and other digital evidence. A fee after sign-in cannot be completely ruled out; the registration control can prompt a login, and that flow was not completed. | Official event page; ICS file |

---

## Overlap

The two webinars overlap in Mountain Time: FACDL runs 12:30–1:30 p.m. MST and NACo runs 1:00–1:45 p.m. MST (if the official 45-minute window is used). Anyone trying to attend both live would miss part of one of them. That is worth knowing internally; it does not need to be in the social caption.

---

## Flags against the Nov 13 audit

The audit line was: two Tue Nov 17 webinars on defender AI (NACo "Transforming Public Defense Operations for the Digital Evidence Era", LA County PD + Box AI, 3 PM ET; FACDL JusticeText webinar with an APD from FL 9th Circuit, 2:30 PM).

What checks out:
- Both events are on Tue Nov 17, 2026, and both are about AI tools used in public defense.
- The NACo title is exact.
- NACo does feature the Los Angeles County Public Defender's Office and Box AI, including Ask PD.
- NACo starts at 3:00 p.m. ET (1:00 p.m. MST).
- FACDL is a JusticeText webinar, and the named speaker is an Assistant Public Defender in Florida's 9th Judicial Circuit (Thomas Murphy).
- FACDL starts at 2:30 p.m. in the organizer's timezone, which the ICS file shows is GMT-5 (EST), so 12:30 p.m. MST.

What was incomplete, off, or could not be verified:
- The audit did not give FACDL's official title: "AI-Powered Evidence Review with JusticeText."
- The audit did not name Thomas Murphy, or Sabih Khan of Box, and it did not name Deepak Budwani (use this spelling).
- The audit did not convert either start time to MST, and it did not give end times.
- The audit's "2:30 PM" for FACDL did not state a timezone. The public event page also omits one. The timezone is only confirmed in FACDL's ICS file (GMT-5 / EST).
- The audit did not flag the NACo end-time conflict (3:45 p.m. ET on the event page vs. 4:00 p.m. ET on the registration page).
- The audit did not include registration URLs.
- Pricing: the audit's later plan ("Neither lists a price") is fair as a statement about product or contract prices on the organizer pages. It should not be stretched to a hard "registration is free" claim, because the post-email / post-login registration steps were not completed.

---

## Notes for the Wed Nov 18 post

- The line "Two webinars this week on defender AI. Neither lists a price." is accurate if it means neither organizer page lists a product price, a contract figure, or a visible registration fee. Keep it factual: mention the events, do not tag the vendors or the speakers, and point to `/county-prices/` for what counties have actually paid, with caveats next to any figure.
- Do not invent attendee costs, seat prices, or what Box AI or JusticeText "usually" costs.
- If a caption needs times, use MST and the official windows: FACDL 12:30–1:30 p.m. MST; NACo 1:00–1:45 p.m. MST, with the NACo end-time caveat if needed.
- Spell the NACo speaker **Deepak Budwani**, not Budhwani.
- Not legal advice. Prices change; confirm with each source. Nothing was posted or scheduled from this check.
