# PatchWork brand colors (updated 2026-10-30)
Source: Marley's PatchWork Assistant ad set, /workspace/patchwork/ads/assistant-2026-10-30/pw_ads_lib.py (lines 17-18 tokens, bg() gradient lines 27-40).

KEY FINDING: Marley's core hexes are the SAME as the existing site/brand palette (brand.md, site --color-* tokens). What's new is a DARK mode: deep blue → violet → black gradient background, navy, a red "missed call" alert, and an Instrument Serif italic second line.

## Dark background gradient (new — ads, social, hero)
Diagonal, stops: #1E1A5C (0%) → #481C96 (45%) → #08060E (100%), plus soft glows. Phone-mockup panels: Navy #161446.

## Core palette
| Role | Token | Hex | Status |
|---|---|---|---|
| Primary (buttons, links, accent) | purple | #6C2BD9 | unchanged |
| Deep purple (emphasis) | purple-deep | #3A1574 | unchanged |
| Soft purple panels | purple-soft | #EFE6FB | unchanged |
| Accent / CTA pill fill | lime | #8EE04A | unchanged (now the main CTA) |
| Lime text on light | lime-deep | #2F7A18 | unchanged |
| Soft lime pills | lime-soft | #E9F8D8 | unchanged |
| Light text on dark / light bg | paper | #F6F1E8 | unchanged |
| Dark text, text on lime CTA | ink | #1A1224 | unchanged |
| Navy (dark panels) | navy | #161446 | NEW |
| Alert (missed call) | red | #F05460 | NEW (replaces old #D62828 alert in emotional-v1) |
| Muted label on dark | — | #BEB4E6 | NEW (rgb 190,180,230) |
| Light-mode extras | paper-2 #EFE7DB, card #FFFDF8, muted #62586C, line #E2D8CB | unchanged |

## Fonts
- Headline line 1: Bricolage Grotesque, bold.
- Headline line 2: Instrument Serif Italic (NEW).
- Body/UI: Outfit 400-600.

## Usage
- On the dark gradient: headlines paper #F6F1E8, CTA = lime #8EE04A pill with ink #1A1224 text, labels #BEB4E6.
- Never lime #8EE04A text on paper/white (≈1.6:1). Use lime-deep #2F7A18 on light.
- Paper on purple #6C2BD9 ≈ 5.9:1 OK. Purple #6C2BD9 text on the dark gradient is too low contrast; use paper or lime.
- Logo: official transparent PNG /workspace/patchwork/logo/patchwork-logo.png; white wordmark works on dark, but the purple splash can blur into the violet stop — place it over the darker blue/black area or give it a glow. Do not recolor.
- Old split-circle mark / #D62828 red / #1F1F1F charcoal (stripe/emotional-v1) are legacy.
