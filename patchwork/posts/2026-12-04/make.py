from PIL import Image,ImageDraw,ImageFont
G="/usr/share/fonts/truetype/sand-box/google/"
BR=G+"Bricolage Grotesque/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf";OU=G+"Outfit/Outfit-VariableFont_wght.ttf"
import glob
IS=(glob.glob(G+"Instrument Serif/*Italic*.ttf")+[None])[0]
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
def fi(sz): return ImageFont.truetype(IS,sz) if IS else fb(sz)
PAPER=(246,241,232);CARD=(255,253,248);INK=(26,18,36);MUT=(98,88,108);LINE=(226,216,203)
PUR=(108,43,217);PURD=(58,21,116);PURS=(239,230,251);LIME=(142,224,74);LIMED=(47,122,24);LIMES=(233,248,216)
LOGO=Image.open('/workspace/patchwork/logo/patchwork-logo.png').convert('RGBA')
def pill(d,x,y,t,f,bg,fg,h):
    w=d.textlength(t,font=f)+36
    d.rounded_rectangle((x,y,x+w,y+h),h//2,fill=bg);d.text((x+18,y+h/2),t,font=f,fill=fg,anchor='lm');return w
def build(H,out):
    W=1080;M=72;sq=H<1200
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
    d.ellipse((W-330,-210,W+150,270),fill=LIME)
    d.ellipse((-160,H-520,200,H-160),fill=PURS)
    lh=110 if sq else 140
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    y=36 if sq else 52;im.paste(lg,(M,y),lg)
    pill(d,M+lg.width+28,y+lh//2-26,"NEW SITE",fo(26,600),LIMES,LIMED,52)
    y+=lh+(18 if sq else 36)
    hf=fb(66 if sq else 80,720);sf=fi(76 if sq else 92)
    d.text((M,y),"No website?",font=hf,fill=INK);y+=int(hf.size*1.06)
    d.text((M,y),"Let's tell your story.",font=sf,fill=PUR);y+=int(sf.size*1.05)
    assert d.textlength("Let's tell your story.",font=sf)<W-2*M
    fh=96 if sq else 110;fy=H-fh
    bf=fo(28 if sq else 33,500)
    lines=["Mobile-friendly one-pager, or up to five pages.","You see a preview first."]
    bly=fy-(26 if sq else 44)-int(bf.size*1.3)*len(lines)
    top=y+(14 if sq else 34);bot=bly-(20 if sq else 36)
    # phone mock
    ph=bot-top;pw=int(ph*0.53);px=M+10;py=top
    d.rounded_rectangle((px+10,py+12,px+pw+10,py+ph+12),46,fill=LINE)
    d.rounded_rectangle((px,py,px+pw,py+ph),46,fill=INK)
    sx0,sy0,sx1,sy1=px+14,py+14,px+pw-14,py+ph-14
    d.rounded_rectangle((sx0,sy0,sx1,sy1),34,fill=CARD)
    d.rounded_rectangle((px+pw//2-50,py+24,px+pw//2+50,py+40),8,fill=INK)
    iw=sx1-sx0;pad=18;cx0=sx0+pad;cx1=sx1-pad
    s=ph/1000
    ey=sy0+int(44*s)
    d.text((cx1,ey),"EXAMPLE",font=fo(int(18*s)+2,600),fill=MUT,anchor='ra')
    d.text((cx0,ey),"Your Shop",font=fb(int(30*s)+4,720),fill=INK)
    ey+=int(52*s)
    # photo block
    phh=int(250*s);photo=(cx0,ey,cx1,ey+phh)
    d.rounded_rectangle(photo,18,fill=PURS)
    # simple object: wrench + toolbox shapes
    bx=cx0+int(iw*0.18);by=ey+int(phh*0.42);bw=int(iw*0.5);bh=int(phh*0.42)
    d.rounded_rectangle((bx,by,bx+bw,by+bh),10,fill=PUR)
    d.rounded_rectangle((bx+bw*0.33,by-bh*0.28,bx+bw*0.67,by+6),10,outline=PURD,width=8)
    d.rectangle((bx,by+bh*0.38,bx+bw,by+bh*0.48),fill=PURD)
    d.ellipse((cx1-int(iw*0.26),ey+16,cx1-int(iw*0.06),ey+16+int(iw*0.2)),fill=LIME)
    anchors={}
    anchors['photo']=(cx1,ey+phh//2)
    ey+=phh+int(26*s)
    # hours
    hf2=fo(int(22*s)+4,600);hf3=fo(int(20*s)+3,500)
    d.text((cx0,ey),"Hours",font=hf2,fill=INK);ey+=int(34*s)
    for a,b in [("Mon–Fri","8–5"),("Sat","9–1")]:
        d.text((cx0,ey),a,font=hf3,fill=MUT);d.text((cx1,ey),b,font=hf3,fill=MUT,anchor='ra');ey+=int(30*s)
    anchors['hours']=(cx1,ey-int(46*s))
    ey+=int(16*s)
    # call button
    bh2=int(64*s)
    d.rounded_rectangle((cx0,ey,cx1,ey+bh2),bh2//2,fill=LIME)
    d.text(((cx0+cx1)//2,ey+bh2//2),"Tap to call",font=fo(int(24*s)+4,600),fill=INK,anchor='mm')
    anchors['call']=(cx1,ey+bh2//2)
    ey+=bh2+int(24*s)
    # map
    mh=sy1-int(30*s)-ey
    d.rounded_rectangle((cx0,ey,cx1,ey+mh),18,fill=LIMES)
    for k in range(1,4): d.line((cx0,ey+mh*k/4,cx1,ey+mh*k/4),fill=CARD,width=6)
    d.line((cx0+iw*0.35,ey,cx0+iw*0.55,ey+mh),fill=CARD,width=10)
    mx,my=cx0+int(iw*0.5),ey+int(mh*0.5)
    d.ellipse((mx-18,my-40,mx+18,my-4),fill=PUR);d.polygon([(mx-14,my-16),(mx+14,my-16),(mx,my+6)],fill=PUR)
    d.ellipse((mx-7,my-29,mx+7,my-15),fill=CARD)
    anchors['map']=(cx1,ey+mh//2)
    # callouts on the right
    callx=px+pw+(54 if sq else 70);cw=W-M-callx
    items=[('photo',"Real photos","Of your work and your shop"),('hours',"Your hours","Name, address, phone too"),
           ('call',"Tap-to-call","Plus a simple contact form"),('map',"Map embed","Basic titles and headings too")]
    tf=fb(34 if sq else 40,720);sf2=fo(21 if sq else 25,500)
    boxh=int((84 if sq else 100))
    span=ph-40;gap=(span-4*boxh)/3
    for n,(key,t1,t2) in enumerate(items):
        ax,ay=anchors[key];ax=px+pw
        by0=int(py+20+n*(boxh+gap));byc=by0+boxh//2
        mx2=(ax+callx)//2
        d.line([(ax+4,ay),(mx2,ay),(mx2,byc),(callx-4,byc)],fill=PUR,width=3,joint='curve')
        d.ellipse((ax-8,ay-8,ax+8,ay+8),fill=PUR,outline=CARD,width=3)
        d.rounded_rectangle((callx,by0,W-M+10,by0+boxh),22,fill=CARD,outline=LINE,width=2)
        d.rectangle((callx,by0+18,callx+7,by0+boxh-18),fill=LIME)
        d.text((callx+24,by0+boxh*0.30),t1,font=tf,fill=INK,anchor='lm')
        d.text((callx+24,by0+boxh*0.72),t2,font=sf2,fill=MUT,anchor='lm')
        assert callx+24+max(d.textlength(t1,font=tf),d.textlength(t2,font=sf2))<W-M+4,(out,t1,t2)
    yy=bly
    for i,l in enumerate(lines):
        d.text((M,yy),l,font=bf,fill=PURD if i else INK);yy+=int(bf.size*1.3)
    d.rectangle((0,fy,W,H),fill=PUR)
    d.text((M,fy+fh//2),"patchworkhelp.com",font=fb(44,720),fill=PAPER,anchor='lm')
    d.text((W-M,fy+fh//2),"Salt Lake City & West Jordan",font=fo(26,500),fill=LIMES,anchor='rm')
    im.save(out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
