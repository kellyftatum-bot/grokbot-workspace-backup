# v3: re-edit of v2 footage (no new render). Audio = v2 audio stream copied bit-exact.
# Presenter only on lines with no m/b/p and no smile; everything else over motion graphics.
import subprocess as sp,os,json
from PIL import Image,ImageDraw,ImageFont
from pw_ads_lib import BR
D=21.4
# (start,end,src,src_start,src_span,zoom)  src P = HeyGen v2, G = C_nocaps graphics
SHOTS=[(0,1.5,'G',0,1.0,0),(1.5,2.3,'P',1.5,0,0),(2.3,5.3,'G',1.0,1.0,0.05),(5.3,7.35,'G',2.2,1.1,0.08),
 (7.35,11.1,'G',5.0,2.7,0),(11.1,14.5,'G',7.7,2.3,0.06),(14.5,17.9,'G',10.0,3.0,0.04),
 (17.9,19.35,'P',17.9,0,0),(19.35,21.4,'G',13.0,2.5,0)]
CAPS=[(0.0,1.5,"You're on the job."),(1.5,2.3,"Hands full."),(3.02,4.12,"And the phone rings."),(4.12,5.3,"You can't pick up."),
 (5.38,6.3,"Missed."),(6.3,7.36,"And they don't wait."),(7.36,9.0,"They just call the next number."),(9.04,11.1,"Now, someone always answers."),
 (11.22,14.5,"PatchWork Assistant answers new leads and saves the job details."),(14.84,16.58,"Name. Number."),(16.58,17.85,"What they need."),
 (17.9,19.35,"Never let one walk."),(19.4,21.4,"patchworkhelp.com")]
def onP(t): return any(a<=t<b and s=='P' for a,b,s,*_ in SHOTS)
os.makedirs('_th/caps3',exist_ok=True)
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
    if s=='P': fc+=f'[0:v]trim={ss}:{ss+d},setpts=PTS-STARTPTS,crop=810:1440:135:0,scale=1080:1920,fps=30,setsar=1[{L}];'
    else:
        zf=f",scale=w='trunc(1080*(1+{z}*t/{d})/2)*2':h='trunc(1920*(1+{z}*t/{d})/2)*2':eval=frame,crop=1080:1920" if z else ''
        fc+=f'[1:v]trim={ss}:{ss+span},setpts=(PTS-STARTPTS)*{d/span},fps=30{zf},setsar=1[{L}];'
    labels.append(f'[{L}]')
fc+=''.join(labels)+f'concat=n={len(SHOTS)}:v=1:a=0[v0];';last='v0';inp=['-i','_th/heygen_v2.mp4','-i','_th/C_nocaps.mp4']
for k,(st,en,txt) in enumerate(CAPS):
    im=Image.new('RGBA',(1080,460),(0,0,0,0));dr=ImageDraw.Draw(im);y=20
    for ln in wrap(dr,txt):
        w=dr.textlength(ln,font=f1);x=(1080-w)/2
        dr.rounded_rectangle([x-28,y-10,x+w+28,y+96],26,fill=(20,8,48,215));dr.text((x,y),ln,font=f1,fill=(255,255,255) if k%2==0 else (142,224,74));y+=112
    fn=f'_th/caps3/c{k}.png';im.save(fn);inp+=['-i',fn]
    yy=1060 if onP((st+en)/2) else (230 if st>=19.35 else 300)
    fc+=f"[{last}][{k+3}:v]overlay=0:{yy}:enable='between(t,{st},{en})'[o{k}];";last=f'o{k}'
fc=fc.rstrip(';')
sp.run(['ffmpeg','-y','-v','error']+inp[:4]+['-i','C-9x16-talkinghead-v2.mp4']+inp[4:]+['-filter_complex',fc.replace('[0:v]','[0:v]').replace(f'[{k+3}:v]','[X]') if False else fc,'-map',f'[{last}]','-map','2:a','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-c:a','copy','-t',str(D),'C-9x16-talkinghead-v3.mp4'],check=True)
print('ok')
