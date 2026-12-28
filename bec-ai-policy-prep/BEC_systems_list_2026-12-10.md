# BEC systems list 2026-12-10

Private. Prepared for Kelly Ferguson ahead of the 2026-12-14 9:00 AM policy meeting (Scott Pruyt and Monika, updated Policy Manual).

This list covers every Bonneville Equipment (BEC) account, system and data source your Grok Bot assistants touch or have touched. It comes from the bots' saved routines, their chat histories, files on the shared computer, and a check of which work connectors are connected. I did not read through mailbox or Drive contents beyond what was needed. No passwords or secrets are included. Anything I could not confirm is marked **(uncertain)**.

## At a glance

- Active: 10 items
- Paused, disabled or removed: 5 items
- Past or one-time: 7 items
- Work connectors currently connected to the bots: kelly@bec1.com Gmail, work Google Drive, work Google Sheets, and work OneDrive (Kelly@bec1.com Microsoft account). The OneDrive connector answered a check today. The Gmail connector answered a search today. Drive and Sheets are in daily use by the bots, so I treated them as connected.
- The bots also have access to the SalesAdmin PC (your work computer) through the shared-computer connection.

### How to switch things off quickly (applies to most items)
- **Any bot routine:** open that bot's chat in Grok Bot, go to its routines list, and pause or delete the routine. Or tell the bot "stop".
- **A whole connector (cuts every bot off at once):** Grok Bot settings, Connectors, disconnect the work Gmail, work Drive, work Sheets or work OneDrive connector. You can also remove the app's access in the Google or Microsoft account security page (your IT admin may control this for bec1.com).
- **Stored logins:** delete the saved BEC logins from your Grok Bot vault (KubotaLink, Kubota Brandfolder).
- **SalesAdmin PC:** disconnect that computer in Grok Bot settings, Computers.

---

## ACTIVE (10)

### 1. Sandy voicemail forwarding - kelly@bec1.com Gmail
- **Bot:** Penny (BEC Admin).
- **What it does:** weekdays at 8:19 AM MT it reads new Sandy main-line voicemail emails in kelly@bec1.com and forwards them from her account to jess@ (rentals), abbey@ and john@ (service and pickups) and the Parts address (orders). It adds the Gmail label "Voicemail Forwarded". It reads and sends.
- **Customer data:** yes. Voicemails carry caller names, phone numbers and what they said or asked for.
- **Status:** active.
- **Switch off:** pause "Forward Sandy voicemails" in Penny's routines.

### 2. FastField to Drive - BEC inbox and work Drive "FastField" folder
- **Bot:** Penny. The routine was built by Workspace Assistant (retired 2026-11-30).
- **What it does:** weekdays around 3 PM MT it takes FastField form PDFs from noreply@fastfieldforms.com in kelly@bec1.com, uploads them to the work Drive FastField folder, and moves the email out of the inbox into the Gmail label "FastField". It never deletes anything.
- **Customer data:** probably (uncertain). FastField forms are equipment movement and inspection forms, so they carry serial numbers and possibly customer or store names. I did not open the PDFs.
- **Status:** active. About 3,335 older PDFs were copied into that folder on 2026-11-19.
- **Switch off:** pause "FastField to Drive" in Penny's routines.

### 3. FastField move notes on the Wholegoods sheet (column J)
- **Bot:** Penny (the same daily FastField run).
- **What it does:** reads the serial numbers on FastField forms and writes a short move note into column J of the equipment tabs on the Wholegoods Google Sheet in the work Drive. It only writes column J.
- **Customer data:** serial numbers and unit status. The note can name where a sold unit sits on the Sold Sheet, and that sheet includes customer names.
- **Status:** active. Kelly has not yet decided whether these notes move to the Inventory bot.
- **Switch off:** pause the same routine, or tell Penny to stop writing column J.

### 4. Wholegoods Google Sheet (all three stores) and its daily script
- **Bots:** Inventory · BEC Wholegoods (new as of 2026-12-10, owns it now). Penny, Cillian and QC worked on it earlier.
- **What it does:** the bot edits the live sheet in the work Drive (Sandy, Springville, St. George tabs, Sold Sheet, On Order, Review tabs). It also owns a daily Google Apps Script that runs around 5:30 PM MT and moves sold units, and it will run a weekly check before the Wednesday meeting.
- **Customer data:** serial numbers and stock numbers for every unit. The Sold Sheet and on-order tabs include customer names and sold-to notes.
- **Status:** active. Copies of the sheet and its tracker files are also saved on the shared computer in /workspace/inventory (snapshots dated from 2026-10 to 2026-12) and in the Wholegoods decks.
- **Switch off:** disconnect the work Sheets and Drive connectors, or tell the Inventory bot to stop. Disable the trigger in the sheet's Apps Script.

