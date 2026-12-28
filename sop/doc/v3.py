import re
s=open('sop_v2.md').read()

def set_section(title_prefix, new):
    global s
    m=re.search(r'^# '+re.escape(title_prefix)+r'.*?$', s, re.M)
    assert m, title_prefix
    start=m.start()
    n=re.search(r'^# ', s[m.end():], re.M)
    end=m.end()+n.start() if n else len(s)
    s=s[:start]+new.strip()+'\n\n'+s[end:]

def rep(a,b):
    global s
    assert a in s, a[:70]
    s=s.replace(a,b)

# Header
rep("**Version:** draft v2, 2026-11-24 (v2 adds the weekly inventory/SWAG meeting, Sales Rep Support and Travel Booking) |","**Version:** v3, 2026-11-24 |")
rep("based on my BEC email, BEC Google Drive and my Bonneville bots.","based on my BEC email and BEC Google Drive.")
rep("17. Appendix D - Invoice Skip Rules (Sandy Automation)","17. Appendix D - Invoice Skip Rules (Sandy)")

# Role overview: remove own-words and Added lines
s=re.sub(r'\*\*In my own words.*?\n\n','',s,flags=re.S)
s=re.sub(r'\*\*Added 2026-11-24:\*\*.*?\n\n(?=## Company facts)','',s,flags=re.S)
rep('**Stores covered:** all three: Sandy, Springville, St. George.','''**Stores covered:** all three: Sandy, Springville, St. George.

**Duties:** customer invoices and billing; FastField machine movement forms; sales and quote paperwork; social media and marketing; leads and bids; inventory tracking, including the weekly inventory meeting; voicemail and missed calls; SWAG management; sales rep support (all 9 reps); travel booking (flights and hotels).''')
rep("| Role (as seen in email or bot notes) | Name / handle |","| Role | Name / handle |")
rep("| Accounting Assistant / Office Administrator (vendor invoices, AP) |","| Accounting / Office Administrator (vendor invoices, AP) |")
s=re.sub(r'## My bots \(Bonneville\)\n.*?(?=\n# Systems and Logins)','',s,flags=re.S)

# Systems table
rep('invoices (Customer Sales Report, "Odin" layout)','invoices (Customer Sales Report, saved layout with the Amount Account column)')
rep('or the bonnevilleinventorytracker web app?]','or the Bonneville Inventory web app?]')
rep('| Bonneville Inventory web app | bonnevilleinventorytracker.grok.me |','| Bonneville Inventory web app | Link in my 2026-11-13 email to Seaver [CONFIRM: URL] |')
rep('| Schedules posts to Bonneville Facebook + TikTok (Henry) |','| I schedule posts to the Bonneville Facebook page and TikTok |')

