#!/bin/bash
set -e
cd /workspace/tiktok/work3
BASE=/workspace/tiktok/videos/video3_food_waste_final.mp4
C=/home/box/agent-data/agents/d19cde86-a425-424e-a89a-8733ab52e2a6/attachments/8a1268eba38176f616d37d1eb14d70e4785fe0cc383656e0ad4a4eda3c2efd3f.mp4
OUT=${OUT:-/workspace/tiktok/videos/video3_food_waste_chickens_final.mp4}
T0=48.80; T1=52.40; SRC=32.0; DUR=3.60
PF=/usr/share/fonts/truetype/sand-box/google/Poppins/Poppins-Black.ttf
NF="/usr/share/fonts/truetype/sand-box/google/Noto Sans/NotoSans-VariableFont_wdth,wght.ttf"
TM="zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p"
EN="enable='gte(t,48.78)*lt(t,52.38)'"
TITLE="fontfile=$PF:fontsize=98:fontcolor=white:borderw=9:bordercolor=black"
CAP="fontfile='$NF':fontsize=32:fontcolor=white:box=1:boxcolor=black@0.62:boxborderw=19|9:x=(w-text_w)/2:y=1803"
FC="[1:v]$TM,crop=720:1280:200:0,scale=1080:1920:flags=lanczos,setsar=1,fps=25,trim=duration=$DUR,setpts=PTS-STARTPTS+$T0/TB[ck];
[0:v][ck]overlay=0:0:eof_action=pass:$EN,
drawtext=textfile=t1.txt:$TITLE:x=(w-text_w)/2:y=500:$EN,
drawtext=textfile=t2.txt:$TITLE:x=66:y=620:$EN[v1];
[v1][2:v]overlay=896:622:$EN,
drawtext=textfile=c42.txt:$CAP:enable='between(t,48.98,49.89)',
drawtext=textfile=c43.txt:$CAP:enable='between(t,49.94,50.44)',
drawtext=textfile=c44.txt:$CAP:enable='between(t,50.67,51.18)',
drawtext=textfile=c45.txt:$CAP:enable='between(t,51.32,52.27)',format=yuv420p[v]"
ffmpeg -hide_banner -v warning -stats -y -i $BASE -ss $SRC -t 4 -i $C -loop 1 -framerate 25 -i chicken_emoji.png \
 -filter_complex "$FC" -map "[v]" -map 0:a -c:v libx264 -preset slow -crf 17 -profile:v high -pix_fmt yuv420p -r 25 \
 -c:a copy -t 62 -movflags +faststart $OUT
