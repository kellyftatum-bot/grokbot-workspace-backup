# AT&T billing dispute — OCR-assisted recording briefing
Prepared November 6, 2026 (MST)

## Scope and provenance
This briefing describes text recovered by local OCR from 43 still frames of the 86.4-second screen recording. It is not a full verbatim transcript, audio transcript, legal opinion, or independent validation of AT&T account records. Screen chat times are interface labels (“Today”), not independently verified timestamps; the surrounding conversation places this matter on November 6, 2026, America/Denver (MST). Video offsets are approximate, about ±1 second.

Original preserved unchanged: `att-chat-recording.mp4` (91,997,723 bytes).
SHA-256: `0437854f0690ed0203e427a70e821de96cfa1f19eb1abff10c631f562b411002`.
Preservation/derivative manifest: `att-chat-DERIVATIVES-preservation-manifest.json`.

## Findings supported by recording OCR
- **Disputed amount:** Customer messages repeatedly identify **$447.79** (approximately 19–21, 35–41 and 63 seconds). There is no reliable OCR support here for $449.79 or a $35 credit.
- **Bill still includes advance/device charges:** At approximately 33 seconds, the live agent says the bill in the system includes charges for phones and “month in advance for the plans.” The agent says AT&T **may** credit the account after timely returns are processed, not that a zero balance is guaranteed. At approximately 37 seconds the agent says phone charges are not adjusted yet; at 39 seconds the agent cannot promise a full waiver.
- **Supervisor:** The live agent introduces himself as Diego, chat supervisor, at approximately 43–45 seconds. Later messages retain the generic “AT&T Live Agent” label. At approximately 45–47 and 59–69 seconds the agent repeatedly asserts the balance is valid. At 67 seconds the agent says no further adjustments or escalation are available and offers a payment arrangement. Those are statements in the chat, not legal determinations or independently audited calculations.
- **Evidence submission:** At approximately 53 seconds the customer asks to email video/screenshots; the live agent answers, **“No, sorry, we are not able to open any links or images.”** At 51–55 seconds the agent says the asserted earlier promise cannot be found. This documents a limitation in this support channel, not proof that all AT&T channels refuse evidence.
- **Case-number refusal:** At approximately 77 seconds, the agent says, **“I cant create a case right now as the charges are valid, however if the fraud department confirms there was misinformation they can proceed with the case.”** No issued dispute number was identified in the sampled text.
- **Fraud referral:** The referral is visible at approximately 69 and 75 seconds. OCR renders the telephone number as asterisks; its digits are **not verified from this recording OCR**.
- **Transcript instructions:** At approximately 73 seconds the agent says a transcript can be downloaded after closing with X or through the gear icon. This does not establish that it was actually downloaded or emailed.
- **Bank authorization:** At approximately 79 seconds, the customer revokes authorization for bank debits, including AutoPay, one-time payments and disputed/device charges. At approximately 81–85 seconds the live agent responds, **“Kelly, you dont have any autopay methods on the account so the money wont be taken out of your account.”** This supports that the agent asserted no AutoPay payment method was on file. It is **not** an explicit acknowledgment that revocation was recorded, scheduled withdrawals canceled, or a bank-side block established. No account/bank backend was accessed.
- **Closing:** Customer says goodbye, the agent ends the chat, and the system says Danna Valentina has left. An Andi automated message follows. A separate 57-second message about inability to access old transcripts is labeled **Andi**, not Diego.

## Earlier conversation: separate, not independent recording proof
The prior conversation supplies the phone number **877.844.5584**, the account suffix **9297**, November 1 billing/November 4 cancellation dates, a bill-itemization analysis, and the asserted earlier zero-payment promise. The recording OCR independently shows customer assertions about those billing/cancellation dates and quotes of the promise, but **does not show the original prior agent's conversation proving that promise**. Repetition by the customer is not verification of the underlying assurance. The phone digits and account suffix should not be silently inserted into the OCR transcript where the recovered text has asterisks.

The customer invokes Utah consumer/home-solicitation rules and FCC billing requirements in the recording; OCR garbles some statutory digits and links. Exact citations are not reconstructed from earlier drafts. Their applicability and whether any charges must legally be waived remain unestablished by the recording.

## Remaining gaps and useful next records
1. Obtain the original earlier zero-payment chat/screenshots, with context and date, separately from this recording of the later dispute.
2. Obtain AT&T's downloaded native chat transcript and an actual adjusted final statement showing dates, individual charges, return credits, and device balances. No actual numerical cancellation reconciliation was identified in these sampled messages.
3. Preserve device-specific return receipts; the recording contains a plan to return phones, not proof of completed returns or a guaranteed deadline.
4. Obtain confirmation of payment settings and any scheduled debits directly from AT&T and the bank. No late-fee/collections hold or bank-level payment block is established here.
5. Resolve uncertain digits/citations against the original stills or native transcript. Two-second sampling can miss briefly visible content; no audio was transcribed.

## Deliverables and audit trail
- `att-chat-transcript.txt`: deduplicated selected excerpts/summaries, explicit uncertainties, followed by an uncorrected per-frame chat-column OCR appendix retaining scrolling overlap.
- `ocr-raw.json`: original OCR text, confidence values and bounding boxes relative to right-half crop (original x offset +960).
- `ocr-raw.txt`: raw OCR including surrounding webpage text.
- `ocr-frames/frame-001.png` through `frame-043.png`: full-resolution source stills, sampled at approximately 1, 3, …, 85 seconds.
- `run_ocr.py`: extraction/OCR processing script (frame extraction performed separately with FFmpeg fps=1/2).

No watchVideo reconstruction was used as verbatim evidence. No messages, complaints, or bank instructions were sent; no legal conclusion or actual account change is claimed.
