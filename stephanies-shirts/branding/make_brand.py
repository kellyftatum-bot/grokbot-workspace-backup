# Stephanie's Shirts — logo directions. Change NAME / TAGLINE and re-run.
NAME="Stephanie's Shirts"
TAGLINE="Shirts with personality, printed just for you."
# ------------------------------------------------------------------
import math,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter
D=os.path.dirname(os.path.abspath(__file__));FD=os.path.join(D,'fonts')
def font(fn,sz,axes=None):
    f=ImageFont.truetype(os.path.join(FD,fn),sz)
    if axes:
        try: f.set_variation_by_axes(axes)
        except Exception: pass
    return f
FRA=lambda sz,w=400,soft=100: font('Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf',sz,[min(144,max(9,sz//2)),w,soft,0])
DMS=lambda sz: font('DMSerifDisplay-Regular.ttf',sz)
JOS=lambda sz,w=400: font('Jost-VariableFont_wght.ttf',sz,[w])
DAN=lambda sz,w=500: font('DancingScript-VariableFont_wght.ttf',sz,[w])
NUN=lambda sz,w=300: font('NunitoSans-VariableFont_YTLC,opsz,wdth,wght.ttf',sz,[w,100,12,500])
def hx(h): h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in (0,2,4))
PAL={
 'A':{'cream':'#F7F1E8','oatmeal':'#E9DFD0','warm brown':'#6B4A36','terracotta':'#B8735A','sage':'#9AA58F','ink':'#3B2A20'},
 'B':{'linen':'#F4EEE4','sand':'#DCCDB8','espresso':'#4A3428','clay':'#A86A52','thread cream':'#FBF7F0','muted sage':'#8F9A84'},
 'C':{'warm white':'#FAF6F0','oat':'#EADFCF','cocoa':'#5A4032','dusty rose':'#C4917F','sage':'#A3AE96','taupe':'#8C7B6E'}}
words=NAME.replace("’","'").split()
def monogram():
    ini=[w[0].upper() for w in words if w[0].isalpha()]
    return ''.join(ini[:2]) or NAME[:1].upper()
S=2  # supersample
def canvas(bg,size=1000): return Image.new('RGBA',(size*S,size*S),bg+(255,) if len(bg)==3 else bg)
def fin(im,size=1000): return im.resize((size,size),Image.LANCZOS)
def ctext(d,cx,y,t,f,fill,anchor='mt',track=0):
    if not track: d.text((cx,y),t,font=f,fill=fill,anchor=anchor);return
    w=sum(d.textlength(c,font=f) for c in t)+track*(len(t)-1);x=cx-w/2
    asc,desc=f.getmetrics();by=y+asc if anchor[1]=='t' else y+(asc-desc)/2
    for c in t: d.text((x,by),c,font=f,fill=fill,anchor='ls');x+=d.textlength(c,font=f)+track
def fit(d,t,mk,mx,maxw,track=0):
    s=mx
    while d.textlength(t,font=mk(s))+track*(len(t)-1)>maxw and s>10: s-=2
    return mk(s)
def stitch_circle(d,cx,cy,r,col,dash=26,gap=14,w=7):
    n=int(2*math.pi*r/(dash+gap))
    for i in range(n):
        a0=2*math.pi*i/n;a1=a0+dash/r
        pts=[(cx+r*math.cos(a0+(a1-a0)*k/8),cy+r*math.sin(a0+(a1-a0)*k/8)) for k in range(9)]
        d.line(pts,fill=col,width=w,joint='curve')
        d.ellipse((pts[0][0]-w/2,pts[0][1]-w/2,pts[0][0]+w/2,pts[0][1]+w/2),fill=col);d.ellipse((pts[-1][0]-w/2,pts[-1][1]-w/2,pts[-1][0]+w/2,pts[-1][1]+w/2),fill=col)
def stitch_path(d,pts,col,dash=22,gap=12,w=7):
    # dashed polyline
    seg=[];acc=0;on=True;L=dash
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        l=math.hypot(x1-x0,y1-y0);t=0
        while t<l:
            step=min(L-acc,l-t);xa=x0+(x1-x0)*t/l;ya=y0+(y1-y0)*t/l;xb=x0+(x1-x0)*(t+step)/l;yb=y0+(y1-y0)*(t+step)/l
            if on: d.line((xa,ya,xb,yb),fill=col,width=w);[d.ellipse((p[0]-w/2,p[1]-w/2,p[0]+w/2,p[1]+w/2),fill=col) for p in ((xa,ya),(xb,yb))]
            acc+=step;t+=step
            if acc>=L-1e-6: on=not on;acc=0;L=dash if on else gap
def tee_pts(cx,cy,s):
    # simple tee silhouette, unit coords scaled by s
    P=[(-.18,-.42),(-.48,-.30),(-.62,-.02),(-.40,.06),(-.33,-.06),(-.33,.48),(.33,.48),(.33,-.06),(.40,.06),(.62,-.02),(.48,-.30),(.18,-.42)]
    pts=[(cx+x*s,cy+y*s) for x,y in P]
    # neckline curve
    neck=[(cx+.18*s*math.cos(math.pi*k/12),cy-.42*s+.14*s*math.sin(math.pi*k/12)) for k in range(13)]
    return pts+neck[::1]+[pts[0]]
def heart_pts(cx,cy,s,n=120):
    out=[]
    for i in range(n+1):
        t=2*math.pi*i/n;x=16*math.sin(t)**3;y=-(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))
        out.append((cx+x*s/34,cy+y*s/34+s*0.05))
    return out
def texture(im,amt=6,seed=1):
    import random;random.seed(seed)
    n=Image.effect_noise(im.size,amt*3).convert('L').filter(ImageFilter.GaussianBlur(0.6))
    base=im.convert('RGB');from PIL import ImageChops
    lay=Image.merge('RGB',(n,n,n));out=ImageChops.overlay(base,lay) if False else Image.blend(base,ImageChops.multiply(base,Image.merge('RGB',[n.point(lambda v:235+v*20//255)]*3)),0.6)
    return out.convert('RGBA')
OUT=D
# ---------------- Direction A: classic serif wordmark ----------------
def A_word(d,cx,y,maxw,col,scale=1.0):
    top=" ".join(words[:-1]) if len(words)>1 else NAME;bot=words[-1] if len(words)>1 else ""
    f1=fit(d,top,lambda s:FRA(s,440),int(190*scale),maxw)
    d.text((cx,y),top,font=f1,fill=col,anchor='mt');y+=int(f1.size*1.08)
    if bot:
        f2=fit(d,bot.upper(),lambda s:JOS(s,400),int(70*scale),maxw*0.7,track=int(28*scale))
        ctext(d,cx,y,bot.upper(),f2,col,track=int(28*scale));y+=f2.size
    return y
def dirA():
    p={k:hx(v) for k,v in PAL['A'].items()}
    im=canvas(p['cream']);d=ImageDraw.Draw(im);W=1000*S
    d.ellipse((W*0.06,W*0.06,W*0.94,W*0.94),outline=p['oatmeal'],width=4*S)
    y=A_word(d,W/2,W*0.33,W*0.74,p['warm brown'],1.45*S)
    d.line((W/2-60*S,y+40*S,W/2+60*S,y+40*S),fill=p['terracotta'],width=3*S)
    fin(im).convert('RGB').save(f'{OUT}/dir-A-logo.png')
    # icon: two folded tees (stacked rounded rects) in thin line
    im=canvas(p['cream']);d=ImageDraw.Draw(im)
    d.ellipse((W*0.06,W*0.06,W*0.94,W*0.94),outline=p['oatmeal'],width=4*S)
    c=p['warm brown'];lw=11*S;cx=W/2
    # hanger: hook + shoulders + bar
    d.arc((cx-W*0.055,W*0.27,cx+W*0.055,W*0.38),180,360+70,fill=c,width=lw)
    hx0=cx;hy0=W*0.43
    d.line((cx+W*0.055*math.cos(math.radians(70)),W*0.325+W*0.055*math.sin(math.radians(70)),hx0,hy0),fill=c,width=lw)
    d.line((hx0,hy0,W*0.24,W*0.60),fill=c,width=lw,joint='curve');d.line((hx0,hy0,W*0.76,W*0.60),fill=c,width=lw)
    d.line((W*0.24,W*0.60,W*0.76,W*0.60),fill=c,width=lw)
    for p0 in ((hx0,hy0),(W*0.24,W*0.60),(W*0.76,W*0.60)): d.ellipse((p0[0]-lw/2,p0[1]-lw/2,p0[0]+lw/2,p0[1]+lw/2),fill=c)
    hp=heart_pts(cx,W*0.66,W*0.07);d.polygon(hp,fill=p['terracotta'])
    fin(im).convert('RGB').save(f'{OUT}/dir-A-icon.png')
    # wordmark transparent
    t=Image.new('RGBA',(2400,700),(0,0,0,0));d=ImageDraw.Draw(t);yb=A_word(d,1200,40,2200,p['warm brown']+(255,),2.0)
    t.crop(t.getbbox()).save(f'{OUT}/dir-A-wordmark.png')
# ---------------- Direction B: stitched monogram badge ----------------
def dirB():
    p={k:hx(v) for k,v in PAL['B'].items()}
    W=1000*S;mono=monogram()
    im=canvas(p['espresso']);d=ImageDraw.Draw(im)
    d.ellipse((W*0.05,W*0.05,W*0.95,W*0.95),fill=p['linen'])
    stitch_circle(d,W/2,W/2,W*0.40,p['clay'],dash=24*S,gap=14*S,w=6*S)
    mf=fit(d,mono,lambda s:DMS(s),330*S,W*0.5)
    d.text((W/2,W*0.44),mono,font=mf,fill=p['espresso'],anchor='mm')
    nm=NAME.upper();nf=fit(d,nm,lambda s:JOS(s,450),46*S,W*0.56,track=10*S)
    ctext(d,W/2,W*0.62,nm,nf,p['espresso'],track=10*S)
    d.line((W/2-40*S,W*0.70,W/2+40*S,W*0.70),fill=p['muted sage'],width=3*S)
    fin(texture(im)).convert('RGB').save(f'{OUT}/dir-B-logo.png')
    im=canvas(p['espresso']);d=ImageDraw.Draw(im);d.ellipse((W*0.05,W*0.05,W*0.95,W*0.95),fill=p['linen'])
    stitch_circle(d,W/2,W/2,W*0.40,p['clay'],dash=24*S,gap=14*S,w=6*S)
    stitch_path(d,tee_pts(W/2,W*0.51,W*0.52),p['espresso'],dash=20*S,gap=11*S,w=9*S)
    fin(texture(im)).convert('RGB').save(f'{OUT}/dir-B-icon.png')
    t=Image.new('RGBA',(2600,800),(0,0,0,0));d=ImageDraw.Draw(t)
    mf=DMS(360);d.text((300,400),mono,font=mf,fill=p['espresso']+(255,),anchor='mm')
    d.line((560,200,560,600),fill=p['clay']+(255,),width=6)
    nf=fit(d,nm,lambda s:JOS(s,450),130,1900,track=24)
    x=620
    asc,desc=nf.getmetrics()
    for c in nm: d.text((x,400+(asc-desc)/2),c,font=nf,fill=p['espresso']+(255,),anchor='ls');x+=d.textlength(c,font=nf)+24
    t.crop(t.getbbox()).save(f'{OUT}/dir-B-wordmark.png')
# ---------------- Direction C: soft script + light sans ----------------
def C_word(d,cx,y,maxw,col,col2,scale=1.0):
    top=" ".join(words[:-1]) if len(words)>1 else NAME;bot=words[-1] if len(words)>1 else ""
    f1=fit(d,top,lambda s:DAN(s,500),int(200*scale),maxw)
    d.text((cx,y),top,font=f1,fill=col,anchor='mt');y+=int(f1.size*1.12)
    if bot:
        f2=fit(d,bot.upper(),lambda s:NUN(s,300),int(60*scale),maxw*0.55,track=int(30*scale))
        ctext(d,cx,y,bot.upper(),f2,col2,track=int(30*scale));y+=f2.size
    return y
def dirC():
    p={k:hx(v) for k,v in PAL['C'].items()}
    W=1000*S
    im=canvas(p['warm white']);d=ImageDraw.Draw(im)
    hp=heart_pts(W/2,W*0.25,W*0.12);d.line(hp,fill=p['dusty rose'],width=7*S,joint='curve')
    y=C_word(d,W/2,W*0.38,W*0.76,p['cocoa'],p['taupe'],1.35*S)
    fin(im).convert('RGB').save(f'{OUT}/dir-C-logo.png')
    im=canvas(p['oat']);d=ImageDraw.Draw(im)
    d.ellipse((W*0.08,W*0.08,W*0.92,W*0.92),fill=p['warm white'])
    tp=tee_pts(W/2,W*0.50,W*0.58);d.line(tp,fill=p['cocoa'],width=12*S,joint='curve')
    hp=heart_pts(W/2,W*0.52,W*0.15);d.polygon(hp,fill=p['dusty rose'])
    fin(im).convert('RGB').save(f'{OUT}/dir-C-icon.png')
    t=Image.new('RGBA',(2400,800),(0,0,0,0));d=ImageDraw.Draw(t);C_word(d,1200,40,2200,p['cocoa']+(255,),p['taupe']+(255,),2.0)
    t.crop(t.getbbox()).save(f'{OUT}/dir-C-wordmark.png')
dirA();dirB();dirC()
# ---------------- Board ----------------
def board():
    W,H=2400,1500;b=Image.new('RGB',(W,H),(250,248,244));d=ImageDraw.Draw(b)
    d.text((60,40),f"{NAME} — logo directions",font=FRA(56,500),fill=(59,42,32))
    d.text((60,112),TAGLINE,font=JOS(30,400),fill=(120,105,95))
    labels={'A':'A · Classic serif wordmark (Fraunces + Jost)','B':'B · Stitched monogram badge (DM Serif Display + Jost)','C':'C · Soft script + light sans (Dancing Script + Nunito Sans)'}
    for i,k in enumerate('ABC'):
        y=190+i*430;d.text((60,y),labels[k],font=JOS(30,500),fill=(59,42,32))
        x=60;yy=y+46
        for kind in ('logo','icon'):
            im=Image.open(f'{OUT}/dir-{k}-{kind}.png').resize((340,340),Image.LANCZOS);b.paste(im,(x,yy));x+=360
        # circle crop
        im=Image.open(f'{OUT}/dir-{k}-logo.png').resize((340,340),Image.LANCZOS).convert('RGBA');m=Image.new('L',(340,340),0);ImageDraw.Draw(m).ellipse((0,0,339,339),fill=255)
        bg=Image.new('RGBA',(340,340),(250,248,244,255));bg.paste(im,(0,0),m);b.paste(bg.convert('RGB'),(x,yy));d.text((x,yy+346),"circle crop",font=JOS(22),fill=(140,130,120));x+=360
        for kind in ('logo','icon'):
            sm=Image.open(f'{OUT}/dir-{k}-{kind}.png').resize((100,100),Image.LANCZOS);b.paste(sm,(x,yy));x+=110
        d.text((x-220,yy+106),"100 px",font=JOS(22),fill=(140,130,120))
        wm=Image.open(f'{OUT}/dir-{k}-wordmark.png');ww=640;wh=int(wm.height*ww/wm.width)
        if wh>200: wh=200;ww=int(wm.width*wh/wm.height)
        wm=wm.resize((ww,wh),Image.LANCZOS);b.paste(wm,(x+30,yy+60),wm);d.text((x+30,yy+20),"wordmark (transparent)",font=JOS(22),fill=(140,130,120))
        px=x+30
        for j,(n,hv) in enumerate(PAL[k].items()):
            d.rounded_rectangle((px+j*108,yy+280,px+j*108+96,yy+330),8,fill=hx(hv),outline=(200,190,180));d.text((px+j*108+48,yy+336),hv,font=JOS(18),fill=(110,100,90),anchor='mt')
    b.save(f'{OUT}/directions-board.png')
board()
