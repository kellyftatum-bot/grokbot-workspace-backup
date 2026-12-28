"""Font refresh (Oct 18, 2026): two characterful type treatments (v2a, v2b) per launch design.
Reuses the existing art from designs.py / svgart.py. Current files are untouched."""
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import lib
from lib import text_img, fit, stack, canvas, distress, ill, font, PAL, W, H
from designs import ornament, sparkle, drumstick, campfire, svg_ill, paw, CREAM, DARK, rot
lib.FONTS.update({
 "cherry":"cherrybombone_CherryBombOne-Regular.ttf","bagel":"bagelfatone_BagelFatOne-Regular.ttf",
 "lobster":"lobster_Lobster-Regular.ttf","kaushan":"kaushanscript_KaushanScript-Regular.ttf",
 "rye":"rye_Rye-Regular.ttf","ewert":"ewert_Ewert-Regular.ttf","titan":"titanone_TitanOne-Regular.ttf",
 "dirt":"rubikdirt_RubikDirt-Regular.ttf","chicle":"chicle_Chicle-Regular.ttf","berk":"berkshireswash_BerkshireSwash-Regular.ttf",
 "yeseva":"yesevaone_YesevaOne-Regular.ttf","righteous":"righteous_Righteous-Regular.ttf","bshade":"bungeeshade_BungeeShade-Regular.ttf",
 "marker":"permanentmarker_PermanentMarker-Regular.ttf","xmas":"mountainsofchristmas_MountainsofChristmas-Bold.ttf",
 "lucky":"luckiestguy_LuckiestGuy-Regular.ttf","modak":"modak_Modak-Regular.ttf"})
T=text_img
def dil(mask,r):
    if r<=0: return mask
    return mask.filter(ImageFilter.GaussianBlur(r/2)).point(lambda v:255 if v>=6 else 0).filter(ImageFilter.GaussianBlur(1.2))
