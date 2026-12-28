#!/bin/bash
set -e
cd /workspace/tiktok/work6
V=/workspace/tiktok/videos
[ -f base_padded.mp4 ] || ffmpeg -hide_banner -v warning -y -i $V/video6_dog_safety_captioned_heygen.mp4 -vf "tpad=stop_mode=clone:stop_duration=2,fps=25,format=yuv420p" -af apad \
 -c:v libx264 -preset slow -crf 17 -profile:v high -pix_fmt yuv420p -r 25 -c:a aac -b:a 192k -ar 48000 -t 62 -movflags +faststart base_padded.mp4
BASE=base_padded.mp4
D=/home/box/agent-data/agents/d19cde86-a425-424e-a89a-8733ab52e2a6/attachments/c60234b74a124a6d53df18672dc2440724e7dfef6c3bf5bbc6639eac65e3848f.mp4
OUT=$V/video6_dog_safety_final.mp4
T0=37.40; SRC=0.0; DUR=3.00
PF=/usr/share/fonts/truetype/sand-box/google/Poppins/Poppins-Black.ttf
NF="/usr/share/fonts/truetype/sand-box/google/Noto Sans/NotoSans-VariableFont_wdth,wght.ttf"
EN="enable='gte(t,37.38)*lt(t,40.38)'"
TITLE="fontfile=$PF:fontsize=98:fontcolor=white:borderw=9:bordercolor=black"
CAP="fontfile='$NF':fontsize=32:fontcolor=white:box=1:boxcolor=black@0.62:boxborderw=19|9:x=(w-text_w)/2:y=1803"
# dog clip: SDR bt601 -> bt709, crop off leash handle at bottom, video audio NOT mapped (muted)
FC="[1:v]crop=664:1180:28:0,scale=1080:1920:flags=lanczos:in_color_matrix=bt601:out_color_matrix=bt709,setsar=1,fps=25,trim=duration=$DUR,setpts=PTS-STARTPTS+$T0/TB,format=yuv420p[dg];
[0:v][dg]overlay=0:0:eof_action=pass:$EN,
drawtext=textfile=t1.txt:$TITLE:x=(w-text_w)/2:y=500:$EN,
drawtext=textfile=t2.txt:$TITLE:x=361:y=620:$EN[v1];
[v1][2:v]overlay=601:610:$EN,
drawtext=textfile=c33.txt:$CAP:enable='between(t,37.71,38.42)',
drawtext=textfile=c34.txt:$CAP:enable='between(t,38.76,39.45)',
drawtext=textfile=c35.txt:$CAP:enable='between(t,39.50,40.00)',format=yuv420p[v]"
ffmpeg -hide_banner -v warning -y -i $BASE -ss $SRC -t 3.5 -i $D -loop 1 -framerate 25 -i paw_emoji.png \
 -filter_complex "$FC" -map "[v]" -map 0:a -c:v libx264 -preset slow -crf 17 -profile:v high -pix_fmt yuv420p -r 25 \
 -c:a copy -t 62 -movflags +faststart $OUT
ffmpeg -hide_banner -v warning -y -i $OUT -c:v libx264 -profile:v high -level 4.1 -pix_fmt yuv420p -preset slow -b:v 2200k -maxrate 3M -bufsize 6M -r 25 -c:a aac -b:a 128k -t 62 -movflags +faststart $V/video6_dog_safety_phone.mp4
