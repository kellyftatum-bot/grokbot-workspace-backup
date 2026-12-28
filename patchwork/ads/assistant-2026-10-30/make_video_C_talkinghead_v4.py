# v4: new HeyGen stock studio avatar render (Nadim_public_3, Brodie voice, avatar_iii) = _th4/nadim_full.mp4
# CallRail-style: presenter opens + carries first half, short graphic cutaways, returns for "Never let one walk."
import subprocess as sp,os,json
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from pw_ads_lib import BR
exec(open('make_audio_beds.py').read().split('if __name__')[0])
D=21.4
SHOTS=[(0,2.98,'P',0,0,0),(2.98,5.3,'G',1.0,1.0,0.05),(5.3,7.3,'P',5.3,0,0),(7.3,8.95,'G',5.0,1.5,0.06),
 (8.95,11.1,'P',8.95,0,0),(11.1,14.5,'G',7.7,2.3,0.05),(14.5,17.4,'G',10.0,3.0,0.04),
 (17.4,18.8,'P',17.4,0,0),(18.8,21.4,'G',13.0,2.5,0)]
CAPS=[(0.0,1.3,"You're on the job."),(1.3,2.98,"Hands full."),(3.02,4.12,"And the phone rings."),(4.12,5.3,"You can't pick up."),
 (5.3,6.3,"Missed."),(6.3,7.3,"And they don't wait."),(7.3,8.95,"They just call the next number."),(8.95,11.1,"Now, someone always answers."),
 (11.1,14.5,"PatchWork Assistant answers new leads and saves the job details."),(14.6,16.4,"Name. Number."),(16.4,17.4,"What they need."),
 (17.4,18.8,"Never let one walk."),(18.95,21.4,"patchworkhelp.com")]
def onP(t): return any(a<=t<b and s=='P' for a,b,s,*_ in SHOTS)
os.makedirs('_th4/caps',exist_ok=True)
f1=ImageFont.truetype(BR,76)
try: f1.set_variation_by_name('Bold')
except Exception: pass
def wrap(d,txt,maxw=940):
    out=['']
    for w in txt.split():
        c=(out[-1]+' '+w).strip()
        if d.textlength(c,font=f1)<=maxw: out[-1]=c
        else: out.append(w)
    return out
fc='';labels=[]
for n,(a,b,s,ss,span,z) in enumerate(SHOTS):
    L=f's{n}';d=b-a
    if s=='P': fc+=f'[0:v]trim={ss}:{ss+d},setpts=PTS-STARTPTS,crop=708:1260:186:320,scale=1080:1920:flags=lanczos,fps=30,setsar=1[{L}];'
    else:
        zf=f",scale=w='trunc(1080*(1+{z}*t/{d})/2)*2':h='trunc(1920*(1+{z}*t/{d})/2)*2':eval=frame,crop=1080:1920" if z else ''
        fc+=f'[1:v]trim={ss}:{ss+span},setpts=(PTS-STARTPTS)*{d/span},fps=30{zf},setsar=1[{L}];'
    labels.append(f'[{L}]')
fc+=''.join(labels)+f'concat=n={len(SHOTS)}:v=1:a=0[v0];';last='v0'
inp=['-i','_th4/nadim_full.mp4','-i','_th/C_nocaps.mp4','-i','_audio/th4_music.wav','-i','_audio/th4_sfx.wav']
for k,(st,en,txt) in enumerate(CAPS):
    im=Image.new('RGBA',(1080,460),(0,0,0,0));dr=ImageDraw.Draw(im);y=20
    for ln in wrap(dr,txt):
        w=dr.textlength(ln,font=f1);x=(1080-w)/2
        dr.rounded_rectangle([x-28,y-10,x+w+28,y+96],26,fill=(20,8,48,215));dr.text((x,y),ln,font=f1,fill=(255,255,255) if k%2==0 else (142,224,74));y+=112
    fn=f'_th4/caps/c{k}.png';im.save(fn);inp+=['-i',fn]
    yy=1380 if onP((st+en)/2) else (230 if st>=18.8 else 300)
    fc+=f"[{last}][{k+4}:v]overlay=0:{yy}:enable='between(t,{st},{en}-0.001)'[o{k}];";last=f'o{k}'
fc+="[0:a]aresample=44100,aformat=channel_layouts=stereo,apad,asplit[v1][v2];[2:a]volume=0.35[m];[m][v2]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[md];"
fc+="[3:a]volume=0.8[s];[v1]volume=1.4[vv];[vv][md][s]amix=3:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[a]"
save('_audio/th4_music.wav',music(D,9.1))
r=ring(D,2.4);sh=np.zeros_like(r);o=int(2.0*SR);sh[o:]=r[:len(r)-o];save('_audio/th4_sfx.wav',sh+pickup(D,9.1))
sp.run(['ffmpeg','-y','-v','error']+inp+['-filter_complex',fc,'-map',f'[{last}]','-map','[a]','-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-r','30','-c:a','aac','-b:a','192k','-t',str(D),'C-9x16-talkinghead-v4.mp4'],check=True)
print('ok')
