import sys,math,os
sys.path.insert(0,os.path.dirname(__file__))
import lib
from lib import W,H,Image,ImageDraw,ImageFont
F=dict(shrik="shrikhand_Shrikhand-Regular.ttf",pacifico="pacifico_Pacifico-Regular.ttf",bowlby="bowlbyone_BowlbyOne-Regular.ttf",
marker="permanentmarker_PermanentMarker-Regular.ttf",cherry="cherrybombone_CherryBombOne-Regular.ttf",bagel="bagelfatone_BagelFatOne-Regular.ttf",
caveat="caveat_Caveat[wght].ttf",modak="modak_Modak-Regular.ttf",lobster="lobster_Lobster-Regular.ttf",titan="titanone_TitanOne-Regular.ttf",
berk="berkshireswash_BerkshireSwash-Regular.ttf",kaushan="kaushanscript_KaushanScript-Regular.ttf",righteous="righteous_Righteous-Regular.ttf",
lucky="luckiestguy_LuckiestGuy-Regular.ttf",yeseva="yesevaone_YesevaOne-Regular.ttf",rubik="rubikdirt_RubikDirt-Regular.ttf",chicle="chicle_Chicle-Regular.ttf")
lib.FONTS.update(F)
P={"dark":dict(ink=(42,31,26),red=(179,54,43),pink=(201,74,110),green=(46,94,62),gold=(201,143,42),blue=(46,84,128)),
   "light":dict(ink=(244,235,216),red=(226,91,76),pink=(240,138,170),green=(125,181,133),gold=(237,185,79),blue=(140,184,230))}
# motifs
def heart(d,cx,cy,r,c):
    d.ellipse([cx-r,cy-r*.9,cx,cy+r*.1],fill=c); d.ellipse([cx,cy-r*.9,cx+r,cy+r*.1],fill=c)
    d.polygon([(cx-r*.97,cy-r*.25),(cx+r*.97,cy-r*.25),(cx,cy+r*1.05)],fill=c)
def shamrock(d,cx,cy,r,c):
    for a in (-90,30,150):
        x=cx+math.cos(math.radians(a))*r*.55; y=cy+math.sin(math.radians(a))*r*.55
        heart_rot(d,x,y,r*.55,c,a)
    d.line([cx,cy,cx+r*.3,cy+r*1.2],fill=c,width=int(r*.14))
def heart_rot(d,cx,cy,r,c,a):
    d.ellipse([cx-r*.6,cy-r*.6,cx+r*.6,cy+r*.6],fill=c)
def snow(d,cx,cy,r,c):
    w=max(4,int(r*.13))
    for k in range(3):
        a=math.radians(k*60); dx,dy=math.cos(a)*r,math.sin(a)*r
        d.line([cx-dx,cy-dy,cx+dx,cy+dy],fill=c,width=w)
    for k in range(6):
        a=math.radians(k*60); x,y=cx+math.cos(a)*r*.6,cy+math.sin(a)*r*.6
        for s in (-1,1):
            b=a+s*math.radians(45); d.line([x,y,x+math.cos(b)*r*.3,y+math.sin(b)*r*.3],fill=c,width=w)
def star(d,cx,cy,r,c):
    pts=[]
    for k in range(10):
        rr=r if k%2==0 else r*.42; a=math.radians(-90+k*36); pts.append((cx+math.cos(a)*rr,cy+math.sin(a)*rr))
    d.polygon(pts,fill=c)
def zzz(d,cx,cy,r,c):
    f=lib.font("titan",r)
    for i,s in enumerate((1,.75,.55)): d.text((cx+i*r*.7,cy-i*r*.7),"Z",font=lib.font("titan",r*s),fill=c)
