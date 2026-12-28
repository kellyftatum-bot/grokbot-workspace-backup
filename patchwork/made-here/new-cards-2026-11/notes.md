# PatchWork new cards — Nov 2026 (draft for Jared)

Due: SBS thank-you Mon Nov 23, 2026; Cyber Monday Tue Nov 24; winter series kit Mon Nov 30. Nothing posted or spent. Official logo used unaltered. URL is patchworkhelp.com (bare domain, no www). No "local" on the images, no prices, results, testimonials, Amex Shop Small artwork, or Nike-derived assets. Lime is used only as fills/pills/shapes with dark or ink text, never as text on paper.

Rebuild: `python3 make.py`

## 1. SBS thank-you — due Mon Nov 23
Files: `sbs-thankyou-{9x16,4x5,1x1}.png` (1080×1920, 1080×1350, 1080×1080)

Paper #f6f1e8, lime corner circles, official logo centered, lime-soft "SMALL BUSINESS SATURDAY" pill (lime-deep text), purple headline "Thank you for shopping small.", muted subline "Made here, every day.", purple `patchworkhelp.com` pill. No calendar dates (no "Sat Nov 28." or similar). The SBS event name is the only date-related wording, matching the existing Made Here SBS end-card pattern. Top-left 400×200 is clear paper.

## 2. Cyber Monday — due Tue Nov 24
Files: `cyber-monday-{9x16,4x5,1x1}.png`

Headline "Your shop is open / online too." (last line purple, same hierarchy as recent PatchWork posts). Lime pill with ink text: "ON A PHONE, IT'S YOUR FRONT DOOR". Centered phone frame showing a clearly fictional mobile site: lime-soft "EXAMPLE" badge, text wordmark "Example Plumbing" (no mark or real logo), a geometric faucet graphic labeled "EXAMPLE SITE", three service rows with no prices, and a "Call" button. URL pill at the bottom. No discount, deal, or Cyber Monday sale language.

## 3. Winter series kit "Ready for the cold" — due Mon Nov 30
Files: `winter-ready-9x16.png` (cover), `winter-ready-4x5.png` (static template). Both currently filled with the title slot text "Ready for the cold · Pt 1". Change the title in `make.py` (`title = "Ready for the cold · Pt 1"`) to reuse the template for later parts.

Paper has a light frost grain and soft snow speckles; official logo top-left; rounded photo card; purple title; URL pill.

### Photo credit
- File: `photos/pexels-6419128-karakaya.jpg`
- Source: https://www.pexels.com/photo/plumber-installs-pipe-fittings-6419128/
- Title: Plumber Installs Pipe Fittings
- Photographer: Anıl Karakaya
- License: Pexels License (free for commercial use; attribution not required, logged here anyway)
- Why this frame: hands and objects only — a plumber's hands installing steel pipe fittings on insulated lines. No face, no storefront, no brand names. A few stamped size/rating marks (e.g. T-150) are on the fittings; they are not a consumer logo and are not readable at phone size after the paper grade. Crop centering 0.45, 0.52 toward the hands.
- Retired: `photos/retired/pexels-6674388-dziekonski.jpg` (Michal Dziekonski, car-window snow clearing) was swapped out because it was not a trade.


## Phone-check
Every asset is also in `phone-check/` at 360px wide. `contact-sheet.png` is the review sheet.

## Judgment calls for Jared
1. **Winter photo (updated):** swapped to a hands-only plumbing/pipe-fitting still (Anıl Karakaya, Pexels 6419128). Indoor trade work on insulated lines, not a frosty outdoor pipe or a shovel. Say if you want a more explicitly wintry jobsite instead.
2. **SBS headline color:** the brief said "purple headline," so the full line is purple (not ink then purple on the last line).
3. **SBS event pill:** I included "SMALL BUSINESS SATURDAY" as the only date-related wording and left off "Sat Nov 28." so the card can run on or after the day.
4. **Cyber Monday:** no mention of "Cyber Monday" or deals on the image itself, only the shop-is-open-online message. Say if you want a small "CYBER MONDAY" lime-soft tag, similar to the SBS pill.
5. The Made Here OG line was changed from "for local shops." to "for small shops." (re-exported). New cards still avoid "local."
