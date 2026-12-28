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
    # Handoff mock: written scope sheet + "yours" handoff, labeled EXAMPLE
    d.rounded_rectangle((x,y,x+w,y+h),28,fill=CARD,outline=LINE,width=2)
    p=26;cy=y+26
    tf=fo(16,600);tt="EXAMPLE";tw=d.textlength(tt,font=tf)
    d.rounded_rectangle((x+p,cy,x+p+tw+22,cy+28),14,fill=LIMES);d.text((x+p+11,cy+14),tt,font=tf,fill=LIMED,anchor='lm');cy+=44
    d.text((x+p,cy),"Written scope",font=fb(28,720),fill=INK);cy+=36
    d.text((x+p,cy),"Your Shop",font=fo(19,500),fill=MUT);cy+=34
    d.line((x+p,cy,x+w-p,cy),fill=LINE,width=2);cy+=18
    items=["Mobile-friendly site","Hours, address, phone","Real photos","Click-to-call","Contact form","Google Maps embed"]
    if sq: items=items[:4]
    for it in items:
        d.rounded_rectangle((x+p,cy,x+p+22,cy+22),6,fill=LIMES,outline=LIMED,width=2)
        d.text((x+p+5,cy+11),"\u2713",font=fo(16,700),fill=LIMED,anchor='lm')
        d.text((x+p+34,cy+11),it,font=fo(18,500),fill=INK,anchor='lm');cy+=36
    cy+=8;d.line((x+p,cy,x+w-p,cy),fill=LINE,width=2);cy+=18
    # handoff block at bottom
    bh=int(h*0.22) if not sq else int(h*0.26)
    by=max(cy,y+h-p-bh)
    d.rounded_rectangle((x+p,by,x+w-p,y+h-p),20,fill=PURS)
    d.text((x+p+18,by+18),"Handoff",font=fo(18,600),fill=PURD)
    d.text((x+p+18,by+46),"Live site",font=fb(24,720),fill=INK)
    d.text((x+p+18,by+78),"or the files.",font=fb(24,720),fill=INK)
    fy2=y+h-p-46
    if fy2>by+112:
        d.rounded_rectangle((x+p+18,fy2,x+p+18+d.textlength("Yours",font=fo(20,600))+32,fy2+32),16,fill=PUR)
        d.text((x+p+34,fy2+16),"Yours",font=fo(20,600),fill=PAPER,anchor='lm')

def build(H,out):
    W=1080;M=72;sq=H<1200
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
    d.ellipse((W-330,-210,W+150,270),fill=LIME)
    lh=110 if sq else 140
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    y=36 if sq else 52;im.paste(lg,(M,y),lg)
    px=M+lg.width+28;pf=fo(26,600);pt="YOU OWN IT"
    pw=d.textlength(pt,font=pf)+48;pyc=y+lh//2
    d.rounded_rectangle((px,pyc-26,px+pw,pyc+26),26,fill=LIMES);d.text((px+24,pyc),pt,font=pf,fill=LIMED,anchor='lm')
    y+=lh+(22 if sq else 40)
    hf=fb(66 if sq else 78,720)
    for ln,col in [("Written down first.",INK),("When it\u2019s done,",INK),("it\u2019s yours.",PUR)]:
        assert d.textlength(ln,font=hf)<W-2*M,ln
        d.text((M,y),ln,font=hf,fill=col);y+=int(hf.size*1.08)
    y+=(16 if sq else 28)
    bf=fo(28 if sq else 32,500);fh=96 if sq else 110;fy=H-fh
    blines=["A written scope before any work starts.","Then the live site or the files are yours."]
    bh=len(blines)*int(bf.size*1.3)
    midh=fy-(22 if sq else 36)-bh-(18 if sq else 32)-y
    pwid=int((1080-144)*0.42);phone(d,M,y,pwid,midh,sq)
    sx=M+pwid+40;sw=W-M-sx
    steps=[("Scope in writing","\u2713 Before work starts"),("You see a preview","\u2713 1\u20132 revision rounds"),("Handoff","\u2713 Live site or files")]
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
    y+=midh+(18 if sq else 32)
    for ln in blines:
        assert d.textlength(ln,font=bf)<W-2*M,ln
        d.text((M,y),ln,font=bf,fill=PURD);y+=int(bf.size*1.3)
    assert y<fy-6,(out,y,fy)
    d.rectangle((0,fy,W,H),fill=PUR)
    d.text((M,fy+fh//2),"patchworkhelp.com",font=fb(44,720),fill=PAPER,anchor='lm')
    d.text((W-M,fy+fh//2),"Salt Lake City & West Jordan",font=fo(26,500),fill=LIMES,anchor='rm')
    im.save(out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
