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
PAPER=(246,241,232);CARD=(255,253,248);INK=(26,18,36);MUT=(98,88,108);LINE=(226,216,203)
PUR=(108,43,217);PURD=(58,21,116);LIME=(142,224,74);LIMED=(47,122,24);LIMES=(233,248,216)
LOGO=Image.open('/workspace/patchwork/logo/patchwork-logo.png').convert('RGBA')
def wrap(d,t,f,w):
    out=[];cur=""
    for wd in t.split():
        tr=(cur+" "+wd).strip()
        if d.textlength(tr,font=f)<=w: cur=tr
        else: out.append(cur);cur=wd
    return out+[cur]

def note(d,x,y,w,h,sq):
    # "What we found" note mock, labeled EXAMPLE, placeholders only
    d.rounded_rectangle((x,y,x+w,y+h),28,fill=CARD,outline=LINE,width=2)
    p=26;cy=y+26
    tf=fo(16,600);tt="EXAMPLE";tw=d.textlength(tt,font=tf)
    d.rounded_rectangle((x+p,cy,x+p+tw+22,cy+28),14,fill=LIMES);d.text((x+p+11,cy+14),tt,font=tf,fill=LIMED,anchor='lm');cy+=44
    d.text((x+p,cy),"What we found",font=fb(28,720),fill=INK);cy+=36
    d.text((x+p,cy),"For: Your Shop Name",font=fo(19,500),fill=MUT);cy+=34
    d.line((x+p,cy,x+w-p,cy),fill=LINE,width=2);cy+=18
    fields=[("The problem","The domain expired."),("Next","A short mock of your shop.")]
    fields.append(("If it isn't  useful","We stop."))
    lf=fo(16,600);vf=fo(21,500);iw=w-2*p
    for lab,val in fields:
        d.text((x+p,cy),lab.upper().replace("  ","\u2002"),font=lf,fill=PUR);cy+=26
        for l in wrap(d,val,vf,iw): d.text((x+p,cy),l,font=vf,fill=INK);cy+=28
        cy+=16
    by=y+h-p-52
    assert cy<by-6,(cy,by)
    bt="See the preview";bf2=fo(22,600);bw=d.textlength(bt,font=bf2)+48
    d.rounded_rectangle((x+w-p-bw,by,x+w-p,by+52),26,fill=LIME);d.text((x+w-p-bw/2,by+26),bt,font=bf2,fill=INK,anchor='mm')

def build(H,out):
    W=1080;M=72;sq=H<1200
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
    d.ellipse((W-330,-210,W+150,270),fill=LIME)
    lh=110 if sq else 140
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    y=36 if sq else 52;im.paste(lg,(M,y),lg)
    px=M+lg.width+28;pf=fo(26,600);pt="STRAIGHT ANSWER"
    pw=d.textlength(pt,font=pf)+48;pyc=y+lh//2
    d.rounded_rectangle((px,pyc-26,px+pw,pyc+26),26,fill=LIMES);d.text((px+24,pyc),pt,font=pf,fill=LIMED,anchor='lm')
    y+=lh+(22 if sq else 40)
    hf=fb(60 if sq else 70,720)
    for ln,col in [("First, we tell you",INK),("what's actually",INK),("broken.",PUR)]:
        assert d.textlength(ln,font=hf)<W-2*M,ln
        d.text((M,y),ln,font=hf,fill=col);y+=int(hf.size*1.08)
    y+=(16 if sq else 28)
    bf=fo(28 if sq else 32,500);fh=96 if sq else 110;fy=H-fh
    blines=["The note we send names the actual problem.","A short mock of your shop, not a pitch deck."]
    bh=len(blines)*int(bf.size*1.3)
    midh=fy-(22 if sq else 36)-bh-(18 if sq else 32)-y
    pwid=int((1080-144)*0.42);note(d,M,y,pwid,midh,sq)
    sx=M+pwid+40;sw=W-M-sx
    cards=[("No site","Just a phone number on Google."),("A dead link","The booking page goes nowhere."),("A security warning","The browser says \u201cnot secure.\u201d"),("Desktop-only","Tiny text, no tap-to-call.")]
    gap=12 if sq else 16;n=len(cards);ch=(midh-(n-1)*gap)//n
    stf=fb(28 if sq else 32,720);sf=fo(21 if sq else 24,500)
    for i,(t,sub) in enumerate(cards):
        cy=y+i*(ch+gap)
        d.rounded_rectangle((sx,cy,sx+sw,cy+ch),22,fill=CARD,outline=LINE,width=2)
        d.rounded_rectangle((sx,cy+18,sx+8,cy+ch-18),4,fill=PUR)
        tx=sx+30;ls=wrap(d,t,stf,sw-60);lhh=int(stf.size*1.15)
        ss=wrap(d,sub,sf,sw-60);slh=int(sf.size*1.25)
        tot=len(ls)*lhh+6+len(ss)*slh;ty=cy+(ch-tot)//2
        assert tot<ch-10,(out,t,tot,ch)
        for l in ls: d.text((tx,ty),l,font=stf,fill=INK);ty+=lhh
        ty+=6
        for l in ss: d.text((tx,ty),l,font=sf,fill=MUT);ty+=slh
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
