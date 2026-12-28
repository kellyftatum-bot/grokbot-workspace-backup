# PatchWork Assistant ads — Oct 30, 2026 (DRAFT for Jared's approval; nothing posted)
URL: https://patchworkhelp.com (bare, no www). No prices, cities, booking claims, or customer framing.
Look: PatchWork logo + purple/lime on a deep blue→violet→black gradient; bold sans + italic serif headline; phone mockups with call timers; waveform speech bubbles; pill CTAs. All UI and dialogue are illustrative examples.

## A — Hands Full (A-4x5.png, A-1x1.png)
- Headline: Hands full. / *Phone covered.*
- Primary text: Your hands are full. Your phone's covered. PatchWork Assistant answers new leads and writes down the job details while you work. Finish the job. Keep the next one.
- CTA: Add it to your website fix → patchworkhelp.com

## B — Get Your Evening Back (B-4x5.png, B-1x1.png)
- Headline: Close the laptop. / *Keep the lead.*
- Primary text: Dinner with your kids, not your voicemail. After hours, PatchWork Assistant answers and takes the details. Tonight is yours.
- CTA: Add it to your website fix → patchworkhelp.com

## C — The One That Got Away (C-4x5.png, C-1x1.png, C-9x16.mp4)
- Headline: That missed call / *was a job.*
- Primary text: Every unanswered ring is someone calling somebody else. PatchWork Assistant picks up new leads, so nobody hangs up and moves on.
- CTA: Never let one walk → patchworkhelp.com
- Video (15.5s, silent, text beats burned in): "Ring. Ring." → "Missed." → "They don't wait." → "Now someone always answers." (answered call + bubbles) → "Name. Number. What they need." (lead card) → end card: logo, "Never let one walk.", "PatchWork Assistant", patchworkhelp.com pill, "Answers new leads. Saves the job details."

## D — Built for the One-Person Shop (D-4x5.png, D-1x1.png)
- Headline: You can't be everywhere. / *Your front desk can.*
- Primary text: You're the owner, the crew, and the front desk. Hand off one of those. PatchWork Assistant answers new leads and keeps the job details organized.
- CTA: Add it to your website fix → patchworkhelp.com

Rebuild: `python3 make_statics.py` (statics + contact-sheet.png), `python3 make_video_C.py` (video). Shared drawing in pw_ads_lib.py.

## Voiced C video scripts (added 2026-10-30)

### C-9x16-talkinghead.mp4 (primary, 21.4s, 1080x1920)
Presenter: HeyGen AI-generated tradesperson (illustrative; not a real person or customer, no name, no testimonial). Voice: HeyGen "Brodie - Breezy & Genuine". Engine Avatar IV.
Script: "You're on the job. Hands full. And the phone rings. You can't pick up. Missed. And they don't wait. They just call the next number. Now, someone always answers. PatchWork Assistant answers new leads and saves the job details. Name. Number. What they need. Never let one walk. PatchWork help dot com."
Cut: presenter 0–3s → ringing phone → missed → presenter → answered phone → presenter → lead card → end card (logo, patchworkhelp.com).
Burned-in captions: "You're on the job." / "Hands full." / "They don't wait." / "They just call the next number." / "Answers new leads. Saves the job details." + existing motion-graphic headlines.

### C-9x16-vo.mp4 (backup, 18.8s)
Voice: Microsoft Edge neural TTS (edge-tts, en-US-AndrewNeural), free.
Script: "Ring. Ring. You can't pick up. Missed. They don't wait. Now, someone always answers. PatchWork Assistant answers new leads, and saves the job details. Name. Number. What they need. Never let one walk. PatchWork help dot com."

Audio (both): music bed, ring tones and pickup chime are self-synthesized in Python/numpy (make_audio_beds.py) — no samples, license-clean. Music sidechain-ducked under voice; loudnorm -14 LUFS; AAC 192k.

### C-9x16-talkinghead-v2.mp4 (21.4s) — Jared's v2 fixes
HeyGen Avatar V engine (same AI photo avatar, same voice "Brodie"), 1080p 9:16 cover. Same script as v1.
Captions built from faster-whisper (small.en) word timestamps; every spoken line captioned:
0.00–1.56 You're on the job. | 1.56–3.00 Hands full. | 3.02–4.12 And the phone rings. | 4.12–5.30 You can't pick up. | 5.38–6.30 Missed. | 6.30–7.36 And they don't wait. | 7.36–9.00 They just call the next number. | 9.04–11.10 Now, someone always answers. | 11.22–14.50 PatchWork Assistant answers new leads and saves the job details. | 14.84–16.58 Name. Number. | 16.58–17.55 What they need. | 17.8–21.4 end card: Never let one walk. / patchworkhelp.com
