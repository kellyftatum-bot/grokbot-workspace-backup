# Stuff by Steph (formerly "Stephanie's Shirts") — brand notes

Shop handle: ShopStephaniesShirts · Etsy, print-on-demand tees via Printify
Tagline: "Shirts with personality, printed just for you."
Feel: classic, minimalist, comfortable, warm and cozy, year-round (not seasonal). Lots of whitespace, restrained warm palettes.
Separate from Bonneville, DefenseStack and PatchWork looks.

## Rebuilding with a different name
Edit `NAME` (and `TAGLINE`) at the top of `make_brand.py`, then run `python3 make_brand.py`.
- Wordmarks split the name: all words but the last on the first line, and the last word in spaced caps below (A, C).
- The B monogram uses the first letters of the first two words (e.g. "SS", or "CC" for "Cozy Cotton Co.").
- Icons (dir-X-icon.png) contain no name and don't change.
Tested with a dummy name ("Cozy Cotton Co.").

## Etsy image specs (checked Oct 17, 2026)
| Asset | Spec | Source |
|---|---|---|
| Shop icon / logo | Recommended 500 x 500 px; .jpg/.png/.gif, under 10 MB, at least 500 x 500 | help.etsy.com/hc/en-us/articles/115015663347 (Requirements and Best Practices for Images); help.etsy.com/hc/en-us/articles/115015628487 (About section) |
| Big shop banner | Minimum 1200 x 300 px, recommended 1600 x 400 px | help.etsy.com/hc/en-us/articles/115015663347 |
| Mini shop banner | Minimum 1200 x 160 px, recommended 1600 x 213 px | help.etsy.com/hc/en-us/articles/115015663347 |
| Profile photo | Recommended 400 x 400 px | same |
| Order receipt banner | Minimum 760 x 100 px | same |

Notes:
- **Etsy does not support transparent PNGs:** transparent areas show as black. The logos and icons are on solid backgrounds; the transparent wordmarks are for other uses (Printify mockups, packaging, social), not for Etsy upload.
- **Small display:** per Etsy's Shop Home guide (etsy.com/seller-handbook/article/358680450619) and the Customize Appearance help page (115015663247), the icon shows much smaller in search, receipts and the app. Avoid long words; keep graphics simple.
- **Spec conflict:** the Seller Handbook article quotes 3360 x 840 px for best-quality big banners. The Help Center says 1600 x 400 px recommended. Use the Help Center figure, or design at 3360 x 840 (same 4:1 ratio) and downscale.
- **Uploading:** the 1000 x 1000 masters are circle-safe; downscale to 500 x 500 or upload at 1000.

## Directions
### A · Classic serif wordmark
Fraunces (soft, weight about 440) for the name, Jost in spaced caps for the last word. Icon: a line coat-hanger with a small terracotta heart.
Palette:
- cream #F7F1E8
- oatmeal #E9DFD0
- warm brown #6B4A36
- terracotta #B8735A
- sage #9AA58F
- ink #3B2A20

### B · Stitched monogram badge
DM Serif Display monogram, Jost caps name, dashed hand-stitch ring with subtle thread texture. Icon: stitched tee outline inside the stitched ring.
Palette:
- linen #F4EEE4
- sand #DCCDB8
- espresso #4A3428
- clay #A86A52
- thread cream #FBF7F0
- muted sage #8F9A84

### C · Soft script + light sans
Dancing Script (weight 500) for the name, Nunito Sans Light in spaced caps. Icon: line tee with a dusty-rose heart.
Palette:
- warm white #FAF6F0
- oat #EADFCF
- cocoa #5A4032
- dusty rose #C4917F
- sage #A3AE96
- taupe #8C7B6E

## Fonts & licenses (all free for commercial use)
All are Google Fonts under the SIL Open Font License 1.1 (OFL). They're free to use commercially in logos, products and print, and can be embedded and bundled. The only rule is that the font files themselves can't be sold on their own. Files and license texts are in `fonts/`:

