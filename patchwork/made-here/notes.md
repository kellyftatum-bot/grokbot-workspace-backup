# PatchWork "Made Here" kit — DRAFT for Jared's review (Oct 23, 2026). Nothing posted, sent or spent.
Brief: /workspace/marketing/audits/patchwork-2026-10-23.md. Brand: /workspace/patchwork/brand.md. Pillow only; regenerate with `python3 make.py [ep] "[title]" [photo]`.

## Files
- cover-ep1-9x16.png (1080x1920), cover-ep1-4x5.png (1080x1350), cover-ep1-1x1.png (1080x1080): paper #f6f1e8, official logo unaltered top-left, lime-soft "EP 1 OF 5" pill (lime-deep text), warm-graded hands-only photo card (24px radius), "Made Here" + "Ep 1 · The bread" in Bricolage Grotesque, "Hands at work, here in the valley." in Outfit, purple patchworkhelp.com pill. 9:16 keeps the pill ~230px above the bottom for TikTok/Reels UI.
- endcard-seen-{9x16,4x5}.png: logo, "Your work deserves / to be seen." (last line purple), "Made Here · a PatchWork series", URL pill, lime corner circles.
- endcard-sbs-{9x16,4x5}.png: same layout, "SMALL BUSINESS SATURDAY" lime-soft pill, "Shop small. / Be seen. / Sat Nov 28."
- og-1200x630.png: official banner background (cover-scaled LANCZOS, center-crop), logo, "Simple, phone-friendly websites / for small shops.", "Here in the valley. See a preview first.", URL pill. For Gerard to install as og.jpg (export to JPG if needed).
- contact-sheet.png; phone-check/ = every asset at 360px wide (phone size). All text readable at that size; smallest is the 1:1 subline.

## Photo (hands/objects only)
- Ep 1 sample: https://www.pexels.com/photo/close-up-of-hand-on-bread-15577266/ — G N — Pexels License (free commercial, no attribution). Already approved in emotional v1.
- Eps 2–5 (pipe, planing, sod, clippers) need hands-only Pexels photos or frames from Blake's cleared clips; swap via the PHOTO argument and log URL/license here.

## Rule checks
No prices, names, results, testimonials, booking promises, storefronts or city names ("here in the valley" only; ads stay city-free). No lime text on paper. Nothing Nike-derived. "See a preview first" is a real site offer (verified Oct 19).
Open question for Jared: the audit lets organic captions use SLC/West Jordan and suggests cities in the site title; I kept the OG image city-free per the Oct 19 rule — say if you want cities on it.

