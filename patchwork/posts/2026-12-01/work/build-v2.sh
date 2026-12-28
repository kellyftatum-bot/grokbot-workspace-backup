set -e
# v2 A-roll (ec3c00e0...): cut to call card 6.91, steps 7.93/9.25/10.58, end card 12.21, hold to 18.3
ffmpeg -y -loglevel error \
 -i aroll-v2.mp4 -loop 1 -t 18.3 -i callcard-0.png -loop 1 -t 18.3 -i callcard-1.png -loop 1 -t 18.3 -i callcard-2.png -loop 1 -t 18.3 -i callcard-3.png \
 -loop 1 -t 18.3 -i endcard.png -loop 1 -t 18.3 -i label.png -loop 1 -t 18.3 -i hook-chip.png -i buzz.wav \
 -filter_complex "
 [0:v]fps=30,scale=1080:1920,setsar=1,tpad=stop_mode=clone:stop_duration=3.5[a];
 [1:v]fps=30,format=yuva420p[c0];[2:v]fps=30,format=yuva420p[c1];[3:v]fps=30,format=yuva420p[c2];[4:v]fps=30,format=yuva420p[c3];
 [5:v]fps=30,format=yuva420p,fade=t=in:st=12.21:d=0.35:alpha=1[e];
 [a][c0]overlay=enable='between(t,6.91,7.93)'[v1];
 [v1][c1]overlay=enable='between(t,7.93,9.25)'[v2];
 [v2][c2]overlay=enable='between(t,9.25,10.58)'[v3];
 [v3][c3]overlay=enable='between(t,10.58,12.60)'[v4];
 [v4][e]overlay=enable='gte(t,12.21)'[v5];
 [v5][7:v]overlay=x='12*sin(2*PI*14*t)*lt(mod(t,0.75),0.45)':y=1200:enable='lt(t,2.3)'[v6];
 [v6][6:v]overlay=0:0,format=yuv420p,trim=0:18.3,setpts=PTS-STARTPTS[v];
 [0:a]aresample=48000,apad[s];[8:a]volume=0.6[b];
 [s][b]amix=inputs=2:duration=first:normalize=0,atrim=0:18.3,afade=t=out:st=17.5:d=0.8[au]" \
 -map "[v]" -map "[au]" -c:v libx264 -preset medium -crf 18 -profile:v high -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart -t 18.3 ../winter1-video.mp4
