# Emotional v1 key visuals + mood boards for PatchWork and DefenseStack (Pillow only, free fonts)
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np, os, random
OUT='/workspace/marketing/emotional-v1'
G='/usr/share/fonts/truetype/sand-box/google/'
SIZES=[(1080,1350,'4x5'),(1080,1080,'1x1'),(1080,1920,'9x16'),(1200,628,'wide')]
def var(path,sz,axes):
    f=ImageFont.truetype(path,sz)
    try: f.set_variation_by_axes(axes)
    except Exception: pass
    return f
INTER=lambda s,w: var(G+'Inter/Inter-VariableFont_opsz,wght.ttf',s,[min(32,max(14,s)),w])
BRIC=lambda s,w=720: var(G+'Bricolage Grotesque/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf',s,[min(96,max(12,s)),w,100])
OUTF=lambda s,w=500: var(G+'Outfit/Outfit-VariableFont_wght.ttf',s,[w])

def wrap(d,t,f,w):
    out=[];cur=''
    for wd in t.split():
        tr=(cur+' '+wd).strip()
        if d.textlength(tr,font=f)<=w or not cur: cur=tr
        else: out.append(cur);cur=wd
    out.append(cur);return out
def fit(d,t,ff,w,h,start,lh=1.08,minsz=20):
    s=start
    while s>minsz:
        f=ff(s);L=wrap(d,t,f,w)
        if max(d.textlength(l,font=f) for l in L)<=w and len(L)*s*lh<=h: return f,L
        s-=2
    f=ff(minsz);return f,wrap(d,t,f,w)
def grain(im,amt,seed=1):
    rng=np.random.default_rng(seed);a=np.array(im).astype(np.int16)
    n=rng.normal(0,amt,a.shape[:2])[...,None];return Image.fromarray(np.clip(a+n,0,255).astype(np.uint8))
def radial(W,H,cx,cy,r,inner,outer):
    y,x=np.mgrid[0:H,0:W];dd=np.sqrt((x-cx)**2+(y-cy)**2)/r;t=np.clip(dd,0,1)[...,None]**1.4
    a=np.array(inner)*(1-t)+np.array(outer)*t;return Image.fromarray(a.astype(np.uint8))
def safe(W,H):  # content box (x0,y0,x1,y1)
    if H==1920: return (80,240,W-140,H-400)   # TikTok/Reels UI: top 220, bottom 380, right 120 clear
    if W==1200: return (60,48,W-60,H-44)
    return (72,72,W-72,H-72)


from PIL import ImageOps, ImageEnhance
def cover(src,w,h,ax=0.5,ay=0.5,top_cut=0.0):
    im=Image.open(src).convert('RGB');W0,H0=im.size;im=im.crop((0,int(H0*top_cut),W0,H0));W0,H0=im.size
    s=max(w/W0,h/H0);im=im.resize((max(w,int(W0*s+1)),max(h,int(H0*s+1))),Image.LANCZOS)
    x=int((im.width-w)*ax);y=int((im.height-h)*ay);return im.crop((x,y,x+w,y+h))
def grade_ds(im):  # charcoal documentary grade: mostly mono, crushed, warm lamp falloff, vignette
    g=ImageOps.grayscale(im).convert('RGB');im=Image.blend(im,g,0.82);im=ImageEnhance.Contrast(im).enhance(1.25);im=ImageEnhance.Brightness(im).enhance(0.62)
    a=np.array(im).astype(float);a=a*np.array([1.04,1.0,0.94]);w,h=im.size
    y,x=np.mgrid[0:h,0:w];v=1-0.55*np.clip(np.sqrt(((x-w*0.55)/w)**2+((y-h*0.45)/h)**2)*1.6,0,1)
    a=a*v[...,None];a=np.maximum(a,24);return Image.fromarray(np.clip(a,0,255).astype(np.uint8))
def grade_pw(im):  # warm paper grade: lifted blacks toward ink, highlights toward paper, gentle warmth
    im=ImageEnhance.Color(im).enhance(0.8);a=np.array(im).astype(float)/255
    lo=np.array(INK)/255*0.9+0.08;hi=np.array(PAPER)/255;a=lo+(hi-lo)*a;a=a*np.array([1.02,1.0,0.95])
    return Image.fromarray(np.clip(a*255,0,255).astype(np.uint8))
