#!/bin/bash
# Full-quality render, parallelised: 8 frame-exact video segments -> concat -> mux cleaned audio.
set -e
cd "$(dirname "$0")"
VF=$(cat vf.txt)
mkdir -p segments
TOTAL=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 source.MP4)
N=8; PER=$(( (TOTAL + N - 1) / N ))
: > segments/list.txt
for k in $(seq 0 $((N-1))); do echo "file 'seg$k.mp4'" >> segments/list.txt; done
export VF PER
encode_seg() {
  k=$1
  if ffprobe -v error segments/seg$k.mp4 >/dev/null 2>&1; then echo "seg$k exists"; return; fi
  START=$(python3 -c "print(f'{$k*$PER/60:.6f}')")
  ffmpeg -hide_banner -loglevel error -y -ss $START -i source.MP4 -an -frames:v $PER -vf "$VF" \
    -c:v libx264 -preset medium -crf 19 -profile:v high -level 4.2 -pix_fmt yuv420p -threads 2 -rc-lookahead 30 \
    -color_primaries bt709 -color_trc bt709 -colorspace bt709 segments/seg$k.tmp.mp4 && mv segments/seg$k.tmp.mp4 segments/seg$k.mp4
  echo "seg$k done $(date +%T)"
}
export -f encode_seg
seq 0 $((N-1)) | xargs -P 4 -I{} bash -c 'encode_seg {}'
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i segments/list.txt -i audio_clean.wav -map 0:v -map 1:a \
  -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest 2025_1028_011354_012_clean_1080p.mp4
echo FULL_DONE
# Share copy (<100 MB): 720p30, 2-pass
ffmpeg -hide_banner -loglevel error -y -i 2025_1028_011354_012_clean_1080p.mp4 -vf "scale=1280:720:flags=lanczos,fps=30" -c:v libx264 -preset slow -b:v 290k -pass 1 -passlogfile analysis/x264share -an -f mp4 /dev/null
ffmpeg -hide_banner -loglevel error -y -i 2025_1028_011354_012_clean_1080p.mp4 -vf "scale=1280:720:flags=lanczos,fps=30" -c:v libx264 -preset slow -b:v 290k -maxrate 600k -bufsize 1200k -pass 2 -passlogfile analysis/x264share -profile:v high -pix_fmt yuv420p \
  -c:a aac -b:a 96k -ac 1 -movflags +faststart 2025_1028_011354_012_clean_share_720p.mp4
echo ALL_DONE
