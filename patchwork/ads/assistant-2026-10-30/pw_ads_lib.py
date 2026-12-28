from PIL import Image,ImageDraw,ImageFont,ImageFilter
import math
G="/usr/share/fonts/truetype/sand-box/google/"
BR=G+"Bricolage Grotesque/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf";OU=G+"Outfit/Outfit-VariableFont_wght.ttf"
SER=G+"Instrument Serif/InstrumentSerif-Italic.ttf"
def fb(sz,w=760):
    f=ImageFont.truetype(BR,sz)
    try: f.set_variation_by_axes([min(96,max(12,sz)),w,100])
    except Exception: pass
    return f
def fo(sz,w=500):
    f=ImageFont.truetype(OU,sz)
    try: f.set_variation_by_axes([w])
    except Exception: pass
    return f
def fs(sz): return ImageFont.truetype(SER,sz)
PAPER=(246,241,232);INK=(26,18,36);PUR=(108,43,217);PURD=(58,21,116);PURS=(239,230,251)
LIME=(142,224,74);LIMED=(47,122,24);LIMES=(233,248,216);NAVY=(22,20,70);RED=(240,84,96)
LOGO=Image.open('/workspace/patchwork/logo/patchwork-logo.png').convert('RGBA')
def wrap(d,t,f,w):
    out=[];cur=""
    for wd in t.split():
        tr=(cur+" "+wd).strip()
        if d.textlength(tr,font=f)<=w: cur=tr
        else: out.append(cur);cur=wd
    return out+[cur]
def bg(W,H):
    # deep blue -> PatchWork violet -> black, diagonal, plus soft glows
    im=Image.new('RGB',(W,H));px=im.load()
    stops=[(0,(30,26,92)),(0.45,(72,28,150)),(1,(8,6,14))]
    for y in range(H):
        for x in range(0,W,2):
            t=min(1,max(0,(0.35*x/W+0.85*y/H)/1.2))
            for i in range(len(stops)-1):
                a,ca=stops[i];b,cb=stops[i+1]
                if t<=b:
                    k=(t-a)/(b-a);c=tuple(int(ca[j]+(cb[j]-ca[j])*k) for j in range(3));break
            px[x,y]=c
            if x+1<W: px[x+1,y]=c
    return im
def glow(im,box,color,r=80,alpha=150):
    lay=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(lay)
    d.ellipse(box,fill=color+(alpha,));lay=lay.filter(ImageFilter.GaussianBlur(r))
    im.paste(lay,(0,0),lay)
def phone_icon(d,cx,cy,s,col):
    # handset: thick arc with two rounded ear/mouth pieces
    r=s*0.36;w=max(4,int(s*0.16))
    d.arc((cx-r,cy-r,cx+r,cy+r),100,260,fill=col,width=w)
    import math as _m
    for ang in (100,260):
        a=_m.radians(ang);px,py=cx+r*_m.cos(a),cy+r*_m.sin(a)
        d.rounded_rectangle((px-s*0.05,py-s*0.13,px+s*0.17,py+s*0.13),int(s*0.06),fill=col) if False else None
        d.ellipse((px-s*0.13,py-s*0.13,px+s*0.13,py+s*0.13),fill=col)
def glow_phone_badge(im,cx,cy,r):
    glow(im,(cx-r*1.6,cy-r*1.6,cx+r*1.6,cy+r*1.6),LIME,r=int(r*0.7),alpha=120)
    d=ImageDraw.Draw(im)
    d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=LIME)
    phone_icon(d,cx,cy,r*1.0,INK)
def waveform(d,x,y,w,h,col,seed=1,n=None):
    n=n or int(w/9)
    for i in range(n):
        a=abs(math.sin(i*0.7+seed)*math.cos(i*0.23+seed*2))*0.85+0.15
        bh=h*a;bx=x+i*(w/n)
        d.rounded_rectangle((bx,y+h/2-bh/2,bx+max(3,w/n*0.55),y+h/2+bh/2),3,fill=col)
def bubble(d,x,y,w,text,f,me=False,wave=True,seed=1):
    lines=wrap(d,text,f,w-48);lh=int(f.size*1.25)
    h=24+len(lines)*lh+(44 if wave else 0)+16
    fill=PAPER if not me else PUR;tc=INK if not me else PAPER
    d.rounded_rectangle((x,y,x+w,y+h),26,fill=fill)
    ty=y+22
    if wave: waveform(d,x+24,ty,min(w-48,200),30,(PUR if not me else LIME),seed);ty+=44
    for l in lines: d.text((x+24,ty),l,font=f,fill=tc);ty+=lh
    return h
def pill(d,x,y,text,f,fill,tc,padx=30,h=None):
    h=h or int(f.size*2.0);w=d.textlength(text,font=f)+2*padx
    d.rounded_rectangle((x,y,x+w,y+h),h//2,fill=fill);d.text((x+padx,y+h/2),text,font=f,fill=tc,anchor='lm');return w,h
def phone_frame(d,x,y,w,h):
    d.rounded_rectangle((x,y,x+w,y+h),int(w*0.13),fill=(12,10,22),outline=(120,100,190),width=3)
    s=(x+12,y+12,x+w-12,y+h-12)
    d.rounded_rectangle(s,int(w*0.11),fill=(20,16,40))
    cx=(s[0]+s[2])//2;d.rounded_rectangle((cx-w*0.16,s[1]+12,cx+w*0.16,s[1]+36),12,fill=(0,0,0))
    return s
def call_screen(im,x,y,w,h,label,timer,state='live',sub="New lead"):
    d=ImageDraw.Draw(im);s=phone_frame(d,x,y,w,h);cx=(s[0]+s[2])//2
    k=w/360
    d.text((cx,s[1]+80*k),sub.upper(),font=fo(int(18*k),600),fill=(190,180,230),anchor='mm')
    d.text((cx,s[1]+120*k),label,font=fb(int(32*k)),fill=PAPER,anchor='mm')
    col=LIME if state!='missed' else RED
    d.text((cx,s[1]+162*k),timer,font=fo(int(26*k),600),fill=col,anchor='mm')
    by=s[1]+260*k
    if state in ('live','ring'): glow_phone_badge(im,cx,int(by),int(46*k))
    else:
        d=ImageDraw.Draw(im);d.ellipse((cx-46*k,by-46*k,cx+46*k,by+46*k),fill=RED)
        if state=='answered':  # end-call: horizontal handset
            r=46*k*0.42;w=max(4,int(46*k*0.16));d.arc((cx-r,by-r*0.5,cx+r,by+r*1.5),200,340,fill=PAPER,width=w)
            import math as _m
            for ang in (200,340):
                a=_m.radians(ang);px,py=cx+r*_m.cos(a),by+r*0.5+r*_m.sin(a);d.ellipse((px-46*k*0.13,py-46*k*0.1,px+46*k*0.13,py+46*k*0.16),fill=PAPER)
        else: phone_icon(d,cx,by,46*k,PAPER)
    d=ImageDraw.Draw(im);yy=s[1]+360*k
    if yy+120*k<s[3]:
        if state in('live','answered'):
            waveform(d,s[0]+28*k,yy,s[2]-s[0]-56*k,50*k,LIME,seed=len(label))
            d.text((cx,yy+90*k),"Saving job details…",font=fo(int(18*k),500),fill=(190,180,230),anchor='mm')
        elif state=='missed':
            d.text((cx,yy+30*k),"No voicemail left.",font=fo(int(20*k),500),fill=(190,180,230),anchor='mm')
    return s
