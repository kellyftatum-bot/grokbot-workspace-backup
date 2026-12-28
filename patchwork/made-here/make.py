# PatchWork "Made Here" series kit. Pillow only. Run: python3 make.py [ep_num] [ep_title] [photo]
import sys
from PIL import Image,ImageDraw,ImageFont,ImageOps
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
PUR=(108,43,217);PURD=(58,21,116);LIME=(142,224,74);LIMED=(47,122,24);LIMES=(233,248,216)
LOGO=Image.open('/workspace/patchwork/logo/patchwork-logo.png').convert('RGBA')
BANNER=Image.open('/workspace/patchwork/logo/banner-background-official.jpg').convert('RGB')
EP=int(sys.argv[1]) if len(sys.argv)>1 else 1
EPT=sys.argv[2] if len(sys.argv)>2 else "The bread"
PHOTO=sys.argv[3] if len(sys.argv)>3 else '/workspace/marketing/emotional-v1/patchwork/photos/pexels-15577266-gn.jpg'
CX=float(sys.argv[4]) if len(sys.argv)>4 else 0.5
COVERS_ONLY=len(sys.argv)>5 and sys.argv[5]=='covers'
URL="patchworkhelp.com"
def logo(h): return LOGO.resize((int(LOGO.width*h/LOGO.height),h),Image.LANCZOS)
def grade(im):  # warm paper grade, same as emotional v1
    g=ImageOps.grayscale(im); return ImageOps.colorize(g,black=(40,28,40),white=PAPER,mid=(160,130,110)).convert('RGB')
def wrap(d,t,f,w):
    out=[];cur=""
    for wd in t.split():
        tr=(cur+" "+wd).strip()
        if d.textlength(tr,font=f)<=w: cur=tr
        else: out.append(cur);cur=wd
    return out+[cur]
def pill(d,cx,cy,text,sz,anchor='c'):
    f=fo(sz,600);tw=d.textlength(text,font=f);h=int(sz*2.0);pw=tw+sz*2
    x0=cx-pw/2 if anchor=='c' else cx
    d.rounded_rectangle((x0,cy-h/2,x0+pw,cy+h/2),h//2,fill=PUR);d.text((x0+pw/2,cy),text,font=f,fill=PAPER,anchor='mm')
def cover(W,H,out):
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im);M=72
    tall=H>=1900;sq=H==W
    lh=130 if not sq else 110;lg=logo(lh);top=120 if tall else 48
    im.paste(lg,(M,top),lg)
    # episode tag pill (lime-soft, lime-deep text)
    tf=fo(30,600);tt=f"EP {EP} OF 5";tw=d.textlength(tt,font=tf);cy=top+lh//2
    d.rounded_rectangle((W-M-tw-48,cy-28,W-M,cy+28),28,fill=LIMES);d.text((W-M-tw/2-24,cy),tt,font=tf,fill=LIMED,anchor='mm')
    # photo card
    py0=top+lh+(50 if tall else 30);ph=int(H*(0.46 if tall else 0.40 if not sq else 0.36))
    p=ImageOps.fit(grade(Image.open(PHOTO)),(W-2*M,ph),Image.LANCZOS,centering=(CX,0.5))
    mask=Image.new('L',p.size,0);ImageDraw.Draw(mask).rounded_rectangle((0,0,*p.size),24,fill=255)
    im.paste(p,(M,py0),mask)
    y=py0+ph+(70 if tall else 40)
    d.text((M,y),"Made Here",font=fb(150 if tall else 120 if not sq else 104),fill=INK);y+=(170 if tall else 135 if not sq else 116)
    d.text((M,y),f"Ep {EP} · {EPT}",font=fb(66 if not sq else 56,560),fill=PUR);y+=(90 if not sq else 72)
    d.text((M,y),"Hands at work, here in the valley.",font=fo(40 if not sq else 36,500),fill=MUT)
    pill(d,W/2,H-(230 if tall else 80 if not sq else 70),URL,34 if not sq else 30)
    im.save(out)
