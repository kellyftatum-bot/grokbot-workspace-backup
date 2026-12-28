#!/bin/bash
# Talking sea turtle TikTok draft (DRAFT ONLY - not for posting without Kelly's approval)
set -e
cd /workspace/tiktok/seaturtle
source /workspace/tiktok/work_v2/common.sh
A=/workspace/tiktok/seaturtle/assets
OUT=$V/seaturtle_talking_draft.mp4
PHONE_OUT=$V/seaturtle_talking_draft_phone.mp4
python3 make_st_assets.py >/dev/null
COVER="scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,fps=25,format=yuv420p"
FC="
[0:v]trim=0:6.40,setpts=PTS-STARTPTS,$COVER[va];
[1:v]trim=0.60:3.82,setpts=PTS-STARTPTS,$COVER[vb];
[2:v]trim=12.30:15.53,setpts=PTS-STARTPTS,fps=25,split[c1][c2];
[c1]scale=1080:1920:force_original_aspect_ratio=increase:flags=bicubic,crop=1080:1920,boxblur=28:2,eq=brightness=-0.28:saturation=0.7,setsar=1[cbg];
[c2]scale=1080:810:flags=lanczos,unsharp=5:5:0.6,setsar=1,drawbox=x=0:y=0:w=iw:h=ih:color=white@0.85:t=4[cfg];
[cbg][cfg]overlay=0:320[cc];
[cc][5:v]overlay=(W-w)/2:212[cl];
[cl][6:v]overlay=(W-w)/2:1134,format=yuv420p[vc];
[0:v]trim=7.00:9.15,setpts=PTS-STARTPTS,$COVER[vd];
[va][vb][vc][vd]concat=n=4:v=1:a=0[cat];
[cat]noise=alls=5:allf=t,subtitles=filename=$A/seaturtle.ass:fontsdir=$PDIR[s];
[4:v]$HOOKF[hk];
[s][hk]overlay=0:$HOOK_Y:eof_action=pass:enable='lt(t,3)',scale=out_range=tv,format=yuv420p[v];
[3:a]atrim=0:9.60,asetpts=PTS-STARTPTS[v1];
[3:a]atrim=9.60,asetpts=PTS-STARTPTS[v2];
anullsrc=r=48000:cl=stereo,atrim=0:0.6[gap];
[v1]aresample=48000,aformat=channel_layouts=stereo[v1s];
[v2]aresample=48000,aformat=channel_layouts=stereo[v2s];
[v1s][gap][v2s]concat=n=3:v=0:a=1,apad[voice];
[0:a]atrim=0:6.40,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=0.13[aa];
[1:a]atrim=0.60:3.82,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=0.22[ab];
[2:a]atrim=12.30:15.53,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=0.9[ac];
[0:a]atrim=7.00:9.15,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=0.13,afade=t=out:st=1.5:d=0.65[ad];
[aa][ab][ac][ad]concat=n=4:v=0:a=1[amb];
[voice][amb]amix=inputs=2:duration=shortest:normalize=0,alimiter=limit=0.95[a]"
ffmpeg -hide_banner -v warning -stats -y \
  -i turtle_swim.mp4 -i bag.mp4 -i srep28015-s6.mov -i turtle_talk.mp4 \
  -loop 1 -framerate 25 -t 3 -i $A/hook_seaturtle.png \
  -loop 1 -framerate 25 -t 3.3 -i $A/real_label.png \
  -loop 1 -framerate 25 -t 3.3 -i $A/credit.png \
  -filter_complex "$FC" -map "[v]" -map "[a]" \
  -c:v libx264 -preset slow -crf 20 -maxrate 25M -bufsize 50M -profile:v high -pix_fmt yuv420p -color_range tv -r 25 -c:a aac -b:a 192k -ar 48000 -t 15.0 -movflags +faststart $OUT
ffmpeg -hide_banner -v warning -y -i $OUT -c:v libx264 -profile:v high -level 4.1 -pix_fmt yuv420p -color_range tv -preset slow -b:v 2200k -maxrate 3M -bufsize 6M -r 25 -c:a aac -b:a 128k -movflags +faststart $PHONE_OUT
ls -la $OUT $PHONE_OUT
