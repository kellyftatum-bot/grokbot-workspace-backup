import math
from PIL import Image, ImageDraw
from lib import *
CREAM=(244,235,216)
DARK=(42,31,26)
def rot(im,deg): return im.rotate(deg,resample=Image.BICUBIC,expand=True)
def sparkle(d,cx,cy,r,col):
    d.polygon([(cx,cy-r),(cx+r*0.22,cy-r*0.22),(cx+r,cy),(cx+r*0.22,cy+r*0.22),(cx,cy+r),(cx-r*0.22,cy+r*0.22),(cx-r,cy),(cx-r*0.22,cy-r*0.22)],fill=col)
def ornament(P,dia,body,accent,pattern="stripe",ss=2,outline=True):
    w=int(dia*1.1); h=int(dia*1.55)
    def fn(d,im,s):
        D=dia*s; cx=w*s/2; top=h*s-D-4*s
        ow=max(int(D*0.045),2)
        # hook loop + cap
        capw=D*0.30; caph=D*0.16
        d.ellipse([cx-D*0.09,top-caph-D*0.20,cx+D*0.09,top-caph+D*0.0],outline=P["ink"],width=ow)
        d.rounded_rectangle([cx-capw/2,top-caph,cx+capw/2,top+D*0.05],radius=D*0.03,fill=P["gold"],outline=P["ink"],width=ow)
        d.ellipse([cx-D/2,top,cx+D/2,top+D],fill=body,outline=P["ink"] if outline else None,width=ow)
        if pattern=="stripe":
            for k,yy in enumerate([0.36,0.62]):
                y=top+D*yy; hw=math.sqrt(max(0,(D/2)**2-(y-top-D/2)**2))
                d.rectangle([cx-hw+ow,y-D*0.05,cx+hw-ow,y+D*0.05],fill=accent)
        elif pattern=="dots":
            for (ax,ay) in [(-0.22,-0.15),(0.18,-0.2),(0,0.08),(-0.24,0.22),(0.22,0.2),(0.0,-0.34),(0.0,0.36)]:
                r=D*0.06; x=cx+ax*D; y=top+D/2+ay*D
                d.ellipse([x-r,y-r,x+r,y+r],fill=accent)
                d.ellipse([x-r*0.35,y-r*0.55,x+r*0.15,y-r*0.05],fill=CREAM)
        elif pattern=="zig":
            y=top+D*0.5; pts=[]
            n=8
            for i in range(n+1):
                x=cx-D*0.46+D*0.92*i/n; pts.append((x,y+(-1 if i%2 else 1)*D*0.08))
            d.line(pts,fill=accent,width=int(D*0.07),joint="curve")
        # shine
        d.arc([cx-D*0.36,top+D*0.12,cx+D*0.2,top+D*0.7],200,250,fill=CREAM,width=max(int(D*0.04),2))
    return ill(w,h,fn,ss)
# ---------- 1 festive-ish
def festive(P):
    f=font("shrik",1250)
    l1=text_img("festive","shrik",1250,P["ink"])
    t="-\u0131sh"; bb=f.getbbox(t)
    pad_top=700
    l2=Image.new("RGBA",(bb[2]-bb[0]+40,bb[3]-bb[1]+pad_top+20),(0,0,0,0))
    ImageDraw.Draw(l2).text((-bb[0]+20,-bb[1]+pad_top),t,font=f,fill=P["ink"])
    cx=-bb[0]+20+f.getlength("-")+f.getlength("\u0131")/2
    ibb=f.getbbox("\u0131"); itop=-bb[1]+pad_top+ibb[1]
    o=rot(ornament(P,620,P["red"],P["gold"],"stripe"),-17); o=o.crop(o.getbbox())
    l2.alpha_composite(o,(int(cx-o.width/2+40),int(itop-o.height+30)))
    l2=l2.crop(l2.getbbox())
    col=stack([l1,l2],[40],maxw=4000,maxh=4600)
    c=Image.new("RGBA",(col.width+400,col.height+300),(0,0,0,0)); c.alpha_composite(col,(200,200))
    d=ImageDraw.Draw(c)
    for (x,y,r) in [(120,330,110),(c.width-160,c.height*0.55,90),(260,c.height-260,70)]: sparkle(d,x,y,r,P["gold"])
    return canvas(distress(c,0.05,seed=3))
