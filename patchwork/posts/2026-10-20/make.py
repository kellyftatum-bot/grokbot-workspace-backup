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
def check(d,cx,cy,r):
    d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=LIME)
    d.line([(cx-r*0.45,cy+r*0.02),(cx-r*0.1,cy+r*0.38),(cx+r*0.5,cy-r*0.35)],fill=PURD,width=max(4,int(r*0.22)),joint='curve')
def moon(im,cx,cy,r,bg):
    S=4;m=Image.new('RGBA',(r*2*S,r*2*S),(0,0,0,0));d=ImageDraw.Draw(m)
    d.ellipse((0,0,r*2*S,r*2*S),fill=LIME+(255,))
    o=int(r*0.75*S);d.ellipse((o,-int(r*0.35*S),o+r*2*S,r*2*S-int(r*0.35*S)),fill=bg+(255,))
    m=m.resize((r*2,r*2),Image.LANCZOS);im.paste(m,(cx-r,cy-r),m)
def build(H,out):
    W=1080;M=72;sq=H<1200
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
    d.ellipse((W-330,-210,W+150,270),fill=LIME)
    lh=118 if sq else 150
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    y=40 if sq else 52
    im.paste(lg,(M,y),lg)
    px=M+lg.width+28;pf=fo(26,600);pt="PATCHWORK ASSISTANT"
    pw=d.textlength(pt,font=pf)+48;pyc=y+lh//2
    d.rounded_rectangle((px,pyc-26,px+pw,pyc+26),26,fill=LIMES);d.text((px+24,pyc),pt,font=pf,fill=LIMED,anchor='lm')
    y+=lh+(26 if sq else 40)
    hf=fb(68 if sq else 80,720)
    lines=["Your 2\u00a0a.m. customer","still gets an answer."]
    for i,ln in enumerate(lines):
        if i==0:
            a="Your ";b="2\u00a0a.m.";c=" customer"
            x=M;d.text((x,y),a,font=hf,fill=INK);x+=d.textlength(a,font=hf)
            d.text((x,y),b,font=hf,fill=PUR);x+=d.textlength(b,font=hf)
            d.text((x,y),c,font=hf,fill=INK)
        else: d.text((M,y),ln,font=hf,fill=INK)
        assert d.textlength(ln,font=hf)<W-2*M,ln
        y+=int(hf.size*1.08)
    y+=(18 if sq else 34)
    # night card
    ch=470 if sq else 560;top=y
    d.rounded_rectangle((M,top,W-M,top+ch),32,fill=PURD)
    for sx,sy,sr in [(0.62,0.09,4),(0.74,0.16,3),(0.85,0.07,5),(0.55,0.2,3),(0.92,0.22,3)]:
        cx=int(M+(W-2*M)*sx);cy=int(top+ch*sy);d.ellipse((cx-sr,cy-sr,cx+sr,cy+sr),fill=PAPER)
    mr=34 if sq else 40;moon(im,M+48+mr,top+(44 if sq else 52)+mr,mr,PURD);d=ImageDraw.Draw(im)
    tf=fb(74 if sq else 88,720)
    d.text((M+48+2*mr+26,top+(44 if sq else 52)+mr),"2:00 AM",font=tf,fill=PAPER,anchor='lm')
    # notification card
    ny=top+(44 if sq else 52)+2*mr+(30 if sq else 40);nx0=M+40;nx1=W-M-40;nb=top+ch-40
    d.rounded_rectangle((nx0,ny,nx1,nb),26,fill=CARD)
    lf=fb(40 if sq else 46,720);d.text((nx0+36,ny+(30 if sq else 36)),"New lead",font=lf,fill=INK)
    sf=fo(26,600);st="JUST NOW";stw=d.textlength(st,font=sf)
    d.rounded_rectangle((nx1-36-stw-40,ny+(30 if sq else 36),nx1-36,ny+(30 if sq else 36)+46),23,fill=PURS)
    d.text((nx1-36-stw-20,ny+(30 if sq else 36)+23),st,font=sf,fill=PUR,anchor='lm')
    iy=ny+(100 if sq else 118);steps=["Answered","Written down","Details taken"]
    sx=nx0+36;cr=20 if sq else 22;itf=fo(29 if sq else 31,600)
    for s in steps:
        check(d,sx+cr,iy+cr,cr);d.text((sx+2*cr+12,iy+cr),s,font=itf,fill=INK,anchor='lm')
        sx+=2*cr+12+d.textlength(s,font=itf)+24
    assert sx<nx1,sx
    ry=iy+2*cr+(24 if sq else 34);d.line((nx0+36,ry,nx1-36,ry),fill=LINE,width=2);ry+=(20 if sq else 28)
    kf=fo(24,600);vf=fb(36 if sq else 40,720)
    d.text((nx0+36,ry),"STATUS",font=kf,fill=MUT);d.text((nx0+36,ry+32),"On the list",font=vf,fill=LIMED)
    mx=(nx0+nx1)//2+20
    d.text((mx,ry),"NEXT",font=kf,fill=MUT);d.text((mx,ry+32),"Your call back",font=vf,fill=PUR)
    assert ry+32+vf.size<nb-10,(out,'card')
    y=top+ch+(26 if sq else 40)
    bf=fo(30 if sq else 36,500)
    body="When a lead comes in, it answers and writes down the job details. Even at 2\u00a0a.m."
    for ln in wrap(d,body,bf,W-2*M):
        d.text((M,y),ln,font=bf,fill=PURD);y+=int(bf.size*1.3)
    fh=96 if sq else 110;fy=H-fh
    assert y<fy-8,(out,y,fy)
    d.rectangle((0,fy,W,H),fill=PUR)
    d.text((M,fy+fh//2),"patchwork.grok.me",font=fb(44,720),fill=PAPER,anchor='lm')
    d.text((W-M,fy+fh//2),"Here in the valley",font=fo(30,500),fill=LIMES,anchor='rm')
    im.save(out);im.resize((360,int(360*H/W)),Image.LANCZOS).save(out.replace('.png','_phone.png'))
build(1350,'post-4x5.png');build(1080,'post-square.png')
