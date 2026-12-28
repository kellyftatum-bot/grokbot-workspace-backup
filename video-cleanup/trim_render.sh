#!/bin/bash
# Trimmed render: same grade/encode as video_render.sh, starting at OFFSET seconds (frame-exact at 60 fps).
set -e
cd "$(dirname "$0")"
OFFSET=${OFFSET:-36.000}
VF=$(cat vf.txt)
mkdir -p segments_trim
TOTAL=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 source.MP4)
SKIP=$(python3 -c "print(round($OFFSET*60))")
REMAIN=$((TOTAL-SKIP)); N=8; PER=$(( (REMAIN + N - 1) / N ))
: > segments_trim/list.txt
for k in $(seq 0 $((N-1))); do echo "file 'seg$k.mp4'" >> segments_trim/list.txt; done
export VF PER SKIP
encode_seg() {
  k=$1
  if ffprobe -v error segments_trim/seg$k.mp4 >/dev/null 2>&1; then echo "seg$k exists"; return; fi
  START=$(python3 -c "print(f'{($SKIP+$k*$PER)/60:.6f}')")
  ffmpeg -hide_banner -loglevel error -y -ss $START -i source.MP4 -an -frames:v $PER -vf "$VF" \
    -c:v libx264 -preset medium -crf 19 -profile:v high -level 4.2 -pix_fmt yuv420p -threads 2 -rc-lookahead 30 \
    -color_primaries bt709 -color_trc bt709 -colorspace bt709 segments_trim/seg$k.tmp.mp4 && mv segments_trim/seg$k.tmp.mp4 segments_trim/seg$k.mp4
  echo "seg$k done $(date +%T)"
}
export -f encode_seg
seq 0 $((N-1)) | xargs -P 4 -I{} bash -c 'encode_seg {}'
ffmpeg -hide_banner -loglevel error -y -ss $OFFSET -i audio_clean.wav -af "afade=t=in:st=0:d=0.15" -c:a pcm_s24le analysis/audio_trim.wav
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i segments_trim/list.txt -i analysis/audio_trim.wav -map 0:v -map 1:a \
  -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest 2025_1028_011354_012_clean_1080p_trimmed.mp4
echo FULL_DONE
ffmpeg -hide_banner -loglevel error -y -i 2025_1028_011354_012_clean_1080p_trimmed.mp4 -vf "scale=1280:720:flags=lanczos,fps=30" -c:v libx264 -preset slow -b:v 290k -pass 1 -passlogfile analysis/x264sharetrim -an -f mp4 /dev/null
ffmpeg -hide_banner -loglevel error -y -i 2025_1028_011354_012_clean_1080p_trimmed.mp4 -vf "scale=1280:720:flags=lanczos,fps=30" -c:v libx264 -preset slow -b:v 290k -maxrate 600k -bufsize 1200k -pass 2 -passlogfile analysis/x264sharetrim -profile:v high -pix_fmt yuv420p \
  -c:a aac -b:a 96k -ac 1 -movflags +faststart 2025_1028_011354_012_clean_share_720p_trimmed.mp4
echo ALL_DONE