### 5. Monthly Adobe invoice to Kara - kelly@bec1.com
- **Bot:** Penny (moved from Nora on 2026-11-30).
- **What it does:** on the 15th of each month around 9:50 AM MT it sends Kara Lamb (kara@bec1.com) the Adobe invoice PDF automatically, without showing you first (you approved that on 2026-12-01). First run under Penny is 2026-12-15.
- **Customer data:** none. It is a company software invoice.
- **Sending account:** probably kelly@bec1.com **(uncertain)**. I could not read the routine itself.
- **Switch off:** pause "Monthly Adobe invoice to Kara" before 2026-12-15 if you want it held.

### 6. KubotaLink and Kubota Product Locator
- **Bots:** Penny and the Kubota product expert role (Kubota · BEC Product Expert). Before that, Cillian and QC.
- **What it does:** looks up dealer stock in the Product Locator, and spec and dealer-transfer information. It does this through a browser on the shared computer. You sign in yourself through a handoff when the session expires. The bot does not create orders or transfers.
- **Customer data:** unit serials and stock. Not customer data, as far as I found.
- **Status:** on request only. A KubotaLink login saved in your Grok Bot vault has been failing since 2026-11-02. A KubotaLink user ID email from 2026-02-02 contains a plaintext password.
- **Switch off:** delete the saved KubotaLink login from the vault and stop signing in for the bots.

### 7. Bonneville Facebook page and TikTok (@bonneville.equipme) through Buffer
- **Bot:** Henry · Bonneville Social Media.
- **What it does:** every Thursday at 9:31 AM MT it prepares one Kubota Reel, then schedules posts in Buffer for Tuesday 9:30 AM on the BEC Facebook page and TikTok. Posts go out with no approval step (your instruction from 2026-10-17). It also schedules photo, offer and "Meet the Team" posts. Henry's last post run was set for 2026-12-08.
- **Where it reads and writes:** Kubota's private Brandfolder (a login saved in your vault, "Kelly's login"), a work Drive "Social Media" folder set to anyone-with-the-link so Buffer can fetch files, and Buffer (free plan).
- **Customer data:** none. It does show employees on camera (see item 18).
- **Status:** active. The 2026-12-10 9:31 AM run was to be skipped under the overnight stand-down. Whether it runs again next Thursday is not confirmed.
- **Switch off:** pause "Weekly Brandfolder Reel" in Henry's routines. Disconnect the Facebook and TikTok channels in Buffer. Remove the Brandfolder login from the vault.

### 8. SalesAdmin PC (your work computer) and its OneDrive
- **Bots:** Odin, Penny, Marley and others use it through the shared connection to your computer. The shared connection can run commands and read or write files there.
- **What it does:** the bots read and write files in your work OneDrive "Grok Bot" folder (Invoices, Finished Ads, Forms). Odin read invoice manifests there. The invoice export task ran on this PC until now.
- **Customer data:** yes, historically. The invoice folder holds invoice PDFs with customer names, amounts and customers' AP email addresses. The script files from the export task are still on the PC.
- **Status:** connection is live. OneDrive "Grok Bot" folder: Odin's notes say the folder was deleted on 2026-10-30, but invoice files were still read there on 2026-11-24 **(uncertain whether it still exists)**.
- **Switch off:** disconnect the computer in Grok Bot settings, and the work OneDrive connector.

### 9. BEC Docs in the work Drive (SOPs, checklist, travel form, traveler profile)
- **Bot:** Penny. Created earlier by Workspace Assistant.
- **What it does:** writes and edits company documents in the work Drive: "BEC Sales Admin SOPs - Kelly Ferguson (v4 2026-11-24)", the Sales Rep Checklist, the Travel Request Form and the Traveler Profile. New ones are viewable by everyone at bec1.com by default. About 110 [CONFIRM] notes are still open in the SOPs.
- **Customer data:** none seen. The traveler profile asks employees for personal travel details **(uncertain)**.
- **Status:** active on request. Older versions are renamed "SUPERSEDED" and you have not trashed them yet.
- **Note:** your standing instruction is that work documents never mention bots or AI. That means these documents are bot-assisted but say nothing about it.
- **Switch off:** disconnect the work Drive connector.

### 10. Odin reading BEC mail and files for briefings
- **Bot:** Odin (the main assistant).
- **What it does:** Odin's Monday briefings and its status checks read your BEC mail and files. For example, the 2026-12-07 briefing named the Montana Wyoming Land Company credit app, the Adobe Sign bounce and Monika's catch of the wrong address (dave@ vs davea@). Odin also read invoice files on the SalesAdmin PC.
- **Customer data:** yes. Credit-application emails carry applicant names and likely financial details. I only saw subjects and summaries, not the applications themselves.
- **Status:** active whenever it runs a briefing. I could not confirm exactly which mailbox it searches **(uncertain)**.
- **Switch off:** tell Odin to stay out of the work mailbox, or disconnect the work Gmail connector.

