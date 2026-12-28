# Launch batch artwork (built Oct 17, 2026)
Each folder has `<slug>_dark-ink_4500x5400.png` (for Natural/cream), `<slug>_light-ink_4500x5400.png` (for Black / Dark Grey Heather), and `<slug>_mockup.png`. All print files are transparent RGBA, 4500x5400, 300 DPI, artwork top-aligned 200 px from the top edge.
Sources: ../src (lib.py, designs.py, build.py, sheet.py). To rebuild: `cd ../src && python3 build.py && python3 sheet.py`.
Fonts (../fonts; all SIL Open Font License 1.1, commercial use OK, OFL.txt files included): Shrikhand, Archivo Black, Pacifico, Caveat, Bowlby One.
Palette: espresso #2A1F1A, red #B3362B, pine #2E5E3E, mustard #C98F2A. Light versions: cream #F4EBD8, #E25B4C, #7DB585, #EDB94F.
USPTO raw results: ../tm_results.txt (from the tmsearch.uspto.gov backend, Oct 17, 2026).

## v2 (Oct 17, 2026)
- wiener-walker (new dachshund on a leash), sourdough-hands (mason jar of bubbly starter instead of the loaf), and the new i-do-it-for-the-hos (original waving Santa) use hand-authored SVG illustrations in src/svgart.py, rendered with resvg.
- Light-ink versions get a cream sticker border around the illustration so it stands out on dark shirts.
- Build with the venv: `/workspace/.venv-art/bin/python src/build.py <slug>` and then `/workspace/.venv-art/bin/python src/sheet.py`

## Font refresh (Oct 18, 2026) — v2a / v2b
Each of the 10 launch designs has `<slug>/v2a/` and `<slug>/v2b/` with `<slug>_v2X_dark-ink_4500x5400.png` and `<slug>_v2X_light-ink_4500x5400.png` (same ink rules as before; current files untouched). Comparison: `font-refresh-sheet.png`.
Build: `/workspace/.venv-art/bin/python src/build_v2fonts.py [slug...]` then `/workspace/.venv-art/bin/python src/sheet_v2fonts.py`. Code: src/v2fonts.py.
New fonts (../fonts, all from github.com/google/fonts, license file beside each):
SIL OFL 1.1: Cherry Bomb One, Bagel Fat One, Modak, Lobster, Kaushan Script, Rye, Ewert, Titan One, Rubik Dirt, Chicle, Berkshire Swash, Yeseva One, Righteous, Bungee Shade.
Apache 2.0: Permanent Marker, Mountains of Christmas (Bold), Luckiest Guy.
Both licenses allow commercial use, including printed merchandise; no attribution is required on the product. Don't sell the font files themselves.
