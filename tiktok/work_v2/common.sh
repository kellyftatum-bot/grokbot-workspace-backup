# shared settings for the v2 re-edit builds (sourced by build_<video>.sh)
V=/workspace/tiktok/videos
A=/workspace/tiktok/work_v2/assets
PF=/usr/share/fonts/truetype/sand-box/google/Poppins/Poppins-Black.ttf
PDIR=/usr/share/fonts/truetype/sand-box/google/Poppins
TM="zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p"
TITLE="fontfile=$PF:fontsize=98:fontcolor=white:borderw=9:bordercolor=black"
# base = HeyGen UNCAPTIONED download, padded to 62s with held last frame (+ silence via apad)
PAD="tpad=stop_mode=clone:stop_duration=2,fps=25,format=yuv420p"
HOOK_Y=222   # hook PNG top (box top ~232px = 12% of 1920)
HOOKF="format=rgba,fade=out:st=2.75:d=0.25:alpha=1"
ENC="-c:v libx264 -preset slow -crf 17 -profile:v high -pix_fmt yuv420p -r 25 -c:a aac -b:a 192k -ar 48000 -t 62 -movflags +faststart"
PHONE="-c:v libx264 -profile:v high -level 4.1 -pix_fmt yuv420p -preset slow -b:v 2200k -maxrate 3M -bufsize 6M -r 25 -c:a aac -b:a 128k -t 62 -movflags +faststart"
phone() { ffmpeg -hide_banner -v warning -y -i "$1" $PHONE "$2"; }
