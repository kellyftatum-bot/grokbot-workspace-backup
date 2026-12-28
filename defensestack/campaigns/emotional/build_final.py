import math,subprocess,sys,textwrap,json
from PIL import Image,ImageDraw,ImageFont
CH=(31,31,31);RED=(214,40,40);FPS=24
def F(s,b=False):return ImageFont.truetype(f"/usr/share/fonts/truetype/dejavu/DejaVuSans{'-Bold' if b else ''}.ttf",s)
LOGO=Image.open('/workspace/brands/defensestack/stripe-logo.png').convert('RGBA')
C={
"night-before":("The Night Before","Walk in ready.","Get the newsletter at defensestackhq.com",
 [("clock",4,"11:48 p.m."),("lamp",4,"Tomorrow, you stand up for someone."),("laptop",4,"So tonight, you read every page."),
  ("sticky",5,"You find the detail that matters."),("blinds",4,"Morning comes."),("car",4,"You're already ready."),("steps",2,"Walk in."),("end",3,"")],
 [("clock",3,"11:48 p.m."),("sticky",4,"You read every page."),("steps",4,"Morning. Ready."),("end",4,"")]),
"outnumbered":("Outnumbered","Outnumbered. Not outmatched.","See what's out there: defensestackhq.com",
 [("table",4,"Some days, the room feels crowded."),("folder",4,"You bring one folder."),("folder2",4,"You know every page in it."),
  ("ph:Defender, eyes steady, reading glasses",4,"You did the reading."),("ph:Over-shoulder, client from behind",5,"You're here for your client."),("table2",5,"Prepared."),("end",4,"")],
 [("table",4,"Some days, the room feels crowded."),("folder2",6,"One folder. Every page read."),("end",5,"")]),
"why-i-stay":("Why I Stay","For the ones who show up anyway.","Get the newsletter at defensestackhq.com",
 [("ph:Interview, straight to camera",4,"\u201cPeople ask what keeps me going.\u201d"),("car",4,"\u201cEarly mornings. Files on the seat.\u201d"),("hall",4,"\u201cNotes on a hallway bench.\u201d"),
  ("ph:Interview, a pause, looks down",4,"\u201cThen I sit next to my client.\u201d"),("hands",5,"\u201cA person. Not a file.\u201d"),("ph:Interview close, warm and steely",4,"\u201cSo I walk in prepared. Every time.\u201d"),("end",5,"")],
 [("ph:Interview, straight to camera",3,"\u201cPeople ask what keeps me going.\u201d"),("hall",4,"\u201cNotes on a hallway bench.\u201d"),("hands",4,"\u201cSo I walk in prepared.\u201d"),("end",4,"")]),
}
def scene(d,k,p,W,H):
    cx,cy=W//2,int(H*0.42); s=min(W,H)
    g=lambda c:(c,c,c)
    if k=="clock":
        r=s*0.28;d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=g(200),width=8)
        for i in range(12):
            a=i*math.pi/6;d.line([cx+math.sin(a)*r*.85,cy-math.cos(a)*r*.85,cx+math.sin(a)*r*.95,cy-math.cos(a)*r*.95],fill=g(200),width=6)
        m=48+p*1.5;am=m/60*2*math.pi;ah=(11+m/60)/12*2*math.pi
        d.line([cx,cy,cx+math.sin(ah)*r*.5,cy-math.cos(ah)*r*.5],fill=g(230),width=12)
        d.line([cx,cy,cx+math.sin(am)*r*.8,cy-math.cos(am)*r*.8],fill=g(230),width=8)
        sa=p*4*2*math.pi;d.line([cx,cy,cx+math.sin(sa)*r*.85,cy-math.cos(sa)*r*.85],fill=RED,width=3)
    elif k=="lamp":
        fl=200+int(20*math.sin(p*40));d.polygon([(cx-s*.1,cy-s*.3),(cx+s*.1,cy-s*.3),(cx+s*.3,cy+s*.25),(cx-s*.3,cy+s*.25)],fill=(fl//4,fl//4,fl//5))
        for i in range(7):d.rectangle([cx-s*.22,cy+s*.2-i*s*.035,cx+s*.22,cy+s*.2-i*s*.035+s*.03],fill=g(150+i*10),outline=CH)
        d.rectangle([cx+s*.12,cy+s*.2-7*s*.035,cx+s*.16,cy+s*.2-6*s*.035],fill=RED)
    elif k=="laptop":
        d.rectangle([cx-s*.3,cy-s*.2,cx+s*.3,cy+s*.15],outline=g(180),width=6,fill=g(45));d.polygon([(cx-s*.36,cy+s*.15),(cx+s*.36,cy+s*.15),(cx+s*.4,cy+s*.2),(cx-s*.4,cy+s*.2)],fill=g(120))
        d.rectangle([cx-s*.27,cy+s*.1,cx+s*.27,cy+s*.115],fill=g(90));x=cx-s*.27+p*s*.54;d.rectangle([cx-s*.27,cy+s*.1,x,cy+s*.115],fill=RED)
        d.text((cx-s*.27,cy-s*.17),"FICTIONAL FOOTAGE",font=F(int(s*.03)),fill=g(120))
    elif k=="sticky":
        d.rectangle([cx-s*.2,cy-s*.2,cx+s*.2,cy+s*.2],fill=(230,215,120));d.text((cx-s*.15,cy-s*.12),"check\n02:14 again",font=F(int(s*.05),1),fill=g(40))
        r=s*.12;d.arc([cx-r-s*.02,cy+s*.02-r*.4,cx+r,cy+s*.02+r*.6],0,360*min(1,p*1.5),fill=RED,width=8)
    elif k=="blinds":
        for i in range(10):
            b=int(60+150*p);y=cy-s*.3+i*s*.06;d.rectangle([cx-s*.3,y,cx+s*.3,y+s*.035],fill=(b,int(b*.9),int(b*.7)))
    elif k=="car":
        d.rounded_rectangle([cx-s*.3,cy-s*.15,cx+s*.3,cy+s*.25],40,fill=g(55));d.rounded_rectangle([cx-s*.25,cy-s*.35,cx+s*.25,cy-s*.12],30,fill=g(65))
        off=(1-min(1,p*2))*s*.4
        for i in range(3):d.rectangle([cx-s*.2+off,cy-s*.1+i*s*.04,cx+s*.15+off,cy-s*.07+i*s*.04],fill=g(200-i*20),outline=CH)
        d.rectangle([cx+s*.1+off,cy-s*.1,cx+s*.13+off,cy-s*.07],fill=RED)
    elif k=="steps":
        for i in range(6):w=s*(.2+i*.07);y=cy-s*.15+i*s*.06;d.rectangle([cx-w,y,cx+w,y+s*.05],fill=g(70+i*15))
        y=cy+s*.2-p*s*.3;d.ellipse([cx-15,y-15,cx+15,y+15],fill=RED)
    elif k in("table","table2"):
        d.rectangle([s*.05,cy+s*.05,W/2-s*.05,cy+s*.09],fill=g(90))
        for i in range(5):x=s*.08+i*(W/2-s*.16)/5;d.ellipse([x,cy-s*.08,x+s*.07,cy+s*.0],fill=g(70 if k=="table2" else 95))
        d.rectangle([W/2+s*.05,cy+s*.05,W-s*.05,cy+s*.09],fill=g(200));x=W*.75-s*.04;d.ellipse([x,cy-s*.1,x+s*.08,cy-s*.0],fill=g(235));d.rectangle([x+s*.035,cy-s*.01,x+s*.045,cy+s*.05],fill=RED)
        d.text((s*.05,cy+s*.12),"soft focus, anonymous",font=F(int(s*.025)),fill=g(110))
    elif k in("folder","folder2"):
        z=1+.15*p if k=="folder2" else 1
        w,h=s*.32*z,s*.22*z;d.rectangle([cx-w,cy-h,cx+w,cy+h],fill=(200,180,140));d.rectangle([cx+w*.5,cy-h-s*.03,cx+w*.8,cy-h],fill=RED)
        for sx in(-1,1):d.rounded_rectangle([cx+sx*w*.55-s*.08,cy+h*.2,cx+sx*w*.55+s*.08,cy+h*.9],30,fill=(150,110,85))
    elif k=="hall":
        for i in range(5):x=W*(.1+i*.2);d.rectangle([x,cy-s*.32,x+W*.12,cy-s*.3],fill=(220,225,230) if int(p*20+i)%7 else g(120))
        d.rectangle([cx-s*.3,cy+s*.1,cx+s*.3,cy+s*.14],fill=g(130));d.rectangle([cx-s*.05,cy+s*.04,cx+s*.08,cy+s*.1],fill=g(220))
    elif k=="hands":
        d.rectangle([s*.05,cy+s*.05,W-s*.05,cy+s*.09],fill=g(80))
        d.rounded_rectangle([cx-s*.3,cy-s*.02,cx-s*.06,cy+s*.06],30,fill=(150,110,85))
        o=s*.02*math.sin(p*6);d.rounded_rectangle([cx+s*.04+o,cy-s*.02,cx+s*.28+o,cy+s*.06],30,fill=(110,80,60))
        d.text((s*.05,cy+s*.12),"client: hands only, out of focus",font=F(int(s*.025)),fill=g(110))
    elif k.startswith("ph:"):
        d.rectangle([s*.08,cy-s*.3,W-s*.08,cy+s*.25],outline=RED,width=6)
        d.line([s*.08,cy-s*.3,W-s*.08,cy+s*.25],fill=g(70),width=3);d.line([W-s*.08,cy-s*.3,s*.08,cy+s*.25],fill=g(70),width=3)
        for t,y,f in(("ACTOR SHOT PLACEHOLDER",cy-s*.08,F(int(s*.055),1)),(k[3:],cy+s*.0,F(int(s*.032)))):
            tw=d.textlength(t,font=f);d.rectangle([cx-tw/2-10,y-5,cx+tw/2+10,y+f.size+10],fill=CH);d.text((cx-tw/2,y),t,font=f,fill=(255,255,255))
CLIPS={"Defender, eyes steady, reading glasses":"outnumbered-closeup","Over-shoulder, client from behind":"overshoulder","Interview, straight to camera":"interview-straight","Interview, a pause, looks down":"interview-pause","Interview close, warm and steely":"closeup-steady"}
_cache={}
import os
def clipframes(name,W,H):
    key=(name,W,H)
    if key not in _cache:
        _cache.clear()
        fh=int(H*0.8)//2*2
        sq=f"ai-footage-final/ds-{name}-sq.mp4"
        src=sq if (W==H and os.path.exists(sq)) else f"ai-footage-final/ds-{name}.mp4"
        vf=f"fps={FPS},split[a][b];[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},boxblur=30,eq=brightness=-0.3[bg];[b]scale=-2:{fh}:flags=lanczos,crop='min(iw,{W})':{fh}[fg];[bg][fg]overlay=(W-w)/2:H-h"
        raw=subprocess.run(["ffmpeg","-loglevel","error","-i",src,"-vf",vf,"-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True).stdout
        n=W*H*3;_cache[key]=[Image.frombytes("RGB",(W,H),raw[i:i+n]) for i in range(0,len(raw)-n+1,n)]
    return _cache[key]
def frame(k,p,cap,W,H,concept,label):
    t,tag,cta=concept[:3];im=Image.new('RGB',(W,H),CH);d=ImageDraw.Draw(im);s=min(W,H)
    if k=="end":
        lw=int(W*.7);lg=LOGO.resize((lw,int(LOGO.height*lw/LOGO.width)));im.paste(lg,((W-lw)//2,int(H*.25)),lg)
        y=int(H*.25)+lg.height+s*.08;d.rectangle([W*.4,y-s*.03,W*.6,y-s*.022],fill=RED)
        for txt,f,c in((tag,F(int(s*.065),1),(255,255,255)),("defensestackhq.com",F(int(s*.045),1),RED),(cta,F(int(s*.032)),(200,200,200))):
            for l in textwrap.wrap(txt,22 if f.size>s*.05 else 40):
                tw=d.textlength(l,font=f);d.text(((W-tw)/2,y),l,font=f,fill=c);y+=f.size*1.3
            y+=s*.02
        f=F(int(s*.024));l="Not legal advice. DefenseStack is a directory and pricing resource.";tw=d.textlength(l,font=f);d.text(((W-tw)/2,H-s*.14),l,font=f,fill=(150,150,150))
    else:
        if k.startswith("ph:"):
            fr=clipframes(CLIPS[k[3:]],W,H);im.paste(fr[min(len(fr)-1,int(p*len(fr)))],(0,0));d=ImageDraw.Draw(im)
        else: scene(d,k,p,W,H)
        f=F(int(s*.058),1) if not k.startswith('ph:') else F(int(s*.045),1);lines=textwrap.wrap(cap,20 if not k.startswith('ph:') else 30);y=H*.78-len(lines)*f.size*.6 if not k.startswith('ph:') else s*.03+F(int(s*.026),1).size+40
        for l in lines:
            tw=d.textlength(l,font=f);d.rectangle([(W-tw)/2-14,y-6,(W+tw)/2+14,y+f.size+12],fill=(0,0,0));d.text(((W-tw)/2,y),l,font=f,fill=(255,255,255));y+=f.size*1.35
    f=F(int(s*.026),1);d.rectangle([s*.03,s*.03,s*.03+d.textlength(label,font=f)+24,s*.03+f.size+16],fill=(0,0,0));d.text((s*.03+12,s*.03+6),label,font=f,fill=(255,255,255))
    return im
def render(slug,ln,ar):
    c=C[slug];shots=c[3] if ln==30 else c[4];W,H=(1080,1920) if ar=="9x16" else (1080,1080)
    out=f"drafts/ds-{slug}-{ln}s-{ar}-final.mp4"
    pr=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-f","lavfi","-i","anullsrc=r=48000:cl=stereo","-shortest","-c:v","libx264","-crf","16","-pix_fmt","yuv420p","-c:a","aac",out],stdin=subprocess.PIPE)
    for k,dur,cap in shots:
        n=dur*FPS
        for i in range(n):pr.stdin.write(frame(k,i/n,cap,W,H,c,"Dramatization, AI-generated").tobytes())
    pr.stdin.close();pr.wait();print(out)
for slug in ("outnumbered","why-i-stay","night-before"):
    for ln in(15,30):
        for ar in("9x16","1x1"):render(slug,ln,ar)