# ---------- 2 social battery
def battery(P):
    l1=fit("SOCIAL BATTERY:","archivo",3900,P["ink"],maxsize=520)
    bw,bh=3000,1350
    def fn(d,im,s):
        th=95*s; x0,y0=th/2+5*s,th/2+5*s; x1=(bw-260)*s; y1=bh*s-th/2-5*s
        d.rounded_rectangle([x0,y0,x1,y1],radius=150*s,outline=P["ink"],width=int(th))
        d.rounded_rectangle([x1+40*s,bh*s*0.33,x1+210*s,bh*s*0.67],radius=50*s,fill=P["ink"])
        d.rounded_rectangle([x0+th*1.1,y0+th*1.1,x0+th*1.1+150*s,y1-th*1.1],radius=30*s,fill=P["red"])
    b=ill(bw,bh,fn)
    pct=text_img("2%","archivo",760,P["ink"])
    b.alpha_composite(pct,(int((bw-260)/2-pct.width/2+90),int(bh/2-pct.height/2)))
    l3=fit("please return me to my couch","pacifico",3500,P["red"],maxsize=440)
    col=stack([l1,b,l3],[220,170],maxw=4000)
    return canvas(distress(col,0.04,seed=5))
# ---------- 3 friendsmas
def friendsmas(P):
    l0=text_img("OFFICIAL","archivo",380,P["green"],track=70)
    arc=arc_text("FRIENDSMAS","shrik",900,P["red"],radius=5200,track=10)
    if arc.width>3900: arc=arc.resize((3900,int(arc.height*3900/arc.width)),Image.LANCZOS)
    arc=stitch(arc,P["gold"],gap=22,ring=12,period=52)
    l2=fit("PLANNING COMMITTEE","archivo",3700,P["green"],maxsize=420,track=40)
    bw,bh=1100,560
    def fn(d,im,s):
        th=38*s
        d.rounded_rectangle([th,th,bw*s-th,(bh-150)*s],radius=170*s,outline=P["ink"],width=int(th))
        d.polygon([(200*s,(bh-150)*s-th),(150*s,(bh-10)*s),(380*s,(bh-150)*s-th)],fill=P["ink"])
        d.polygon([(232*s,(bh-150)*s-th*2.0),(190*s,(bh-60)*s),(330*s,(bh-150)*s-th*2.0)],fill=(0,0,0,0))
        for k,c in enumerate([P["red"],P["green"],P["gold"]]):
            x=(bw/2+(k-1)*240)*s; y=((bh-150)/2)*s; r=70*s
            d.ellipse([x-r,y-r,x+r,y+r],fill=c)
    bub=ill(bw,bh,fn)
    script=fit("we\u2019ll pick a date eventually","pacifico",2900,P["ink"],maxsize=400)
    row=Image.new("RGBA",(bub.width+80+script.width,max(bub.height,script.height)),(0,0,0,0))
    row.alpha_composite(bub,(0,0)); row.alpha_composite(script,(bub.width+80,int(bub.height*0.38-script.height/2)))
    col=stack([l0,arc,l2,row],[80,140,220],maxw=4100)
    return canvas(distress(col,0.04,seed=7))
