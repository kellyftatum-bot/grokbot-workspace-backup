import math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
FD="/workspace/stephanies-shirts/fonts/"
FONTS={"shrik":"shrikhand_Shrikhand-Regular.ttf","archivo":"archivoblack_ArchivoBlack-Regular.ttf",
"pacifico":"pacifico_Pacifico-Regular.ttf","caveat":"caveat_Caveat[wght].ttf","bowlby":"bowlbyone_BowlbyOne-Regular.ttf"}
W,H=4500,5400
PAL={"dark":dict(ink=(42,31,26),red=(179,54,43),green=(46,94,62),gold=(201,143,42),bg=(239,228,205)),
     "light":dict(ink=(244,235,216),red=(226,91,76),green=(125,181,133),gold=(237,185,79),bg=(22,22,22))}
def font(n,s,bold=False):
    f=ImageFont.truetype(FD+FONTS[n],int(s))
    if n=="caveat":
        try: f.set_variation_by_axes([700 if bold else 500])
        except Exception: pass
    return f
def text_img(t,fname,size,fill,stroke=0,stroke_fill=None,track=0,bold=False):
    f=font(fname,size,bold)
    if track==0:
        bb=f.getbbox(t,stroke_width=stroke)
        im=Image.new("RGBA",(bb[2]-bb[0]+4,bb[3]-bb[1]+4),(0,0,0,0))
        ImageDraw.Draw(im).text((-bb[0]+2,-bb[1]+2),t,font=f,fill=fill,stroke_width=stroke,stroke_fill=stroke_fill)
        return im
    # tracked: render char by char
    asc,desc=f.getmetrics(); x=0; parts=[]
    for ch in t:
        parts.append((x,ch)); x+=f.getlength(ch)+track
    im=Image.new("RGBA",(int(x-track)+stroke*2+8,asc+desc+stroke*2+8),(0,0,0,0)); d=ImageDraw.Draw(im)
    for px,ch in parts: d.text((px+stroke+4,stroke+4),ch,font=f,fill=fill,stroke_width=stroke,stroke_fill=stroke_fill)
    return im.crop(im.getbbox())
def fit(t,fname,width,fill,maxsize=2000,**kw):
    s=maxsize
    while s>20:
        im=text_img(t,fname,s,fill,**kw)
        if im.width<=width: return im
        s=int(s*0.96)
    return im
def arc_text(t,fname,size,fill,radius,span_deg=None,stroke=0,stroke_fill=None,track=0):
    """text on upward arc (smile reversed: top arch). radius in px."""
    f=font(fname,size)
    widths=[f.getlength(c)+track for c in t]; total=sum(widths)-track
    ang_total=total/radius
    D=int(2*(radius+size*1.6)); im=Image.new("RGBA",(D,D),(0,0,0,0)); cx=cy=D//2
    a=-ang_total/2
    for c,w in zip(t,widths):
        mid=a+(w-track)/2/radius
        g=Image.new("RGBA",(int(w+size)+stroke*2,int(size*1.6)+stroke*2),(0,0,0,0))
        gd=ImageDraw.Draw(g); gd.text((g.width/2,g.height*0.62),c,font=f,fill=fill,anchor="ms",stroke_width=stroke,stroke_fill=stroke_fill)
        gr=g.rotate(-math.degrees(mid),resample=Image.BICUBIC,expand=True)
        px=cx+radius*math.sin(mid); py=cy-radius*math.cos(mid)
        im.alpha_composite(gr,(int(px-gr.width/2),int(py-gr.height/2)))
        a+=w/radius
    return im.crop(im.getbbox())
def ill(w,h,fn,ss=2):
    """draw illustration at ss x supersample; fn(draw,img,s) where s=scale"""
    im=Image.new("RGBA",(w*ss,h*ss),(0,0,0,0)); d=ImageDraw.Draw(im)
    fn(d,im,ss)
    return im.resize((w,h),Image.LANCZOS)
def distress(im,amount=0.10,seed=1,scale=6):
    """speckle-erode alpha for a worn print look"""
    rng=np.random.default_rng(seed)
    a=np.array(im.split()[3]).astype(np.float32)/255
    h,w=a.shape
    n=rng.random((h//scale+1,w//scale+1)).astype(np.float32)
    n=np.array(Image.fromarray((n*255).astype(np.uint8)).resize((w,h),Image.BILINEAR)).astype(np.float32)/255
    fine=rng.random((h,w)).astype(np.float32)
    mask=((n<amount*1.2)&(fine<0.75)) | (fine<amount*0.25)
    a[mask]*=0.0
    out=im.copy(); out.putalpha(Image.fromarray((a*255).astype(np.uint8))); return out
def stitch(im,thread_col,gap=14,ring=10,period=46,satin=True):
    """faux-embroidery: satin texture + dashed running-stitch outline around shape"""
    a=im.split()[3]
    if satin:
        w,h=im.size
        yy,xx=np.mgrid[0:h,0:w]
        lines=((xx+yy)%22<4).astype(np.float32)
        arr=np.array(im).astype(np.float32)
        shade=1-0.18*lines[...,None]
        arr[...,:3]*=shade
        im=Image.fromarray(arr.clip(0,255).astype(np.uint8))
    pad=gap+ring+4
    big=Image.new("L",(im.width+2*pad,im.height+2*pad),0); big.paste(a,(pad,pad))
    def dil(m,r): return m.filter(ImageFilter.MaxFilter(r*2+1)) if r<=12 else dil(m.filter(ImageFilter.MaxFilter(25)),r-12)
    outer=dil(big,gap+ring); inner=dil(big,gap)
    ringm=np.array(ImageChops.subtract(outer,inner)).astype(np.float32)
    h,w=ringm.shape; yy,xx=np.mgrid[0:h,0:w]
    dash=(((xx-yy)%period)<period*0.55)|(((xx+yy)%period)<period*0.0)
    ringm*=dash
    out=Image.new("RGBA",big.size,(0,0,0,0))
    rl=Image.new("RGBA",big.size,thread_col+(255,)); rl.putalpha(Image.fromarray(ringm.astype(np.uint8)))
    out.alpha_composite(rl); out.alpha_composite(im,(pad,pad))
    return out
def stack(items,gaps,maxw=4100,maxh=5000):
    """items: list of images, gaps list len n-1; centered column; scaled to fit"""
    tw=max(i.width for i in items); th=sum(i.height for i in items)+sum(gaps)
    col=Image.new("RGBA",(tw,th),(0,0,0,0)); y=0
    for k,i in enumerate(items):
        col.alpha_composite(i,((tw-i.width)//2,y)); y+=i.height+(gaps[k] if k<len(gaps) else 0)
    s=min(maxw/tw,maxh/th,1.0)
    if s<1: col=col.resize((int(tw*s),int(th*s)),Image.LANCZOS)
    return col
def canvas(content,top=200):
    c=Image.new("RGBA",(W,H),(0,0,0,0))
    x=(W-content.width)//2; y=(H-content.height)//2 if top is None else top
    c.alpha_composite(content,(x,y)); return c
def save(im,path):
    im.save(path,dpi=(300,300),optimize=True)
