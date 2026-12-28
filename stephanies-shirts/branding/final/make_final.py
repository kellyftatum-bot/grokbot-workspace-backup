# Stephanie's Shirts — final Etsy set (Direction C). Change NAME / TAGLINE and re-run.
NAME="Stuff by Steph"
TAGLINE="Shirts with personality, printed just for you."
HANDLE="StuffByStephHQ"  # Etsy shop handle shown in the mockup only; update when the new handle is set
SPLIT=False  # True: last word on a spaced-caps second line; False: whole name in script
# ------------------------------------------------------------------
import os,math
HERE=os.path.dirname(os.path.abspath(__file__))
src=open(os.path.join(HERE,'..','make_brand.py')).read()
src=src[:src.index('OUT=D')]
src=src.replace('NAME="',"NAME=__NAME__#\"",1).replace('TAGLINE="',"TAGLINE=__TAG__#\"",1)
src=src.replace("D=os.path.dirname(os.path.abspath(__file__))","D=os.path.join(HERE,'..')")
g={'__NAME__':NAME,'__TAG__':TAGLINE,'HERE':HERE,'__file__':os.path.join(HERE,'..','make_brand.py')};exec(src,g)
globals().update({k:v for k,v in g.items() if k not in ('NAME','TAGLINE')})
from PIL import Image,ImageDraw
P={k:hx(v) for k,v in PAL['C'].items()}
WW,OAT,COC,ROSE,SAGE,TAU=P['warm white'],P['oat'],P['cocoa'],P['dusty rose'],P['sage'],P['taupe']
words=NAME.replace("’","'").split()
TOP=" ".join(words[:-1]) if (SPLIT and len(words)>1) else NAME;BOT=words[-1] if (SPLIT and len(words)>1) else ""
OUT=HERE
def C_word(d,cx,y,maxw,col,col2,scale=1.0):
    f1=fit(d,TOP,lambda s:DAN(s,500),int(200*scale),maxw)
    d.text((cx,y),TOP,font=f1,fill=col,anchor='mt');y+=int(f1.size*1.12)
    if BOT:
        f2=fit(d,BOT.upper(),lambda s:NUN(s,300),int(60*scale),maxw*0.55,track=int(30*scale))
        ctext(d,cx,y,BOT.upper(),f2,col2,track=int(30*scale));y+=f2.size
    return y
def tee(d,cx,cy,s,lw,col=COC,heart=ROSE):
    d.line(tee_pts(cx,cy,s),fill=col,width=lw,joint='curve')
    if heart: d.polygon(heart_pts(cx,cy+s*0.035,s*0.26),fill=heart)
def save(im,fn,size=None):
    if size: im=im.resize(size,Image.LANCZOS)
    im.convert('RGB').save(os.path.join(OUT,fn),optimize=True)
# --- shop icon: icon-only (primary) and with name ---
def icon_only(N):
    s=N*S;im=Image.new('RGB',(s,s),OAT);d=ImageDraw.Draw(im)
    d.ellipse((s*0.06,s*0.06,s*0.94,s*0.94),fill=WW);tee(d,s/2,s*0.50,s*0.62,int(s*0.016));return im
def icon_name(N):
    s=N*S;im=Image.new('RGB',(s,s),WW);d=ImageDraw.Draw(im)
    tee(d,s/2,s*0.30,s*0.30,int(s*0.010))
    C_word(d,s/2,s*0.50,s*0.74,COC,TAU,1.25*S*N/1000);return im
for N,fn in ((1000,'shop-icon-1000.png'),(500,'shop-icon.png')): save(icon_only(1000),fn,(N,N))
for N,fn in ((1000,'shop-icon-name-1000.png'),(500,'shop-icon-name.png')): save(icon_name(1000),fn,(N,N))
# --- big banner 3360x840 (4:1), key content in center ~1680 px ---
def banner_big():
    W,H=3360,840;im=Image.new('RGB',(W,H),WW);d=ImageDraw.Draw(im)
    d.rectangle((0,H-14,W,H),fill=OAT)
    # group: icon | text, centered
    f1=fit(d,TOP,lambda s:DAN(s,500),230,1100);f2=NUN(54,300);f3=NUN(44,400)
    tw=max(d.textlength(TOP,font=f1),sum(d.textlength(c,font=f2) for c in BOT.upper())+26*(len(BOT)-1),d.textlength(TAGLINE,font=f3))
    iw=330;gap=90;gw=iw+gap+tw;x0=(W-gw)/2
    tee(d,x0+iw/2,H/2,iw,11)
    tx=x0+iw+gap;y=H/2-((f1.size*1.25+f2.size+40) if BOT else f1.size*1.38)/2-(f3.size)/2-10
    d.text((tx,y),TOP,font=f1,fill=COC);y+=int(f1.size*1.25)
    x=tx;asc,_=f2.getmetrics()
    for c in BOT.upper(): d.text((x,y+asc),c,font=f2,fill=TAU,anchor='ls');x+=d.textlength(c,font=f2)+26
    y=(y+f2.size+40) if BOT else (y-int(f1.size*1.25)+int(f1.size*1.38));d.text((tx,y),TAGLINE,font=f3,fill=COC)
    assert x0>(W-1800)/2,('group too wide',gw)
    return im
