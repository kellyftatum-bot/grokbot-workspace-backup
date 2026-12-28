# Rebuild: python3 make_statics.py  -> {A,B,C,D}-4x5.png, -1x1.png, contact-sheet.png
from pw_ads_lib import *
URL="patchworkhelp.com"
def vis_A(im,b,sq):
    x0,y0,x1,y1=b;d=ImageDraw.Draw(im);h=y1-y0;pw=int(h*0.52)
    call_screen(im,x0,y0,pw,h,"Incoming call","00:47","live","New lead · answered")
    bx=x0+pw-40;bw=x1-bx;f=fo(26 if sq else 30,500);y=y0+int(h*0.12)
    y+=bubble(d,bx+60,y,bw-60,"Hi, thanks for calling! What can we help with?",f,seed=1)+18
    y+=bubble(d,bx,y,bw-60,"My kitchen sink is leaking.",f,me=True,seed=3)+18
    if y+120<y1: bubble(d,bx+60,y,bw-60,"Got it. Writing that down for the owner now.",f,seed=5)
def vis_B(im,b,sq):
    x0,y0,x1,y1=b;d=ImageDraw.Draw(im);h=y1-y0;pw=int(h*0.52)
    call_screen(im,x0,y0,pw,h,"7:42 PM","01:12","live","After hours · answered")
    cx=x0+pw+30;cw=x1-cx;cy=y0+int(h*0.14)
    d.rounded_rectangle((cx,cy,x1,cy+int(h*0.62)),28,fill=PAPER)
    d.text((cx+28,cy+26),"NEW LEAD · DETAILS SAVED",font=fo(22 if sq else 24,600),fill=LIMED)
    yy=cy+80;lf=fo(24 if sq else 28,500);bf=fb(28 if sq else 32)
    for k,v in [("Name","Saved"),("Number","Saved"),("Needs","Fence repair"),("Best time","Tomorrow AM")]:
        d.text((cx+28,yy),k,font=lf,fill=(98,88,108));d.text((x1-28,yy),v,font=bf,fill=INK,anchor='ra');yy+=int(h*0.62/5.4)
    waveform(d,cx+28,cy+int(h*0.62)+30,cw-56,40,LIME,seed=2)
def vis_C(im,b,sq):
    x0,y0,x1,y1=b;d=ImageDraw.Draw(im);h=y1-y0;pw=int(h*0.52)
    call_screen(im,x0,y0,pw,h,"Missed call","00:00","missed","9:14 PM · no answer")
    x2=x0+pw+50;call_screen(im,x2,y0+int(h*0.08),min(pw,x1-x2),int(h*0.92),"Answered","00:58","live","Now · PatchWork Assistant")
    d=ImageDraw.Draw(im);ax=x0+pw+8;ay=y0+h//2
    d.polygon([(ax,ay-18),(ax+34,ay),(ax,ay+18)],fill=LIME)
def vis_D(im,b,sq):
    x0,y0,x1,y1=b;d=ImageDraw.Draw(im);h=y1-y0;cw=int((x1-x0)*0.40)
    f=fb(34 if sq else 40);gap=18;ch=(h-2*gap)//3
    for i,(t,done) in enumerate([("Owner",False),("Crew",False),("Front desk",True)]):
        yy=y0+i*(ch+gap)
        d.rounded_rectangle((x0,yy,x0+cw,yy+ch),28,fill=(LIME if done else (48,34,98)))
        d.text((x0+28,yy+ch/2),t,font=f,fill=(INK if done else PAPER),anchor='lm')
        if done: d.text((x0+cw-28,yy+ch/2),"✓",font=fo(40,700),fill=INK,anchor='rm')
        else: d.text((x0+cw-28,yy+ch/2),"you",font=fs(36),fill=(190,180,230),anchor='rm')
    bx=x0+cw+40;bw=x1-bx;ff=fo(26 if sq else 30,500);y=y0+10
    y+=bubble(d,bx,y,bw,"Hi! You've reached the shop. How can we help?",ff,seed=4)+18
    y+=bubble(d,bx,y,bw,"Need a quote for a deck.",ff,me=True,seed=6)+18
    if y+100<y1: bubble(d,bx,y,bw,"Great. I'll pass your details along.",ff,seed=8)
C={
 'A':dict(h1="Hands full.",h2="Phone covered.",sub="PatchWork Assistant answers new leads and writes down the job details while you work.",cta="Add it to your website fix",v=vis_A),
 'B':dict(h1="Close the laptop.",h2="Keep the lead.",sub="After hours, PatchWork Assistant answers and takes the details. Tonight is yours.",cta="Add it to your website fix",v=vis_B),
 'C':dict(h1="That missed call",h2="was a job.",sub="PatchWork Assistant picks up new leads, so nobody hangs up and moves on.",cta="Never let one walk",v=vis_C),
 'D':dict(h1="You can't be everywhere.",h2="Your front desk can.",sub="PatchWork Assistant answers new leads and keeps the job details organized.",cta="Add it to your website fix",v=vis_D),
}
def build(k,H,out):
    c=C[k];W=1080;M=72;sq=H<1200
    im=bg(W,H);glow(im,(W-420,-200,W+200,360),(120,60,240),r=120,alpha=110)
    d=ImageDraw.Draw(im);lh=96 if sq else 116
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS);y=48;im.paste(lg,(M,y),lg)
    pill(d,M+lg.width+24,y+lh//2-24,"PATCHWORK ASSISTANT",fo(22,600),(48,34,98),LIME,h=48)
    y+=lh+(28 if sq else 44)
    hs=86 if sq else 98
    f1=fb(hs);f2=fs(int(hs*1.12))
    for t,f,col in [(c['h1'],f1,PAPER),(c['h2'],f2,LIME)]:
        while d.textlength(t,font=f)>W-2*M: f=ImageFont.truetype(f.path,f.size-4) if f.path==SER else fb(f.size-4)
        d.text((M,y),t,font=f,fill=col);y+=int(f.size*1.08)
    y+=14;sf=fo(30 if sq else 34,400)
    for l in wrap(d,c['sub'],sf,W-2*M): d.text((M,y),l,font=sf,fill=(214,206,236));y+=int(sf.size*1.3)
    ch=72;cy=H-60-ch
    vy0=y+(28 if sq else 44);vy1=cy-(30 if sq else 48)
    assert vy1-vy0>250,(out,vy1-vy0)
    c['v'](im,(M,vy0,W-M,vy1),sq);d=ImageDraw.Draw(im)
    w,_=pill(d,M,cy,c['cta']+"  →",fb(30,700),LIME,INK,h=ch)
    d.text((W-M,cy+ch/2),URL,font=fb(36,700),fill=PAPER,anchor='rm')
    assert M+w+30<W-M-d.textlength(URL,font=fb(36,700)),out
    im.save(out)
if __name__=="__main__":
    outs=[]
    for k in C:
        for H,s in [(1350,'4x5'),(1080,'1x1')]:
            o=f"{k}-{s}.png";build(k,H,o);outs.append(o)
    # contact sheet
    th=[Image.open(o) for o in outs];sc=0.3
    cs=Image.new('RGB',(int(2*1080*sc)+60,int(4*1350*sc)+100),(30,30,30))
    for i,t in enumerate(th):
        t=t.resize((int(t.width*sc),int(t.height*sc)));r,cc=divmod(i,2);cs.paste(t,(20+cc*(int(1080*sc)+20),20+r*(int(1350*sc)+20)))
    cs.save('contact-sheet.png');print(outs)
