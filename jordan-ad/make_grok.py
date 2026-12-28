from PIL import Image, ImageDraw, ImageFont
import subprocess, math
W,H=1080,1920; FPS=30; N=9*FPS
OR=(241,90,34); CH=(45,45,48); GR=(110,110,115)
B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; R='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f=lambda p,s: ImageFont.truetype(p,s)
photo=Image.open('/home/box/agent-data/agents/debb314d-ebee-4f14-8957-ca54a94658d6/attachments/b26804a23dd52602113d57c961b5a48c9ec089230d8ee8e8028a60868f3c2a00.jpg').convert('RGB')
PS=740; PY=520
import os
NF=len(os.listdir('cfg'))
mask=Image.new('L',(PS,PS),0); ImageDraw.Draw(mask).rounded_rectangle((0,0,PS,PS),48,fill=255)
def ease(t): t=max(0,min(1,t)); return 1-(1-t)**3
def layer(draw_fn,size=(W,H)):
    im=Image.new('RGBA',size,(0,0,0,0)); draw_fn(ImageDraw.Draw(im)); return im
def fit(t,sz,mw):
    while ImageFont.truetype(B,sz).getlength(t)>mw: sz-=2
    return ImageFont.truetype(B,sz)
def ctext(d,y,s,font,fill):
    w=d.textlength(s,font=font); d.text(((W-w)/2,y),s,font=font,fill=fill)
header=layer(lambda d:(ctext(d,70,'BONNEVILLE EQUIPMENT',f(B,72),CH),d.rectangle((390,165,690,171),fill=OR),ctext(d,190,'Authorized Kubota Dealer',f(B,42),OR)))
title=layer(lambda d:(ctext(d,290,'Meet Jordan McAnarney',fit('Meet Jordan McAnarney',88,980),CH),ctext(d,400,'Commercial Sales | SLC East',f(R,42),GR)))
def icons(d):
    cx=[230,540,850]; y=1300; fl=f(B,40)
    for x,lab in zip(cx,['Sales','Rentals','Service']):
        d.ellipse((x-60,y,x+60,y+120),fill=OR)
    x=230 # tag
    d.polygon([(x-30,y+30),(x+10,y+30),(x+35,y+60),(x+10,y+90),(x-30,y+90)],fill='white'); d.ellipse((x-20,y+52,x-6,y+66),fill=OR)
    x=540 # calendar
    d.rectangle((x-34,y+32,x+34,y+90),fill='white'); d.rectangle((x-34,y+32,x+34,y+46),fill=CH)
    for i in range(3):
        for j in range(2): d.rectangle((x-24+i*18,y+54+j*16,x-14+i*18,y+64+j*16),fill=OR)
    x=850 # wrench
    d.line((x-28,y+88,x+18,y+42),fill='white',width=16); d.ellipse((x+2,y+20,x+42,y+60),fill='white'); d.ellipse((x+16,y+24,x+36,y+44),fill=OR)
    for x,lab in zip(cx,['Sales','Rentals','Service']):
        w=d.textlength(lab,font=fl); d.text((x-w/2,y+135),lab,font=fl,fill=CH)
    ctext(d,1510,'Tractors, excavators, loaders and more.',f(R,42),CH)
ic=layer(icons)
contact=layer(lambda d:ctext(d,1810,'801.554.7740 | jordan@bec1.com | www.bec1.com',f(B,36),CH))
def button(scale):
    bw,bh=int(640*scale),int(140*scale)
    im=Image.new('RGBA',(bw,bh),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle((0,0,bw-1,bh-1),bh//2,fill=OR)
    fn=f(B,int(64*scale)); s='Get a Quote'; w=d.textlength(s,font=fn); d.text(((bw-w)/2,bh/2),s,font=fn,fill='white',anchor='lm' if False else 'mm') if False else d.text((bw/2,bh/2),s,font=fn,fill='white',anchor='mm')
    return im
def put(fr,lay,t0,t,dy=40):
    a=ease((t-t0)/0.6)
    if a<=0: return
    l=lay.copy(); l.putalpha(l.getchannel('A').point(lambda v:int(v*a)))
    fr.alpha_composite(l,(0,int(dy*(1-a))))
p=subprocess.Popen(['ffmpeg','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-movflags','+faststart','jordan-mcanarney-ad-grok.mp4'],stdin=subprocess.PIPE)
for i in range(N):
    t=i/FPS; fr=Image.new('RGBA',(W,H),(255,255,255,255))
    put(fr,header,0.0,t); put(fr,title,0.3,t)
    a=ease((t-0.6)/0.7)
    if a>0:
        k=min(NF,max(1,int((t-0.6)*FPS)+1))
        ph=Image.open(f'cfg/{k:04d}.png').convert('RGBA')
        ph.putalpha(mask.point(lambda v:int(v*a)))
        fr.alpha_composite(ph,((W-PS)//2,PY+int(40*(1-a))))
    put(fr,ic,1.0,t); 
    a=ease((t-1.3)/0.6)
    if a>0:
        sc=1+0.04*math.sin(max(0,t-2)*2*math.pi/1.2)
        b=button(sc); b.putalpha(b.getchannel('A').point(lambda v:int(v*a)))
        fr.alpha_composite(b,((W-b.width)//2,1665-b.height//2))
    put(fr,contact,1.6,t)
    rgb=fr.convert('RGB'); p.stdin.write(rgb.tobytes())
    if i==165: rgb.save('poster-grok.png')
p.stdin.close(); p.wait()
