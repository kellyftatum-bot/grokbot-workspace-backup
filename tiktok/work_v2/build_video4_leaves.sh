#!/bin/bash
# v2 re-edit: video4_leaves  (uncaptioned HeyGen + big ASS captions + 0-3s hook)
set -e
cd /workspace/tiktok/work_v2
source ./common.sh
N=video4_leaves
[ "$REGEN" = 1 ] && python3 make_assets.py $N
OUT=$V/${N}_v2_final.mp4
FC="[0:v]$PAD,subtitles=filename=$A/$N.ass:fontsdir=$PDIR[s];
[1:v]$HOOKF[hk];
[s][hk]overlay=0:$HOOK_Y:eof_action=pass:enable='lt(t,3)',format=yuv420p[v];
[0:a]apad[a]"
ffmpeg -hide_banner -v warning -stats -y -i $V/$N.mp4 -loop 1 -framerate 25 -t 3 -i $A/hook_$N.png \
 -filter_complex "$FC" -map "[v]" -map "[a]" $ENC $OUT
phone $OUT $V/${N}_v2_phone.mp4
