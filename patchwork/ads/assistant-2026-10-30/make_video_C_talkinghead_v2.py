# v2: Avatar V presenter, captions built from faster-whisper word timestamps (_th/v2_words.json), bilabial-heavy lines over graphics.
import subprocess as sp,os,json
from PIL import Image,ImageDraw,ImageFont
from pw_ads_lib import BR
import numpy as np
exec(open('make_audio_beds.py').read().split('if __name__')[0])
D=21.4
W=json.load(open('_th/v2_words.json'))
# caption groups: (first word idx, last word idx, display text, y)  y=1060 on presenter, 250 on graphics
TXT=[("You're on the job.",0,3),("Hands full.",4,5),("And the phone rings.",6,9),("You can't pick up.",10,13),
 ("Missed.",14,14),("And they don't wait.",15,18),("They just call the next number.",19,24),
 ("Now, someone always answers.",25,28),("PatchWork Assistant answers new leads and saves the job details.",29,38),
 ("Name. Number.",39,40),("What they need.",41,43),("Never let one walk.",44,47),("patchworkhelp.com",48,49)]
# shot list (start,end,source,src_start)
SHOTS=[(0,3.0,'P',0),(3.0,5.3,'G',0),(5.3,6.3,'G',2.2),(6.3,9.0,'P',6.3),(9.0,11.1,'G',5.6),
       (11.1,14.5,'P',11.1),(14.5,17.8,'G',10.0),(17.8,21.4,'G',13.0)]
GSPAN={0:2.0,2.2:1.1,5.6:2.1,10.0:3.0,13.0:2.5}
def onP(t): return any(a<=t<b and s=='P' for a,b,s,_ in SHOTS)
os.makedirs('_th/caps2',exist_ok=True)
f1=ImageFont.truetype(BR,76)
try: f1.set_variation_by_name('Bold')
except Exception: pass
def wrap(d,txt,maxw=940):
    out=[''];
    for w in txt.split():
        c=(out[-1]+' '+w).strip()
        if d.textlength(c,font=f1)<=maxw: out[-1]=c
        else: out.append(w)
    return out
caps=[];bounds=[]
for i,(txt,a,b) in enumerate(TXT):
    if txt in("Never let one walk.","patchworkhelp.com"): continue   # spoken lines shown by the approved end card
    st=W[a][1]-0.08;en=W[b][2]+0.35
    caps.append((i,txt,st,en))
# extend each caption to the next one's start (no gaps), cap at shot ends
for k in range(len(caps)):
    i,txt,st,en=caps[k]
    if k+1<len(caps): en=max(en,min(caps[k+1][2],en+1.0))
    if k==0: st=0.0
    caps[k]=(i,txt,round(st,2),round(min(en,caps[k+1][2]) if k+1<len(caps) else min(en,17.8),2))
def shot_end(t): return [b for a,b,_,_ in SHOTS if a<=t<b][0]
caps=[(i,txt,st,round(min(en,shot_end(st)),2)) for i,txt,st,en in caps]
fc='';inp=['-i','_th/heygen_v2.mp4','-i','_th/C_nocaps.mp4']
labels=[]
for n,(a,b,s,ss) in enumerate(SHOTS):
    L=f's{n}'
    if s=='P': fc+=f'[0:v]trim={ss}:{ss+b-a},setpts=PTS-STARTPTS,crop=810:1440:135:0,scale=1080:1920,fps=30,setsar=1[{L}];'
    else:
        sp_=GSPAN[ss];fc+=f'[1:v]trim={ss}:{ss+sp_},setpts=(PTS-STARTPTS)*{(b-a)/sp_},fps=30,setsar=1[{L}];'
    labels.append(f'[{L}]')
fc+=''.join(labels)+f'concat=n={len(SHOTS)}:v=1:a=0[v0];';last='v0';log=[]
for k,(i,txt,st,en) in enumerate(caps):
    im=Image.new('RGBA',(1080,460),(0,0,0,0));d=ImageDraw.Draw(im);y=20
    for ln in wrap(d,txt):
        w=d.textlength(ln,font=f1);x=(1080-w)/2
        d.rounded_rectangle([x-28,y-10,x+w+28,y+96],26,fill=(20,8,48,215));d.text((x,y),ln,font=f1,fill=(255,255,255) if k%2==0 else (142,224,74));y+=112
    fn=f'_th/caps2/c{k}.png';im.save(fn);inp+=['-i',fn]
    yy=1060 if onP((st+en)/2) else 300
    fc+=f"[{last}][{k+4}:v]overlay=0:{yy}:enable='between(t,{st},{en})'[o{k}];";last=f'o{k}';log.append((st,en,txt,'presenter' if yy==1060 else 'graphics'))
fc+="[0:a]aresample=44100,aformat=channel_layouts=stereo,asplit[v1][v2];[2:a]volume=0.35[m];[m][v2]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[md];"
fc+="[3:a]volume=0.8[s];[v1]volume=1.4[vv];[vv][md][s]amix=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[a]"
save('_audio/th2_music.wav',music(D,9.0))
r=ring(D,2.4);sh=np.zeros_like(r);o=int(3.0*SR);sh[o:]=r[:len(r)-o];save('_audio/th2_sfx.wav',sh+pickup(D,9.0))
inp=inp[:4]+['-i','_audio/th2_music.wav','-i','_audio/th2_sfx.wav']+inp[4:]
sp.run(['ffmpeg','-y','-v','error']+inp+['-filter_complex',fc,'-map',f'[{last}]','-map','[a]','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-c:a','aac','-b:a','192k','-t',str(D),'C-9x16-talkinghead-v2.mp4'],check=True)
for l in log: print(l)
