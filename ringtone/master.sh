set -e
ffmpeg -loglevel error -y -i remix_premaster.wav -af "acompressor=threshold=-14dB:ratio=2.5:attack=10:release=120,volume=8dB,aresample=176400,alimiter=limit=0.81:attack=1:release=60:level=false,aresample=44100" -c:a pcm_f32le remix_master.wav
ffmpeg -loglevel error -y -i remix_master.wav -c:a libmp3lame -b:a 256k remix.mp3
ffmpeg -loglevel error -y -i remix_master.wav -t 40 -af "volume=-0.5dB,afade=t=out:st=38.3:d=1.7" -c:a aac -b:a 256k -f ipod remix-iphone.m4a
mv remix-iphone.m4a remix-iphone.m4r
for f in clean.mp3 remix.mp3 remix-iphone.m4r; do echo "$f dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) $(ffmpeg -hide_banner -nostats -i $f -af ebur128=peak=true -f null - 2>&1 | grep -A20 Summary | grep -E 'I:|Peak:' | tr -s ' ' | tr '\n' ' ')"; done
