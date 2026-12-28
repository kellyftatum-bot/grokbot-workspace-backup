# DefenseStack single-stat template

Reusable house-style card for one verified statistic. Use this for the post-campaign cadence (Tue + Thu). Charcoal background, red number, Inter, DefenseStack wordmark, source line, date-checked line, and a county-prices footer.

Script: `make_stat.py`

Formats: `1080x1350` (4:5), `1080x1080` (square), `1200x627` (landscape).

## Rules
- Never invent a figure, date, or legal claim. Pass only facts from a source you have checked.
- `--source` and `--checked` are required and are printed on every card.
- Recheck the live source before you render a post, and put that check time (MT) in `--checked`.

## Usage

One format:

```bash
python3 make_stat.py \
  --stat 36 \
  --label "PUBLIC CONTRACT ENTRIES" \
  --sub "33 of 36 verified against the county's own agenda, minutes or board document." \
  --source "defensestackhq.com/county-prices, from county agendas, minutes and board documents" \
  --checked "Nov 13, 2026, 9:06 AM MT" \
  --format 1080x1350 \
  --out sample-stat-1080x1350.png
```

All three formats (writes `stat-1080x1350.png`, `stat-1080x1080.png`, `stat-1200x627.png` in this folder):

```bash
python3 make_stat.py \
  --stat 36 \
  --label "PUBLIC CONTRACT ENTRIES" \
  --source "defensestackhq.com/county-prices, from county agendas, minutes and board documents" \
  --checked "Nov 13, 2026, 9:06 AM MT" \
  --format all
```

Optional flags: `--sub` (supporting line), `--url` (footer, default `DEFENSESTACKHQ.COM/COUNTY-PRICES`), `--badge` (header badge, default `FROM PUBLIC RECORDS`), `--out` (single format only).

## Sample render

`python3 make_stat.py --sample` renders a live-tracker sample in all three formats:

- Stat: **36** public contract entries
- Sub: 33 of 36 verified against the county's own agenda, minutes or board document
- Source: defensestackhq.com/county-prices, from county agendas, minutes and board documents
- Checked: Nov 13, 2026, 9:06 AM MT, on https://www.defensestackhq.com/county-prices/ (apex redirects to www). The intro still reads "33 of 36 entries, covering 17 tools in 4 categories"; the table has 36 data rows, 33 marked "Verified (primary record)" and 3 "Not primary-verified". Page header "Data as of Oct 30, 2026".

Files: `sample-stat-1080x1350.png`, `sample-stat-1080x1080.png`, `sample-stat-1200x627.png`, plus `phone_*` proofs.