DS_PHOTO='/workspace/marketing/emotional-v1/defensestack/photos/pexels-6814346-cottonbro.jpg'
PW_PHOTO='/workspace/marketing/emotional-v1/patchwork/photos/pexels-15577266-gn.jpg'

# ---------------- DefenseStack ----------------
BG=(31,31,31);RED=(214,40,40);WH=(255,255,255);MU=(91,101,115);SOFT=(178,184,192)
_lg=Image.open('/workspace/brands/defensestack/stripe-logo.png').convert('RGB')
a=np.array(_lg).astype(int);bgc=a[2,2];al=np.clip((np.abs(a-bgc).sum(2)-12)*4,0,255)
DSLOGO=Image.fromarray(np.dstack([a,al]).astype(np.uint8),'RGBA');DSLOGO=DSLOGO.crop(DSLOGO.getbbox())
DS={ 'A':dict(name='The Night Before',head='Walk in ready.',sub='They have the budget. You have the client.'),
     'B':dict(name='Outnumbered',head='Outnumbered. Not outmatched.',sub="You're the only one in the room whose whole job is this person."),
     'C':dict(name='Why I Stay',head='For the ones who show up anyway.',sub='Long nights. A full caseload. A client counting on you. You deserve to be equipped.')}
def ds_bg(W,H,c):
    if c=='A': im=radial(W,H,W*0.72,-H*0.05,max(W,H)*0.95,(78,70,58),BG)      # lamp pool from above
    elif c=='B': im=radial(W,H,W*0.5,H*0.35,max(W,H)*0.8,(46,46,48),(22,22,22))
    else: im=radial(W,H,W*0.15,H*0.2,max(W,H)*1.0,(58,60,64),(24,24,24))     # cool window light
    return im