def endcard(W,H,lines,sub,out,sbs=False):
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im);M=90;tall=H>=1900
    d.ellipse((W-340,-220,W+160,280),fill=LIME);d.ellipse((-200,H-260,260,H+200),fill=LIME)
    lg=logo(220 if tall else 180);ly=int(H*(0.18 if tall else 0.12))
    im.paste(lg,((W-lg.width)//2,ly),lg)
    f=fb(112 if tall else 96);y=ly+lg.height+(120 if tall else 70)+(90 if sbs else 0)
    for i,ln in enumerate(lines):
        for l in wrap(d,ln,f,W-2*M):
            d.text((W/2,y),l,font=f,fill=PUR if i==len(lines)-1 else INK,anchor='ma');y+=int(f.size*1.12)
    y+=40
    if sub: d.text((W/2,y),sub,font=fo(40,500),fill=MUT,anchor='ma');y+=80
    pill(d,W/2,y+60,URL,40)
    if sbs:
        tf=fo(30,600);tt="SMALL BUSINESS SATURDAY";tw=d.textlength(tt,font=tf)
        x0=W/2-tw/2-26;x1=W/2+tw/2+26;py=ly+lg.height+44  # centered under the logo so top-left 400x200 stays clear for 'Dramatization.'
        d.rounded_rectangle((x0,py-27,x1,py+27),27,fill=LIMES);d.text(((x0+x1)/2,py),tt,font=tf,fill=LIMED,anchor='mm')
    im.save(out)
def og(out):
    W,H=1200,630;s=max(W/BANNER.width,H/BANNER.height)
    b=BANNER.resize((int(BANNER.width*s)+1,int(BANNER.height*s)+1),Image.LANCZOS)
    im=b.crop(((b.width-W)//2,(b.height-H)//2,(b.width-W)//2+W,(b.height-H)//2+H));d=ImageDraw.Draw(im)
    ov=Image.new('RGBA',(W,H),(0,0,0,0));ImageDraw.Draw(ov).rounded_rectangle((180,215,1020,575),28,fill=(*CARD,240))
    im=Image.alpha_composite(im.convert('RGBA'),ov).convert('RGB');d=ImageDraw.Draw(im)
    lg=logo(150);im.paste(lg,((W-lg.width)//2,50),lg)
    f=fb(48);y=250
    for l in ["Simple, phone-friendly websites","for small shops."]:
        d.text((W/2,y),l,font=f,fill=INK if y==250 else PUR,anchor='ma');y+=66
    d.text((W/2,y+14),"Salt Lake City & West Jordan. See a preview first.",font=fo(30,500),fill=MUT,anchor='ma')
    pill(d,W/2,y+110,URL,30)
    im.save(out)
if __name__=="__main__":
    for n,(W,H) in {"9x16":(1080,1920),"4x5":(1080,1350),"1x1":(1080,1080)}.items():
        cover(W,H,f"cover-ep{EP}-{n}.png")
    if COVERS_ONLY: sys.exit()
    for n,(W,H) in {"9x16":(1080,1920),"4x5":(1080,1350)}.items():
        endcard(W,H,["Your work deserves","to be seen."],"Made Here · a PatchWork series",f"endcard-seen-{n}.png")
        endcard(W,H,["Shop small.","Be seen.","Sat Nov 28."],"Made Here · a PatchWork series",f"endcard-sbs-{n}.png",sbs=True)
    og("og-1200x630.png")
    # contact sheet + phone-size check (1/3.5 scale ~ 310px wide)
    import glob
    fs=sorted(glob.glob("cover-*.png"))+sorted(glob.glob("endcard-*.png"))+["og-1200x630.png"]
    th=[Image.open(f) for f in fs];h=600
    th=[t.resize((int(t.width*h/t.height),h),Image.LANCZOS) for t in th]
    cols=4;rows=(len(th)+cols-1)//cols;cw=max(t.width for t in th)+40
    cs=Image.new('RGB',(cw*cols+40,(h+80)*rows+40),(230,224,214));cd=ImageDraw.Draw(cs)
    for i,(t,f) in enumerate(zip(th,fs)):
        x=40+(i%cols)*cw;y=40+(i//cols)*(h+80);cs.paste(t,(x,y));cd.text((x,y+h+10),f,font=fo(22,500),fill=INK)
    cs.save("contact-sheet.png")
    for f in fs: Image.open(f).resize((360,int(360*Image.open(f).height/Image.open(f).width)),Image.LANCZOS).save("phone-check/"+f)
