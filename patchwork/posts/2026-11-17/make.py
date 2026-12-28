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
    # Call log mock, labeled EXAMPLE
    d.rounded_rectangle((x,y,x+w,y+h),28,fill=CARD,outline=LINE,width=2)
    p=26;cy=y+26
    tf=fo(16,600);tt="EXAMPLE";tw=d.textlength(tt,font=tf)
    d.rounded_rectangle((x+p,cy,x+p+tw+22,cy+28),14,fill=LIMES);d.text((x+p+11,cy+14),tt,font=tf,fill=LIMED,anchor='lm');cy+=44
    d.text((x+p,cy),"Calls",font=fb(28,720),fill=INK);cy+=36
    d.text((x+p,cy),"Your Shop · Today",font=fo(19,500),fill=MUT);cy+=34
    d.line((x+p,cy,x+w-p,cy),fill=LINE,width=2);cy+=16
    rows=[("7:42 AM · New call","Answered",PURS,PURD),("10:15 AM · New call","Written down",LIMES,LIMED),("12:30 PM · New lead","Time booked",PURS,PURD),("3:05 PM · New call","Answered",PURS,PURD),("6:50 PM · New lead","Time booked",LIMES,LIMED)]
    if sq: rows=rows[:4]
    rh=(y+h-p-cy)//len(rows)
    rh=min(rh,78)
    for n,s,bg,fg in rows:
        d.text((x+p,cy+rh//2-14),n,font=fo(20,600),fill=INK,anchor='lm')
        sf=fo(16,600);sw=d.textlength(s,font=sf)+22
        d.rounded_rectangle((x+p,cy+rh//2+2,x+p+sw,cy+rh//2+30),14,fill=bg)
        d.text((x+p+11,cy+rh//2+16),s,font=sf,fill=fg,anchor='lm')
        cy+=rh
        if cy<y+h-p-10: d.line((x+p,cy-4,x+w-p,cy-4),fill=LINE,width=1)

def build(H,out):
    W=1080;M=72;sq=H<1200
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
    d.ellipse((W-330,-210,W+150,270),fill=LIME)
    lh=110 if sq else 140
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    y=36 if sq else 52;im.paste(lg,(M,y),lg)
    px=M+lg.width+28;pf=fo(26,600);pt="PATCHWORK ASSISTANT"
    pw=d.textlength(pt,font=pf)+48;pyc=y+lh//2
    d.rounded_rectangle((px,pyc-26,px+pw,pyc+26),26,fill=LIMES);d.text((px+24,pyc),pt,font=pf,fill=LIMED,anchor='lm')
    y+=lh+(22 if sq else 40)
    hf=fb(60 if sq else 70,720)
    for ln,col in [("A missed call is",INK),("someone calling",INK),("somebody else.",PUR)]:
        assert d.textlength(ln,font=hf)<W-2*M,ln
        d.text((M,y),ln,font=hf,fill=col);y+=int(hf.size*1.08)
    y+=(16 if sq else 28)
    bf=fo(28 if sq else 32,500);fh=96 if sq else 110;fy=H-fh
    blines=["Hands full on a job? PatchWork Assistant","answers, writes it down, books the time."]
    bh=len(blines)*int(bf.size*1.3)
    midh=fy-(22 if sq else 36)-bh-(18 if sq else 32)-y
    pwid=int((1080-144)*0.42);phone(d,M,y,pwid,midh,sq)
    sx=M+pwid+40;sw=W-M-sx
    steps=[("It answers","\u2713 Answered"),("It writes it down","\u2713 Written down"),("It books the time","\u2713 Time booked")]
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
