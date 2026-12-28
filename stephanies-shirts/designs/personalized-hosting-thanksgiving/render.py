#!/usr/bin/env python3
"""Personalized tee renderer (Stuff by Steph). Standalone: needs only Pillow + numpy and ../../fonts/."""
import argparse, os, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops
HERE=os.path.dirname(os.path.abspath(__file__))
FONTDIR=os.path.normpath(os.path.join(HERE,"..","..","fonts"))
W,H=4500,5400
PAL={"dark":dict(ink=(42,31,26),red=(179,54,43),green=(46,94,62),gold=(201,143,42)),
     "light":dict(ink=(244,235,216),red=(226,91,76),green=(125,181,133),gold=(237,185,79))}
FONTS={"cherry":"cherrybombone_CherryBombOne-Regular.ttf","bagel":"bagelfatone_BagelFatOne-Regular.ttf",
 "lobster":"lobster_Lobster-Regular.ttf","kaushan":"kaushanscript_KaushanScript-Regular.ttf",
 "rye":"rye_Rye-Regular.ttf","marker":"permanentmarker_PermanentMarker-Regular.ttf",
 "berk":"berkshireswash_BerkshireSwash-Regular.ttf","chicle":"chicle_Chicle-Regular.ttf"}
def font(n,s):
    from PIL import ImageFont; return ImageFont.truetype(os.path.join(FONTDIR,FONTS[n]),int(s))
def T(t,fn,size,fill,track=0):
    f=font(fn,size)
    if not track:
        b=f.getbbox(t); im=Image.new("RGBA",(b[2]-b[0]+40,b[3]-b[1]+40),(0,0,0,0))
        ImageDraw.Draw(im).text((20-b[0],20-b[1]),t,font=f,fill=fill)
    else:
        w=int(sum(f.getlength(c)+track for c in t))+80; im=Image.new("RGBA",(w,int(size*1.6)),(0,0,0,0)); d=ImageDraw.Draw(im); x=20
        for c in t: d.text((x,int(size*0.2)),c,font=f,fill=fill); x+=f.getlength(c)+track
    return im.crop(im.getbbox())
def fit(t,fn,maxw,fill,maxsize,track=0):
    """Largest size <= maxsize whose rendered width fits maxw (auto-fit for long names)."""
    s=maxsize
    while s>60:
        im=T(t,fn,s,fill,track)
        if im.width<=maxw: return im
        s=int(s*0.95)
    return im
def dil(m,r): return m.filter(ImageFilter.GaussianBlur(r/2)).point(lambda v:255 if v>=6 else 0).filter(ImageFilter.GaussianBlur(1.2))
def fx(im,shadow,sc,gap=14):
    dx,dy=shadow; pad=gap+abs(dx)+abs(dy)+24; w,h=im.width+2*pad,im.height+2*pad
    a=Image.new("L",(w,h),0); a.paste(im.split()[3],(pad,pad)); fa=np.array(a); arr=np.zeros_like(fa); n=max(1,max(abs(dx),abs(dy))//2)
    for k in range(1,n+1): arr=np.maximum(arr,np.roll(np.roll(fa,round(dy*k/n),0),round(dx*k/n),1))
    sm=ImageChops.subtract(Image.fromarray(arr),dil(a,gap)); out=Image.new("RGBA",(w,h),(0,0,0,0))
    l=Image.new("RGBA",(w,h),tuple(sc)+(255,)); l.putalpha(sm); out.alpha_composite(l); out.alpha_composite(im,(pad,pad))
    return out.crop(out.getbbox())
def R(im,deg):
    r=im.rotate(deg,resample=Image.BICUBIC,expand=True); return r.crop(r.getbbox())
def stack(items,gap=80,top=300,maxh=4900):
    """items: list of (img, gap_after). Center horizontally, scale down whole block if too tall."""
    hh=sum(i.height for i,_ in items)+sum(g for _,g in items[:-1]); ww=max(i.width for i,_ in items)
    blk=Image.new("RGBA",(ww,hh),(0,0,0,0)); y=0
    for i,g in items: blk.alpha_composite(i,((ww-i.width)//2,y)); y+=i.height+g
    if blk.height>maxh or blk.width>4300:
        s=min(maxh/blk.height,4300/blk.width); blk=blk.resize((int(blk.width*s),int(blk.height*s)),Image.LANCZOS)
    c=Image.new("RGBA",(W,H),(0,0,0,0)); c.alpha_composite(blk,((W-blk.width)//2,top)); return c
def star(d,cx,cy,r,col):
    pts=[(cx+(r if k%2==0 else r*0.42)*math.sin(k*math.pi/5),cy-(r if k%2==0 else r*0.42)*math.cos(k*math.pi/5)) for k in range(10)]
    d.polygon(pts,fill=col)
def main(build,slug,dname,dyear):
    ap=argparse.ArgumentParser(); ap.add_argument("--name",default=dname); ap.add_argument("--year",default=dyear)
    ap.add_argument("--out",default=HERE); a=ap.parse_args()
    tag="".join(c for c in f"{a.name}-{a.year}" if c.isalnum() or c in "-_") or "custom"
    for v in ("dark","light"):
        p=os.path.join(a.out,f"{slug}_{tag}_{v}-ink_4500x5400.png"); build(PAL[v],a.name,a.year).save(p,dpi=(300,300)); print(p)
# Design B: Hosting Thanksgiving Since [Year]   (--name unused here except as an optional file tag)
def leaf(P):
    s=420; im=Image.new("RGBA",(s*2,s*2),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.ellipse([s*0.55,s*0.15,s*1.45,s*1.75],fill=P["gold"]); d.line([(s,s*0.3),(s,s*1.95)],fill=P["ink"],width=34)
    for k in (0.7,1.05,1.4): d.line([(s,s*k),(s*0.7,s*(k-0.25))],fill=P["ink"],width=22); d.line([(s,s*k),(s*1.3,s*(k-0.25))],fill=P["ink"],width=22)
    return im.crop(im.getbbox())
def build(P,name,year):
    h=R(fit("Hosting","lobster",2800,P["green"],900),5)
    tg=fx(fit("THANKSGIVING","bagel",4100,P["red"],900),(30,38),P["ink"])
    l=leaf(P); lrow=Image.new("RGBA",(2600,l.height),(0,0,0,0))
    for x,deg in ((0,25),(lrow.width//2-l.width//2,0),(lrow.width-l.width,-25)):
        r=R(l,deg); lrow.alpha_composite(r,(min(x,lrow.width-r.width),0))
    since=R(fit(f"since {year}","marker",3200,P["ink"],820),-3)
    sub=R(fit("and still nobody brings the rolls","kaushan",3400,P["gold"],300),-2)
    return stack([(lrow,90),(h,30),(tg,140),(since,120),(sub,0)])
if __name__=="__main__": main(build,"hosting-thanksgiving","sample","2015")
