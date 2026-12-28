from PIL import Image,ImageDraw,ImageFont
import numpy as np
FP="/usr/share/fonts/truetype/sand-box/google/Inter/Inter-VariableFont_opsz,wght.ttf"
def f(sz,w):
    ft=ImageFont.truetype(FP,sz)
    try: ft.set_variation_by_axes([min(32,max(14,sz)),w])
    except Exception: pass
    return ft
BG=(31,31,31);RED=(214,40,40);RED2=(193,18,31);RL=(255,77,77);WH=(255,255,255);MU=(91,101,115);CARD=(244,244,244);DK=(30,30,30);LN=(214,214,214);SOFT=(170,176,186)
logo=Image.open('/workspace/brands/defensestack/stripe-logo.png').convert('RGB')
a=np.array(logo).astype(int);m=(np.abs(a-a[2,2]).sum(2)<18);a[m]=BG;logo=Image.fromarray(a.astype(np.uint8))
def wrap(d,t,ft,w):
    o=[];c=""
    for x in t.split():
        tr=(c+" "+x).strip()
        if d.textlength(tr,font=ft)<=w: c=tr
        else: o.append(c);c=x
    return o+[c]
tiers=[("FEATURED","$49","/mo","Pinned at the top of your category"),
       ("PREMIUM SPOTLIGHT","$99","/mo","Homepage slot + newsletter mention"),
       ("NEWSLETTER SPONSOR","$75","/issue","Labeled sponsor slot in the newsletter")]
def build(H,out):
    W=1080;M=70;sq=H<1200
    im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=340 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);ly=22 if sq else 36;im.paste(lg,(M-22,ly))
    y=ly+lg.size[1]+(4 if sq else 20)
    hl=["BUILD LEGAL TECH FOR","DEFENDERS? GET IN","FRONT OF THEM."]
    hs=70 if sq else 80
    while max(d.textlength(l,font=f(hs,850)) for l in hl)>W-2*M-30: hs-=2
    hf=f(hs,850);hy=y
    for l in hl: d.text((M+30,y),l,font=hf,fill=WH);y+=int(hf.size*1.08)
    d.rectangle((M,hy+6,M+10,y-10),fill=RED);y+=(10 if sq else 24)
    ff=f(30 if sq else 34,700)
    d.text((M,y),"Every relevant tool gets a ",font=ff,fill=WH);x=M+d.textlength("Every relevant tool gets a ",font=ff)
    d.text((x,y),"FREE, neutral listing.",font=ff,fill=RL);y+=ff.size+(14 if sq else 26)
    pad=16 if sq else 26;lf=f(26 if sq else 28,750);nf=f(64 if sq else 74,850);df=f(24 if sq else 27,500)
    rh=pad*2+max(nf.size,lf.size+8+df.size);ct=y;ch=rh*3
    d.rounded_rectangle((M,ct,W-M,ct+ch),12,fill=CARD)
    for i,(nm,pr,u,ds) in enumerate(tiers):
        ty=ct+i*rh
        if i: d.line((M+30,ty,W-M-30,ty),fill=LN,width=2)
        d.text((M+32,ty+pad),pr,font=nf,fill=RED2);px=M+32+d.textlength(pr,font=nf)
        uf=f(26 if sq else 30,800);d.text((px+6,ty+pad+nf.size-uf.size-6),u,font=uf,fill=MU)
        tx=M+300 if not sq else M+280
        d.text((tx,ty+pad+(4 if sq else 6)),nm,font=lf,fill=DK);d.text((tx,ty+pad+lf.size+(12 if sq else 16)),ds,font=df,fill=MU)
        assert tx+max(d.textlength(nm,font=lf),d.textlength(ds,font=df))<W-M-20,ds
    y=ct+ch+(14 if sq else 30)
    bh=(96 if sq else 128);d.rounded_rectangle((M,y,W-M,y+bh),12,fill=RED)
    bf=f(34 if sq else 42,850);sf=f(26 if sq else 32,600)
    d.text((M+32,y+bh/2-(sf.size+6)/2-2),"FOUNDING OFFER",font=bf,fill=WH,anchor='lm')
    d.text((M+32,y+bh/2+(bf.size)/2+4),"First 5 buyers lock in launch prices for 12 months",font=sf,fill=WH,anchor='lm')
    y+=bh+(14 if sq else 30)
    nf2=f(24 if sq else 26,500)
    for l in wrap(d,"Our neutrality promise: paid placements are always labeled \"Featured\" or \"Sponsored\" and never change our neutral notes or rankings.",nf2,W-2*M):
        d.text((M,y),l,font=nf2,fill=SOFT);y+=int(nf2.size*1.35)
    fy=H-(88 if sq else 104)
    assert y<fy-6,(out,y,fy)
    d.rectangle((M,fy,W-M,fy+4),fill=RED)
    d.text((M,fy+20),"DEFENSESTACKHQ.COM/GET-FEATURED",font=f(36 if sq else 38,850),fill=WH)
    im.save(out);im.resize((360,int(360*H/W)),Image.LANCZOS).save('phone_'+out)
build(1350,'feat-4x5.png');build(1080,'feat-square.png')