def fx(im,outline=0,oc=None,shadow=None,sc=None,gap=0,extrude=True):
    """outline ring (oc=None -> transparent knockout ring), offset/extruded shadow knocked out by `gap` px."""
    dx,dy=shadow or (0,0); pad=outline+gap+abs(dx)+abs(dy)+24
    w,h=im.width+2*pad,im.height+2*pad
    a=Image.new("L",(w,h),0); a.paste(im.split()[3],(pad,pad))
    out=Image.new("RGBA",(w,h),(0,0,0,0))
    front=dil(a,outline) if outline else a
    def layer(col,m):
        l=Image.new("RGBA",(w,h),tuple(col)+(255,)); l.putalpha(m); out.alpha_composite(l)
    if shadow:
        fa=np.array(front); arr=np.zeros_like(fa); n=max(1,max(abs(dx),abs(dy))//2) if extrude else 1
        for k in range(1,n+1):
            arr=np.maximum(arr,np.roll(np.roll(fa,round(dy*k/n),0),round(dx*k/n),1))
        sm=Image.fromarray(arr)
        if gap: sm=ImageChops.subtract(sm,dil(front,gap))
        layer(sc,sm)
    if outline and oc is not None: layer(oc,front)
    out.alpha_composite(im,(pad,pad))
    return out.crop(out.getbbox())
def arc(t,fname,size,fill,radius,up=True,stroke=0,stroke_fill=None,track=0,k=1.6):
    f0=font(fname,size); radius=max(radius,(sum(f0.getlength(c)+track for c in t)-track)*k)
    if up: return lib.arc_text(t,fname,size,fill,radius,stroke=stroke,stroke_fill=stroke_fill,track=track)
    f=font(fname,size); widths=[f.getlength(c)+track for c in t]; total=sum(widths)-track
    D=int(2*(radius+size*1.6)); im=Image.new("RGBA",(D,D),(0,0,0,0)); cx=cy=D//2; a=-total/radius/2
    for c,wd in zip(t,widths):
        mid=a+(wd-track)/2/radius
        g=Image.new("RGBA",(int(wd+size)+stroke*2,int(size*1.6)+stroke*2),(0,0,0,0))
        ImageDraw.Draw(g).text((g.width/2,g.height*0.38),c,font=f,fill=fill,anchor="mt",stroke_width=stroke,stroke_fill=stroke_fill)
        gr=g.rotate(math.degrees(mid),resample=Image.BICUBIC,expand=True)
        px=cx+radius*math.sin(mid); py=cy+radius*math.cos(mid)
        im.alpha_composite(gr,(int(px-gr.width/2),int(py-gr.height/2))); a+=wd/radius
    return im.crop(im.getbbox())
def wfit(im,maxw):
    return im if im.width<=maxw else im.resize((maxw,int(im.height*maxw/im.width)),Image.LANCZOS)
def R(im,deg): r=rot(im,deg); return r.crop(r.getbbox())
def row(items,gap=60,valign=0.5):
    hh=max(i.height for i in items); ww=sum(i.width for i in items)+gap*(len(items)-1)
    o=Image.new("RGBA",(ww,hh),(0,0,0,0)); x=0
    for i in items: o.alpha_composite(i,(x,int((hh-i.height)*valign))); x+=i.width+gap
    return o
def pad_box(im,p): o=Image.new("RGBA",(im.width+2*p,im.height+2*p),(0,0,0,0)); o.alpha_composite(im,(p,p)); return o
# ---- shared art (copied from designs.py so the originals stay untouched)
def battery_art(P,pct_font,pct_size=760):
    bw,bh=3000,1350
    def fn(d,im,s):
        th=95*s; x0,y0=th/2+5*s,th/2+5*s; x1=(bw-260)*s; y1=bh*s-th/2-5*s
        d.rounded_rectangle([x0,y0,x1,y1],radius=150*s,outline=P["ink"],width=int(th))
        d.rounded_rectangle([x1+40*s,bh*s*0.33,x1+210*s,bh*s*0.67],radius=50*s,fill=P["ink"])
        d.rounded_rectangle([x0+th*1.1,y0+th*1.1,x0+th*1.1+150*s,y1-th*1.1],radius=30*s,fill=P["red"])
    b=ill(bw,bh,fn); pct=T("2%",pct_font,pct_size,P["ink"])
    b.alpha_composite(pct,(int((bw-260)/2-pct.width/2+90),int(bh/2-pct.height/2))); return b
def bubble(P):
    bw,bh=1100,560
    def fn(d,im,s):
        th=38*s
        d.rounded_rectangle([th,th,bw*s-th,(bh-150)*s],radius=170*s,outline=P["ink"],width=int(th))
        d.polygon([(200*s,(bh-150)*s-th),(150*s,(bh-10)*s),(380*s,(bh-150)*s-th)],fill=P["ink"])
        d.polygon([(232*s,(bh-150)*s-th*2.0),(190*s,(bh-60)*s),(330*s,(bh-150)*s-th*2.0)],fill=(0,0,0,0))
        for k,c in enumerate([P["red"],P["green"],P["gold"]]):
            x=(bw/2+(k-1)*240)*s; y=((bh-150)/2)*s; r=70*s; d.ellipse([x-r,y-r,x+r,y+r],fill=c)
    return ill(bw,bh,fn)
def garland(P):
    gw,gh=3800,1750; g=Image.new("RGBA",(gw,gh),(0,0,0,0)); gd=ImageDraw.Draw(g)
    specs=[(380,P["red"],P["gold"],"stripe",420),(1000,P["green"],P["red"],"dots",160),(1600,P["gold"],P["green"],"zig",560),
           (2200,P["red"],P["gold"],"dots",260),(2780,P["green"],P["gold"],"stripe",460),(3380,P["gold"],P["red"],"stripe",180)]
    gd.line([(x,90+45*math.sin(x/300)) for x in range(0,gw,20)],fill=P["ink"],width=26,joint="curve")
    for x,body,acc,pat,drop in specs:
        o=ornament(P,680 if pat!="zig" else 760,body,acc,pat); y0=90+45*math.sin(x/300)
        gd.line([(x,y0),(x,y0+drop)],fill=P["ink"],width=14); g.alpha_composite(o,(int(x-o.width/2),int(y0+drop-o.height*0.30)))
    return g.crop(g.getbbox())
def notepad(P,W2,H2,line0,step=470):
    def fn(d,im,s):
        th=30*s
        d.rounded_rectangle([th,200*s,W2*s-th,H2*s-th],radius=90*s,outline=P["ink"],width=int(th))
        for k in range(int((W2-300)/380)+1):
            x=(330+k*380)*s; d.rounded_rectangle([x-45*s,80*s,x+45*s,330*s],radius=45*s,outline=P["ink"],width=int(26*s))
        for yy in range(line0,H2-150,step): d.line([(170*s,yy*s),((W2-170)*s,yy*s)],fill=P["gold"],width=int(12*s))
        d.line([(430*s,420*s),(430*s,(H2-60)*s)],fill=P["red"],width=int(12*s))
        paw(d,(W2-520)*s,(H2-430)*s,120*s,P["red"])
    return ill(W2,H2,fn)
def heart(d,hx,hy,r,col):
    d.ellipse([hx,hy,hx+2*r,hy+2*r],fill=col); d.ellipse([hx+1.6*r,hy,hx+3.6*r,hy+2*r],fill=col)
    d.polygon([(hx+12,hy+r*1.45),(hx+3.6*r-12,hy+r*1.45),(hx+1.8*r,hy+r*3.5)],fill=col)
def menu_frame(P,col,pad=(250,230)):
    fw,fh=col.width+2*pad[0],col.height+2*pad[1]
    fr=Image.new("RGBA",(fw,fh),(0,0,0,0)); fd=ImageDraw.Draw(fr); seg=90; th=26; m=40
    for x in range(m+120,fw-m-120,seg*2): fd.line([(x,m),(x+seg,m)],fill=P["green"],width=th); fd.line([(x,fh-m),(x+seg,fh-m)],fill=P["green"],width=th)
    for y in range(m+120,fh-m-120,seg*2): fd.line([(m,y),(m,y+seg)],fill=P["green"],width=th); fd.line([(fw-m,y),(fw-m,y+seg)],fill=P["green"],width=th)
    for (x,y) in [(m,m),(fw-m,m),(m,fh-m),(fw-m,fh-m)]: sparkle(fd,x,y,70,P["green"])
    fr.alpha_composite(col,pad); return fr
def steamy(P):
    ds=drumstick(P); ds=ds.crop(ds.getbbox())
    st=Image.new("RGBA",(ds.width,ds.height+300),(0,0,0,0)); st.alpha_composite(ds,(0,300)); sd=ImageDraw.Draw(st)
    for x in [ds.width*0.25,ds.width*0.38,ds.width*0.51]:
        sd.line([(x+60*math.sin(t/40),40+t) for t in range(0,300,10)],fill=P["ink"],width=30,joint="curve")
    return st
def sparkles(im,P,pts):
    d=ImageDraw.Draw(im)
    for (x,y,r) in pts: sparkle(d,x*im.width if x<=1 else x,y*im.height if y<=1 else y,r,P["gold"])
    return im
# ================= designs
def festive_a(P):  # Cherry Bomb One + Lobster
    l1=fx(fit("festive","cherry",3700,P["red"],maxsize=1350),shadow=(46,56),sc=P["ink"],gap=24); l1=R(l1,5)
    l2=fit("-ish","lobster",1700,P["green"],maxsize=1250); l2=fx(l2,shadow=(30,36),sc=P["gold"],gap=18)
    o=R(ornament(P,640,P["red"],P["gold"],"stripe"),-14)
    r2=R(row([l2,o],gap=70,valign=0.25),-4)
    col=pad_box(stack([l1,r2],[0],maxw=4000,maxh=4300),180)
    return canvas(distress(sparkles(col,P,[(0.05,0.12,110),(0.95,0.55,95),(0.12,0.85,75)]),0.03,seed=3))
def festive_b(P):  # Berkshire Swash + Permanent Marker
    l1=fx(fit("Festive","berk",3900,P["red"],maxsize=1500),shadow=(34,42),sc=P["gold"],gap=20)
    l2=R(fit("-ish","marker",2200,P["ink"],maxsize=1500),-9)
    o=R(ornament(P,820,P["green"],P["gold"],"dots"),12)
    sw=Image.new("RGBA",(2100,220),(0,0,0,0)); ImageDraw.Draw(sw).line([(20,170),(600,100),(1300,60),(2080,40)],fill=P["ink"],width=60,joint="curve")
    rr=row([o,stack([l2,R(sw,-6)],[10])],gap=160,valign=0.0)
    col=pad_box(stack([l1,rr],[-60],maxw=4000,maxh=4300),160)
    return canvas(sparkles(col,P,[(0.04,0.1,100),(0.93,0.08,80)]))
def battery_a(P):  # Bungee Shade + Kaushan Script + Luckiest Guy
    l1=R(fit("SOCIAL BATTERY:","bshade",3950,P["ink"],maxsize=700),-2)
    b=battery_art(P,"lucky",820)
    l3=R(fit("please return me to my couch","kaushan",3600,P["red"],maxsize=480),-3)
    return canvas(stack([l1,b,l3],[200,140],maxw=4000))
def battery_b(P):  # Bagel Fat One + Permanent Marker
    l1=fx(fit("Social Battery:","bagel",3900,P["red"],maxsize=800),shadow=(30,38),sc=P["ink"],gap=16); l1=R(l1,-3)
    b=battery_art(P,"bagel",780)
    l3=R(fit("please return me to my couch","marker",3800,P["ink"],maxsize=560),2.5)
    return canvas(distress(stack([l1,b,l3],[200,150],maxw=4000),0.03,seed=5))
def friendsmas_a(P):  # Titan One + Lobster + Righteous + Kaushan
    l0=R(fit("Official","lobster",1800,P["green"],maxsize=640),-6)
    a=fx(wfit(arc("FRIENDSMAS","titan",880,P["red"],radius=4300,track=12),3900),shadow=(30,36),sc=P["gold"],gap=16)
    l2=fit("PLANNING COMMITTEE","righteous",3700,P["green"],maxsize=430,track=50)
    s=fit("we\u2019ll pick a date eventually","kaushan",2800,P["ink"],maxsize=400)
    return canvas(stack([l0,a,l2,row([bubble(P),s],80,0.3)],[30,140,220],maxw=4100))
def friendsmas_b(P):  # Rye + Mountains of Christmas
    l0=T("OFFICIAL","rye",400,P["green"],track=80)
    a=fx(wfit(arc("FRIENDSMAS","rye",950,P["red"],radius=3900,track=16),3950),shadow=(24,30),sc=P["ink"],gap=14)
    l2=fit("PLANNING COMMITTEE","rye",3700,P["green"],maxsize=420,track=30)
    s=fit("we\u2019ll pick a date eventually","xmas",2800,P["ink"],maxsize=480,stroke=5,stroke_fill=P["ink"])
    return canvas(distress(stack([l0,a,l2,row([bubble(P),s],80,0.3)],[80,140,220],maxw=4100),0.035,seed=7))
def ornaments_a(P):  # Lobster + Bungee Shade
    g=garland(P)
    l1=fit("There\u2019s no such thing as","lobster",3400,P["ink"],maxsize=520)
    l2=R(fit("TOO MANY","bshade",3600,P["red"],maxsize=1000),-2)
    l3=fit("ORNAMENTS","bshade",3950,P["green"],maxsize=1000)
    return canvas(stack([g,l1,l2,l3],[120,60,40],maxw=4100,maxh=5000))
def ornaments_b(P):  # Righteous + Chicle
    g=garland(P)
    l1=fit("THERE\u2019S NO SUCH THING AS","righteous",3700,P["ink"],maxsize=330,track=30)
    l2=fx(fit("Too Many","chicle",3200,P["red"],maxsize=1250),shadow=(30,38),sc=P["ink"],gap=16)
    l3=fx(fit("Ornaments","chicle",3950,P["green"],maxsize=1250),shadow=(30,38),sc=P["ink"],gap=16)
    t=R(stack([l2,l3],[-60]),-4)
    return canvas(stack([g,l1,t],[120,40],maxw=4100,maxh=5000))
def _list_items(P,pad,fname,size,base,step,x0=560,stroke=0):
    lines=[("1. Your Sandwich",0),("2. The Good Spot",0),("On The Couch",230),("3. You",0)]
    dd=ImageDraw.Draw(pad); f=font(fname,size)
    for i,(ln,ind) in enumerate(lines):
        dd.text((x0+ind,int(base+i*step-40)),ln,font=f,fill=P["ink"],anchor="ls",stroke_width=stroke,stroke_fill=P["ink"])
    you=T("3. You",fname,size,P["ink"]); heart(ImageDraw.Draw(pad),x0+you.width+90,base+3*step-250,85,P["red"])
def doglist_a(P):  # Lobster + Permanent Marker
    W2,H2=3700,3700; pad=notepad(P,W2,H2,1020)
    t=fit("My Dog\u2019s Christmas List:","lobster",3000,P["red"],maxsize=440)
    pad.alpha_composite(t,(int(430+(W2-430)/2-t.width/2),900-t.height))
    _list_items(P,pad,"marker",330,1020+470-30,470)
    return canvas(stack([pad],[],maxw=4000,maxh=4800))
def doglist_b(P):  # Cherry Bomb One (arched header) + Kaushan Script
    W2,H2=3700,3000; pad=notepad(P,W2,H2,820,440)
    t=fx(wfit(arc("My Dog\u2019s Christmas List","cherry",560,P["red"],radius=3600,track=6),3900),shadow=(22,28),sc=P["gold"],gap=12)
    _list_items(P,pad,"kaushan",340,820+440-20,440)
    return canvas(stack([t,pad],[80],maxw=4000,maxh=4900))
def breast_a(P):  # Rye + Kaushan Script
    l1=wfit(arc("BREAST OR THIGH?","rye",560,P["red"],radius=3400,track=12),3600)
    l3=R(fit("I don\u2019t discriminate.","kaushan",3300,P["ink"],maxsize=520),-3)
    col=stack([l1,steamy(P),l3],[120,140],maxw=4000)
    return canvas(distress(stack([menu_frame(P,col)],[],maxw=4200),0.04,seed=11))
def breast_b(P):  # Ewert + Lobster
    l1=fx(fit("BREAST OR THIGH?","ewert",3700,P["red"],maxsize=640),shadow=(18,22),sc=P["ink"],gap=10)
    l3=fit("I don\u2019t discriminate.","lobster",3300,P["green"],maxsize=560)
    col=stack([l1,steamy(P),l3],[120,140],maxw=4000)
    return canvas(stack([menu_frame(P,col)],[],maxw=4200))
def sourdough_a(P):  # Titan One + Kaushan Script + Modak
    l1=fit("I\u2019M GREAT WITH","titan",3400,P["ink"],maxsize=430)
    l2=fx(fit("MY HANDS.","titan",3600,P["ink"],maxsize=600),shadow=(20,26),sc=P["red"],gap=10)
    jar=svg_ill("starter",1800,P)
    l3=R(fit("just ask my","kaushan",2200,P["red"],maxsize=480),-5)
    l4=fx(fit("SOURDOUGH.","modak",3900,P["red"],maxsize=1100),shadow=(30,38),sc=P["ink"],gap=16)
    return canvas(stack([l1,l2,jar,l3,l4],[40,120,70,0],maxw=4000,maxh=5000))
def sourdough_b(P):  # Rubik Dirt + Lobster + Yeseva One
    l1=fit("I\u2019M GREAT WITH","dirt",3500,P["ink"],maxsize=440)
    l2=fit("MY HANDS.","dirt",3600,P["ink"],maxsize=560)
    jar=svg_ill("starter",1800,P)
    l3=fit("just ask my","lobster",2200,P["green"],maxsize=480)
    l4=fx(fit("Sourdough.","yeseva",3900,P["red"],maxsize=1000),shadow=(26,32),sc=P["gold"],gap=14); l4=R(l4,-3)
    return canvas(stack([l1,l2,jar,l3,l4],[40,120,70,10],maxw=4000,maxh=5000))
def wiener_a(P):  # Lobster (arched) + Ewert
    l0=wfit(arc("Professional","lobster",560,P["green"],radius=2400,track=8),3400)
    dg=svg_ill("dachshund",3600,P)
    l2=fx(fit("WIENER","ewert",3700,P["red"],maxsize=1000),shadow=(22,28),sc=P["ink"],gap=12)
    l3=fx(fit("WALKER","ewert",3700,P["red"],maxsize=1000),shadow=(22,28),sc=P["ink"],gap=12)
    return canvas(stack([l0,dg,l2,l3],[90,110,40],maxw=4000,maxh=5000))
def wiener_b(P):  # Kaushan Script + Bagel Fat One
    l0=R(fit("Professional","kaushan",2600,P["green"],maxsize=620),-5)
    dg=svg_ill("dachshund",3600,P)
    t=stack([fit("WIENER","bagel",3600,P["red"],maxsize=1050),fit("WALKER","bagel",3600,P["red"],maxsize=1050)],[10])
    t=R(fx(t,shadow=(36,44),sc=P["gold"],gap=18),-3)
    return canvas(stack([l0,dg,t],[80,90],maxw=4000,maxh=5000))
def yule_a(P):  # Kaushan Script + Titan One
    l1=R(fit("Ask Me About My","kaushan",3100,P["ink"],maxsize=560),-3)
    l2=fx(fit("YULE LOG","titan",3900,P["red"],maxsize=1150),shadow=(36,44),sc=P["gold"],gap=18)
    cf=campfire(P); cf=cf.crop(cf.getbbox())
    return canvas(stack([l1,l2,cf],[20,180],maxw=4000))
def yule_b(P):  # Mountains of Christmas + Rye (arched)
    l1=fit("Ask Me About My","xmas",3100,P["green"],maxsize=620,stroke=10,stroke_fill=P["green"])
    l2=fx(wfit(arc("YULE LOG","rye",1150,P["red"],radius=4200,track=20),3900),shadow=(26,32),sc=P["ink"],gap=14)
    cf=campfire(P); cf=cf.crop(cf.getbbox())
    return canvas(distress(stack([l1,l2,cf],[40,180],maxw=4000),0.035,seed=9))
def hos_a(P):  # Permanent Marker + Cherry Bomb One + Lobster
    st=svg_ill("santa",2400,P)
    l1=R(fit("I DO IT FOR THE","marker",3500,P["ink"],maxsize=480),-2)
    l2=R(fx(fit("HO\u2019S","cherry",3000,P["red"],maxsize=1400),shadow=(40,50),sc=P["ink"],gap=20),4)
    l3=fit("ho ho ho","lobster",1900,P["green"],maxsize=480)
    return canvas(stack([st,l1,l2,l3],[110,20,10],maxw=4000,maxh=5000))
def hos_b(P):  # Luckiest Guy + Mountains of Christmas
    st=svg_ill("santa",2400,P)
    l1=fit("I DO IT FOR THE","lucky",3600,P["ink"],maxsize=480,track=20)
    l2=R(fx(fit("HO\u2019S","lucky",3000,P["red"],maxsize=1500,track=30),shadow=(34,42),sc=P["gold"],gap=18),-4)
    l3=fit("ho ho ho","xmas",1900,P["green"],maxsize=560,stroke=9,stroke_fill=P["green"])
    return canvas(stack([st,l1,l2,l3],[110,30,0],maxw=4000,maxh=5000))
V2={"festive-ish":(festive_a,festive_b),"social-battery":(battery_a,battery_b),"friendsmas-committee":(friendsmas_a,friendsmas_b),
"too-many-ornaments":(ornaments_a,ornaments_b),"dogs-christmas-list":(doglist_a,doglist_b),"breast-or-thigh":(breast_a,breast_b),
"sourdough-hands":(sourdough_a,sourdough_b),"wiener-walker":(wiener_a,wiener_b),"yule-log":(yule_a,yule_b),"i-do-it-for-the-hos":(hos_a,hos_b)}
FONTS_USED={
 "festive-ish":("Cherry Bomb One + Lobster","Berkshire Swash + Permanent Marker"),
 "social-battery":("Bungee Shade + Kaushan Script + Luckiest Guy","Bagel Fat One + Permanent Marker"),
 "friendsmas-committee":("Titan One + Lobster + Righteous + Kaushan Script","Rye + Mountains of Christmas"),
 "too-many-ornaments":("Lobster + Bungee Shade","Righteous + Chicle"),
 "dogs-christmas-list":("Lobster + Permanent Marker","Cherry Bomb One + Kaushan Script"),
 "breast-or-thigh":("Rye + Kaushan Script","Ewert + Lobster"),
 "sourdough-hands":("Titan One + Kaushan Script + Modak","Rubik Dirt + Lobster + Yeseva One"),
 "wiener-walker":("Lobster + Ewert","Kaushan Script + Bagel Fat One"),
 "yule-log":("Kaushan Script + Titan One","Mountains of Christmas + Rye"),
 "i-do-it-for-the-hos":("Permanent Marker + Cherry Bomb One + Lobster","Luckiest Guy + Mountains of Christmas")}
