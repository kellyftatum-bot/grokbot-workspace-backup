# Silent 9:16 motion versions of approved statics A, B, D. Run: python3 make_video_ABD_9x16.py
# Re-laid out for 1080x1920; key text kept within x<=918 (right 15%) and y<=1536 (bottom 20%).
import subprocess as sp
from pw_ads_lib import *
from make_statics import C,URL
W,H,FPS,DUR=1080,1920,30,13.0
M=72;R=918;VY0,VY1=760,1300;END=10.6
def ease(x): x=max(0,min(1,x));return 1-(1-x)**3
def fade(im,a,fn):
    if a<=0: return im
    c=im.copy();fn(c);return c if a>=1 else Image.blend(im,c,a)
def at(t,s,d=0.45): return ease((t-s)/d)
def timer(t,start,base):
    s=base+max(0,int(t-start));return f"{s//60:02d}:{s%60:02d}"
def bubbles(im,t,x,w,items,y0,t0,step=1.1):
    f=fo(30,500);hs=[bubble(ImageDraw.Draw(Image.new('RGB',(W,400))),0,0,w-60,s,f,me=me,seed=sd) for s,me,sd in items]
    y=y0
    for i,((s,me,sd),h) in enumerate(zip(hs and items,hs)):
        a=at(t,t0+i*step,0.35);dy=int(30*(1-a))
        if y+h>VY1: break
        im=fade(im,a,lambda c,y=y,dy=dy,s=s,me=me,sd=sd:bubble(ImageDraw.Draw(c),x+(0 if me else 60),y+dy,w-60,s,f,me=me,seed=sd))
        y+=h+18
    return im
PW,PH=330,540
def vis_A(im,t):
    im=fade(im,at(t,1.8),lambda c:call_screen(c,M,VY0,PW,PH,"Incoming call",timer(t,2.0,41),"live","New lead · answered"))
    return bubbles(im,t,M+PW-30,R-(M+PW-30),[("Hi, thanks for calling! What can we help with?",False,1),("My kitchen sink is leaking.",True,3),("Got it. Writing that down for the owner now.",False,5)],VY0+40,2.8)
def vis_B(im,t):
    im=fade(im,at(t,1.8),lambda c:call_screen(c,M,VY0,PW,PH,"7:42 PM",timer(t,2.0,66),"live","After hours · answered"))
    cx=M+PW+24;cy=VY0+50;ch=430
    def card(c):
        d=ImageDraw.Draw(c);d.rounded_rectangle((cx,cy,R,cy+ch),28,fill=PAPER)
        d.text((cx+24,cy+24),"NEW LEAD · DETAILS SAVED",font=fo(22,600),fill=LIMED)
        yy=cy+90
        for i,(k,v) in enumerate([("Name","Saved"),("Number","Saved"),("Needs","Fence repair"),("Best time","Tomorrow AM")]):
            d.text((cx+24,yy),k,font=fo(26,500),fill=(98,88,108))
            a=at(t,3.6+i*0.9,0.3)
            if a>0:
                col=tuple(int(PAPER[j]+(INK[j]-PAPER[j])*a) for j in range(3))
                d.text((R-24,yy),v,font=fb(28),fill=col,anchor='ra')
            yy+=80
        waveform(d,cx+24,cy+ch+30,R-cx-48,40,LIME,seed=2+int(t*6)%5)
    return fade(im,at(t,2.6),card)
def vis_D(im,t):
    cw=330;gap=18;ch=(PH-2*gap)//3
    for i,(tx,_) in enumerate([("Owner",0),("Crew",0),("Front desk",1)]):
        yy=VY0+i*(ch+gap);done=i==2 and t>=4.6
        def tile(c,yy=yy,tx=tx,done=done):
            d=ImageDraw.Draw(c);d.rounded_rectangle((M,yy,M+cw,yy+ch),28,fill=(LIME if done else (48,34,98)))
            d.text((M+26,yy+ch/2),tx,font=fb(36),fill=(INK if done else PAPER),anchor='lm')
            if done: d.text((M+cw-26,yy+ch/2),"✓",font=fo(42,700),fill=INK,anchor='rm')
            else: d.text((M+cw-26,yy+ch/2),"you",font=fs(36),fill=(190,180,230),anchor='rm')
        im=fade(im,at(t,1.8+i*0.5),tile)
    bx=M+cw+30
    return bubbles(im,t,bx,R-bx,[("Hi! You've reached the shop. How can we help?",False,4),("Need a quote for a deck.",True,6),("Great. I'll pass your details along.",False,8)],VY0,5.2)
