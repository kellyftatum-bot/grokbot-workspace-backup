from PIL import Image,ImageDraw,ImageFont
import numpy as np
FP="/usr/share/fonts/truetype/sand-box/google/Inter/Inter-VariableFont_opsz,wght.ttf"
def f(sz,w):
    ft=ImageFont.truetype(FP,sz)
    try: ft.set_variation_by_axes([min(32,max(14,sz)),w])
    except Exception: pass
    return ft
BG=(31,31,31);RED=(214,40,40);RED2=(193,18,31);RL=(255,77,77);WH=(255,255,255);MU=(91,101,115);CARD=(244,244,244);DK=(30,30,30);LN=(214,214,214)
logo=Image.open('/workspace/brands/defensestack/stripe-logo.png').convert('RGB')
a=np.array(logo).astype(int);m=(np.abs(a-a[2,2]).sum(2)<18);a[m]=BG;logo=Image.fromarray(a.astype(np.uint8))
def wrap(d,t,ft,w):
    o=[];c=""
    for x in t.split():
        tr=(c+" "+x).strip()
        if d.textlength(tr,font=ft)<=w: c=tr
        else: o.append(c);c=x
    return o+[c]
def build(H,out):
    W=1080;M=70;sq=H<1200
    im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=360 if sq else 420;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);ly=26 if sq else 40;im.paste(lg,(M-22,ly))
    bf=f(40 if sq else 44,850);bt="FREE TOOL";bw=d.textlength(bt,font=bf)+48;bh=bf.size+26
    bx=W-M-bw;by=ly+lg.size[1]//2-bh//2;d.rounded_rectangle((bx,by,bx+bw,by+bh),10,fill=RED);d.text((bx+bw/2,by+bh/2),bt,font=bf,fill=WH,anchor='mm')
    y=ly+lg.size[1]+(6 if sq else 22)
    hs=72 if sq else 80;hl=["WHAT SHOULD YOUR","OFFICE PAY FOR","DEFENSE AI?"]
    while max(d.textlength(l,font=f(hs,850)) for l in hl)>W-2*M-30: hs-=2
    hf=f(hs,850);hy=y
    for l in hl: d.text((M+30,y),l,font=hf,fill=WH);y+=int(hf.size*1.1)
    d.rectangle((M,hy+6,M+10,y-12),fill=RED);y+=(14 if sq else 32)
    pad=24 if sq else 34;ct=y
    lf=f(28 if sq else 30,700);nf=f(76 if sq else 88,850);sf=f(28 if sq else 30,500);n2=f(54 if sq else 62,850)
    rows=[("PRICE RANGE","$3,600 – $245,240","/yr",nf),
          ("MEDIAN","$42,911.70","/yr",n2),
          ("25-ATTORNEY OFFICE","~$21,875 – $60,300","/yr",n2)]
    ch=sum(pad*2+lf.size+8+r[3].size for r in rows)
    d.rounded_rectangle((M,ct,W-M,ct+ch),12,fill=CARD);yy=ct
    for i,(lab,num,u,ft) in enumerate(rows):
        if i: d.line((M+30,yy,W-M-30,yy),fill=LN,width=2)
        yy+=pad;d.text((M+32,yy),lab,font=lf,fill=MU);yy+=lf.size+8
        d.text((M+32,yy),num,font=ft,fill=RED2);x=M+32+d.textlength(num,font=ft)
        uf=f(int(ft.size*0.45),800);d.text((x+8,yy+ft.size-uf.size-int(ft.size*0.08)),u,font=uf,fill=MU)
        assert x+60<W-M,(num)
        yy+=ft.size+pad
    y=ct+ch+(16 if sq else 28)
    nf2=f(25 if sq else 27,500)
    note="Based on 28 public county contracts covering 14 tools, each linked to its source. The range and median use the 16 that state a comparable yearly figure; some are caps or year-1 amounts, not final spend. 3 aren't yet verified against a primary record. The 25-attorney estimate uses the 5 that state office size."
    for l in wrap(d,note,nf2,W-2*M): d.text((M,y),l,font=nf2,fill=(170,176,186));y+=int(nf2.size*1.35)
    fy=H-(92 if sq else 104)
    assert y<fy-8,(out,y,fy)
    d.rectangle((M,fy,W-M,fy+4),fill=RED)
    d.text((M,fy+22),"DEFENSESTACKHQ.COM/CALCULATOR",font=f(36 if sq else 38,850),fill=WH)
    im.save(out);im.resize((360,int(360*H/W)),Image.LANCZOS).save('phone_'+out)
build(1350,'calc-4x5-v2.png');build(1080,'calc-square-v2.png')
