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
    # Example one-pager mock (generic placeholders, no real business)
    d.rounded_rectangle((x,y,x+w,y+h),44,fill=INK)
    sx0,sy0,sx1,sy1=x+14,y+14,x+w-14,y+h-14
    d.rounded_rectangle((sx0,sy0,sx1,sy1),32,fill=CARD)
    d.rounded_rectangle(((sx0+sx1)//2-40,sy0+12,(sx0+sx1)//2+40,sy0+30),9,fill=INK)
    p=20;cy=sy0+48
    tf=fo(17,600);tt="EXAMPLE";tw=d.textlength(tt,font=tf)
    d.rounded_rectangle((sx0+p,cy,sx0+p+tw+24,cy+30),15,fill=LIMES);d.text((sx0+p+12,cy+15),tt,font=tf,fill=LIMED,anchor='lm');cy+=42
    d.text((sx0+p,cy),"Your Shop",font=fb(30,720),fill=INK);cy+=42
    sf=fo(17,500)
    for ln in ["Open today 9\u20135","123 Main St","(555) 010-0000"]:
        d.text((sx0+p,cy),ln,font=sf,fill=MUT);cy+=24
    cy+=8
    # photo tiles
    ph=int(h*0.13);tw2=(sx1-sx0-2*p-10)//2
    for i in range(2):
        bx=sx0+p+i*(tw2+10)
        d.rounded_rectangle((bx,cy,bx+tw2,cy+ph),12,fill=PURS)
        d.ellipse((bx+tw2//2-16,cy+ph//2-16,bx+tw2//2+16,cy+ph//2+16),fill=LIME)
    cy+=ph+14
    # tap to call
    d.rounded_rectangle((sx0+p,cy,sx1-p,cy+52),26,fill=PUR)
    d.text(((sx0+sx1)//2,cy+26),"Tap to call",font=fo(21,600),fill=PAPER,anchor='mm');cy+=66
    # map embed
    mh=max(60,min(int(h*0.2),sy1-24-cy))
    d.rounded_rectangle((sx0+p,cy,sx1-p,cy+mh),14,fill=PAPER2)
    for k in range(1,4):
        d.line((sx0+p+k*(sx1-sx0-2*p)//4,cy+6,sx0+p+k*(sx1-sx0-2*p)//4-30,cy+mh-6),fill=LINE,width=3)
    d.line((sx0+p+6,cy+mh//2,sx1-p-6,cy+mh//2+10),fill=LINE,width=3)
    mx,my=(sx0+sx1)//2,cy+mh//2
    d.ellipse((mx-14,my-30,mx+14,my-2),fill=PUR);d.polygon([(mx-12,my-12),(mx+12,my-12),(mx,my+6)],fill=PUR)
    d.ellipse((mx-5,my-21,mx+5,my-11),fill=CARD)
    cy+=mh+12
    while cy+8<sy1-24:
        d.rectangle((sx0+p,cy,sx1-p-30,cy+4),fill=(205,196,186));cy+=12

def build(H,out):
    W=1080;M=72;sq=H<1200
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
    d.ellipse((W-330,-210,W+150,270),fill=LIME)
    lh=110 if sq else 140
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    y=36 if sq else 52;im.paste(lg,(M,y),lg)
    px=M+lg.width+28;pf=fo(26,600);pt="FOR THE TRADES"
    pw=d.textlength(pt,font=pf)+48;pyc=y+lh//2
    d.rounded_rectangle((px,pyc-26,px+pw,pyc+26),26,fill=LIMES);d.text((px+24,pyc),pt,font=pf,fill=LIMED,anchor='lm')
    y+=lh+(22 if sq else 40)
    hf=fb(66 if sq else 78,720)
    for ln,col in [("Built with your hands.",INK),("Your website should",INK),("work as hard.",PUR)]:
        assert d.textlength(ln,font=hf)<W-2*M,ln
        d.text((M,y),ln,font=hf,fill=col);y+=int(hf.size*1.08)
    y+=(16 if sq else 32)
    bf=fo(30 if sq else 34,500);fh=96 if sq else 110;fy=H-fh
    blines=["Plumbers. Electricians. Landscapers.","Auto repair. Shops."]
    bh=len(blines)*int(bf.size*1.3)
    midh=fy-(22 if sq else 40)-bh-(20 if sq else 36)-y
    pwid=int(midh*0.5) if not sq else int(midh*0.62);phone(d,M,y,pwid,midh,sq)
    sx=M+pwid+40;sw=W-M-sx
    steps=[("We fix the site you have","\u2713 Broken, slow, not secure"),("We build the one you don\u2019t","\u2713 Real photos, tap-to-call"),("You see it before you pay","\u2713 Preview first")]
    gap=18;ch=(midh-2*gap)//3;stf=fb(30 if sq else 34,720);sf=fo(24 if sq else 27,600)
    for i,(t,fx) in enumerate(steps):
        cy=y+i*(ch+gap)
        d.rounded_rectangle((sx,cy,sx+sw,cy+ch),24,fill=CARD,outline=LINE,width=2)
        tx=sx+28;ls=wrap(d,t,stf,sw-56);lhh=int(stf.size*1.15)
        tot=len(ls)*lhh+14+40;ty=cy+(ch-tot)//2
        assert tot<ch-12,(out,t)
        for l in ls: d.text((tx,ty),l,font=stf,fill=INK);ty+=lhh
        ty+=14;fw=d.textlength(fx,font=sf)+32
        assert fw<sw-56,(out,fx)
        d.rounded_rectangle((tx,ty,tx+fw,ty+40),20,fill=LIMES)
        d.text((tx+16,ty+20),fx,font=sf,fill=LIMED,anchor='lm')
    y+=midh+(20 if sq else 36)
    for ln in blines:
        assert d.textlength(ln,font=bf)<W-2*M,ln
        d.text((M,y),ln,font=bf,fill=PURD);y+=int(bf.size*1.3)
    assert y<fy-6,(out,y,fy)
    d.rectangle((0,fy,W,H),fill=PUR)
    d.text((M,fy+fh//2),"patchworkhelp.com",font=fb(44,720),fill=PAPER,anchor='lm')
    d.text((W-M,fy+fh//2),"Salt Lake City & West Jordan",font=fo(26,500),fill=LIMES,anchor='rm')
    im.save(out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
