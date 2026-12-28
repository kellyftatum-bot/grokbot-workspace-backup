# Handoff: Workspace Assistant -> Penny (Bonneville Invoices)
Date: 2026-11-30. Kelly is retiring Workspace Assistant; Penny picks up all of its BEC work.

## Scope and Kelly's rules
- Kelly Ferguson is Sales Admin at Bonneville Equipment (BEC), a Kubota dealer, covering the Sandy, Springville and St. George stores. Her BEC email is kelly@bec1.com.
- This work is BEC/Kubota only. No personal matters.
- Write dates as YYYY-MM-DD.
- Message Kelly only when something is done, when there's an issue, or when it's necessary. No step-by-step updates.
- Always ask Kelly before sending, inviting, sharing or deleting anything.
- Kelly's work documents must never mention bots, AI or automation, and must never imply she doesn't do the work herself. Write procedures as tasks she does.
- Kelly does NOT handle company or vendor invoices to Accounting, AP, the ap@bec1.com rule, "copy Kara on vendor invoices," or #114440. She removed all of these from her SOPs on 2026-11-24.
- Two BEC emails contain plaintext passwords: "Inventory Tracker" to Seaver on 2026-11-13, and the KubotaLink user ID email from 2026-02-02. Never copy those passwords into any document.

## Connectors used
- BEC Gmail: "work" Gmail connector (user-Gmail--work = kelly@bec1.com).
- BEC Drive: "work" Google Drive connector (user-Google-drive--work).
- The Google Docs connector is on Kelly's PERSONAL account, so it can't edit BEC Docs. To revise a BEC Doc, edit the Markdown source and upload it again through the work Drive connector as a new Google Doc, then rename the old one "SUPERSEDED ...".
- New BEC Docs are viewable by everyone at bec1.com by default. Drive won't trash domain-shared files, so Kelly trashes old versions herself.

## 1) Recurring routine to recreate: "FastField to Drive"
- Schedule: hourly on weekdays, 7 AM to 6 PM America/Denver (cron 0 7-18 * * 1-5), flexible timing within plus or minus 15 minutes. Runs only in this chat; it reports only on problems.
- Saved prompt (verbatim):

Keep Kelly's FastField form PDFs filed. Work in her BEC Gmail (kelly@bec1.com, the "work" Gmail connector) and her BEC Google Drive (the "work" Google Drive connector).