VIS={'A':vis_A,'B':vis_B,'D':vis_D}
def base():
    im=bg(W,H);glow(im,(W-420,-200,W+200,360),(120,60,240),r=120,alpha=110);return im
BASE=base()
def main_frame(k,t):
    c=C[k];im=BASE.copy();lh=110
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    def top(cv):
        cv.paste(lg,(M,150),lg);pill(ImageDraw.Draw(cv),M+lg.width+22,150+lh//2-24,"PATCHWORK ASSISTANT",fo(22,600),(48,34,98),LIME,h=48)
    im=fade(im,at(t,0.0,0.4),top)
    y=320
    for i,(txt,big) in enumerate([(c['h1'],1),(c['h2'],0)]):
        f=fb(96) if big else fs(108)
        d=ImageDraw.Draw(im)
        while d.textlength(txt,font=f)>R-M: f=fb(f.size-4) if big else fs(f.size-4)
        a=at(t,0.3+i*0.5);dy=int(40*(1-a))
        im=fade(im,a,lambda cv,y=y,dy=dy,txt=txt,f=f,big=big:ImageDraw.Draw(cv).text((M,y+dy),txt,font=f,fill=PAPER if big else LIME))
        y+=int(f.size*1.1)
    sf=fo(36,400);d=ImageDraw.Draw(im);y+=10
    for l in wrap(d,c['sub'],sf,R-M):
        im=fade(im,at(t,1.1),lambda cv,y=y,l=l:ImageDraw.Draw(cv).text((M,y),l,font=sf,fill=(214,206,236)));y+=int(sf.size*1.3)
    assert y<VY0-10,(k,y)
    im=VIS[k](im,t)
    def cta(cv):
        d=ImageDraw.Draw(cv);pill(d,M,1350,c['cta']+"  →",fb(32,700),LIME,INK,h=76)
        d.text((M,1460),URL,font=fb(38,700),fill=PAPER,anchor='lm')
    return fade(im,at(t,7.5,0.5),cta)
def end_frame(k,t):
    im=BASE.copy();d=ImageDraw.Draw(im);c=C[k]
    s=0.85+0.15*ease((t-END)/0.6);lh=int(420*s)
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    cx=495  # centre of safe area (72..918)
    im.paste(lg,(cx-lg.width//2,620-lh//2),lg);d=ImageDraw.Draw(im)
    d.text((cx,930),"PatchWork Assistant",font=fb(56),fill=PAPER,anchor='mm')
    im=fade(im,at(t,END+0.4),lambda cv:_pill_c(cv,cx,1040,c['cta']+"  →",fb(34,700),LIME,INK))
    im=fade(im,at(t,END+0.8),lambda cv:ImageDraw.Draw(cv).text((cx,1180),URL,font=fb(52,700),fill=LIME,anchor='mm'))
    return im
def _pill_c(cv,cx,y,txt,f,fill,tc):
    d=ImageDraw.Draw(cv);w=d.textlength(txt,font=f)+60;pill(d,int(cx-w/2),y,txt,f,fill,tc,h=80)
def frame(k,t):
    if t<END: return main_frame(k,t)
    a=at(t,END,0.4);return Image.blend(main_frame(k,END-0.01) if a<1 else BASE,end_frame(k,t),a) if a<1 else end_frame(k,t)
if __name__=="__main__":
    import sys
    for k in (sys.argv[1] if len(sys.argv)>1 else "ABD"):
        p=sp.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-r',str(FPS),f'{k}-9x16-motion.mp4'],stdin=sp.PIPE)
        cache=None
        for n in range(int(DUR*FPS)):
            p.stdin.write(frame(k,n/FPS).convert('RGB').tobytes())
        p.stdin.close();p.wait();print(k,'done')