SOP1 = r'''
# SOP 1 - Invoices & Billing

## Purpose

Get every customer invoice from RIMSS to the customer's accounts payable (AP) so BEC is paid within 30 days; answer invoice-copy requests; follow up on unpaid invoices; pass company/vendor invoices to Accounting.

## Frequency / trigger

- Sandy: every business day, for the previous business day's invoices (Monday covers Friday). [CONFIRM: time of day I run invoices]
- Copy requests and "Open Invoice" requests: as they arrive.
- Adobe invoice to Kara: monthly.
- Springville and St. George: [CONFIRM: who sends these invoices and how often]

## Systems

RIMSS on the SalesAdmin PC; OneDrive; Gmail kelly@bec1.com.

## Inputs

RIMSS Customer Sales Report (Amount Account column); RIMSS Customer Master AP emails; customer or Kara requests.

## Procedure A - Daily Sandy invoices

1. Open RIMSS on the SalesAdmin PC and run the **Customer Sales Report** for the previous business day (Monday: Friday). Check the Period setting is right.
2. Make sure the **Amount Account** column is visible. If not, load the saved layout that shows it.
3. Go down the list and pick the invoices to send: Sandy invoices with Amount Account of $0.01 or more, including service invoices. Leave out everything on the skip list (Appendix D).
4. Save each invoice as a PDF in OneDrive, in a folder for the day: `Invoices\YYYY-MM-DD\`. [CONFIRM: OneDrive folder path]
5. Look up each customer's AP email in the RIMSS Customer Master. If there is none, hold the invoice and find the AP address (call or email the customer), then add it to the Customer Master.
6. Check Gmail Sent so you don't send the same invoice twice.
7. Email each invoice from kelly@bec1.com to the customer's AP address only:
   1. Subject: **"Customer Invoice MM.DD.YYYY"** (the invoice date).
   2. Attach the invoice PDF ("{CUSTOMER} SLC-{number}.pdf").
   3. Body: "Hello, We appreciate your business. Please send your payment within 30 days of receiving this invoice or call the number below if you'd like to pay with a credit card. Do not hesitate to let us know if you need additional information." plus my signature.
8. Keep a list of what was sent, held and why. Follow up on held invoices until each has an AP address. Currently held (2026-11-24): Diamond Hills HOA #1050908, Delta Airlines #1050965 (AP email on file looks like a NAPA address; confirm it), Vermeer #1050750, Accelerated Services #1050620. Wapika Ranch's AP email needs updating in RIMSS.
9. If an AP email looks wrong (for example a parts-supplier domain on an airline account), confirm it before sending.

## Procedure B - Invoice copy / "Open Invoice" requests

1. Find the invoice in RIMSS by customer, invoice number or amount. If you can't find it, check the other stores and the wholegoods side (St. George invoice 3001466 was found in wholegoods inventory).
2. Save it as PDF.
3. Reply to the requester with the PDF: "Good afternoon, I have attached the requested invoice, please let me know if you have any questions."
4. If the customer's AP asks who ordered or which department, look up the order in RIMSS and reply with the department and contact.

## Procedure C - Past-due follow-up

1. Email the customer "Friendly Reminder – Outstanding Invoice {number}" with the invoice attached.
2. If they say they never received it, explain we are reviewing outstanding balances, resend, and confirm the remit address: P.O. Box 709463, Sandy, UT 84070.
3. [CONFIRM: is collections a regular duty? Which aging report, and how often?]

## Procedure D - Company / vendor invoices

1. Each month, download the Adobe invoice and email it to Kara (subject like "October Adobe Invoice").
2. Copy Kara on every vendor invoice email, or attach the invoice to the PO (Kara's rule, 2026-08-10).

## Rules & exceptions

- Customer AP address only in To. **Never put ap@bec1.com in To, CC or BCC.**
- Sandy invoices with Amount Account >= $0.01 are sent, including service invoices. See Appendix D for what is skipped.
- Never send Artistic Stone #1050321. Never send or resend #114440.
- No invoices go out on closed holidays (New Year's, Memorial Day, July 4, Labor Day, Thanksgiving, Christmas, including observed dates); send them the next business day.
- Government and contract invoices are on the skip list. [CONFIRM: who sends government/contract invoices (GSA, state, cities, schools, UDOT) and how?]
- Government POs (e.g. Davis School District PO #447908) arrive at the Controller's address; she forwards to Skip and copies me to keep on file. [CONFIRM: where I file government POs]

## Outputs & where filed

- Invoice PDFs: OneDrive `Invoices\YYYY-MM-DD\` [CONFIRM]
- Sent invoice emails: Gmail Sent (kelly@bec1.com)
- Older PDFs: BEC Drive root, named "{CUSTOMER} INVOICE MM.DD.YYYY.pdf"

## Troubleshooting

| Problem | Fix |
|---|---|
| Report shows the wrong invoices or none | Check the Period setting on the Customer Sales Report; a wrong Period once caused a week of invoices to be missed. Rerun and send any missed days. |
| No AP email on file | Hold the invoice, get the AP address, update the RIMSS Customer Master |
| Customer says never received | Resend and confirm their AP address in RIMSS |
| RIMSS "Unhandled WinNetStar Error" | Follow Drive "RIMSS-Troubleshooting-Guide.pdf" (rename damaged user.config) or call IT |
| Can't find an invoice | It may be another store's (St. George numbers look like 3001466; one Springville-area invoice used the prefix PRO-) |

## To confirm

| Open items |
|---|
| [CONFIRM: time of day I run and send Sandy invoices] |
| [CONFIRM: OneDrive folder for invoice PDFs] |
| [CONFIRM: who sends Springville invoices, from which RIMSS report, how often?] |
| [CONFIRM: who sends St. George invoices, from which RIMSS report, how often?] |
| [CONFIRM: invoice number prefixes by store (SLC- = Sandy; PRO- = ?; 300xxxx = St. George?)] |
| [CONFIRM: who sends government/contract invoices and how?] |
| [CONFIRM: is collections a regular duty; which aging report; cadence?] |
| [CONFIRM: where government POs are filed] |
'''
set_section("SOP 1 - Invoices", SOP1)

