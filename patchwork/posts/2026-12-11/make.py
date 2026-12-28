from PIL import Image,ImageDraw,ImageFont
import glob
G="/usr/share/fonts/truetype/sand-box/google/"
BR=G+"Bricolage Grotesque/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf";OU=G+"Outfit/Outfit-VariableFont_wght.ttf"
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
INC=["Mobile-friendly one-pager, or up to five pages","Name, hours, address, phone, and real photos","Click-to-call button and a simple contact form","Handoff of the live site or the files so you own it"]
EXC=["Logo design or a fully custom illustration set","Long-form copywriting beyond light cleanup","Domain and hosting fees (you pay those directly)"]
def pill(d,x,y,t,f,bg,fg,h):
    w=d.textlength(t,font=f)+36
    d.rounded_rectangle((x,y,x+w,y+h),h//2,fill=bg);d.text((x+18,y+h/2),t,font=f,fill=fg,anchor='lm');return w
def card(im,d,x0,y0,x1,title,items,yes,sq,rh):
    hh=58 if sq else 72
    y1=y0+hh+rh*len(items)+(12 if sq else 20)
    d.rounded_rectangle((x0+6,y0+8,x1+6,y1+8),24,fill=LINE)
    d.rounded_rectangle((x0,y0,x1,y1),24,fill=CARD,outline=LINE,width=2)
    d.rounded_rectangle((x0,y0,x1,y0+hh),24,fill=LIMES if yes else PURS)
    d.rectangle((x0,y0+hh-24,x1,y0+hh),fill=LIMES if yes else PURS)
    d.line((x0,y0+hh,x1,y0+hh),fill=LINE,width=2)
    d.text((x0+28,y0+hh/2),title,font=fb(30 if sq else 36,720),fill=LIMED if yes else PURD,anchor='lm')
    tf=fo(27 if sq else 31,500);cd=34 if sq else 40
    y=y0+hh+(6 if sq else 10)
    for t in items:
        cy=y+rh/2;cx=x0+28
        if yes:
            d.ellipse((cx,cy-cd/2,cx+cd,cy+cd/2),fill=LIME)
            d.line([(cx+cd*0.27,cy+1),(cx+cd*0.44,cy+cd*0.2),(cx+cd*0.75,cy-cd*0.2)],fill=INK,width=4,joint='curve')
        else:
            d.ellipse((cx,cy-cd/2,cx+cd,cy+cd/2),outline=MUT,width=3)
            d.line([(cx+cd*0.3,cy),(cx+cd*0.7,cy)],fill=MUT,width=4)
        tx=cx+cd+18
        assert tx+d.textlength(t,font=tf)<x1-20,(t,sq)
        d.text((tx,cy),t,font=tf,fill=INK if yes else MUT,anchor='lm')
        y+=rh
    return y1
def build(H,out):
    W=1080;M=72;sq=H<1200
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
    d.ellipse((W-330,-210,W+150,270),fill=LIME)
    d.ellipse((-160,H-560,200,H-200),fill=PURS)
    lh=110 if sq else 140
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    y=36 if sq else 52;im.paste(lg,(M,y),lg)
    pill(d,M+lg.width+28,y+lh//2-26,"WHAT'S IN IT",fo(26,600),LIMES,LIMED,52)
    y+=lh+(16 if sq else 36)
    hf=fb(66 if sq else 82,720)
    d.text((M,y),"What you get.",font=hf,fill=INK);y+=int(hf.size*1.08)
    sf=fi(62 if sq else 74);s2="And what's not included."
    assert d.textlength(s2,font=sf)<W-2*M
    d.text((M,y),s2,font=sf,fill=PUR);y+=int(sf.size*1.2)
    rh=54 if sq else 66
    y=card(im,d,M,y+(8 if sq else 24),W-M,"Included",INC,True,sq,rh)
    y=card(im,d,M,y+(22 if sq else 34),W-M,"Not included",EXC,False,sq,rh)
    fh=96 if sq else 110;fy=H-fh
    bf=fo(30 if sq else 34,600);bl="You get a written scope before any work starts."
    assert d.textlength(bl,font=bf)<W-2*M
    by=y+(22 if sq else 44)
    assert by+bf.size*1.3<fy-10,(by,fy)
    d.text((M,by),bl,font=bf,fill=PURD)
    d.rectangle((0,fy,W,H),fill=PUR)
    d.text((M,fy+fh//2),"patchworkhelp.com",font=fb(44,720),fill=PAPER,anchor='lm')
    d.text((W-M,fy+fh//2),"Salt Lake City & West Jordan",font=fo(26,500),fill=LIMES,anchor='rm')
    im.save(out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