# ---------- 4 ornaments
def ornaments(P):
    gw,gh=3800,1750
    garland=Image.new("RGBA",(gw,gh),(0,0,0,0)); gd=ImageDraw.Draw(garland)
    specs=[(380,P["red"],P["gold"],"stripe",420),(1000,P["green"],P["red"],"dots",160),(1600,P["gold"],P["green"],"zig",560),
           (2200,P["red"],P["gold"],"dots",260),(2780,P["green"],P["gold"],"stripe",460),(3380,P["gold"],P["red"],"stripe",180)]
    # wavy garland string
    pts=[(x,90+45*math.sin(x/300)) for x in range(0,gw,20)]
    gd.line(pts,fill=P["ink"],width=26,joint="curve")
    for x,body,acc,pat,drop in specs:
        dia=680 if pat!="zig" else 760
        o=ornament(P,dia,body,acc,pat)
        y0=90+45*math.sin(x/300)
        gd.line([(x,y0),(x,y0+drop)],fill=P["ink"],width=14)
        garland.alpha_composite(o,(int(x-o.width/2),int(y0+drop-o.height*0.30)))
    garland=garland.crop(garland.getbbox())
    l1=fit("THERE\u2019S NO SUCH THING AS","archivo",3700,P["ink"],maxsize=300)
    l2=fit("TOO MANY","shrik",3700,P["red"],maxsize=900)
    l3=fit("ORNAMENTS","shrik",3900,P["green"],maxsize=900)
    l2=stitch(l2,P["gold"],gap=20,ring=11,period=50); l3=stitch(l3,P["gold"],gap=20,ring=11,period=50)
    col=stack([garland,l1,l2,l3],[140,60,20],maxw=4100,maxh=5000)
    return canvas(col)
# ---------- 5 dog list
def paw(d,cx,cy,r,col):
    d.ellipse([cx-r,cy-r*0.75,cx+r,cy+r*0.85],fill=col)
    for ang,dist in [(-58,1.55),(-20,1.75),(20,1.75),(58,1.55)]:
        a=math.radians(ang-90); x=cx+math.cos(a)*r*dist; y=cy+math.sin(a)*r*dist; t=r*0.36
        d.ellipse([x-t,y-t*1.15,x+t,y+t*1.15],fill=col)
def doglist(P):
    W2,H2=3700,3700
    def fn(d,im,s):
        th=30*s
        d.rounded_rectangle([th,200*s,W2*s-th,H2*s-th],radius=90*s,outline=P["ink"],width=int(th))
        for k in range(9):  # spiral rings
            x=(330+k*380)*s
            d.rounded_rectangle([x-45*s,80*s,x+45*s,330*s],radius=45*s,outline=P["ink"],width=int(26*s))
        for yy in range(1020,H2-150,470):
            d.line([(170*s,yy*s),((W2-170)*s,yy*s)],fill=P["gold"],width=int(12*s))
        d.line([(430*s,420*s),(430*s,(H2-60)*s)],fill=P["red"],width=int(12*s))
        paw(d,(W2-520)*s,(H2-430)*s,120*s,P["red"])
    pad=ill(W2,H2,fn)
    t=fit("My Dog\u2019s Christmas List:","caveat",3000,P["red"],maxsize=420,bold=True)
    pad.alpha_composite(t,(int(430+(W2-430)/2-t.width/2),900-t.height))
    lines=[("1. Your Sandwich",0),("2. The Good Spot",0),("On The Couch",230),("3. You",0)]
    base=1020+470-40
    for i,(ln,ind) in enumerate(lines):
        im=text_img(ln,"caveat",380,P["ink"],bold=True)
        pad.alpha_composite(im,(560+ind,int(base+i*470-im.height)))
    hb=text_img("\u2665","archivo",300,P["red"]) if False else None
    # heart after "3. You"
    you=text_img("3. You","caveat",380,P["ink"],bold=True)
    hx=560+you.width+90; hy=base+3*470-250
    hd=ImageDraw.Draw(pad); r=85
    hd.ellipse([hx,hy,hx+2*r,hy+2*r],fill=P["red"]); hd.ellipse([hx+1.6*r,hy,hx+3.6*r,hy+2*r],fill=P["red"])
    hd.polygon([(hx+12,hy+r*1.45),(hx+3.6*r-12,hy+r*1.45),(hx+1.8*r,hy+r*3.5)],fill=P["red"])
    return canvas(stack([pad],[],maxw=4000,maxh=4800))
