# Concept C 9:16 motion-graphics video. Rebuild: python3 make_video_C.py -> C-9x16.mp4
from pw_ads_lib import *
import os,subprocess,shutil
import sys,json
W,H,FPS,DUR=1080,1920,30,15.5
OUT='C-9x16.mp4';OLD=[0,2,3.3,5,10,13,15.5];NEW=OLD
# optional retime: python3 make_video_C.py OUT.mp4 '[new beat times matching OLD]'
if len(sys.argv)>2: OUT=sys.argv[1];NEW=json.loads(sys.argv[2]);DUR=NEW[-1]
EXTRA=len(sys.argv)>2
def remap(t):
    for i in range(len(NEW)-1):
        if t<=NEW[i+1]: return OLD[i]+(t-NEW[i])*(OLD[i+1]-OLD[i])/(NEW[i+1]-NEW[i])
    return OLD[-1]-1e-3
BG=bg(W,H);glow(BG,(W-500,-250,W+250,450),(120,60,240),r=140,alpha=110)
os.makedirs('_frames',exist_ok=True)
def fade(t,a,b,e=0.35):
    if t<a or t>b: return 0
    return min(1,(t-a)/e,(b-t)/e)
import os
NOCAPS=os.environ.get('NOCAPS')=='1'
def cap(im,text,f,y,a,col=PAPER):
    if NOCAPS and _T[0]<13: return
    lay=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(lay)
    d.text((W//2,y),text,font=f,fill=col+(int(255*a),),anchor='mm');im.paste(lay,(0,0),lay)
_T=[0]
def frame(t):
    t=remap(t);_T[0]=t;im=BG.copy();M=80
    lh=110;lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    if t<13: im.paste(lg,(M,150),lg)
    big=fb(120);ser=fs(130)
    if t<5:
        st='missed';lab="Missed call";tm="00:00";sub="9:14 PM · no answer"
        ring=t<2.0
        if ring: st='ring';lab="Incoming call";sub="New customer";tm="Ringing…"
        lay=Image.new('RGBA',(W,H),(0,0,0,0))
        call_screen(im,240,560,600,1080,lab,tm,st,sub)
        if ring:
            d=ImageDraw.Draw(im);r=int(150+60*((t*1.5)%1))
            d.ellipse((540-r,560+433-r,540+r,560+433+r),outline=LIME,width=4)
        if ring: cap(im,"Ring. Ring.",big,420,fade(t,0,2.0))
        elif t<3.3: cap(im,"Missed.",ser,420,fade(t,2.0,3.3),LIME)
        else: cap(im,"They don't wait.",big,420,fade(t,3.3,5))
    elif t<10:
        call_screen(im,240,500,600,1080,"Answered",f"00:{int((t-5)*6):02d}","answered" if os.environ.get("ENDRED")=="1" else "live","Now · PatchWork Assistant")
        d=ImageDraw.Draw(im);f=fo(38,500)
        if t>6.2: bubble(d,140,1150,800,"Hi, thanks for calling! What can we help with?",f,seed=1)
        if t>7.8: bubble(d,200,1360,740,"My water heater just quit.",f,me=True,seed=3)
        he=7.3 if EXTRA else 10
        cap(im,"Now someone",big,300,fade(t,5,he));cap(im,"always answers.",ser,430,fade(t,5,he),LIME)
        if EXTRA and t>7.3:
            a=fade(t,7.3,10);cap(im,"Answers new leads.",fb(80),300,a,PAPER);cap(im,"Saves the job details.",fs(96),420,a,LIME)
    elif t<13:
        d=ImageDraw.Draw(im);x0,y0,x1=120,640,960
        d.rounded_rectangle((x0,y0,x1,y0+620),36,fill=PAPER)
        d.text((x0+44,y0+44),"NEW LEAD · DETAILS SAVED",font=fo(36,600),fill=LIMED)
        yy=y0+140
        for i,(k,v) in enumerate([("Name","Saved"),("Number","Saved"),("Needs","Water heater"),("Best time","Tonight")]):
            if t>10.3+i*0.4:
                d.text((x0+44,yy),k,font=fo(40,500),fill=(98,88,108));d.text((x1-44,yy),v,font=fb(44),fill=INK,anchor='ra')
            yy+=110
        waveform(d,x0+44,y0+680,x1-x0-88,60,LIME,seed=2)
        cap(im,"Name. Number.",big,330,fade(t,10,13));cap(im,"What they need.",ser,460,fade(t,10,13),LIME)
    else:
        a=min(1,(t-13)/0.4)
        lh2=420;lg2=LOGO.resize((int(LOGO.width*lh2/LOGO.height),lh2),Image.LANCZOS)
        im.paste(lg2,((W-lg2.width)//2,480),lg2)
        cap(im,"Never let one walk.",fs(120),1060,a,LIME)
        cap(im,"PatchWork Assistant",fb(70),1200,a)
        d=ImageDraw.Draw(im);f=fb(56);tw=d.textlength("patchworkhelp.com",font=f)+100
        d.rounded_rectangle(((W-tw)//2,1320,(W+tw)//2,1430),55,fill=LIME)
        d.text((W//2,1375),"patchworkhelp.com",font=f,fill=INK,anchor='mm')
        cap(im,"Answers new leads. Saves the job details.",fo(40,500),1510,a,(214,206,236))
    return im
n=int(DUR*FPS)
for i in range(n): frame(i/FPS).save(f'_frames/{i:04d}.png')
subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate',str(FPS),'-i','_frames/%04d.png','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-movflags','+faststart',OUT],check=True)
shutil.rmtree('_frames');print('done')