---

## PAUSED, DISABLED OR REMOVED (5)

### 11. Daily Sandy invoice send - emails customers from kelly@bec1.com
- **Bot:** Penny.
- **What it did:** each weekday after your approval it emailed each Sandy customer's on-account invoice PDF to the customer's accounts payable contact, from kelly@bec1.com with ap@bec1.com copied.
- **Customer data:** yes. Customer names, invoice numbers, amounts, AP email addresses, invoice PDFs.
- **Status:** paused since 2026-11-25 at your request. Restart only if you say so.
- **Switch off:** already off. Delete the routine to make it permanent.

### 12. Invoice export heads-up
- **Bot:** Penny.
- **What it does:** a reminder to you before the PC export. No data access.
- **Status:** paused since 2026-11-25. Delete it to make it permanent.

### 13. Windows task "Odin RIMSS Invoices" on the SalesAdmin PC
- **Bot:** Odin built it. Penny operated it.
- **What it did:** a scheduled task on your work computer that opened RIMSS (the dealer system) on screen and exported the day's Sandy invoices into the OneDrive "Grok Bot\Invoices" folder.
- **Customer data:** yes (same as item 11).
- **Status:** disabled since 2026-11-20 or 2026-11-25. **Deleted today (2026-12-10, 11:08 AM MT) at your request.** The script files and past invoice folders were left on the PC.
- **Switch off:** done. Delete the leftover files in OneDrive "Grok Bot\Invoices\_automation" if you want the code gone.

### 14. Lead Scout (Bonneville Kubota Leads)
- **Bot:** Lead Scout.
- **What it did:** found Utah construction and public-bid leads from public sources only. Weekly routine paused since 2026-11-16. A weekday prospect routine was also paused.
- **BEC systems touched:** none that I found. No BEC mailbox, Drive or customer data.
- **Status:** paused. It builds call sheets only when you ask.

### 15. Office birthday invites - 40-address @bec1.com list
- **Bot:** Nora, now covered by Odin.
- **What it does:** on the 15th a routine drafts a cupcake invite to the whole-office list for you to proofread. You send it yourself from kelly@bec1.com. The 8th-of-month reminder asks you to confirm the list.
- **Customer data:** no. It is staff email addresses and birthdays (employee personal data).
- **Status:** on hold. You asked on 2026-12-08 to hold the birthday plans; I could not confirm the routines were paused **(uncertain)**.

---

## PAST OR ONE-TIME (7)

### 16. Deal-paperwork flag on kelly@bec1.com
- **Bot:** Penny. Created 2026-12-07, removed today at your request.
- **What it did:** every time new mail arrived in kelly@bec1.com, it read it to look for Adobe Sign bounces and credit-app or funding paperwork problems. It only flagged. It never resent or emailed anyone.
- **Customer data:** yes. It read all incoming mail, including credit apps.
- **Status:** deleted 2026-12-10.

### 17. Invoice emailing and RIMSS exports (2026-10-12 to 2026-11-25)
- **Bots:** Penny (then named Penny · Bonneville Invoices) and Odin.
- **What it did:** weekly, later daily, exports of Sandy invoices from RIMSS through the PC task, then emails to customers' AP contacts after your approval, from kelly@bec1.com with ap@bec1.com copied. Some invoices were held when there was no AP email. A catch-up run on 2026-11-23 sent four days of invoices.
- **Customer data:** yes. Names, amounts, AP emails and PDFs, now in the OneDrive invoice folders and in files on the shared computer.
- **Status:** stopped 2026-11-25.

### 18. Employee photos in AI-made ads and posts
- **Bots:** Marley (marketing imagery), Henry (posts).
- **What it did:** in October, Marley made about 19 short staff ad videos ("Meet [name]") from employee photos, using AI video and photo tools, plus photo clean-up for some. The finished videos were copied to the work OneDrive "Finished Ads" folder. Henry captioned "Meet the Team" videos for TikTok and Facebook.
- **Customer data:** no. It is employee likeness (faces, names, titles, @bec1.com addresses, phone numbers).
- **Related:** on 2026-10-16 Odin drafted an "Employee Photo, Likeness and AI Consent Form" (Word, PDF, and a Google Form setup script) in your work OneDrive "Grok Bot/Forms". I found no sign it was sent to employees or signed **(uncertain)**.
- **Status:** one-time. The files remain on the shared computer in /workspace (the "-ad" folders and "consent").

