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
def pill(d,x,y,t,f,bg,fg,h):
    w=d.textlength(t,font=f)+36
    d.rounded_rectangle((x,y,x+w,y+h),h//2,fill=bg);d.text((x+18,y+h/2),t,font=f,fill=fg,anchor='lm');return w
def note(im,x,y,w,h,num,t1,t2,bg,ang,sq):
    n=Image.new('RGBA',(w+40,h+40),(0,0,0,0));nd=ImageDraw.Draw(n)
    nd.rounded_rectangle((26,28,w+26,h+28),14,fill=(0,0,0,38))
    nd.rounded_rectangle((20,20,w+20,h+20),14,fill=bg)
    nd.rectangle((20+w//2-46,12,20+w//2+46,34),fill=(255,255,255,170))
    cf=fb(26 if sq else 30,720)
    cd=44 if sq else 50;cy=20+h*0.40
    nd.ellipse((40,cy-cd/2,40+cd,cy+cd/2),fill=PUR)
    nd.text((40+cd/2,cy),num,font=cf,fill=PAPER,anchor='mm')
    tf=fb(30 if sq else 36,720);sf=fo(21 if sq else 24,500)
    tx=40+cd+16
    nd.text((tx,cy),t1,font=tf,fill=INK,anchor='lm')
    nd.text((tx,20+h*0.72),t2,font=sf,fill=MUT,anchor='lm')
    assert tx+max(nd.textlength(t1,font=tf),nd.textlength(t2,font=sf))<w+10,(t1,t2)
    r=n.rotate(ang,resample=Image.BICUBIC,expand=True)
    im.paste(r,(int(x-(r.width-n.width)/2)-20,int(y-(r.height-n.height)/2)-20),r)
def build(H,out):
    W=1080;M=72;sq=H<1200
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
    d.ellipse((W-330,-210,W+150,270),fill=LIME)
    d.ellipse((-160,H-520,200,H-160),fill=PURS)
    lh=110 if sq else 140
    lg=LOGO.resize((int(LOGO.width*lh/LOGO.height),lh),Image.LANCZOS)
    y=36 if sq else 52;im.paste(lg,(M,y),lg)
    pill(d,M+lg.width+28,y+lh//2-26,"AFTER THE PREVIEW",fo(26,600),LIMES,LIMED,52)
    y+=lh+(18 if sq else 36)
    hf=fb(66 if sq else 80,720);sf=fi(76 if sq else 92)
    d.text((M,y),"Not quite right yet?",font=hf,fill=INK);y+=int(hf.size*1.06)
    d.text((M,y),"Tell us. That's what revisions are for.",font=fi(56 if sq else 66),fill=PUR);y+=int((56 if sq else 66)*1.15)
    assert d.textlength("Tell us. That's what revisions are for.",font=fi(56 if sq else 66))<W-2*M
    fh=96 if sq else 110;fy=H-fh
    bf=fo(28 if sq else 33,500)
    lines=["One or two rounds of revisions after the first preview.","If it doesn't feel like you, we stop."]
    for l in lines: assert d.textlength(l,font=bf)<W-2*M,l
    bly=fy-(26 if sq else 44)-int(bf.size*1.3)*len(lines)
    top=y+(14 if sq else 34);bot=bly-(20 if sq else 36)
    ph=bot-top;pw=int(ph*0.53);px=M+10;py=top
    d.rounded_rectangle((px+10,py+12,px+pw+10,py+ph+12),46,fill=LINE)
    d.rounded_rectangle((px,py,px+pw,py+ph),46,fill=INK)
    sx0,sy0,sx1,sy1=px+14,py+14,px+pw-14,py+ph-14
    d.rounded_rectangle((sx0,sy0,sx1,sy1),34,fill=CARD)
    d.rounded_rectangle((px+pw//2-50,py+24,px+pw//2+50,py+40),8,fill=INK)
    iw=sx1-sx0;pad=18;cx0=sx0+pad;cx1=sx1-pad;s=ph/1000
    ey=sy0+int(44*s)+12
    d.text((cx1,ey),"EXAMPLE",font=fo(int(18*s)+2,600),fill=MUT,anchor='ra')
    d.text((cx0,ey),"Your Shop",font=fb(int(30*s)+4,720),fill=INK)
    ey+=int(44*s)
    d.rounded_rectangle((cx0,ey,cx0+int(iw*0.62),ey+int(30*s)),int(15*s),fill=PURS)
    d.text((cx0+12,ey+int(15*s)),"Preview 1",font=fo(int(17*s)+3,600),fill=PURD,anchor='lm')
    ey+=int(46*s)
    anchors={}
    phh=int(250*s);d.rounded_rectangle((cx0,ey,cx1,ey+phh),18,fill=PURS)
    bx=cx0+int(iw*0.18);by=ey+int(phh*0.42);bw=int(iw*0.5);bh=int(phh*0.42)
    d.rounded_rectangle((bx,by,bx+bw,by+bh),10,fill=PUR)
    d.rounded_rectangle((bx+bw*0.33,by-bh*0.28,bx+bw*0.67,by+6),10,outline=PURD,width=8)
    d.rectangle((bx,by+bh*0.38,bx+bw,by+bh*0.48),fill=PURD)
    d.ellipse((cx1-int(iw*0.26),ey+16,cx1-int(iw*0.06),ey+16+int(iw*0.2)),fill=LIME)
    anchors['photo']=(cx1,ey+phh//2)
    ey+=phh+int(26*s)
    hf2=fo(int(22*s)+4,600);hf3=fo(int(20*s)+3,500)
    d.text((cx0,ey),"Hours",font=hf2,fill=INK);ey+=int(34*s)
    for a,b in [("Mon–Fri","8–5"),("Sat","—")]:
        d.text((cx0,ey),a,font=hf3,fill=MUT);d.text((cx1,ey),b,font=hf3,fill=MUT,anchor='ra');ey+=int(30*s)
    anchors['hours']=(cx1,ey-int(16*s))
    ey+=int(16*s)
    bh2=int(46*s);bw2=int(iw*0.55)
    d.rounded_rectangle((cx0,ey,cx0+bw2,ey+bh2),bh2//2,fill=LIME)
    d.text((cx0+bw2//2,ey+bh2//2),"Call",font=fo(int(18*s)+3,600),fill=INK,anchor='mm')
    anchors['call']=(cx0+bw2,ey+bh2//2)
    ey+=bh2+int(24*s)
    for k in range(4):
        if ey+int(16*s)>sy1-int(30*s): break
        d.rounded_rectangle((cx0,ey,cx1-(k%2)*int(iw*0.3),ey+int(14*s)),7,fill=LINE);ey+=int(30*s)
    # notes
    nx=px+pw+(48 if sq else 64);nw=W-M-nx
    items=[('photo',"1","Swap this photo","Use the truck photo",LIMES,2.5),('hours',"2","Add Saturday","We're open 9 to 1",(255,244,200),-2),('call',"3","Bigger call button","Make it easy to tap",PURS,2)]
    nh=int(150 if sq else 190);span=ph-10;gap=(span-3*nh)/2
    for n,(key,num,t1,t2,bg,ang) in enumerate(items):
        ax,ay=anchors[key]
        ny=int(py+n*(nh+gap));nyc=ny+nh//2
        mx2=(ax+nx)//2+ (20 if key=='call' else 0)
        d.line([(ax+4,ay),(mx2,ay),(mx2,nyc),(nx-4,nyc)],fill=PUR,width=3,joint='curve')
        d.ellipse((ax-8,ay-8,ax+8,ay+8),fill=PUR,outline=CARD,width=3)
        note(im,nx,ny,nw,nh,num,t1,t2,bg,ang,sq)
    d=ImageDraw.Draw(im)
    yy=bly
    for i,l in enumerate(lines):
        d.text((M,yy),l,font=bf,fill=PURD if i else INK);yy+=int(bf.size*1.3)
    d.rectangle((0,fy,W,H),fill=PUR)
    d.text((M,fy+fh//2),"patchworkhelp.com",font=fb(44,720),fill=PAPER,anchor='lm')
    d.text((W-M,fy+fh//2),"Salt Lake City & West Jordan",font=fo(26,500),fill=LIMES,anchor='rm')
    im.save(out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
