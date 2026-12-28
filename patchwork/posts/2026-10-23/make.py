from PIL import Image,ImageDraw,ImageFont
G="/usr/share/fonts/truetype/sand-box/google/"
BR=G+"Bricolage Grotesque/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf";OU=G+"Outfit/Outfit-VariableFont_wght.ttf"
def fb(sz,w=720):
    f=ImageFont.truetype(BR,sz)
    try: f.set_variation_by_axes([min(96,max(12,sz)),w,100])
    except Exception: pass
    return f
def fo(sz,w=500):
    f=ImageFont.truetype(OU,sz)
    try: f.set_variation_by_axes([w])
    except Exception: pass
    return f
PAPER=(246,241,232);PAPER2=(239,231,219);CARD=(255,253,248);INK=(26,18,36);MUT=(98,88,108);LINE=(226,216,203)
PUR=(108,43,217);PURD=(58,21,116);PURS=(239,230,251);LIME=(142,224,74);LIMED=(47,122,24);LIMES=(233,248,216)
LOGO=Image.open('/workspace/patchwork/logo/patchwork-logo.png').convert('RGBA')
def wrap(d,t,f,w):
    out=[];cur=""
    for wd in t.split():
        tr=(cur+" "+wd).strip()
        if d.textlength(tr,font=f)<=w: cur=tr
        else: out.append(cur);cur=wd
    return out+[cur]
def phone(d,x,y,w,h,sq):
    d.rounded_rectangle((x,y,x+w,y+h),44,fill=INK)
    sx0,sy0,sx1,sy1=x+14,y+14,x+w-14,y+h-14
    d.rounded_rectangle((sx0,sy0,sx1,sy1),32,fill=CARD)
    d.rounded_rectangle(((sx0+sx1)//2-40,sy0+12,(sx0+sx1)//2+40,sy0+30),9,fill=INK)
    iw=sx1-sx0;p=22;cy=sy0+52
    # example tag
    tf=fo(19,600);tt="EXAMPLE PREVIEW";tw=d.textlength(tt,font=tf)
    d.rounded_rectangle((sx0+p,cy,sx0+p+tw+28,cy+34),17,fill=LIMES);d.text((sx0+p+14,cy+17),tt,font=tf,fill=LIMED,anchor='lm');cy+=50
    d.text((sx0+p,cy),"Your shop",font=fb(34,720),fill=INK);cy+=46
    for ww in (0.85,0.6):
        d.rounded_rectangle((sx0+p,cy,sx0+p+int((iw-2*p)*ww),cy+12),6,fill=LINE);cy+=22
    cy+=8
    hh=int(h*(0.2 if sq else 0.24))
    d.rounded_rectangle((sx0+p,cy,sx1-p,cy+hh),18,fill=PURS)
    d.ellipse((sx1-p-hh*0.8,cy+hh*0.15,sx1-p-hh*0.1,cy+hh*0.85),fill=LIME)
    cy+=hh+18
    d.rounded_rectangle((sx0+p,cy,sx1-p,cy+54),27,fill=PUR);d.text(((sx0+sx1)//2,cy+27),"Call now",font=fo(24,600),fill=PAPER,anchor='mm');cy+=72
    bw=(iw-2*p-14)//2
    for i in range(2):
        bx=sx0+p+i*(bw+14);d.rounded_rectangle((bx,cy,bx+bw,cy+70),14,fill=PAPER2)
    cy+=86
    while cy+12<sy1-24:
        d.rounded_rectangle((sx0+p,cy,sx1-p-40,cy+12),6,fill=LINE);cy+=24
def build(H,out):
    W=1080;M=72;sq=H<1200
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
    d.ellipse((W-330,-210,W+150,270),fill=LIME)
    lh=110 if sq else 140
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    y=36 if sq else 52;im.paste(lg,(M,y),lg)
    px=M+lg.width+28;pf=fo(26,600);pt="HOW A JOB GOES"
    pw=d.textlength(pt,font=pf)+48;pyc=y+lh//2
    d.rounded_rectangle((px,pyc-26,px+pw,pyc+26),26,fill=LIMES);d.text((px+24,pyc),pt,font=pf,fill=LIMED,anchor='lm')
    y+=lh+(22 if sq else 40)
    hf=fb(70 if sq else 82,720)
    for i,(ln,col) in enumerate([("See your new site",INK),("before any deposit.",PUR)]):
        assert d.textlength(ln,font=hf)<W-2*M,ln
        d.text((M,y),ln,font=hf,fill=col);y+=int(hf.size*1.08)
    y+=(20 if sq else 40)
    bf=fo(30 if sq else 34,500);fh=96 if sq else 110;fy=H-fh
    body="A short mock of your shop, not a pitch deck. If it isn\u2019t useful, we stop."
    blines=wrap(d,body,bf,W-2*M) if sq else ["A short mock of your shop, not a pitch deck.","If it isn\u2019t useful, we stop."];bh=len(blines)*int(bf.size*1.3)
    midh=fy-(26 if sq else 40)-bh-(22 if sq else 36)-y
    pwid=int(midh*0.5);phone(d,M,y,pwid,midh,sq)
    # steps
    sx=M+pwid+40;sw=W-M-sx;steps=[("01","We look at what\u2019s broken"),("02","You see a preview first"),("03","No deposit until you like the direction")]
    gap=18;ch=(midh-2*gap)//3;nf=fb(40 if sq else 46,720);stf=fb(32 if sq else 36,720)
    for i,(n,t) in enumerate(steps):
        cy=y+i*(ch+gap);hi=(i==1)
        d.rounded_rectangle((sx,cy,sx+sw,cy+ch),24,fill=PURD if hi else CARD,outline=None if hi else LINE,width=2)
        r=34 if sq else 38;ccx=sx+26+r;ccy=cy+ch//2
        d.ellipse((ccx-r,ccy-r,ccx+r,ccy+r),fill=LIME if hi else PURS)
        d.text((ccx,ccy),n,font=fo(28,600),fill=PURD if hi else PUR,anchor='mm')
        tx=ccx+r+22;ls=wrap(d,t,stf,sx+sw-24-tx);lhh=int(stf.size*1.15);ty=ccy-len(ls)*lhh//2
        assert len(ls)*lhh<ch-16,(out,t)
        for l in ls: d.text((tx,ty),l,font=stf,fill=PAPER if hi else INK);ty+=lhh
    y+=midh+(22 if sq else 36)
    for ln in blines: d.text((M,y),ln,font=bf,fill=PURD);y+=int(bf.size*1.3)
    assert y<fy-8,(out,y,fy)
    d.rectangle((0,fy,W,H),fill=PUR)
    d.text((M,fy+fh//2),"patchwork.grok.me",font=fb(44,720),fill=PAPER,anchor='lm')
    d.text((W-M,fy+fh//2),"Here in the valley",font=fo(30,500),fill=LIMES,anchor='rm')
    im.save(out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