| Font | File | License |
|---|---|---|
| Fraunces | Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf | OFL-fraunces.txt |
| DM Serif Display | DMSerifDisplay-Regular.ttf | OFL-dmserifdisplay.txt |
| Jost | Jost-VariableFont_wght.ttf | OFL-jost.txt |
| Dancing Script | DancingScript-VariableFont_wght.ttf | OFL-dancingscript.txt |
| Nunito Sans | NunitoSans-VariableFont_YTLC,opsz,wdth,wght.ttf | OFL-nunitosans.txt |

All artwork is drawn in code (Pillow): no AI-generated imagery or text, no trademarked characters.

## Next
Banners (big 1600x400 / mini 1600x213) once a direction is picked.

---
## DECISION (Oct 17, 2026): Direction C picked — final Etsy set
Script: `final/make_final.py`. Set `NAME` / `TAGLINE` at the top and run `python3 final/make_final.py`.
It reuses the fonts, palette and drawing helpers from `make_brand.py`.
- Name split: the script line is everything but the last word ("Stephanie's"); the spaced-caps line is the last word ("SHIRTS").
- The packaging mark uses the script line only.

All Etsy files use solid backgrounds (no transparency, since Etsy shows transparent areas as black). Only `brand-mark-print.png` is transparent, and it's for Printify only.

| File | Size | Use |
|---|---|---|
| final/shop-icon.png | 500x500 | **Recommended Etsy shop icon**: icon only, reads at 40–100 px |
| final/shop-icon-1000.png | 1000x1000 | Same, hi-res |
| final/shop-icon-name.png / -1000.png | 500 / 1000 | Alternate icon with name; the name gets too small under about 100 px |
| final/banner-big.png | 3360x840 | Big shop banner (Seller Handbook best quality; 4:1) |
| final/banner-big-1600.png | 1600x400 | Big banner at the Help Center recommended size |
| final/banner-mini.png | 1600x213 | Mini banner (recommended) |
| final/banner-mini-1200.png | 1200x160 | Mini banner (minimum) |
| final/brand-mark.png | 1200x1200 | Tee + heart + short name on warm white, for inserts and stickers |
| final/brand-mark-print.png | 2000 px wide, transparent | Printify / print file (cocoa + dusty rose; for light shirts) |
| final/palette.png | 1600x700 | Swatch card |
| final/etsy-preview-board.png | — | Desktop and approximate mobile shop mockups, small-size icon checks |

Banner layout: icon + name + tagline are grouped in the center third. The big banner keeps everything within about the central 1700 px of 3360, so mobile side-crops don't cut it.

Print note: the cocoa line mark suits light or cream shirts. For dark shirts, make a light version (warm white #FAF6F0 + dusty rose) from the same script.


---
## FINAL NAME (Oct 19, 2026): "Stuff by Steph"
- `final/make_final.py` now has `NAME="Stuff by Steph"`. The tagline is unchanged: "Shirts with personality, printed just for you."
- Previous Stephanie's Shirts outputs are archived in `final/old-stephanies-shirts/` (all PNGs + `make_final-stephanies.py`).
- New `SPLIT` variable:
  - `False` (current): the whole name is set in the script font, Dancing Script, on one line. "Stuff by" + caps "STEPH" read awkwardly, so there's no spaced-caps second line now.
  - `True`: the old two-line layout (all words but the last in script, the last word in spaced caps).
- Layout change: on the big banner, the tagline sits lower so it clears the script descenders. On the mini banner, the script line is centered vertically.
- The brand mark and print mark use the full name "Stuff by Steph" under the tee.
- New `HANDLE` variable, used only for the mockup text. It's still "ShopStephaniesShirts"; set it once the new Etsy handle is known.
- Checked: nothing collides, everything is centered, and shop-icon-name survives a circle crop. The icon-only shop icon is still the recommended Etsy icon.
