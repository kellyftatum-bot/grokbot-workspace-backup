#!/bin/bash
set -e; cd "$(dirname "$0")"
VF=$(cat vf.txt)
for t in 30 600 1750; do
 ffmpeg -hide_banner -loglevel error -ss $t -i source.MP4 -frames:v 1 -y compare/before_$t.png
 ffmpeg -hide_banner -loglevel error -ss $t -i source.MP4 -frames:v 1 -vf "$VF" -y compare/after_$t.png
done
python3 - <<'P'
from PIL import Image, ImageDraw, ImageFont
ts=(30,600,1750); W,H=960,540
try: font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',28)
except: font=ImageFont.load_default()
c=Image.new('RGB',(2*W+30,len(ts)*(H+10)+60),(20,20,20)); d=ImageDraw.Draw(c)
d.text((W//2-50,15),'BEFORE',fill='white',font=font); d.text((W+30+W//2-45,15),'AFTER',fill='white',font=font)
for i,t in enumerate(ts):
  y=60+i*(H+10)
  c.paste(Image.open(f'compare/before_{t}.png').resize((W,H),Image.LANCZOS),(10,y))
  c.paste(Image.open(f'compare/after_{t}.png').resize((W,H),Image.LANCZOS),(W+20,y))
c.save('compare/before_after_comparison.png')
P
ffmpeg -hide_banner -loglevel error -ss 600 -t 10 -i source.MP4 -vn -c:a libmp3lame -b:a 192k -y compare/audio_before_10s.mp3
ffmpeg -hide_banner -loglevel error -ss 600 -t 10 -i audio_clean.wav -c:a libmp3lame -b:a 192k -y compare/audio_after_10s.mp3