# ---------- 6 breast or thigh
def drumstick(P,w=2300,h=1500):
    def fn(d,im,s):
        L=Image.new("RGBA",(w*s,h*s),(0,0,0,0)); ld=ImageDraw.Draw(L)
        o=40*s; cy=h*s/2
        def shapes(dd,grow,meat,bone):
            g=grow
            # bone shaft
            dd.rounded_rectangle([1200*s-g,cy-110*s-g,1900*s+g,cy+110*s+g],radius=100*s,fill=bone)
            for yy in (-150,150):
                r=165*s+g; x=1950*s; dd.ellipse([x-r,cy+yy*s-r,x+r,cy+yy*s+r],fill=bone)
            # meat (teardrop: big ellipse + taper polygon)
            dd.ellipse([150*s-g,cy-520*s-g,1250*s+g,cy+520*s+g],fill=meat)
            dd.polygon([(1000*s,cy-430*s-g),(1420*s+g,cy-170*s-g),(1420*s+g,cy+170*s+g),(1000*s,cy+430*s+g)],fill=meat)
        shapes(ld,o,P["ink"],P["ink"]); shapes(ld,0,P["gold"],CREAM)
        # highlight + texture
        ld.arc([300*s,cy-400*s,900*s,cy+100*s],200,260,fill=CREAM,width=int(45*s))
        for (x,y) in [(700,-200),(900,120),(520,260),(1080,-60)]:
            ld.arc([x*s-60*s,cy+y*s-30*s,x*s+60*s,cy+y*s+30*s],20,160,fill=DARK,width=int(22*s))
        im.alpha_composite(L.rotate(28,resample=Image.BICUBIC,center=(w*s/2,h*s/2)))
    return ill(w,h,fn)
def breast(P):
    l1=fit("BREAST OR THIGH?","bowlby",3900,P["red"],maxsize=520)
    ds=drumstick(P).crop(); ds=ds.crop(ds.getbbox())
    # steam lines
    st=Image.new("RGBA",(ds.width,ds.height+300),(0,0,0,0)); st.alpha_composite(ds,(0,300))
    sd=ImageDraw.Draw(st)
    for k,x in enumerate([ds.width*0.25,ds.width*0.38,ds.width*0.51]):
        pts=[(x+60*math.sin(t/40),40+t) for t in range(0,300,10)]
        sd.line(pts,fill=P["ink"],width=30,joint="curve")
    l3=fit("I DON\u2019T DISCRIMINATE.","archivo",3700,P["ink"],maxsize=380)
    col=stack([l1,st,l3],[120,160],maxw=4000)
    # dashed menu frame
    fw,fh=col.width+500,col.height+460
    fr=Image.new("RGBA",(fw,fh),(0,0,0,0)); fd=ImageDraw.Draw(fr)
    seg=90; th=26; m=40
    for x in range(m+120,fw-m-120,seg*2): fd.line([(x,m),(x+seg,m)],fill=P["green"],width=th); fd.line([(x,fh-m),(x+seg,fh-m)],fill=P["green"],width=th)
    for y in range(m+120,fh-m-120,seg*2): fd.line([(m,y),(m,y+seg)],fill=P["green"],width=th); fd.line([(fw-m,y),(fw-m,y+seg)],fill=P["green"],width=th)
    for (x,y) in [(m,m),(fw-m,m),(m,fh-m),(fw-m,fh-m)]: sparkle(fd,x,y,70,P["green"])
    fr.alpha_composite(col,(250,230))
    return canvas(distress(stack([fr],[],maxw=4200),0.04,seed=11))