SOP2 = r'''
# SOP 2 - FastField Machine Movement Forms

## Purpose

Keep a record of every machine and attachment moving in or out of a store yard. Finance uses the form to check the sales order matches what was delivered, and the GPS to support sales-tax decisions (out-of-state delivery). Service uses it to create repair orders and record condition and attachments on arrival and departure.

## Frequency / trigger

Every time a sales rep moves a unit or attachment in or out of any store (about 280-460 forms per month in 2026). File new forms every weekday. [CONFIRM: how often I file them (e.g. several times a day)]

## Systems

FastField app (reps); Gmail kelly@bec1.com; Drive folder "FastField"; Gmail label "FastField".

## Inputs

Email from noreply@fastfieldforms.com, subject **"Machine Movement"**, body "Please see the machine movement form", one PDF attached.

## Procedure A - File each new form

1. In Gmail, open each new "Machine Movement" email in the inbox.
2. Download the attached PDF. Leave the FastField file name as is: `Yard,Machine Model,Machine SN#,Attachment SN#.pdf`.
3. Save it to the Drive folder "FastField" (https://drive.google.com/drive/folders/1Rv8mQYbNbKUAunW-Dtn_XyNjqr3DluuV).
4. If a file with the same name is already there:
   1. Same form (same size and content): don't save it again.
   2. Different form with the same name: add the email date to the end, e.g. `Sandy,scl1000,23203,.._2026-03-30.pdf`.
5. Check the PDF opens in Drive.
6. Then label the email **FastField** and archive it (remove it from the inbox). Never delete form emails.
7. If the save fails, leave the email in the inbox and try again later.

## Procedure B - Find a form

1. Search the Drive folder "FastField" by store, model or serial, or search the Gmail label FastField.

## Procedure C - Help a rep fill out a form

1. Send them the training deck "Sales training for Movement forms Fast Field.pptx" (in the FastField folder) and these key rules:
   1. Install FastField from the Play Store. Allow camera, microphone and location.
   2. Log in with the email and password TJ assigned.
   3. With no cell service, choose "Work Offline". Log in and submit once back in service.
   4. Choose **Machine Movement**, then **Start New Form**. Fill it in at the moment of the move, not after.
   5. Submit one form per unit. List all attachments on the same form.
   6. Attachment with no serial number: enter the RIMSS stock number.
   7. Take clear, close photos of model, serial and RIMSS control numbers.
   8. Tap GPS at the drop-off point and save.
   9. Confirm the customer number, complete all red-asterisk fields, then Submit.
2. [CONFIRM: what I do with forms after filing: check against RIMSS sales orders or the wholegoods sheet, forward to Finance or Service, chase missing forms?]

## Rules & exceptions

- One form per unit. Attachments-only moves use the attachment field (file name has empty model/serial, e.g. `St. George,,,2449974, 2449973, 2449972.pdf`).
- GPS is only 1 of 3 items needed to document an out-of-state delivery. The other two are the TC-757 affidavit and a bill of lading (see SOP 3).
- Two people on the same login kick each other out; the form saves to "In Progress".

## Outputs & where filed

- PDFs: Drive folder "FastField" (Sandy 2,033; Springville 723; St. George 579 from 2026-02-02 to 2026-11-18), plus the training deck.
- Emails: Gmail label FastField (out of the inbox).

## Troubleshooting

| Problem | Fix |
|---|---|
| Save to Drive fails | Leave the email in the inbox and retry; don't label it until the PDF is in Drive |
| Messy file names (typos, spaces, "n/a", "...") | They come from what the rep typed; search by serial number instead |
| Rep's form disappeared | Check the app's "In Progress" folder (shared login, interruption) |
| Form not received | Rep may be offline; ask them to log in and submit |

## To confirm

| Open items |
|---|
| [CONFIRM: how often I file new forms each day] |
| [CONFIRM: what I do with each form after it is filed (review, reconcile, forward)?] |
| [CONFIRM: who in Finance reviews movement forms?] |
| [CONFIRM: do I follow up on missing forms? How?] |
| [CONFIRM: who manages FastField accounts and logins (TJ?)] |
| [CONFIRM: go-live date for the Trade-In Evaluation form] |
'''
set_section("SOP 2 - FastField", SOP2)

