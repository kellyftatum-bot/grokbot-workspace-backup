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
    iw=sx1-sx0;p=20;cy=sy0+48
    # browser bar with not secure
    d.rounded_rectangle((sx0+p,cy,sx1-p,cy+40),20,fill=PAPER2)
    d.ellipse((sx0+p+12,cy+9,sx0+p+34,cy+31),fill=(176,40,40));d.text((sx0+p+23,cy+20),"!",font=fo(17,700),fill=CARD,anchor='mm')
    d.text((sx0+p+42,cy+20),"Not secure",font=fo(19,600),fill=(176,40,40),anchor='lm');cy+=54
    tf=fo(17,600);tt="EXAMPLE";tw=d.textlength(tt,font=tf)
    d.rounded_rectangle((sx0+p,cy,sx0+p+tw+24,cy+30),15,fill=LIMES);d.text((sx0+p+12,cy+15),tt,font=tf,fill=LIMED,anchor='lm');cy+=42
    # cramped desktop layout: tiny text in 3 columns
    cw=(iw-2*p-12)//3
    for i in range(3):
        bx=sx0+p+i*(cw+6);yy=cy
        d.rectangle((bx,yy,bx+cw,yy+int(h*0.09)),fill=LINE);yy+=int(h*0.09)+8
        for k in range(9 if sq else 12):
            d.rectangle((bx,yy,bx+int(cw*(0.9 if k%3 else 0.6)),yy+4),fill=(205,196,186));yy+=10
    cy=yy+16
    # broken booking button
    d.rounded_rectangle((sx0+p,cy,sx1-p,cy+50),12,outline=MUT,width=2)
    d.text(((sx0+sx1)//2,cy+25),"Book online",font=fo(21,500),fill=MUT,anchor='mm')
    d.line((sx0+p+10,cy+25,sx1-p-10,cy+25),fill=(176,40,40),width=3);cy+=62
    d.text(((sx0+sx1)//2,cy+14),"404 page not found",font=fo(18,600),fill=(176,40,40),anchor='mm');cy+=40
    while cy+8<sy1-24:
        d.rectangle((sx0+p,cy,sx1-p-30,cy+4),fill=(205,196,186));cy+=12
def build(H,out):
    W=1080;M=72;sq=H<1200
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
    d.ellipse((W-330,-210,W+150,270),fill=LIME)
    lh=110 if sq else 140
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    y=36 if sq else 52;im.paste(lg,(M,y),lg)
    px=M+lg.width+28;pf=fo(26,600);pt="ALREADY HAVE A SITE?"
    pw=d.textlength(pt,font=pf)+48;pyc=y+lh//2
    d.rounded_rectangle((px,pyc-26,px+pw,pyc+26),26,fill=LIMES);d.text((px+24,pyc),pt,font=pf,fill=LIMED,anchor='lm')
    y+=lh+(22 if sq else 40)
    hf=fb(70 if sq else 82,720)
    for ln,col in [("We\u2019ll fix",INK),("what\u2019s broken.",PUR)]:
        assert d.textlength(ln,font=hf)<W-2*M,ln
        d.text((M,y),ln,font=hf,fill=col);y+=int(hf.size*1.08)
    y+=(20 if sq else 40)
    bf=fo(30 if sq else 34,500);fh=96 if sq else 110;fy=H-fh
    blines=["The note we send names the actual problem.","Then you see a preview first."]
    bh=len(blines)*int(bf.size*1.3)
    midh=fy-(26 if sq else 40)-bh-(22 if sq else 36)-y
    pwid=int(midh*0.5);phone(d,M,y,pwid,midh,sq)
    sx=M+pwid+40;sw=W-M-sx
    steps=[("Booking page goes nowhere","Dead links fixed"),("Browser says \u201cnot secure\u201d","Security warning gone"),("Tiny text on a phone","Easy to read, tap to call")]
    gap=18;ch=(midh-2*gap)//3;stf=fb(30 if sq else 34,720);sf=fo(24 if sq else 27,600)
    for i,(t,fx) in enumerate(steps):
        cy=y+i*(ch+gap)
        d.rounded_rectangle((sx,cy,sx+sw,cy+ch),24,fill=CARD,outline=LINE,width=2)
        tx=sx+28;ls=wrap(d,t,stf,sw-56);lhh=int(stf.size*1.15)
        tot=len(ls)*lhh+14+40;ty=cy+(ch-tot)//2
        assert tot<ch-12,(out,t)
        for l in ls: d.text((tx,ty),l,font=stf,fill=INK);ty+=lhh
        ty+=14;fw=d.textlength("\u2713 "+fx,font=sf)+32
        d.rounded_rectangle((tx,ty,tx+fw,ty+40),20,fill=LIMES)
        d.text((tx+16,ty+20),"\u2713 "+fx,font=sf,fill=LIMED,anchor='lm')
    y+=midh+(22 if sq else 36)
    for ln in blines:
        assert d.textlength(ln,font=bf)<W-2*M
        d.text((M,y),ln,font=bf,fill=PURD);y+=int(bf.size*1.3)
    assert y<fy-8,(out,y,fy)
    d.rectangle((0,fy,W,H),fill=PUR)
    d.text((M,fy+fh//2),"patchwork.grok.me",font=fb(44,720),fill=PAPER,anchor='lm')
    d.text((W-M,fy+fh//2),"Here in the valley",font=fo(30,500),fill=LIMES,anchor='rm')
    im.save(out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