# ---------- 7 sourdough
def loaf(P,w=2400,h=1350):
    def fn(d,im,s):
        o=42*s
        box=[200*s,180*s,(w-200)*s,(h-120)*s]
        d.chord([box[0]-o,box[1]-o,box[2]+o,box[3]*1.55+o],180,360,fill=P["ink"])
        d.rounded_rectangle([box[0]-o,(box[1]+box[3]*1.55)/2-60*s,box[2]+o,box[3]+o],radius=160*s,fill=P["ink"])
        d.chord([box[0],box[1],box[2],box[3]*1.55],180,360,fill=P["gold"])
        d.rounded_rectangle([box[0],(box[1]+box[3]*1.55)/2-60*s+o,box[2],box[3]],radius=130*s,fill=P["gold"])
        # winking score: closed-eye arc + lashes
        cx=w*s/2; cy=h*s*0.47; rw=560*s; rh=260*s
        d.arc([cx-rw,cy-rh,cx+rw,cy+rh],20,160,fill=DARK,width=int(48*s))
        for ang in (55,90,125):
            a=math.radians(ang); x=cx+rw*math.cos(a)*0.98; y=cy+rh*math.sin(a)*0.98
            d.line([(x,y),(x+math.cos(a)*170*s,y+math.sin(a)*170*s)],fill=DARK,width=int(40*s))
        # flour dusting dots
        for (x,y) in [(0.25,0.33),(0.33,0.25),(0.7,0.3),(0.78,0.4),(0.6,0.22),(0.4,0.36)]:
            r=22*s; d.ellipse([w*s*x-r,h*s*y-r,w*s*x+r,h*s*y+r],fill=CREAM)
    return ill(w,h,fn)
def sourdough(P):
    l1=fit("I\u2019M GREAT WITH","archivo",3600,P["ink"],maxsize=430)
    l2=fit("MY HANDS.","archivo",3600,P["ink"],maxsize=520)
    lf=loaf(P); lf=lf.crop(lf.getbbox())
    l3=fit("just ask my","pacifico",2400,P["red"],maxsize=420)
    l4=fit("SOURDOUGH.","shrik",3900,P["red"],maxsize=800)
    col=stack([l1,l2,lf,l3,l4],[50,160,120,10],maxw=4000)
    return canvas(distress(col,0.04,seed=13))
# ---------- 8 wiener walker
def dachshund(P,w=3600,h=1500):
    def fn(d,im,s):
        def shapes(g,body,dark):
            S=lambda v:v*s
            # tail
            d.line([(S(3050),S(560)),(S(3380),S(330))],fill=body,width=int(S(90)+2*g))
            # legs
            for x in (900,1220,2620,2900):
                d.rounded_rectangle([S(x)-g,S(850)-g,S(x+190)+g,S(1300)+g],radius=S(80)+g,fill=body)
            # body
            d.rounded_rectangle([S(700)-g,S(470)-g,S(3150)+g,S(1080)+g],radius=S(300)+g,fill=body)
            # neck+head
            d.polygon([(S(760),S(560)),(S(560),S(250)),(S(860),S(160)),(S(1150),S(560))],fill=body) if g==0 else d.polygon([(S(760)-g,S(560)),(S(560)-g,S(250)-g),(S(860)+g,S(160)-g),(S(1150)+g,S(560))],fill=body)
            d.ellipse([S(380)-g,S(70)-g,S(980)+g,S(520)+g],fill=body)
            d.rounded_rectangle([S(80)-g,S(250)-g,S(600)+g,S(470)+g],radius=S(110)+g,fill=body)
        g=int(40*s)
        shapes(g,P["ink"],P["ink"]); shapes(0,P["gold"],P["ink"])
        # ear, nose, eye, collar
        d.line([(950*s,220*s),(1120*s,540*s)],fill=P["red"],width=int(95*s))
        d.ellipse([620*s,180*s,880*s,620*s],fill=DARK)
        d.ellipse([40*s,250*s,190*s,370*s],fill=DARK)
        d.ellipse([500*s,200*s,580*s,280*s],fill=DARK)
        # leash from collar up-right to handle loop
        d.line([(1040*s,380*s),(1500*s,60*s)],fill=P["red"],width=int(36*s))
        d.ellipse([1430*s,-10*s,1640*s,150*s],outline=P["red"],width=int(36*s))
    return ill(w,h,fn)