SOP4 = r'''
# SOP 4 - Social Media & Marketing

## Purpose

Grow BEC's presence with on-brand, approved Kubota content; support store events with flyers and posts. (I took over social media with Scott's OK on 2026-07-28.)

## Frequency / trigger

- Weekly Kubota Reel: posts Tuesday 9:30 AM MT; I prepare it on Thursday the week before.
- Photo, offer and "Meet the Team" posts as content arrives (default 9:30 AM MT).
- Event posts: e.g. thank-you post after Customer Appreciation Day (requested by Jess 2026-09-16).

## Systems

Buffer (free plan: Bonneville Facebook, TikTok @bonneville.equipme, and a third channel slot); Kubota Brandfolder; BEC Drive "Social Media" folder; Mixkit (royalty-free music); a video editor that can export 30 fps MP4 [CONFIRM: which editor].

## Inputs

Kubota Brandfolder clips (Social Media Assets > Social Ready Content / Reels); KTC website banners in the Drive "Social Media" folder; staff photos with signed consent.

## Procedure - Weekly Reel

1. Thursday: pick next Tuesday's clip. Find a 9:16 clip in Kubota Brandfolder (brandfolder.com/kubota-tractor-corporation > Social Media Assets > Social Ready Content / Reels). Check my used-clips log so I don't repeat a clip, and rotate product lines. [CONFIRM: where my used-clips log is kept]
2. Watch every frame: approved offers only (Appendix C); nothing unsafe or off-brand.
3. If the clip has no audio, add royalty-free instrumental music from Mixkit.
4. Export the video as 30 fps H.264 MP4, 1080x1920 (Facebook rejects under 24 fps).
5. Upload it to the work Drive "Social Media" folder (kept "anyone with the link can view" so Buffer can read it).
6. In Buffer, schedule the Reel for Tuesday 9:30 AM MT:
   1. Facebook as a Reel, with the full caption.
   2. TikTok with a shorter caption.
7. Check both show as scheduled with no errors, then add the clip to my used-clips log.

## Procedure - Other marketing

1. Event flyers: draft and send to Kara for review (e.g. "Orange Days Flyer" 2026-07-15; "St. George Flyer" 2026-07-28).
2. Staff photos: make sure the employee has completed the "Employee Photo Likeness and AI Consent" form.
3. Website team page and photos: send to Victor Baert (square 1:1 headshots).
4. Marketing vendor calls and pitches (e.g. Dealer Spike, CTV networks): forward to Scott.

## Rules & exceptions

- Only approved offers (Appendix C). Otherwise no offer in the caption.
- Every caption's CTA: Sales (801) 566-8891, https://www.bec1.com/, #Kubota #BonnevilleEquipment.
- "Meet the Team" uses #MeetTheTeam and links to bec1.com.
- TikTok: one generic caption with 5 hashtags.
- Only verified facts. YouTube is out of scope. Don't buy a paid Buffer plan without approval.
- Never post business content to my personal accounts.

## Outputs & where filed

Scheduled posts in Buffer; video files in Drive "Social Media"; used-clips log.

## Troubleshooting

| Problem | Fix |
|---|---|
| Facebook rejects video | Export again at 30 fps (minimum 24) |
| Buffer full (10 scheduled posts on free plan) | Wait for posts to publish; don't upgrade without approval |
| Can't link Instagram | Needs page admin access from Monika (asked 2026-10-01) |

## To confirm

| Open items |
|---|
| [CONFIRM: is Instagram linked to Facebook now?] |
| [CONFIRM: are website updates/banners my job or Victor's?] |
| [CONFIRM: is Google Business Profile part of my job?] |
| [CONFIRM: who approves flyers and event marketing; any budget?] |
| [CONFIRM: which video editor I use; where the used-clips log is kept] |
'''
set_section("SOP 4 - Social", SOP4)