Each run:
1. Find FastField emails still in the inbox: mail from noreply@fastfieldforms.com that is in INBOX (Gmail query like `from:noreply@fastfieldforms.com in:inbox has:attachment`). Page through all results.
2. For each message, download every attachment and upload it to the Drive folder "FastField" (folder id 1Rv8mQYbNbKUAunW-Dtn_XyNjqr3DluuV, https://drive.google.com/drive/folders/1Rv8mQYbNbKUAunW-Dtn_XyNjqr3DluuV). Before uploading, check that folder for a file with the same name: if one exists with the same size, skip it as already filed; if one exists with a different size, upload with the email date (YYYY-MM-DD) added before the extension so nothing is overwritten. Never delete, overwrite, rename, or share anything in Drive.
3. Only after every attachment from that message is confirmed in the folder, make sure the message has the Gmail label "FastField" (label id Label_1566026761478409666) and remove the INBOX label, so the email lives under the FastField label instead of the inbox. Never trash, delete, or mark mail as spam. If any attachment from a message fails to upload, leave that message in the inbox so the next run retries it.
4. Use working files under /workspace/fastfield-auto/ and clean up downloaded PDFs after upload.

Report to Kelly in this Grok Bot chat only when something needs her attention: an upload that failed twice in a row, a connector that needs reconnecting, or anything unexpected. When the run just filed forms normally or found nothing new, send nothing.

- History: the backfill copied every past FastField attachment (3,335 PDFs plus one PPTX) into the FastField folder before 2026-11-19. The routine was created 2026-11-19 and its last run, at 2026-11-30 15:10 MT, succeeded. Kelly never answered whether to add Saturdays.
- Cutover: once Penny's routine is live, tell Workspace Assistant (id 1c46ca3d-6b0c-45cf-b4a3-3c0a5dfdd02f) so it pauses its own copy and the two don't run at the same time.

## 2) BEC documents (all in the My Drive root of kelly@bec1.com)
- SOPs, current version: "BEC Sales Admin SOPs - Kelly Ferguson (v4 2026-11-24)", https://docs.google.com/document/d/1n99IGe5K9_eyI-aOUqUAtn__FQko2MonqbHk-EAbEiw/edit
  - SOPs 1-10: Invoices, FastField, Sales and Quotes, Social, Leads, Inventory, Voicemail, SWAG, Sales Rep Support (9 reps), and Travel Booking.
  - The weekly Wednesday 8:30 AM inventory meeting, where SWAG orders are also discussed, appears in SOPs 6 and 8.
  - Kelly's software: FastField, Kubota dealer portal, RIMSS, Wholegoods Tracker, KUBOTA Product Locator.
  - About 110 inline [CONFIRM: ...] notes are still open for Kelly to answer or remove.
  - Source: /workspace/sop/doc/sop.md (v4). Backups: sop_v1.md, sop_v2.md, sop_v3.md. Research: /workspace/sop/research.md and /workspace/sop/bot-replies.md.
  - Old versions renamed SUPERSEDED: v1 1b7VHVjtuP6v8DQP2bcqcdS_-aVM_TJQ4N7psWA6G9_A, v2 1iSjhCJTag7PzFdmb2pEzpTebVk3TlK8jY5yPce8OAO0, v3 1jC5nREb6dqFzx8nczBaH6GKWcMVU_IY_xCHCx-FmTw8, and a broken copy 1elEd_kvIiI0YLdKhe6SW6DrK-mDj105ACVbgSC8T1fg. Kelly can trash these.
- Sales rep checklist: "BEC Sales Rep Checklist - Application Submission", https://docs.google.com/document/d/1GaHfsSzEIjLmz4PRnLP6f1NOnrJyoXOqlX30djma8Yo/edit
  - Built from Kelly's own text. Reps send one email with all documents and also enter the application in RIMSS (she typed "RIMMSS").
  - Subject line format: "Applicant Name – Application Submission – MM/DD/YYYY". This is the format she specified for reps.
  - Source: /workspace/checklist/sales-rep-checklist.md.
  - OPEN: Step 4 has the placeholder {application submission email}. Kelly hasn't said which address reps send applications to.
- Travel request form (per trip): "BEC Travel Request Form - Flights and Hotels", https://docs.google.com/document/d/1p6xnShH-dutXsQTqi9Vut5EM-7-FzQPWGTqLX1h0bsY/edit
  - Source: /workspace/sop/doc/travel-request-form.md.
  - A draft is renamed "SUPERSEDED - BEC Travel Request Form (draft, do not use)" for Kelly to trash.
- Traveler profile (kept on file, filled out once per rep): "BEC Traveler Profile - Keep on File", https://docs.google.com/document/d/1EplwTFJiIm01K608FeUXhlm8hJCIkC0MnT-jHhrEIkI/edit
  - Source: /workspace/sop/doc/traveler-profile.md.
  - Offered and unanswered: trimming the per-trip form down to just trip details now that the profile exists.

## 3) Open items waiting on Kelly
1. The application submission email address for the checklist's Step 4.
2. Whether to answer the SOP [CONFIRM] notes for a v5 or remove them.
3. Whether to trim the per-trip travel form.
4. Optional: trash the SUPERSEDED Docs.
5. Earlier unanswered offers: Saturday runs for the FastField routine, and a calendar reminder for the Wednesday 8:30 AM inventory meeting. Don't push either one.
