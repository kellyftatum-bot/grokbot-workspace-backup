# Made Here: build notes
- Rebuild: `python3 build.py` (episodes) / `python3 reel.py` + ffmpeg cmd (reel).
- MARLEY SLOTS: drop a 1080x1920 PNG at endcards/epN_end.png and rerun build.py; it replaces the auto end card (endcards/epN_end_auto.png) for that episode (last 3.5s). Covers: put covers in covers/ (upload as the Reel/TikTok cover; not burned in).
- Dramatization label is overlaid on top of everything, incl. Marley's end cards, for the full 15s.
- QA frames (every 0.5s): frames/epN/, frames/reel/, contact sheets frames/*_sheet.jpg
