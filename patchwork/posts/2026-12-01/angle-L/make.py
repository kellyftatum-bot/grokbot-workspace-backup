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
PUR=(108,43,217);PURD=(58,21,116);PURS=(239,230,251);LIME=(142,224,74);LIMED=(47,122,24);LIMES=(233,248,216)
LOGO=Image.open('/workspace/patchwork/logo/patchwork-logo.png').convert('RGBA')
def wrap(d,t,f,w):
    out=[];cur=""
    for wd in t.split():
        tr=(cur+" "+wd).strip()
        if d.textlength(tr,font=f)<=w: cur=tr
        else: out.append(cur);cur=wd
    return out+[cur]
def pill(d,x,y,t,f,bg,fg,h):
    w=d.textlength(t,font=f)+36
    d.rounded_rectangle((x,y,x+w,y+h),h//2,fill=bg);d.text((x+18,y+h/2),t,font=f,fill=fg,anchor='lm');return w
def build(H,out):
    W=1080;M=72;sq=H<1200
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
    d.ellipse((W-330,-210,W+150,270),fill=LIME)
    lh=110 if sq else 140
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    y=36 if sq else 52;im.paste(lg,(M,y),lg)
    px=M+lg.width+28;pf=fo(26,600);pyc=y+lh//2
    pill(d,px,pyc-26,"TWO WAYS IN",pf,LIMES,LIMED,52)
    y+=lh+(22 if sq else 40)
    hf=fb(64 if sq else 74,720)
    for ln,col in [("Fix it or build it.",INK),("You see it before",PUR),("you pay.",PUR)]:
        assert d.textlength(ln,font=hf)<W-2*M,ln
        d.text((M,y),ln,font=hf,fill=col);y+=int(hf.size*1.08)
    y+=(18 if sq else 34)
    fh=96 if sq else 110;fy=H-fh
    # bottom scope bar + line
    bf=fo(28 if sq else 32,500)
    bline="If it doesn't feel like you, we stop."
    barh=104 if sq else 124
    gapc=40 if sq else 64
    bly=fy-(24 if sq else 40)-int(bf.size*1.3)
    bary=bly-(18 if sq else 30)-barh
    cardb=bary-gapc
    ch=cardb-y;cw=(W-2*M-32)//2
    paths=[("HAVE A SITE?","We repair the site you have.",["Broken link","\u201cNot secure\u201d","Bad on a phone"]),
           ("NO SITE YET?","If there isn't one, we build it.",["Real photos","Your hours","Tap-to-call"])]
    tf=fo(20 if sq else 22,600);mf=fb(34 if sq else 40,720);cf=fo(20 if sq else 23,500);chh=38 if sq else 44
    for i,(lab,main,chips) in enumerate(paths):
        x=M+i*(cw+32)
        d.rounded_rectangle((x,y,x+cw,y+ch),26,fill=CARD,outline=LINE,width=2)
        d.rectangle((x+26,y,x+cw-26,y+8),fill=PUR if i==0 else LIME)
        cy=y+(28 if sq else 40)
        pill(d,x+26,cy,lab,tf,PURS if i==0 else LIMES,PURD if i==0 else LIMED,40 if sq else 46);cy+=(58 if sq else 72)
        for l in wrap(d,main,mf,cw-52): d.text((x+26,cy),l,font=mf,fill=INK);cy+=int(mf.size*1.12)
        cy+=(14 if sq else 26)
        for c in chips:
            d.rounded_rectangle((x+26,cy,x+26+d.textlength(c,font=cf)+46,cy+chh),chh//2,outline=LINE,width=2,fill=PAPER)
            d.ellipse((x+38,cy+chh/2-5,x+48,cy+chh/2+5),fill=PUR if i==0 else LIMED)
            d.text((x+58,cy+chh/2),c,font=cf,fill=INK,anchor='lm');cy+=chh+(8 if sq else 12)
        assert cy<y+ch-8,(out,i,cy,y+ch)
        # connector down to the bar
        cx=x+cw//2
        d.line((cx,y+ch,cx,y+ch+gapc//2),fill=PUR,width=4)
    lx=M+cw//2;rx=M+cw+32+cw//2;my=y+ch+gapc//2
    d.line((lx,my,rx,my),fill=PUR,width=4);d.line((W//2,my,W//2,bary),fill=PUR,width=4)
    d.polygon([(W//2-12,bary-14),(W//2+12,bary-14),(W//2,bary)],fill=PUR)
    d.rounded_rectangle((M,bary,W-M,bary+barh),26,fill=PURD)
    st=fo(18 if sq else 20,600);sm=fb(32 if sq else 36,720)
    d.text((M+32,bary+(20 if sq else 26)),"EITHER WAY",font=st,fill=LIME)
    d.text((M+32,bary+(46 if sq else 56)),"A written scope before any work starts.",font=sm,fill=PAPER)
    assert M+32+d.textlength("A written scope before any work starts.",font=sm)<W-M-20
    d.text((M,bly),bline,font=bf,fill=PURD)
    d.rectangle((0,fy,W,H),fill=PUR)
    d.text((M,fy+fh//2),"patchworkhelp.com",font=fb(44,720),fill=PAPER,anchor='lm')
    d.text((W-M,fy+fh//2),"Salt Lake City & West Jordan",font=fo(26,500),fill=LIMES,anchor='rm')
    im.save(out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