bb=banner_big();save(bb,'banner-big.png');save(bb,'banner-big-1600.png',(1600,400))
# --- mini banner 1600x213 ---
def banner_mini(W=1600,H=213):
    k=W/1600;im=Image.new('RGB',(W,H),WW);d=ImageDraw.Draw(im);d.rectangle((0,H-int(6*k),W,H),fill=OAT)
    f1=fit(d,TOP,lambda s:DAN(s,500),int(84*k),int(520*k));f2=NUN(int(26*k),300);f3=NUN(int(24*k),400)
    bw=(sum(d.textlength(c,font=f2) for c in BOT.upper())+12*k*(len(BOT)-1)) if BOT else 0
    iw=int(120*k);g1=int(36*k);g2=int(50*k)
    w1=d.textlength(TOP,font=f1);w3=d.textlength(TAGLINE,font=f3)
    gw=iw+g1+max(w1,bw)+g2+int(2*k)+g2+w3;x=(W-gw)/2
    tee(d,x+iw/2,H/2,iw,max(2,int(5*k)));x+=iw+g1
    ty=(H/2-(f1.size*1.18+f2.size)/2-4*k) if BOT else (H/2-f1.size*0.62);d.text((x,ty),TOP,font=f1,fill=COC)
    bx=x+(w1-bw)/2 if w1>bw else x;asc,_=f2.getmetrics();yy=ty+f1.size*1.18
    for c in BOT.upper(): d.text((bx,yy+asc),c,font=f2,fill=TAU,anchor='ls');bx+=d.textlength(c,font=f2)+12*k
    x+=max(w1,bw)+g2;d.line((x,H*0.3,x,H*0.7),fill=OAT,width=max(1,int(2*k)));x+=g2
    d.text((x,H/2),TAGLINE,font=f3,fill=TAU,anchor='lm')
    assert gw<W-40*k,gw
    return im
save(banner_mini(),'banner-mini.png');save(banner_mini(1200,160),'banner-mini-1200.png')
# --- brand mark (inserts) + transparent print version ---
SHORT=TOP  # short name: first part of NAME
def mark(N,bg):
    im=Image.new('RGBA',(N,N),bg);d=ImageDraw.Draw(im)
    tee(d,N/2,N*0.38,N*0.46,int(N*0.014),COC+(255,),ROSE+(255,))
    f=fit(d,SHORT,lambda s:DAN(s,600),int(N*0.17),N*0.80);d.text((N/2,N*0.70),SHORT,font=f,fill=COC+(255,),anchor='mm')
    return im
m=mark(2400,WW+(255,));save(m,'brand-mark.png',(1200,1200))
mp=mark(4000,(0,0,0,0)).resize((2000,2000),Image.LANCZOS);mp=mp.crop(mp.getbbox());c=Image.new('RGBA',(2000,int(2000*mp.height/mp.width)),(0,0,0,0))
mp=mp.resize(c.size,Image.LANCZOS);mp.save(os.path.join(OUT,'brand-mark-print.png'))
# --- palette ---
def palette():
    W,H=1600,700;im=Image.new('RGB',(W,H),WW);d=ImageDraw.Draw(im)
    d.text((80,60),f"{NAME} · palette",font=FRA(54,450),fill=COC)
    items=list(PAL['C'].items());sw=220;gx=(W-160-sw*6)/5
    for i,(n,h) in enumerate(items):
        x=80+i*(sw+gx);d.rounded_rectangle((x,180,x+sw,480),20,fill=hx(h),outline=OAT,width=3)
        d.text((x,505),n.title(),font=NUN(30,600),fill=COC);d.text((x,550),h.upper(),font=NUN(28,400),fill=TAU)
    d.text((80,630),"Fonts: Dancing Script (name) · Nunito Sans (caps, tagline) — SIL OFL",font=NUN(26,400),fill=TAU)
    im.save(os.path.join(OUT,'palette.png'))
