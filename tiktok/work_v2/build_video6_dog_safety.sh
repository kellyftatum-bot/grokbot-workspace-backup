#!/bin/bash
# v2 re-edit: video6_dog_safety + dog cutaway (timings/crop/colour handling/overlay text identical to work6/build.sh)
set -e
cd /workspace/tiktok/work_v2
source ./common.sh
N=video6_dog_safety
[ "$REGEN" = 1 ] && python3 make_assets.py $N
D=/home/box/agent-data/agents/d19cde86-a425-424e-a89a-8733ab52e2a6/attachments/c60234b74a124a6d53df18672dc2440724e7dfef6c3bf5bbc6639eac65e3848f.mp4
OUT=$V/${N}_v2_final.mp4
T0=37.40; SRC=0.0; DUR=3.00
EN="enable='gte(t,37.38)*lt(t,40.38)'"
# dog clip: SDR bt601 -> bt709, crop off leash handle at bottom, clip audio NOT mapped (muted)
FC="[0:v]$PAD[base];
[1:v]crop=664:1180:28:0,scale=1080:1920:flags=lanczos:in_color_matrix=bt601:out_color_matrix=bt709,setsar=1,fps=25,trim=duration=$DUR,setpts=PTS-STARTPTS+$T0/TB,format=yuv420p[dg];
[base][dg]overlay=0:0:eof_action=pass:$EN,
drawtext=textfile=$A/v6_t1.txt:$TITLE:x=(w-text_w)/2:y=500:$EN,
drawtext=textfile=$A/v6_t2.txt:$TITLE:x=361:y=620:$EN[v1];
[v1][2:v]overlay=601:610:$EN,subtitles=filename=$A/$N.ass:fontsdir=$PDIR[s];
[3:v]$HOOKF[hk];
[s][hk]overlay=0:$HOOK_Y:eof_action=pass:enable='lt(t,3)',format=yuv420p[v];
[0:a]apad[a]"
ffmpeg -hide_banner -v warning -stats -y -i $V/$N.mp4 -ss $SRC -t 3.5 -i $D -loop 1 -framerate 25 -i $A/paw_emoji.png \
 -loop 1 -framerate 25 -t 3 -i $A/hook_$N.png \
 -filter_complex "$FC" -map "[v]" -map "[a]" $ENC $OUT
phone $OUT $V/${N}_v2_phone.mp4