SOP5 = r'''
# SOP 5 - Leads & Bids

## Purpose

Give the sales team qualified Utah project leads (sales vs rentals) so reps can call contractors early.

## Frequency / trigger

When a call sheet is needed [CONFIRM: how often I build call sheets]. Also incoming leads from Kenect, phone calls and government POs.

## Systems

UDOT Contractor Zone and UDOT project pages; utah.bonfirehub.com; county, city, school and utility district bid pages; DFCM; SAM.gov; news sources (KSL, Building Salt Lake, Utah Construction & Design, Utah News Dispatch, ENR Mountain States); Excel/Google Sheets; Gmail; Kenect.

## Inputs

Public bid and project information.

## Procedure - Build the call sheet

1. Search the sources above for Utah projects with equipment demand:
   1. UDOT highway, bridge and interchange work: advertised, open bids, plan holders, results, design-build awards.
   2. Data centers and their power and utility work.
   3. Large civil projects (e.g. The Point, Salt Palace, Inland Port, rail, water/sewer, Hill AFB).
   4. City, county, school district and utility district bids with earthwork, utilities, demo, paving or site prep.
2. Keep a lead only if it is a real Utah project with a public source, shows equipment demand, has at least one real date, and is new or changed since the last sheet. Flag leads found only on aggregator sites as unverified.
3. Sort each lead into **Sales** (long, multi-phase jobs where buying makes sense) or **Rentals** (short-fuse, recent awards, peak phase). Never mix the two.
4. For each lead, list the contacts: GC/prime, major site subs, plan holders / likely bidders, apparent low bidder (unofficial until award), owner/UDOT contact. Write "not public" for unpublished details.
5. Build the call sheet with one row per contact, using the columns in Appendix B. Put caveats on a Notes tab. Save it as .xlsx and as a landscape PDF.
6. If nothing is new, don't send a sheet.

## Procedure - Send to the reps

1. Email the PDF to the sales reps (Skip, Randy, Kenny, Dave, Jordan, Kaden, Chris, Cory, Andy) cc TJ and Scott, with the subject **"Call Sheets - Bid Opportunities"**. Put urgent items first (e.g. bids closing this week, mandatory pre-bids) (example sent 2026-10-23).
2. Save the .xlsx in Drive (e.g. "utah-contractor-call-sheet-2026-10-02.xlsx").
3. Kenect "[Kenect] Lead Notification" emails: [CONFIRM: who answers Kenect leads, and how?]
4. Government POs or solicitations: route to Skip (Government Sales Manager).
5. [CONFIRM: how reps are assigned leads and how follow-up/results are tracked]

## Rules & exceptions

- Never contact the project companies myself from the call sheet, and never share BEC pricing. [CONFIRM: is that still the rule now that I support the reps?]
- Sales and Rentals are never mixed.
- Apparent low bidder is unofficial until award.
- Unpublished details are written as "not public".
- Aggregator-only leads are flagged unverified.

## Outputs & where filed

Email to reps; call sheet .xlsx/PDF in Drive.

## To confirm

| Open items |
|---|
| [CONFIRM: how often I build call sheets] |
| [CONFIRM: who follows up on each lead; how is it tracked (CRM?)] |
| [CONFIRM: who answers Kenect leads] |
| [CONFIRM: do I prepare bid paperwork for Skip?] |
| [CONFIRM: what the agency PDFs saved 2026-03-03 are (Intermountain Healthcare, Washington City, SLC Corp, etc.)] |
'''
set_section("SOP 5 - Leads", SOP5)

