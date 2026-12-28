#!/bin/bash
set -e
cd /workspace/tiktok/work5
V=/workspace/tiktok/videos
# 1) padded base final (held last frame + silence) at exactly 62.000s
ffmpeg -hide_banner -v warning -y -i $V/video5_pumpkins_captioned_heygen.mp4 -vf "tpad=stop_mode=clone:stop_duration=2,fps=25,format=yuv420p" -af apad \
 -c:v libx264 -preset slow -crf 17 -profile:v high -pix_fmt yuv420p -r 25 -c:a aac -b:a 192k -ar 48000 -t 62 -movflags +faststart base_padded.mp4
BASE=base_padded.mp4
C=/home/box/agent-data/agents/d19cde86-a425-424e-a89a-8733ab52e2a6/attachments/8a1268eba38176f616d37d1eb14d70e4785fe0cc383656e0ad4a4eda3c2efd3f.mp4
OUT=$V/video5_pumpkins_final.mp4
T0=43.72; SRC=44.0; DUR=3.48
PF=/usr/share/fonts/truetype/sand-box/google/Poppins/Poppins-Black.ttf
NF="/usr/share/fonts/truetype/sand-box/google/Noto Sans/NotoSans-VariableFont_wdth,wght.ttf"
TM="zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p"
EN="enable='gte(t,43.70)*lt(t,47.18)'"
TITLE="fontfile=$PF:fontsize=98:fontcolor=white:borderw=9:bordercolor=black"
CAP="fontfile='$NF':fontsize=32:fontcolor=white:box=1:boxcolor=black@0.62:boxborderw=19|9:x=(w-text_w)/2:y=1803"
FC="[1:v]$TM,crop=720:1280:180:0,scale=1080:1920:flags=lanczos,setsar=1,fps=25,trim=duration=$DUR,setpts=PTS-STARTPTS+$T0/TB[ck];
[0:v][ck]overlay=0:0:eof_action=pass:$EN,
drawtext=textfile=t1.txt:$TITLE:x=(w-text_w)/2:y=500:$EN,
drawtext=textfile=t2.txt:$TITLE:x=257:y=620:$EN[v1];
[v1][2:v]overlay=705:622:$EN,
drawtext=textfile=c39.txt:$CAP:enable='between(t,43.70,43.94)',
drawtext=textfile=c40.txt:$CAP:enable='between(t,43.99,44.38)',
drawtext=textfile=c41.txt:$CAP:enable='between(t,44.68,45.87)',
drawtext=textfile=c42.txt:$CAP:enable='between(t,46.01,47.27)',format=yuv420p[v]"
ffmpeg -hide_banner -v warning -stats -y -i $BASE -ss $SRC -t 4 -i $C -loop 1 -framerate 25 -i chicken_emoji.png \
 -filter_complex "$FC" -map "[v]" -map 0:a -c:v libx264 -preset slow -crf 17 -profile:v high -pix_fmt yuv420p -r 25 \
 -c:a copy -t 62 -movflags +faststart $OUT
ffmpeg -hide_banner -v warning -y -i $OUT -c:v libx264 -profile:v high -level 4.1 -pix_fmt yuv420p -preset slow -b:v 2200k -maxrate 3M -bufsize 6M -r 25 -c:a aac -b:a 128k -t 62 -movflags +faststart $V/video5_pumpkins_phone.mp4