def wiener(P):
    l0=arc_text("PROFESSIONAL","archivo",420,P["green"],radius=2600,track=40)
    dg=dachshund(P); dg=dg.crop(dg.getbbox())
    l2=fit("WIENER","shrik",3600,P["red"],maxsize=1000)
    l3=fit("WALKER","shrik",3600,P["red"],maxsize=1000)
    l2=stitch(l2,P["gold"],gap=22,ring=12,period=52); l3=stitch(l3,P["gold"],gap=22,ring=12,period=52)
    col=stack([l0,dg,l2,l3],[140,160,40],maxw=4000,maxh=5100)
    return canvas(col)
# ---------- 9 yule log (wholesome: log + small cozy fire)
def campfire(P,w=3200,h=1700):
    def fn(d,im,s):
        S=lambda v:v*s
        # flames
        def flame(cx,base,fw,fh,col):
            d.ellipse([S(cx-fw/2),S(base-fw),S(cx+fw/2),S(base)],fill=col)
            d.polygon([(S(cx-fw/2),S(base-fw/2)),(S(cx),S(base-fh)),(S(cx+fw/2),S(base-fw/2))],fill=col)
        flame(1650,960,800,1150,P["red"]); flame(1300,960,460,700,P["red"]); flame(2000,960,480,760,P["red"])
        flame(1650,960,470,720,P["gold"]); flame(1650,950,220,380,CREAM)
        for (sx,sy,sr) in [(1150,250,40),(2150,180,32),(1900,60,26)]: d.ellipse([S(sx-sr),S(sy-sr),S(sx+sr),S(sy+sr)],fill=P["gold"])
        # log (horizontal cylinder) with outline
        o=40*s
        d.rounded_rectangle([S(380)-o,S(900)-o,S(2650)+o,S(1500)+o],radius=S(300)+o,fill=P["ink"])
        d.rounded_rectangle([S(380),S(900),S(2650),S(1500)],radius=S(300),fill=P["gold"])
        # bark lines
        for (x0,y0,x1) in [(700,1050,1500),(1000,1200,2100),(650,1350,1300),(1700,1330,2300),(1800,1040,2300)]:
            d.line([(S(x0),S(y0)),(S(x1),S(y0))],fill=DARK,width=int(S(30)))
        # end cap with rings
        cx,cy=2600,1200
        d.ellipse([S(cx-250)-o,S(cy-300)-o,S(cx+250)+o,S(cy+300)+o],fill=P["ink"])
        d.ellipse([S(cx-250),S(cy-300),S(cx+250),S(cy+300)],fill=CREAM)
        for r in (180,110,45):
            d.ellipse([S(cx-r*0.83),S(cy-r),S(cx+r*0.83),S(cy+r)],outline=DARK,width=int(S(24)))
        # holly sprig on log (two pointed leaves + berries)
        hx,hy=950,900
        def leaf(cx,cy,L,Wd,ang,col):
            a=math.radians(ang); pts=[]
            for k in range(0,361,10):
                t=math.radians(k); x=L/2*math.cos(t); y=Wd/2*math.sin(t)*abs(math.cos(t))**0.15
                pts.append((S(cx)+S(x)*math.cos(a)-S(y)*math.sin(a),S(cy)+S(x)*math.sin(a)+S(y)*math.cos(a)))
            d.polygon(pts,fill=col)
            d.line([(S(cx)-S(L*0.33)*math.cos(a),S(cy)-S(L*0.33)*math.sin(a)),(S(cx)+S(L*0.33)*math.cos(a),S(cy)+S(L*0.33)*math.sin(a))],fill=DARK,width=int(S(14)))
        leaf(hx-230,hy-60,520,230,-25,P["green"]); leaf(hx+230,hy-60,520,230,25,P["green"])
        for (bx,by) in [(-70,-30),(70,-30),(0,60)]:
            r=S(85); d.ellipse([S(hx+bx)-r,S(hy+by)-r,S(hx+bx)+r,S(hy+by)+r],fill=P["red"],outline=DARK,width=int(S(16)))
    return ill(w,h,fn)
