# video-cleanup progress notes
- Trim cut: 36.000 s in source (frame 2160 @60fps), 0.24 s before "Hello and welcome to today's HR meeting" (false start "...safety meeting" at 30 s removed).
- Trimmed outputs done + verified 11:55. Transcription: subs/transcribe_full.py (medium.en, FLOAT32 — int8 is broken on this CPU), output subs/words_medium.en.json.
- SRT: subs/build_srt.py + subs/corrections.json -> subs/trimmed.srt. Burn: subtitled_render.sh (resumable segments in segments_sub/).
- SRT built 12:0x, 442 cues; render started
- 12:45 subtitled outputs done; 1080p_sub remuxed w/ explicit concat durations (sync fix)