# SOP 6 edits
rep("- Daily: Cillian's Wholegoods sync.\n","- Daily: update the \"BEC wholegoods inventory\" sheet as units arrive, sell or move. [CONFIRM: daily update routine]\n".replace("routine","steps"))
rep("   3. Do not delete or move the header row; Cillian's sync depends on it.\n","   3. Do not delete or move the header rows; other tabs and reports depend on them.\n")
rep("1. Check that Cillian's latest Wholegoods sync ran (the \"Sandy Equipment\" header row must be intact). Note the tracker date.\n","1. Check that the \"BEC wholegoods inventory\" sheet is current and its header rows are intact. Note the date it was last updated.\n")
rep(", and Vera's audit findings.",", and any audit findings.")
s=re.sub(r'## Automations / bots that help\n\n- \*\*Cillian:\*\*.*?\n\n(?=## Rules)','',s,flags=re.S)
rep("| Cillian sync didn't run (2026-11-23) | Restore the \"Sandy Equipment\" header row in the Wholegoods sheet, or tell Cillian to build in his copy only |","| Sheet totals or lookups break | Check the \"Sandy Equipment\" header row (and other tab headers) weren't deleted or moved; restore them |")
rep("| [CONFIRM: split of duties between me, Cillian and Vera] |","| [CONFIRM: who audits inventory, and how often] |")
rep("| [CONFIRM: status of the bonnevilleinventorytracker web app] |","| [CONFIRM: status of the Bonneville Inventory web app] |")

SOP7 = r'''
# SOP 7 - Voicemail & Missed Calls

## Purpose

Make sure every caller's message reaches the right person quickly.

## Frequency / trigger

- Voicemail emails: check and forward every weekday morning (by about 8:30 AM) and again during the day. [CONFIRM: times]
- Missed or answered calls I take: as they happen.

## Systems

Comcast Business voicemail-to-email (from noreply-tpbus.mobility@bl.comcast.net); Gmail label "Voicemail Forwarded".

## Inputs

Voicemail email with the subject **"Comcast Business voicemail from {caller #} - {CALLER ID NAME}"**. The body has the call length and a transcript; the audio is attached as voicemail.wav.

## Procedure A - Voicemail (Sandy main line)

1. Open each new Comcast voicemail email. Read the transcript; if it is cut off or unclear, listen to voicemail.wav.
2. Decide who it is for:
   - Rentals: Jess (jess@bec1.com).
   - Parts orders or parts problems: Parts (laura@, ryley@, wendell@).
   - Anything else: route by topic using the table in Procedure B.
3. Forward the email (keep the transcript and audio) with a one-line summary at the top: "Voicemail for {dept/person} from the Sandy main line: {who, what, callback number}. Transcript and audio below."
4. Apply the label "Voicemail Forwarded" and archive.
5. [CONFIRM: where Springville and St. George voicemails go]

## Procedure B - Missed Call message

1. Email the right person. Subject **"Missed Call"** (or "Please Call Back").
2. Body in one line: **"{Caller name} - {company/topic} - {phone number}"**, plus the reason if given. Example: "Graham Anthony 435-655-1846 Looking for the status of his tractor."
3. Route by topic (as done Oct-Nov 2026):

| Topic | Send to |
|---|---|
| Vendors, Kubota/Land Pride reps, RIMSS, fuel card, management | Scott (scottp@) |
| Rentals, customer equipment status | Jess (jess@) |
| Service / repair status | service@ (or jason@ / abbey@) |
| Parts | Laura (laura@) and Parts |
| Unit transfers, financing | Seaver (seaver@) |
| Billing / AP | Kara (kara@) |
| Controller items | Monika |
| [CONFIRM: what calls go to Victor] | Victor |

4. If the caller calls back again, tell the recipient.

## Rules & exceptions

- Always include a callback number.
- Forward voicemails the same morning they arrive. [CONFIRM: expected turnaround]

## Outputs & where filed

Forwarded emails (Sent); label "Voicemail Forwarded".

## Troubleshooting

| Problem | Fix |
|---|---|
| Recipient doesn't know the caller | Include company and reason in the message |
| Transcript cut off | Listen to voicemail.wav before forwarding |

## To confirm

| Open items |
|---|
| [CONFIRM: times I check voicemail each day] |
| [CONFIRM: where Springville voicemails go and who handles them] |
| [CONFIRM: where St. George voicemails go and who handles them] |
| [CONFIRM: which phone lines I answer] |
| [CONFIRM: routing for Sales calls by rep or territory] |
| [CONFIRM: expected turnaround] |
'''
set_section("SOP 7 - Voicemail", SOP7)