palette()
# --- preview board: Etsy-like desktop + mobile mockups ---
def board():
    B=Image.new('RGB',(2200,1500),(236,233,228));d=ImageDraw.Draw(B)
    d.text((60,30),"Etsy shop mockup — desktop (left) and approx. mobile crop (right)",font=NUN(34,600),fill=(60,50,45))
    # desktop frame 1400 wide
    X,Y,DW=60,100,1400;d.rounded_rectangle((X,Y,X+DW,Y+1340),18,fill='white')
    d.rectangle((X,Y,X+DW,Y+56),fill=(245,245,245));[d.ellipse((X+20+i*26,Y+20,X+36+i*26,Y+36),fill=c) for i,c in enumerate([(240,100,90),(240,190,80),(110,190,100)])]
    d.rounded_rectangle((X+120,Y+14,X+DW-40,Y+42),14,fill='white');d.text((X+140,Y+28),"etsy.com/shop/"+HANDLE,font=NUN(20,400),fill=(120,120,120),anchor='lm')
    bn=Image.open(os.path.join(OUT,'banner-big-1600.png')).resize((DW,350));B.paste(bn,(X,Y+56))
    ic=Image.open(os.path.join(OUT,'shop-icon.png')).resize((150,150));B.paste(ic,(X+60,Y+450))
    d.text((X+240,Y+460),HANDLE,font=NUN(40,700),fill=(30,30,30))
    d.text((X+240,Y+515),TAGLINE,font=NUN(24,400),fill=(90,90,90))
    d.text((X+240,Y+552),"5.0 star rating  ·  Utah, United States",font=NUN(22,400),fill=(120,120,120))
    for i in range(4):
        x=X+60+i*325;d.rounded_rectangle((x,Y+660,x+300,Y+960),10,fill=(240,236,230));tee(d,x+150,Y+800,150,4,TAU,None)
        d.rectangle((x,Y+975,x+240,Y+995),fill=(225,225,225));d.rectangle((x,Y+1005,x+120,Y+1025),fill=(225,225,225))
    d.text((X+60,Y+1080),"Mini banner option:",font=NUN(24,600),fill=(90,90,90))
    mb=Image.open(os.path.join(OUT,'banner-mini.png')).resize((DW-120,int((DW-120)*213/1600)));B.paste(mb,(X+60,Y+1120))
    # mobile frame 390x844 scaled 1.0
    MX,MY,MW,MH=1560,100,420,880;d.rounded_rectangle((MX,MY,MX+MW,MY+MH),40,fill='white',outline=(40,40,40),width=10)
    big=Image.open(os.path.join(OUT,'banner-big-1600.png'));cw=int(400*(MW-30)/180);cw=min(1600,int(400*2.2))
    crop=big.crop(((1600-cw)//2,0,(1600+cw)//2,400)).resize((MW-30,int((MW-30)*400/cw)));B.paste(crop,(MX+15,MY+60))
    yy=MY+60+crop.height+20;B.paste(Image.open(os.path.join(OUT,'shop-icon.png')).resize((90,90)),(MX+30,yy))
    d.text((MX+135,yy+12),HANDLE,font=NUN(22,700),fill=(30,30,30));d.text((MX+135,yy+44),"5.0 star rating",font=NUN(20,400),fill=(120,120,120))
    for i in range(4):
        x=MX+30+(i%2)*185;y=yy+130+(i//2)*230;d.rounded_rectangle((x,y,x+170,y+200),10,fill=(240,236,230));tee(d,x+85,y+100,90,3,TAU,None)
    d.text((MX,MY+MH+20),"Mobile: Etsy crops the big banner's sides;\nname + icon stay in the center.",font=NUN(22,400),fill=(90,90,90))
    # small-size icon checks
    d.text((1560,1080),"Shop icon at small sizes:",font=NUN(24,600),fill=(60,50,45))
    x=1560
    for fn in ('shop-icon.png','shop-icon-name.png'):
        for sz in (100,64,40):
            B.paste(Image.open(os.path.join(OUT,fn)).resize((sz,sz),Image.LANCZOS),(x,1130 if fn=='shop-icon.png' else 1250));x+=sz+20
        x=1560
    d.text((1830,1160),"icon only",font=NUN(20),fill=(90,90,90));d.text((1830,1280),"with name",font=NUN(20),fill=(90,90,90))
    B.save(os.path.join(OUT,'etsy-preview-board.png'))
board()
