#!/bin/bash
# Burn subs/trimmed.srt into trimmed renders. 1080p: from source (1st generation), 8 resumable segments.
# 720p share: from 1080p_trimmed (unsubtitled) scaled, subs rendered at 720p, 2-pass <95 MB.
set -e
cd "$(dirname "$0")"
OFFSET=36.000
SRT=subs/trimmed.srt
STYLE="FontName=Inter,FontSize=18,Bold=1,PrimaryColour=&H00FFFFFF,OutlineColour=&H90000000,BackColour=&H90000000,BorderStyle=3,Outline=2,Shadow=0,Alignment=2,MarginV=22"
VF=$(cat vf.txt)
mkdir -p segments_sub
TOTAL=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 source.MP4)
SKIP=$(python3 -c "print(round($OFFSET*60))"); REMAIN=$((TOTAL-SKIP)); N=8; PER=$(( (REMAIN + N - 1) / N ))
: > segments_sub/list.txt
# explicit durations: subtitle-filtered segments under-report by 1 frame, which would drift A/V at each join
DUR=$(python3 -c "print(f'{$PER/60:.6f}')")
for k in $(seq 0 $((N-1))); do printf "file 'seg$k.mp4'\nduration $DUR\n" >> segments_sub/list.txt; done
export VF PER SKIP SRT STYLE
encode_seg() {
  k=$1
  if ffprobe -v error segments_sub/seg$k.mp4 >/dev/null 2>&1; then echo "seg$k exists"; return; fi
  START=$(python3 -c "print(f'{($SKIP+$k*$PER)/60:.6f}')"); TOFF=$(python3 -c "print(f'{$k*$PER/60:.6f}')")
  ffmpeg -hide_banner -loglevel error -y -ss $START -i source.MP4 -an -frames:v $PER \
    -vf "$VF,setpts=PTS-STARTPTS+$TOFF/TB,subtitles=$SRT:force_style='$STYLE',setpts=PTS-STARTPTS" \
    -c:v libx264 -preset medium -crf 19 -profile:v high -level 4.2 -pix_fmt yuv420p -threads 2 -rc-lookahead 30 \
    -color_primaries bt709 -color_trc bt709 -colorspace bt709 segments_sub/seg$k.tmp.mp4 && mv segments_sub/seg$k.tmp.mp4 segments_sub/seg$k.mp4
  echo "seg$k done $(date +%T)"
}
export -f encode_seg
seq 0 $((N-1)) | xargs -P ${PAR:-4} -I{} bash -c 'encode_seg {}'
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i segments_sub/list.txt -i 2025_1028_011354_012_clean_1080p_trimmed.mp4 -map 0:v -map 1:a \
  -c copy -movflags +faststart 2025_1028_011354_012_clean_1080p_trimmed_subtitled.mp4
echo FULL_SUB_DONE $(date +%T)
SVF="scale=1280:720:flags=lanczos,fps=30,subtitles=$SRT:force_style='$STYLE'"
ffmpeg -hide_banner -loglevel error -y -i 2025_1028_011354_012_clean_1080p_trimmed.mp4 -vf "$SVF" -c:v libx264 -preset slow -b:v 285k -pass 1 -passlogfile analysis/x264sharesub -an -f mp4 /dev/null
ffmpeg -hide_banner -loglevel error -y -i 2025_1028_011354_012_clean_1080p_trimmed.mp4 -vf "$SVF" -c:v libx264 -preset slow -b:v 285k -maxrate 600k -bufsize 1200k -pass 2 -passlogfile analysis/x264sharesub -profile:v high -pix_fmt yuv420p \
  -c:a aac -b:a 96k -ac 1 -movflags +faststart 2025_1028_011354_012_clean_share_720p_trimmed_subtitled.mp4
echo ALL_SUB_DONE $(date +%T)
