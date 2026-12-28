#!/bin/bash
# Audio cleanup: rumble/whine cut, denoise, voice EQ, leveling, compression, 2-pass loudnorm -14 LUFS / -1 dBTP
set -e
cd "$(dirname "$0")"
PRE="highpass=f=80:poles=2,lowpass=f=13500,afftdn=nr=12:nf=-55:tn=1,equalizer=f=220:t=q:w=1:g=-2.5,equalizer=f=3200:t=q:w=1.2:g=2.5,equalizer=f=7500:t=q:w=1:g=-1,dynaudnorm=f=400:g=21:m=6:p=0.9:r=0.25,acompressor=threshold=-20dB:ratio=3:attack=8:release=180:makeup=2"
ffmpeg -hide_banner -nostats -i source.MP4 -vn -af "$PRE,loudnorm=I=-14:TP=-1.5:LRA=7:print_format=json" -f null - 2> analysis/loudnorm_pass1.txt
J=$(sed -n '/^{/,/^}/p' analysis/loudnorm_pass1.txt)
g(){ echo "$J" | python3 -c "import sys,json;print(json.load(sys.stdin)['$1'])"; }
LN="loudnorm=I=-14:TP=-1.5:LRA=7:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true"
ffmpeg -hide_banner -loglevel error -i source.MP4 -vn -af "$PRE,$LN,aresample=48000" -ar 48000 -ac 1 -c:a pcm_s24le -y analysis/audio_stage1.wav
# final trim to exactly -14 LUFS with an oversampled peak limiter (true-peak safe)
I1=$(ffmpeg -hide_banner -nostats -i analysis/audio_stage1.wav -af ebur128 -f null - 2>&1 | grep -A2 "Integrated loudness" | grep "I:" | awk '{print $2}')
GAIN=$(python3 -c "print(round(-14-($I1)+0.95,2))")
ffmpeg -hide_banner -loglevel error -i analysis/audio_stage1.wav -af "volume=${GAIN}dB,aresample=192000,alimiter=limit=0.85:attack=2:release=60:level=false,aresample=48000" -ar 48000 -c:a pcm_s24le -y audio_clean.wav
ffmpeg -hide_banner -nostats -i audio_clean.wav -af ebur128=peak=true -f null - 2>&1 | grep -A12 Summary