def ds_visual(im,c,box):
    d=ImageDraw.Draw(im);x0,y0,x1,y1=box;w=x1-x0;h=y1-y0
    if c=='A':   # blind-slat light across the wall + a single red "folder tab"
        ov=Image.new('L',im.size,0);od=ImageDraw.Draw(ov)
        n=7;sh=h/(n*2)
        for i in range(n): od.polygon([(x0,y0+i*2*sh),(x1,y0+i*2*sh-h*0.18),(x1,y0+i*2*sh+sh-h*0.18),(x0,y0+i*2*sh+sh)],fill=60)
        ov=ov.filter(ImageFilter.GaussianBlur(max(6,w//90)));im.paste(Image.new('RGB',im.size,(205,190,160)),(0,0),ov)
        d=ImageDraw.Draw(im);tw=w*0.22;d.rectangle((x1-tw,y1-h*0.10,x1,y1-h*0.10+max(10,h*0.035)),fill=RED)
    elif c=='B':  # a crowded soft side vs. one sharp line
        lay=Image.new('RGBA',im.size,(0,0,0,0));ld=ImageDraw.Draw(lay);rnd=random.Random(4)
        for i in range(16):
            bx=x0+rnd.uniform(0,w*0.48);bw=rnd.uniform(w*0.03,w*0.07);bt=y0+rnd.uniform(h*0.05,h*0.3)
            ld.rounded_rectangle((bx,bt,bx+bw,y1),radius=int(bw/2),fill=(120,120,124,rnd.randint(50,110)))
        lay=lay.filter(ImageFilter.GaussianBlur(max(8,w//60)));im.paste(lay,(0,0),lay);d=ImageDraw.Draw(im)
        sx=x0+w*0.80;lw=max(8,int(w*0.022));d.rounded_rectangle((sx,y0+h*0.12,sx+lw,y1),radius=lw//2,fill=(236,236,236))
        d.rectangle((sx,y1-max(6,lw*0.8),sx+lw,y1),fill=RED)
    else:  # real photo (Pexels 6814346, cottonbro studio): hands on papers, charcoal-graded
        x0,y0,x1,y1=[int(v) for v in box];ph=grade_ds(cover(DS_PHOTO,x1-x0,y1-y0,0.5,0.75,top_cut=0.18));im.paste(ph,(x0,y0))
        d=ImageDraw.Draw(im);d.rectangle((x0,y1-max(6,(y1-y0)//60),x0+(x1-x0)//5,y1),fill=RED)
def ds_kv(c,W,H):
    im=ds_bg(W,H,c);x0,y0,x1,y1=safe(W,H);cw=x1-x0;d=ImageDraw.Draw(im);k=DS[c]
    lg=DSLOGO.copy();lw=int(min(cw*0.42,330 if W!=1200 else 260));lg=lg.resize((lw,int(lg.height*lw/lg.width)),Image.LANCZOS)
    if W==1200:
        vis=(x0,y0,x0+int(cw*0.40),y1);tx=x0+int(cw*0.46);tw=x1-tx
        ds_visual(im,c,vis);d=ImageDraw.Draw(im);im.paste(lg,(tx,y0),lg)
        hy=y0+lg.height+34;hb=int((y1-hy)*0.52)
    else:
        im.paste(lg,(x0,y0),lg);tx=x0;tw=cw
        vh=int((y1-y0)*(0.36 if H>=1350 else 0.30));vy=y0+lg.height+40
        ds_visual(im,c,(x0,vy,x1,vy+vh));d=ImageDraw.Draw(im);hy=vy+vh+48;hb=int((y1-hy)*0.50)
    f,L=fit(d,k['head'].upper(),lambda s:INTER(s,900),tw-26,hb,150 if W!=1200 else 80,1.02)
    y=hy;top=y
    for l in L: d.text((tx+26,y),l,font=f,fill=WH);y+=int(f.size*1.02)
    d.rectangle((tx,top+f.size*0.12,tx+9,y-f.size*0.12),fill=RED)
    sf=INTER(max(18,int(f.size*0.30)),500);y+=int(f.size*0.35)
    for l in wrap(d,k['sub'],sf,tw-26): d.text((tx+26,y),l,font=sf,fill=SOFT);y+=int(sf.size*1.32)
    uf=INTER(max(18,int(min(W,H)*0.026)),800);fy=y1-uf.size
    d.rectangle((tx,fy-18,tx+60,fy-12),fill=RED)
    if c!='A': d.text((tx,fy-uf.size*1.6-18),'WALK IN READY.',font=uf,fill=WH)
    d.text((tx,fy),'DEFENSESTACKHQ.COM',font=uf,fill=SOFT)
    return grain(im,5,hash(c)%99)

# ---------------- PatchWork ----------------
PAPER=(246,241,232);PAPER2=(239,231,219);CARD=(255,253,248);INK=(26,18,36);MUTED=(98,88,108);LINE=(226,216,203)
PUR=(108,43,217);PURD=(58,21,116);PURS=(239,230,251);LIME=(142,224,74);LIMED=(47,122,24);LIMES=(233,248,216)
PWLOGO=Image.open('/workspace/patchwork/logo/patchwork-logo.png').convert('RGBA');PWLOGO=PWLOGO.crop(PWLOGO.getbbox())
PW={ 'A':dict(name='The Missed Call (craft)',head='Your work deserves to be seen.',sub="You've spent years getting the craft right. Your website should look like you care that much. See a preview first."),
     'B':dict(name='Proud Hands',head='Made with pride. Now found with ease.',sub='Your neighbors look you up before they drive over. Let them find the business you really are.'),
     'C':dict(name='Here in the Valley',head='Built by neighbors, for neighbors.',sub="You built something here in the valley with your own two hands. We'll show you how it could look online, before you decide anything.")}
def pw_visual(im,c,box):
    d=ImageDraw.Draw(im);x0,y0,x1,y1=[int(v) for v in box];w=x1-x0;h=y1-y0
    if c=='A':  # real photo (Pexels 15577266, G N): hands scoring bread, paper-graded
        r=int(min(w,h)*0.06);ph=grade_pw(cover(PW_PHOTO,w,h,0.6,0.45))
        m=Image.new('L',(w,h),0);ImageDraw.Draw(m).rounded_rectangle((0,0,w-1,h-1),r,fill=255);im.paste(ph,(x0,y0),m)
    elif c=='B':  # a phone showing a clean, generic site preview (UI moment: purple/lime allowed)
        ph=min(h,int(w*1.0));pw=int(ph*0.52);px=(x0+x1)//2-pw//2;py=y0+(h-ph)//2;R=int(pw*0.12)
        d.rounded_rectangle((px+10,py+14,px+pw+10,py+ph+14),R,fill=LINE)
        d.rounded_rectangle((px,py,px+pw,py+ph),R,fill=INK);m=int(pw*0.05)
        sx0,sy0,sx1,sy1=px+m,py+m*2,px+pw-m,py+ph-m*2;d.rounded_rectangle((sx0,sy0,sx1,sy1),int(R*0.7),fill=CARD)
        sw=sx1-sx0;u=sw/10
        d.rounded_rectangle((sx0+u*0.6,sy0+u*0.8,sx0+u*4,sy0+u*1.4),int(u*0.3),fill=PURS)
        for i,ww in enumerate([8.4,7.2,5.6]): d.rounded_rectangle((sx0+u*0.6,sy0+u*(2.4+i*0.95),sx0+u*(0.6+ww),sy0+u*(3.0+i*0.95)),int(u*0.3),fill=INK if i<2 else MUTED)
        d.rounded_rectangle((sx0+u*0.6,sy0+u*5.6,sx0+u*5.2,sy0+u*6.6),int(u*0.5),fill=PUR)
        d.rounded_rectangle((sx0+u*0.6,sy0+u*7.4,sx1-u*0.6,sy1-u*0.8),int(u*0.5),fill=PAPER2)
        d.ellipse((sx1-u*3.4,sy0+u*7.9,sx1-u*1.0,sy0+u*10.3),fill=LIME)
        d.ellipse((x1-w*0.16,y0+h*0.05,x1-w*0.02,y0+h*0.05+w*0.14),fill=LIMES)
    else:  # the valley: a line-drawn mountain ridge at first light
        sun=int(min(w,h)*0.34);d.ellipse((x0+w*0.58,y0+h*0.12,x0+w*0.58+sun,y0+h*0.12+sun),fill=LIMES)
        pts=[(0,0.78),(0.12,0.55),(0.2,0.62),(0.34,0.30),(0.44,0.44),(0.52,0.36),(0.66,0.58),(0.78,0.46),(0.9,0.62),(1,0.56)]
        P=[(x0+a*w,y0+b*h) for a,b in pts];d.polygon(P+[(x1,y1),(x0,y1)],fill=PAPER2)
        d.line(P,fill=INK,width=max(4,int(w*0.007)),joint='curve')
        for i in range(5):  # little rooftops = neighbors
            bx=x0+w*(0.08+i*0.19);bw=w*0.09;by=y1-h*0.10
            d.polygon([(bx,by),(bx+bw/2,by-bw*0.45),(bx+bw,by)],outline=INK,width=max(3,int(w*0.005)))
            d.line((bx+bw*0.12,by,bx+bw*0.12,y1-h*0.01),fill=INK,width=max(3,int(w*0.005)));d.line((bx+bw*0.88,by,bx+bw*0.88,y1-h*0.01),fill=INK,width=max(3,int(w*0.005)))
        d.line((x0,y1,x1,y1),fill=INK,width=max(3,int(w*0.005)))
def pw_kv(c,W,H):
    im=Image.new('RGB',(W,H),PAPER);x0,y0,x1,y1=safe(W,H);cw=x1-x0;k=PW[c]
    lh=int(min(H*0.17,190) if W!=1200 else 120);lg=PWLOGO.resize((int(PWLOGO.width*lh/PWLOGO.height),lh),Image.LANCZOS)
    if W==1200:
        vis=(x0,y0,x0+int(cw*0.42),y1);tx=x0+int(cw*0.48);tw=x1-tx;pw_visual(im,c,vis);im.paste(lg,(tx,y0),lg);hy=y0+lh+22;hb=int((y1-hy)*0.50)
    else:
        im.paste(lg,(x0,y0),lg);tx=x0;tw=cw;vh=int((y1-y0)*(0.34 if H>=1350 else 0.28));vy=y0+lh+36
        pw_visual(im,c,(x0,vy,x1,vy+vh));hy=vy+vh+44;hb=int((y1-hy)*0.50)
    d=ImageDraw.Draw(im);f,L=fit(d,k['head'],lambda s:BRIC(s,720),tw,hb,140 if W!=1200 else 70,1.04)
    y=hy
    for l in L: d.text((tx,y),l,font=f,fill=INK);y+=int(f.size*1.04)
    sf=OUTF(max(18,int(f.size*0.30)),400);y+=int(f.size*0.30)
    for l in wrap(d,k['sub'],sf,tw): d.text((tx,y),l,font=sf,fill=MUTED);y+=int(sf.size*1.35)
    uf=OUTF(max(20,int(min(W,H)*0.03)),600);u='patchwork.grok.me';uw=d.textlength(u,font=uf)
    py=y1-uf.size-22;d.rounded_rectangle((tx,py,tx+uw+44,y1),radius=(y1-py)//2,fill=PUR);d.text((tx+22,(py+y1)/2),u,font=uf,fill=PAPER,anchor='lm')
    d.text((tx+uw+64,(py+y1)/2),'Say hi.',font=OUTF(uf.size,600),fill=LIMED,anchor='lm')
    return grain(im,3,hash(c)%97)

# ---------------- mood boards (procedural only; no people) ----------------
def board(brand,c):
    W,H=2400,1500;dark=brand=='ds';bg=(20,20,20) if dark else PAPER
    im=Image.new('RGB',(W,H),bg);d=ImageDraw.Draw(im);fg=WH if dark else INK;mu=SOFT if dark else MUTED
    K=(DS if dark else PW)[c];T=INTER if dark else (lambda s,w: BRIC(s,w))
    d.text((60,50),f"{'DEFENSESTACK' if dark else 'PatchWork'}  ·  Concept {c}: {K['name']}  ·  mood board (internal draft)",font=(INTER(40,800) if dark else BRIC(44,720)),fill=fg)
    d.text((60,108),'No AI-generated people on this board. Frames are light, texture and type studies plus free Pexels photos (hands only; sources in rationale.md).',font=(INTER(24,400) if dark else OUTF(26)),fill=mu)
    cells=[(60+i%3*780,170+i//3*650,60+i%3*780+740,170+i//3*650+610) for i in range(6)]
    # 1-3 light/texture studies cropped from the KV renderer
    srcs=[(ds_kv if dark else pw_kv)(c,1080,1350)]
    big=srcs[0]
    for i,(cx0,cy0,cx1,cy1) in enumerate(cells[:3]):
        cw,ch=cx1-cx0,cy1-cy0
        if i==0:
            t=big.copy();t.thumbnail((cw,ch),Image.LANCZOS);tile=Image.new('RGB',(cw,ch),(12,12,12) if dark else PAPER2);tile.paste(t,((cw-t.width)//2,0))
        else:
            tmp=Image.new('RGB',(cw,ch),(31,31,31) if dark else PAPER)
            if dark: tmp=ds_bg(cw,ch,'ABC'[i-1] if c=='B' else c);ds_visual(tmp,c if i==1 else 'BAC'['ABC'.index(c)],(40,40,cw-40,ch-40));tmp=grain(tmp,7,i)
            else: pw_visual(tmp,c if i==1 else 'BAC'['ABC'.index(c)],(40,40,cw-40,ch-40));tmp=grain(tmp,4,i)
            tile=tmp
        im.paste(tile,(cx0,cy0))
    lab=['Key visual direction','Light / composition study','Alt composition (from sister concept)']
    for i,(cx0,cy0,cx1,cy1) in enumerate(cells[:3]):
        f=INTER(22,700);d.rounded_rectangle((cx0+14,cy1-50,cx0+24+d.textlength(lab[i],font=f)+10,cy1-14),8,fill=(0,0,0) if dark else CARD);d.text((cx0+24,cy1-32),lab[i],font=f,fill=fg,anchor='lm')
    # 4: palette
    cx0,cy0,cx1,cy1=cells[3];d.rounded_rectangle(cells[3],18,fill=(31,31,31) if dark else CARD,outline=None if dark else LINE,width=2)
    pal=[('#1f1f1f charcoal (weight)',BG),('#d62828 red (one pulse per frame)',RED),('#ffffff type',WH),('#5b6573 muted',MU)] if dark else [('#f6f1e8 paper',PAPER),('#1a1224 ink',INK),('#6c2bd9 purple (end card/UI)',PUR),('#8ee04a lime (UI moments)',LIME),('#2f7a18 lime-deep (text)',LIMED)]
    d.text((cx0+30,cy0+26),'Palette & grade',font=INTER(30,800),fill=fg)
    for j,(n,col) in enumerate(pal):
        yy=cy0+90+j*95;d.rounded_rectangle((cx0+30,yy,cx0+130,yy+75),12,fill=col,outline=(80,80,80) if dark else LINE,width=2);d.text((cx0+150,yy+38),n,font=INTER(24,500),fill=fg,anchor='lm')
    # 5: lines
    cx0,cy0,cx1,cy1=cells[4];d.rounded_rectangle(cells[4],18,fill=(31,31,31) if dark else CARD,outline=None if dark else LINE,width=2)
    d.text((cx0+30,cy0+26),'Line on the key visual',font=INTER(30,800),fill=fg)
    hf,hl=fit(d,K['head'].upper() if dark else K['head'],lambda s:T(s,900 if dark else 720),680,200,64)
    yy=cy0+90
    for l in hl: d.text((cx0+30,yy),l,font=hf,fill=fg);yy+=int(hf.size*1.05)
    yy+=14
    notes={'A':'End line: "Walk in ready." (primary). Never next to a verdict, win or outcome.','B':'Approved secondary line (Jared). Never next to a verdict, win or outcome.','C':'Closes on "Walk in ready." Dramatization super if acted.'} if dark else {'A':'Alice line 1. No booking claims.','B':'Alice line 3. Feeling, not features.','C':'Alice line 5. "Here in the valley", no town names.'}
    for l in wrap(d,notes[c],INTER(22,500),680): d.text((cx0+30,yy),l,font=INTER(22,500),fill=mu);yy+=30
    # 6: shot list
    cx0,cy0,cx1,cy1=cells[5];d.rounded_rectangle(cells[5],18,fill=(31,31,31) if dark else CARD,outline=None if dark else LINE,width=2)
    d.text((cx0+30,cy0+26),'Real-photo shot list (from brief + Alice)',font=INTER(28,800),fill=fg)
    shots={'dsA':['Desk lamp, file stack, cold coffee, one red folder tab','Dawn through blinds; blazer on a chair','Car at first light, files on the passenger seat','Avoid: clocks with times, gavels, scales, cuffs'],
           'dsB':['Symmetric wide: soft-focus full table vs one sharp, calm defender','Slow push-in on steady hands on a legal pad','No real courtroom, seal, judge or prosecutor mockery'],
           'dsC':['Documentary portrait, cramped office, natural light','Hallway bench; client only from behind / out of focus','Commute B-roll: bus window, file box on seat','Actor + "Dramatization", or real PD with signed release'],
           'pwA':['Flour-dusted hands at dawn','Gloved hands sanding; phone face-up nearby','Barber station tools under warm tungsten','No faces needed; no storefronts or signage'],
           'pwB':['Weathered hands on tools: chisel, clippers, whisk','Owner checking a phone in a doorway (screen in post)','Landscaper on a tailgate, mountains behind'],
           'pwC':['Mountains at dawn over a quiet street, signs blurred','Owner locking up at dusk, valley lights coming on','2 A.M. alt: the Assistant answers and takes the job details (no booking promise)']}[brand+c]
    yy=cy0+86
    for s in shots:
        for n,l in enumerate(wrap(d,s,INTER(22,500),640)): d.text((cx0+30,yy),('• ' if n==0 else '  ')+l,font=INTER(22,500),fill=mu);yy+=30
        yy+=10
    return im

def contact(brand,files,out):
    th=300;cols=4;rows=(len(files)+cols-1)//cols;W=cols*(th+30)+30;H=rows*(th+70)+90
    dark=brand=='ds';im=Image.new('RGB',(W,H),(20,20,20) if dark else PAPER);d=ImageDraw.Draw(im)
    d.text((30,28),f"{'DefenseStack' if dark else 'PatchWork'} emotional v1, contact sheet (draft, not posted)",font=INTER(26,800),fill=WH if dark else INK)
    for i,fp in enumerate(files):
        t=Image.open(fp);t.thumbnail((th,th));x=30+i%cols*(th+30);y=90+i//cols*(th+70)
        im.paste(t,(x+(th-t.width)//2,y+(th-t.height)//2));d.text((x,y+th+10),os.path.basename(fp),font=INTER(16,500),fill=SOFT if dark else MUTED)
    im.save(out)

if __name__=='__main__':
    for brand,fn in (('ds',ds_kv),('pw',pw_kv)):
        folder=f"{OUT}/{'defensestack' if brand=='ds' else 'patchwork'}";os.makedirs(folder,exist_ok=True);files=[]
        for c in 'ABC':
            b=board(brand,c);p=f'{folder}/moodboard-{c}.png';b.save(p);files.append(p)
            for W,H,tag in SIZES:
                p=f'{folder}/kv-{c}-{tag}.png';fn(c,W,H).save(p);files.append(p)
        contact(brand,files,f'{folder}/contact-sheet.png')
    print('ok')
