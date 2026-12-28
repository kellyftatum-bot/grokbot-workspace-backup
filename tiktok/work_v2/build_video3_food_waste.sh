#!/bin/bash
# v2 re-edit: video3_food_waste + chicken cutaway (timings/crop/tonemap/overlay text identical to work3/build.sh)
set -e
cd /workspace/tiktok/work_v2
source ./common.sh
N=video3_food_waste
[ "$REGEN" = 1 ] && python3 make_assets.py $N
C=/home/box/agent-data/agents/d19cde86-a425-424e-a89a-8733ab52e2a6/attachments/8a1268eba38176f616d37d1eb14d70e4785fe0cc383656e0ad4a4eda3c2efd3f.mp4
OUT=$V/${N}_v2_final.mp4
T0=48.80; SRC=32.0; DUR=3.60
EN="enable='gte(t,48.78)*lt(t,52.38)'"
# chicken clip: HDR (PQ/bt2020) -> SDR bt709 tonemap; clip audio NOT mapped (muted)
FC="[0:v]$PAD[base];
[1:v]$TM,crop=720:1280:200:0,scale=1080:1920:flags=lanczos,setsar=1,fps=25,trim=duration=$DUR,setpts=PTS-STARTPTS+$T0/TB[ck];
[base][ck]overlay=0:0:eof_action=pass:$EN,
drawtext=textfile=$A/v3_t1.txt:$TITLE:x=(w-text_w)/2:y=500:$EN,
drawtext=textfile=$A/v3_t2.txt:$TITLE:x=66:y=620:$EN[v1];
[v1][2:v]overlay=896:622:$EN,subtitles=filename=$A/$N.ass:fontsdir=$PDIR[s];
[3:v]$HOOKF[hk];
[s][hk]overlay=0:$HOOK_Y:eof_action=pass:enable='lt(t,3)',format=yuv420p[v];
[0:a]apad[a]"
ffmpeg -hide_banner -v warning -stats -y -i $V/$N.mp4 -ss $SRC -t 4 -i $C -loop 1 -framerate 25 -i $A/chicken_emoji.png \
 -loop 1 -framerate 25 -t 3 -i $A/hook_$N.png \
 -filter_complex "$FC" -map "[v]" -map "[a]" $ENC $OUT
phone $OUT $V/${N}_v2_phone.mp4