# SOP 3 automations
s=re.sub(r'(# SOP 3.*?)## Automations / bots that help\n\n.*?\n\n(?=## Rules)',r'\1## Kubota programs\n\nSeaver forwards Kubota programs to use with reps: CE Aged Inventory Program, priority oldest units, Rent to Sell.\n\n',s,flags=re.S)
# SOP 9
rep("; Lead Scout call sheets.","; lead call sheets (SOP 5).")
s=re.sub(r'(# SOP 9.*?)## Automations / bots that help\n\n.*?\n\n(?=## Rules)',r'\1',s,flags=re.S)
rep("1. Send each new call sheet to all reps","1. Build each new call sheet (SOP 5) and send it to all reps")

# Calendar
CAL = r'''
# Calendar Summary

| When | What | Who |
|---|---|---|
| Weekdays, through the day | File new FastField PDFs to Drive "FastField"; label the emails FastField | Me |
| Weekdays, by ~8:30 AM | Check voicemail emails and forward them [CONFIRM: times] | Me |
| Weekdays [CONFIRM: time] | Run the RIMSS Customer Sales Report for the previous business day (Monday = Friday), save invoice PDFs, email each invoice to the customer's AP | Me |
| Daily | Update the wholegoods sheet; sales rep requests: intake, deal paperwork, follow-ups | Me |
| Tuesday 9:30 AM | Kubota Reel posts to Facebook + TikTok (scheduled in Buffer) | Me |
| Tuesday PM / Wednesday by 8:00 AM | Prep the weekly inventory meeting: counts, tracker numbers, We Owe/Sold, discrepancies, SWAG requests and stock; send the agenda [CONFIRM: prep deadline] | Me |
| Wednesday 8:30 AM | Weekly inventory meeting (numbers + SWAG orders) | Me + [CONFIRM: attendees] |
| Wednesday after the meeting | Notes and action items sent; trackers updated; approved stock and SWAG orders placed | Me |
| Thursday | Pick, check and export next Tuesday's Reel; schedule it in Buffer | Me |
| Weekly | Rep follow-up list of open items [CONFIRM: day and recipients] | Me |
| As needed | Build and send the lead call sheet [CONFIRM: how often] | Me |
| As requested | Travel bookings (flights, hotels); receipts to accounting after trips | Me |
| Every few weeks | Physical inventory counts per store [CONFIRM] | [CONFIRM] |
| Monthly (mid-month) | Adobe invoice to Kara | Me |
| End of June | Staff shirt sizes due for Customer Appreciation Day | Kara |
| July | Event shirts ordered | Kara |
| September / October | Customer Appreciation Days (Orange Days). 2026: Springville 2026-09-10, Sandy 2026-09-11, St. George 2026-09-16. 2027: 57210 on 2027-09-10, 57205 on 2027-09-17, 57215 on 2027-10-15 | All |
| 2026-12-31 | Current approved social offers end | Me |
'''
set_section("Calendar Summary", CAL)

# Appendix D
rep("# Appendix D - Invoice Skip Rules (Sandy Automation)","# Appendix D - Invoice Skip Rules (Sandy)")
rep("| No email on file | Hold and ask me for the AP address |","| No email on file | Hold until I have the AP address |")
rep("| Standing exceptions | Never send Artistic Stone #1050321; never send or retry #114440 |","| Standing exceptions | Never send Artistic Stone #1050321; never send or resend #114440 |")
open('sop.md','w').write(s)