def yule(P):
    l1=fit("Ask Me About My","pacifico",3000,P["ink"],maxsize=480)
    l2=fit("YULE LOG","shrik",3900,P["red"],maxsize=1100)
    l2=stitch(l2,P["gold"],gap=22,ring=12,period=52)
    cf=campfire(P); cf=cf.crop(cf.getbbox())
    col=stack([l1,l2,cf],[30,200],maxw=4000)
    return canvas(col)
DESIGNS={"festive-ish":festive,"social-battery":battery,"friendsmas-committee":friendsmas,"too-many-ornaments":ornaments,
"dogs-christmas-list":doglist,"breast-or-thigh":breast,"sourdough-hands":sourdough,"wiener-walker":wiener,"yule-log":yule}


# ---------- v2 illustrations (hand-authored SVG, rendered with resvg)
import svgart
from PIL import ImageFilter
def svg_ill(name,width,P):
    im=svgart.render(getattr(svgart,name)(),width); im=im.crop(im.getbbox())
    if P is PAL["light"]:
        r=max(int(width*0.012),8)
        a=im.split()[3]; pad=r+6
        big=Image.new("L",(im.width+2*pad,im.height+2*pad),0); big.paste(a,(pad,pad))
        m=big
        for _ in range(max(1,r//12)): m=m.filter(ImageFilter.MaxFilter(25))
        m=m.filter(ImageFilter.GaussianBlur(3)).point(lambda v:255 if v>128 else 0).filter(ImageFilter.GaussianBlur(1.2))
        out=Image.new("RGBA",big.size,P["ink"]+(0,)); out.putalpha(m)
        out.alpha_composite(im,(pad,pad)); im=out
    return im
def wiener2(P):
    l0=arc_text("PROFESSIONAL","archivo",420,P["green"],radius=2600,track=40)
    dg=svg_ill("dachshund",3700,P)
    l2=fit("WIENER","shrik",3600,P["red"],maxsize=1000)
    l3=fit("WALKER","shrik",3600,P["red"],maxsize=1000)
    l2=stitch(l2,P["gold"],gap=22,ring=12,period=52); l3=stitch(l3,P["gold"],gap=22,ring=12,period=52)
    return canvas(stack([l0,dg,l2,l3],[100,120,40],maxw=4000,maxh=5000))
def sourdough2(P):
    l1=fit("I\u2019M GREAT WITH","archivo",3600,P["ink"],maxsize=430)
    l2=fit("MY HANDS.","archivo",3600,P["ink"],maxsize=520)
    jar=svg_ill("starter",1900,P)
    l3=fit("just ask my","pacifico",2400,P["red"],maxsize=420)
    l4=fit("SOURDOUGH.","shrik",3900,P["red"],maxsize=800)
    col=stack([l1,l2,jar,l3,l4],[50,140,100,10],maxw=4000,maxh=5000)
    return canvas(distress(col,0.03,seed=13))
def hos(P):
    st=svg_ill("santa",2500,P)
    l1=fit("I DO IT FOR THE","archivo",3700,P["ink"],maxsize=460)
    l2=fit("HO\u2019S","shrik",2900,P["red"],maxsize=1300)
    l2=stitch(l2,P["gold"],gap=24,ring=13,period=54)
    l3=fit("ho ho ho","pacifico",1900,P["green"],maxsize=420)
    return canvas(stack([st,l1,l2,l3],[120,40,0],maxw=4000,maxh=5000))
DESIGNS["wiener-walker"]=wiener2
DESIGNS["sourdough-hands"]=sourdough2
DESIGNS["i-do-it-for-the-hos"]=hos