### 19. HR meeting video
- **Bot:** Marley, 2026-11-23.
- **What it did:** trimmed, cleaned up and subtitled a 30-minute video of an HR meeting, then saved a copy in your Google Drive. Which Drive (work or personal) is unclear **(uncertain)**. I did not confirm it was a BEC meeting; it opens with "welcome to today's HR meeting".
- **Status:** done. Several copies are still on the shared computer.

### 20. Workspace Assistant (BEC inbox and Drive assistant)
- **Bot:** Workspace Assistant, retired 2026-11-30.
- **What it did:** read kelly@bec1.com and the work Drive: the FastField backfill (about 3,335 PDFs on 2026-11-19), the SOPs and the rep checklist. Its research and handoff notes are in /workspace/sop and /workspace/handoff on the shared computer.
- **Customer data:** FastField PDFs (see item 2) and SOP notes.
- **Status:** retired. Its own FastField routine was paused and Penny took over.

### 21. Older inventory bots: Cillian, QC and the Wholegoods Tracker
- **Bots:** Cillian (retired 2026-11-30), QC (deleted 2026-12-04), Penny's inventory work (handed to the Inventory bot 2026-12-10).
- **What it did:** built and checked an Excel tracker (in your Drive "Inventory" folder) by comparing RIMSS exports, KubotaLink and Product Locator results, and the Wholegoods sheet. The tracker was retired on 2026-12-08. A weekly Monday sync and a weekly check before the Wednesday meeting ran until they were deleted.
- **Customer data:** serials and stock numbers. The comparisons included RIMSS wholegood counts and some sold-to names.
- **Status:** finished or deleted. The copies of the tracker and sheet snapshots remain on the shared computer (/workspace/inventory, /workspace/bec) and in the Drive.

### 22. Other BEC files on the shared computer
- **Bots:** various.
- **What is there:** an employee contact list and office birthday list (/workspace/contacts), a "team at a glance" PDF, the one-year review bulletin and Q&A prep for you (/workspace/bec-review-2026-12-03), a safety-bulletin PDF, the Wholegoods review decks (/workspace/bec-deck), and Names_Departments_Emails.xlsx.
- **Customer data:** employee names, emails and birthdays. The safety bulletin may include an employee injury photo **(uncertain whether it is BEC-related)**.
- **Status:** files only. Nothing is scheduled.

---

## Likely policy pressure points

1. **Bots send and read mail from your company account.** The bots read kelly@bec1.com daily (voicemails, FastField forms, briefings), forward voicemails from it, and until 2026-11-25 emailed customer invoices from it. The monthly Adobe invoice to Kara is set to go out automatically on 2026-12-15 with no review. The Gmail connector can send as you.
2. **Customer data in AI tools.** Voicemails (names and phone numbers), invoice PDFs with customers' AP emails and amounts, the Sold Sheet and on-order customer names, and credit-app emails all passed through or sit with the bots. Copies are saved on the shared computer and in the OneDrive invoice folders.
3. **Bot sign-ins to Kubota and BEC systems, and stored credentials.** KubotaLink and Kubota Brandfolder logins are saved in your Grok Bot vault. The bots drive KubotaLink and RIMSS through a browser or screen. Two BEC emails hold plaintext passwords (the "Inventory Tracker" email to Seaver on 2026-11-13 and the KubotaLink user ID email on 2026-02-02). A third, "Adobe Info" from you to Kara on 2026-12-04, appears to include a login too **(I did not copy it)**. Kubota's dealer agreements may restrict who can use its systems.
4. **A bot-controlled company PC.** The bots can run commands and read and write files on SalesAdmin. A scheduled task there drove RIMSS on screen until it was deleted today. Its script and invoice files are still there.
5. **Employee likeness and AI.** About 19 staff ad videos were made from employee photos with AI tools, "Meet the Team" posts went out on BEC's public channels, and a company HR meeting video went through AI tools. The consent form you asked for exists, but I could not confirm it was used. Social posts go to the BEC Facebook page and TikTok with no approval step.
6. **Disclosure.** SOPs and other company documents were written with bot help and, at your instruction, never mention it. Google Gemini "Take notes for me" was also found on kelly@bec1.com **(end date and whether still on are unknown)**.

## What I could not verify
- Which Gmail account sends the monthly Adobe invoice, and exactly what the other bots' routines do beyond their duties lists.
- Whether Henry's Thursday routine and Odin's briefings are still running as described.
- Whether the staff ads or the consent form were ever used with employees.
- Whether FastField PDFs contain customer personal data.
- Whether the OneDrive "Grok Bot" folder still exists.
- I did not see Buffer's or Facebook's own account settings, only what the bots said about them.
