# v5: re-render _th4/nadim_full2.mp4 (same avatar/voice); output 25fps = source fps (no duplicated frames); red end-call graphics (_th4/C_nocaps_red.mp4)
# was v4: new HeyGen stock studio avatar render (Nadim_public_3, Brodie voice, avatar_iii) = _th4/nadim_full2.mp4
# CallRail-style: presenter opens + carries first half, short graphic cutaways, returns for "Never let one walk."
import subprocess as sp,os,json
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from pw_ads_lib import BR
exec(open('make_audio_beds.py').read().split('if __name__')[0])
D=22.6
SHOTS=[(0,2.62,'P',0,0,0),(2.62,3.45,'G',0.3,0.83,0.04),(3.45,7.82,'P',3.45,0,0),(7.82,9.86,'G',2.0,1.3,0.05),
 (9.86,12.14,'G',5.0,2.2,0.04),(12.14,15.86,'G',7.2,2.8,0.04),(15.86,19.14,'G',10.0,3.0,0.04),
 (19.14,20.4,'P',19.14,0,0),(20.4,22.6,'G',13.0,2.2,0)]
CAPS=[(0.0,1.40,"You're on the job."),(1.40,2.62,"Hands full."),(2.62,3.45,"And the phone rings."),(3.45,4.22,"And the phone rings."),(4.22,5.72,"You can't pick up."),
 (5.72,6.74,"Missed."),(6.74,7.82,"And they don't wait."),(7.82,9.86,"They just call the next number."),(9.86,12.14,"Now, someone always answers."),
 (12.14,15.86,"PatchWork Assistant answers new leads and saves the job details."),(15.86,18.02,"Name. Number."),(18.02,19.14,"What they need."),
 (19.14,20.4,"Never let one walk."),(20.4,22.6,"patchworkhelp.com")]
def onP(t): return any(a<=t<b and s=='P' for a,b,s,*_ in SHOTS)
os.makedirs('_th4/caps5',exist_ok=True)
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
    if s=='P': fc+=f'[0:v]trim={ss}:{ss+d},setpts=PTS-STARTPTS,crop=708:1260:186:320,scale=1080:1920:flags=lanczos,fps=25,setsar=1[{L}];'
    else:
        zf=f",scale=w='trunc(1080*(1+{z}*t/{d})/2)*2':h='trunc(1920*(1+{z}*t/{d})/2)*2':eval=frame,crop=1080:1920" if z else ''
        fc+=f'[1:v]trim={ss}:{ss+span},setpts=(PTS-STARTPTS)*{d/span},fps=25{zf},setsar=1[{L}];'
    labels.append(f'[{L}]')
fc+=''.join(labels)+f'concat=n={len(SHOTS)}:v=1:a=0[v0];';last='v0'
inp=['-i','_th4/nadim_full2.mp4','-i','_th4/C_nocaps_red.mp4','-i','_audio/th5_music.wav','-i','_audio/th5_sfx.wav']
COL=[];c=0
for i,(st,en,txt) in enumerate(CAPS):
    if i and txt!=CAPS[i-1][2]: c^=1
    COL.append((255,255,255) if c==0 else (142,224,74))
for k,(st,en,txt) in enumerate(CAPS):
    im=Image.new('RGBA',(1080,460),(0,0,0,0));dr=ImageDraw.Draw(im);y=20
    for ln in wrap(dr,txt):
        w=dr.textlength(ln,font=f1);x=(1080-w)/2
        dr.rounded_rectangle([x-28,y-10,x+w+28,y+96],26,fill=(20,8,48,215));dr.text((x,y),ln,font=f1,fill=COL[k]);y+=112
    fn=f'_th4/caps5/c{k}.png';im.save(fn);inp+=['-i',fn]
    yy=1380 if onP((st+en)/2) else (230 if st>=20.4 else 300)
    fc+=f"[{last}][{k+4}:v]overlay=0:{yy}:enable='between(t,{st},{en}-0.001)'[o{k}];";last=f'o{k}'
fc+="[0:a]aresample=44100,aformat=channel_layouts=stereo,apad,asplit[v1][v2];[2:a]volume=0.35[m];[m][v2]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[md];"
fc+="[3:a]volume=0.8[s];[v1]volume=1.4[vv];[vv][md][s]amix=3:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[a]"
save('_audio/th5_music.wav',music(D,9.86))
r=ring(D,1.3);sh=np.zeros_like(r);o=int(2.45*SR);sh[o:]=r[:len(r)-o];save('_audio/th5_sfx.wav',sh+pickup(D,9.86))
sp.run(['ffmpeg','-y','-v','error']+inp+['-filter_complex',fc,'-map',f'[{last}]','-map','[a]','-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-r','25','-c:a','aac','-b:a','192k','-t',str(D),'C-9x16-talkinghead-v5.mp4'],check=True)
print('ok')