## Update Oct 23 (after Jared's approval) — eps 2–5 + OG cities
Clips found in /workspace/patchwork/ads/clips/ (license log: /workspace/patchwork/ads/emotional-storyboards.md "Stock footage log"). Frames pulled with `ffmpeg -vf fps=1` into frames/, sharpness ranked by edge variance, then eyeballed.
| Ep | Cover files | Source | License | Notes |
|---|---|---|---|---|
| 2 The pipe | cover-ep2-{9x16,4x5,1x1}.png | Frame 3s of plumbing_7584762.mp4 — https://www.pexels.com/video/a-person-doing-plumbing-7584762/ | Pexels License | Cleared clip (forearm/hand only, unbranded valves). Sharpest-scored frame (20s) had a motion-blurred hand, so used 3s. Crop centering 0.75. |
| 3 The plane | cover-ep3-*.png | Frame 7s of planing_5967506.mp4 — https://www.pexels.com/video/a-person-making-use-of-a-bench-plane-5967506/ | Pexels License | Cleared clip; sharpest frame; torso/arms only. Crop 0.6. |
| 4 The sod | cover-ep4-*.png | No sod clip exists (log says PLACEHOLDER). Pexels photo 5231236 "Crop worker laying grass roll" by Anna Shvets — https://www.pexels.com/photo/crop-worker-laying-grass-roll-5231236/ (photos/pexels-5231236-sod.jpg) | Pexels License (free commercial, no attribution) | Hands/knees only, no face, no logos. |
| 5 The clippers | cover-ep5-*.png | Clippers clip 7424087 was CUT (face fills frame). Pexels photo 7697217 "A Person Holding Clippers" by RDNE Stock project — https://www.pexels.com/photo/a-person-holding-clippers-7697217/ (photos/pexels-7697217-clippers.jpg) | Pexels License | Hands + clipper only, no face; any clipper branding is unreadable after the grade at phone size. |
Run: `python3 make.py <ep> "<title>" <photo> <centerX> covers` (covers only), then `python3 make.py` for end cards/OG/contact sheet/phone checks.
OG: subline now "Salt Lake City & West Jordan. See a preview first." (per Jared's Oct 23 revision for the site). PNG only. Text card widened so the headline sits on a light panel.
Note: build.py, reel.py, covers/, endcards/, overlays/ and made-here-ep*.mp4 in this folder were made by another agent (likely Blake's reel cut); I didn't touch them.

## Update Oct 23, 9:15 AM MT — Ep4/Ep5 retitled (Jared + Ryan)
- Ep 4 "The faucet": cover-ep4-{9x16,4x5,1x1}.png from made-here-ep4.mp4 at **t=1.0s** (dripping faucet, object only, no people). Cropped y 440–1000 to remove the burned-in "Dramatization." / "Made Here · Ep 4" labels and caption. Tried the repair frame (t=4.5s, hand on valve) first, but it went muddy under the paper grade at phone size. Source: Pexels 32711364 (water_32711364), Pexels License.
- Ep 5 "Shop small": cover-ep5-*.png from made-here-ep5.mp4 at **t=2.0s** (hands folding dough; apron torso, no face, blank apron patch). Cropped y 420–1300 to remove overlays. **Tattoos:** the planing shots in Ep 5 (about 3.0–5.0s) show forearm tattoos, so I didn't use them. The dough frame has bare forearms with no tattoos (checked at full res). Source: Pexels 7964583 (dough), Pexels License.
- Extracted frames: frames/pick/ (ep4_t1.0.png, ep5_t2.0.png + *_clean crops); 0.5s contact sheets in frames/ep4/sheet.jpg and frames/ep5/sheet.jpg.
- Retired: retired/ now holds the old cover-ep4 (sod) and cover-ep5 (clippers) files in all 3 sizes, plus photos pexels-5231236-sod.jpg, pexels-7697217-clippers.jpg and pexels-6068310-clippers-bw.jpg (unused). The sod/clippers rows above are historical.
- End cards: the "SMALL BUSINESS SATURDAY" pill now sits centered under the logo, with the headline pushed down. Top-left 400x200 on endcard-sbs-9x16/4x5 is verified empty paper (pixel check), clear for Ryan's "Dramatization." label.

## Update Nov 20, 2026 — URL swap (patchworkhelp.com)
Replaced `patchwork.grok.me` with `patchworkhelp.com` (bare domain, no www) in `build.py`, `reel.py`, `make.py`, `captions.md`, and this file. Re-exported leftover Made Here assets that still had the old domain burned in.

Cover rebuild commands (layout identical; only the URL pill changed):
- `python3 make.py 1 "The bread" /workspace/marketing/emotional-v1/patchwork/photos/pexels-15577266-gn.jpg 0.5 covers`
- `python3 make.py 2 "The pipe" frames/plumbing_7584762_03.jpg 0.75 covers`
- `python3 make.py 3 "The plane" frames/planing_5967506_07.jpg 0.6 covers`
- `python3 make.py 4 "The faucet" frames/pick/ep4_t1.0_clean.png 0.2 covers`
- `python3 make.py 5 "Shop small" frames/pick/ep5_t2.0_clean.png 0.5` (also refreshes end cards, OG, contact sheet, phone-check)

Videos: first 11.5s of made-here-ep3/4/5.mp4 kept (mild re-encode), last 3.5s replaced with the new `endcard-seen-9x16.png` plus the existing `Dramatization.` label overlay and 0.4s fade-in. Ep1/2 videos were already posted and were not re-exported; their still end cards (`endcards/ep1_end.png`, `ep2_end.png`) were updated for the library.

Reel: `reel.py` now uses `reel-src-post-4x5.png` (a reel-only rebuild of the Oct 23 4x5 post with the new URL). The already-posted file at `/workspace/patchwork/posts/2026-10-23/post-4x5.png` was left unchanged. Timing matched to the previous reel: 0.5s fade-in, first overlay at 0.8s, "Then decide." at 4s, URL pill at 7s, 12s, zoom `1+0.08*on/360`.

Phone-check at 360px wide is in `phone-check/`. Pre-swap originals are in `backup-grokme-2026-11-20/`.

## Update Nov 20, 2026 — OG copy
Changed the OG headline second line from "for local shops." to "for small shops." in `make.py` and re-exported `og-1200x630.png`, plus the OG tile on `contact-sheet.png` and `phone-check/og-1200x630.png`. Covers and end cards do not carry that line (they use "here in the valley" / series close). No other Made Here still had "for local shops."
