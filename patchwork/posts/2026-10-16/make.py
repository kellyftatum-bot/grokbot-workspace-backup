from PIL import Image,ImageDraw,ImageFont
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
PUR=(108,43,217);PURD=(58,21,116);PURS=(239,230,251);LIME=(142,224,74);LIMED=(47,122,24);LIMES=(233,248,216)
def mark(im,x,y,s):
    S=4;m=Image.new('RGBA',(s*S,s*S),(0,0,0,0));d=ImageDraw.Draw(m)
    d.rectangle((0,0,s*S//2,s*S),fill=PUR);d.rectangle((s*S//2,0,s*S,s*S),fill=LIME)
    mk=Image.new('L',(s*S,s*S),0);ImageDraw.Draw(mk).ellipse((0,0,s*S-1,s*S-1),fill=255)
    m.putalpha(mk);m=m.resize((s,s),Image.LANCZOS);im.paste(m,(x,y),m)
    d=ImageDraw.Draw(im);d.text((x+s/2,y+s/2),"PW",font=fb(int(s*0.36),720),fill=PAPER,anchor='mm')
def wrap(d,t,f,w):
    out=[];cur=""
    for wd in t.split():
        tr=(cur+" "+wd).strip()
        if d.textlength(tr,font=f)<=w: cur=tr
        else: out.append(cur);cur=wd
    return out+[cur]
signs=[("It's tiny on phones","Customers pinch and zoom, then leave."),
       ("Book or Call goes nowhere","A broken link is a lost lead."),
       ("The footer says © 2016","Old dates make people wonder if you're open.")]
def build(H,out):
    W=1080;M=72;sq=H<1200
    im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
    r=150 if sq else 175;d.ellipse((W-r-55,-r-5,W+r-55,r-5),fill=LIME) if False else d.ellipse((W-2*r+60,-2*r+120,W+60,120),fill=LIME)
    y=48 if sq else 64
    mark(im,M,y,64);d.text((M+80,y+32),"PatchWork",font=fb(44,720),fill=INK,anchor='lm')
    y+=(100 if sq else 128)
    gf=fb(58 if sq else 72,720);d.text((M,y),"Hi there, neighbor!",font=gf,fill=PUR);y+=int(gf.size*1.25)
    hf=fb(52 if sq else 62,720)
    for ln in wrap(d,"3 signs your website is quietly costing you customers",hf,W-2*M):
        d.text((M,y),ln,font=hf,fill=INK);y+=int(hf.size*1.06)
    y+=(18 if sq else 34)
    tf=fb(40 if sq else 44,720);sf=fo(28 if sq else 31,400)
    rh=(118 if sq else 156)
    for i,(t,s) in enumerate(signs):
        d.rounded_rectangle((M,y,W-M,y+rh-16),24,fill=CARD,outline=LINE,width=2)
        cx=M+30+30;cy=y+(rh-16)//2
        d.ellipse((cx-30,cy-30,cx+30,cy+30),fill=PUR);d.text((cx,cy),str(i+1),font=fb(34,720),fill=PAPER,anchor='mm')
        tx=cx+50;d.text((tx,cy-(6 if sq else 8)),t,font=tf,fill=INK,anchor='ls');d.text((tx,cy+(10 if sq else 14)),s,font=sf,fill=MUT,anchor='lt')
        assert tx+max(d.textlength(t,font=tf),d.textlength(s,font=sf))<W-M-16,t
        y+=rh
    y+=(4 if sq else 16)
    of=fo(32 if sq else 38,600)
    for ln in wrap(d,"Phone-friendly sites, plus an assistant that books your leads even at 2\u00a0a.m.",of,W-2*M):
        d.text((M,y),ln,font=of,fill=PURD);y+=int(of.size*1.3)
    if True:
        y+=(6 if sq else 20);ch=(140 if sq else 150);d.rounded_rectangle((M,y,W-M,y+ch),24,fill=PURS)
        d.text((M+30,y+26),"PATCHWORK ASSISTANT",font=fo(26,600),fill=PUR)
        qy=y+66
        for ln in wrap(d,"When a lead comes in, it answers, writes it down, and books a time. Even at 2\u00a0a.m.",fo(30,500),W-2*M-60):
            d.text((M+30,qy),ln,font=fo(30,500),fill=INK);qy+=38
        y+=ch
    fy=H-(96 if sq else 110)
    assert y<fy-10,(out,y,fy)
    d.rectangle((0,fy,W,H),fill=PUR)
    d.text((M,fy+(96 if sq else 110)//2),"patchwork.grok.me",font=fb(44,720),fill=PAPER,anchor='lm')
    d.text((W-M,fy+(96 if sq else 110)//2),"West Jordan & SLC",font=fo(30,500),fill=LIMES,anchor='rm')
    im.save(out);im.resize((360,int(360*H/W)),Image.LANCZOS).save(out.replace('.png','_phone.png'))
build(1350,'post-4x5.png');build(1080,'post-square.png')