M=dict(heart=heart,shamrock=shamrock,snow=snow,star=star,zzz=zzz)
def motif_row(kind,cols,width,r):
    im=Image.new("RGBA",(width,int(r*2.8)),(0,0,0,0)); d=ImageDraw.Draw(im)
    n=len(cols); 
    for i,c in enumerate(cols):
        M[kind](d,width/2+(i-(n-1)/2)*r*3.2,r*1.3,r*(1.15 if i==(n-1)//2 else .85),c)
    return im.crop(im.getbbox())
# design: list of rows: ("text",font,colorkey,maxsize,kw) or ("motif",kind,[colorkeys],r)
D={
"new-year-same-chaos":[("motif","star",["gold","red","gold"],120),("t","NEW YEAR,","bowlby","ink",900,{}),("t","Same","pacifico","red",1300,{}),("t","CHAOS","shrik","gold",1400,{"stroke":14,"stroke_fill":"ink"})],
"resolution-lie-down":[("t","my resolution","pacifico","ink",900,{}),("t","is to","caveat","red",500,{"bold":True}),("t","LIE DOWN","cherry","blue",1500,{}),("t","MORE","bowlby","gold",1500,{"stroke":14,"stroke_fill":"ink"}),("motif","zzz",["blue"],260)],
"still-recovering":[("t","STILL","bagel","red",900,{}),("t","recovering","marker","ink",1500,{}),("t","from the","caveat","green",500,{"bold":True}),("t","HOLIDAYS","cherry","green",1500,{}),("motif","snow",["red","green","red"],130)],
"currently-hibernating":[("motif","snow",["blue","ink","blue"],120),("t","currently","kaushan","ink",900,{}),("t","HIBERNATING","bagel","blue",1600,{}),("t","please leave a snack","caveat","red",1500,{"bold":True})],
"too-cold-didnt-go":[("t","TOO","modak","blue",1100,{}),("t","COLD","modak","blue",1500,{}),("t","didn't go.","pacifico","ink",1500,{}),("motif","snow",["blue","blue","blue"],120)],
"emotionally-snacking":[("motif","heart",["pink","red","pink"],120),("t","Romantically","lobster","ink",1500,{}),("t","UNAVAILABLE","titan","red",1500,{}),("t","emotionally","caveat","pink",1100,{"bold":True}),("t","SNACKING","titan","pink",1500,{"stroke":12,"stroke_fill":"ink"})],
"be-mine-chocolate":[("t","Be Mine","berk","red",1600,{}),("motif","heart",["pink","red","pink"],150),("t","(the chocolate,","caveat","ink",1500,{"bold":True}),("t","NOT YOU)","shrik","pink",1300,{"stroke":12,"stroke_fill":"ink"})],
"friends-over-flowers":[("t","FRIENDS","righteous","pink",1500,{}),("t","over","kaushan","ink",700,{}),("t","FLOWERS","righteous","red",1500,{}),("motif","heart",["pink","red","pink"],120),("t","february besties club","caveat","ink",1300,{"bold":True})],
"lucky-ish":[("motif","shamrock",["green","gold","green"],140),("t","Lucky","yeseva","green",1600,{}),("t","-ISH","lucky","gold",1100,{"stroke":14,"stroke_fill":"ink"})],
"pinch-me-and-find-out":[("t","PINCH ME","lucky","green",1600,{"stroke":10,"stroke_fill":"ink"}),("motif","shamrock",["green"],170),("t","and find out","kaushan","ink",1500,{})],
}
def build(slug,mode):
    pal=P[mode]; parts=[]
    for r in D[slug]:
        if r[0]=="motif": parts.append(motif_row(r[1],[pal[c] for c in r[2]],3800,int(r[3]*2.4)))
        else:
            kw=dict(r[5]); 
            if "stroke_fill" in kw: kw["stroke_fill"]=pal[kw["stroke_fill"]]
            parts.append(lib.fit(r[1],r[2],3900,pal[r[3]],maxsize=r[4],**kw))
    gap=90; th=sum(p.height for p in parts)+gap*(len(parts)-1)
    s=min(1,4800/th); 
    if s<1: parts=[p.resize((int(p.width*s),int(p.height*s)),Image.LANCZOS) for p in parts]
    out=Image.new("RGBA",(W,H),(0,0,0,0)); y=200
    for p in parts: out.alpha_composite(p,((W-p.width)//2,y)); y+=p.height+int(gap*s)
    return out
def tee(col,art):
    im=Image.new("RGB",(1000,1100),(236,236,232)); d=ImageDraw.Draw(im)
    d.polygon([(330,90),(150,170),(40,380),(190,440),(230,360),(230,1050),(770,1050),(770,360),(810,440),(960,380),(850,170),(670,90),(600,140),(500,160),(400,140)],fill=col)
    a=art.resize((360,432),Image.LANCZOS); im.paste(a,(320,260),a); return im
if __name__=="__main__":
    base="/workspace/stephanies-shirts/designs/post-holiday/"
    slugs=sys.argv[1:] or list(D)
    for sl in slugs:
        os.makedirs(base+sl,exist_ok=True)
        dk=build(sl,"dark"); lt=build(sl,"light")
        dk.save(base+f"{sl}/{sl}_dark-ink_4500x5400.png",dpi=(300,300)); lt.save(base+f"{sl}/{sl}_light-ink_4500x5400.png",dpi=(300,300))
        m=Image.new("RGB",(2000,1100)); m.paste(tee((239,228,205),dk),(0,0)); m.paste(tee((28,28,28),lt),(1000,0)); m.save(base+f"{sl}/{sl}_mockup.png")
    ims=[Image.open(base+f"{s}/{s}_mockup.png").resize((1000,550)) for s in D]
    sh=Image.new("RGB",(2000,550*5),(255,255,255)); d=ImageDraw.Draw(sh)
    for i,m in enumerate(ims):
        x,y=(i%2)*1000,(i//2)*550; sh.paste(m,(x,y)); d.text((x+15,y+10),list(D)[i],font=lib.font("titan",30),fill=(40,40,40))
    sh.save(base+"contact-sheet.png")
