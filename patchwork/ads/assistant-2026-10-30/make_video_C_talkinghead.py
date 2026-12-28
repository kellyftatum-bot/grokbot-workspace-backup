# Composes C-9x16-talkinghead.mp4: HeyGen AI presenter (illustrative, not a customer) intercut with C motion-graphics shots.
import subprocess as sp,os
from PIL import Image,ImageDraw,ImageFont
from pw_ads_lib import BR,SER
os.makedirs('_th/caps',exist_ok=True)
def capimg(fn,l1,l2=None):
    im=Image.new('RGBA',(1080,400),(0,0,0,0));d=ImageDraw.Draw(im)
    f1=ImageFont.truetype(BR,84);f1.set_variation_by_axes([96,100,800]) if hasattr(f1,'set_variation_by_axes') else None
    f2=ImageFont.truetype(SER,92)
    lines=[(l1,f1,(255,255,255))]+([(l2,f2,(142,224,74))] if l2 else [])
    y=40
    for t,f,c in lines:
        w=d.textlength(t,font=f);x=(1080-w)/2
        d.rounded_rectangle([x-30,y-14,x+w+30,y+108],28,fill=(20,8,48,200))
        d.text((x,y),t,font=f,fill=c,stroke_width=0);y+=135
    im.save(fn)
caps=[(0.3,1.4,"You're on the job."),(1.4,3.0,"Hands full."),
      (6.4,7.5,"They don't wait.",None),(7.5,9.5,"They just call","the next number."),
      (11.1,14.6,"Answers new leads.","Saves the job details.")]
for i,c in enumerate(caps): capimg(f'_th/caps/c{i}.png',c[2],c[3] if len(c)>3 else None)
P='[0:v]trim={a}:{b},setpts=PTS-STARTPTS,crop=810:1440:135:0,scale=1080:1920,fps=30,setsar=1[{n}];'
O='[1:v]trim={a}:{b},setpts=(PTS-STARTPTS)*{k},fps=30,setsar=1[{n}];'
fc=P.format(a=0,b=3.0,n='s1')+O.format(a=0,b=2,k=2.3/2,n='s2')+O.format(a=2,b=3.3,k=1.1/1.3,n='s3')\
  +P.format(a=6.4,b=9.5,n='s4')+O.format(a=5.6,b=7.4,k=1.6/1.8,n='s5')+P.format(a=11.1,b=14.6,n='s6')\
  +O.format(a=10,b=13,k=3.3/3,n='s7')+O.format(a=13,b=15.5,k=3.5/2.5,n='s8')
fc+='[s1][s2][s3][s4][s5][s6][s7][s8]concat=n=8:v=1:a=0[v0];'
last='v0'
for i,c in enumerate(caps):
    fc+=f"[{last}][{i+4}:v]overlay=0:1060:enable='between(t,{c[0]},{c[1]})'[o{i}];";last=f'o{i}'
# audio: presenter voice + self-synth music (ducked) + rings at 3.0s, pickup at 9.5s
fc+="[0:a]aresample=44100,aformat=channel_layouts=stereo,asplit[v1][v2];[2:a]volume=0.35[m];[m][v2]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[md];"
fc+="[3:a]volume=0.8[s];[v1]volume=1.4[vv];[vv][md][s]amix=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[a]"
inp=['-i','_th/heygen_raw.mp4','-i','C-9x16.mp4','-i','_audio/th_music.wav','-i','_audio/th_sfx.wav']
for i in range(len(caps)): inp+=['-i',f'_th/caps/c{i}.png']
sp.run(['ffmpeg','-y','-v','error']+inp+['-filter_complex',fc,'-map',f'[{last}]','-map','[a]','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-c:a','aac','-b:a','192k','-t','21.4','C-9x16-talkinghead.mp4'],check=True)
print('ok')
