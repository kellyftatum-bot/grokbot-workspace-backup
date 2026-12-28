from PIL import Image,ImageDraw,ImageFont
import numpy as np
FP="/usr/share/fonts/truetype/sand-box/google/Inter/Inter-VariableFont_opsz,wght.ttf"
def f(sz,w):
    ft=ImageFont.truetype(FP,sz)
    try: ft.set_variation_by_axes([min(32,max(14,sz)),w])
    except Exception: pass
    return ft
BG=(31,31,31);RED=(214,40,40);WH=(255,255,255);MU=(91,101,115);CARD=(244,244,244);DK=(30,30,30);RL=(214,214,214)
logo=Image.open('/workspace/brands/defensestack/stripe-logo.png').convert('RGB')
a=np.array(logo).astype(int);bgc=a[2,2];m=(np.abs(a-bgc).sum(2)<18);a[m]=BG;logo=Image.fromarray(a.astype(np.uint8))
rows=[("","$150,000","Riverside County, CA","JusticeText","Site-wide PD license (FY25/26)"),
      ("UP TO ","$50,000","DuPage County, IL","JusticeText",None),
      ("","$13,500","Wayne County, NY","JusticeText",None)]
def build(H,out):
    W=1080;M=70;sq=H<1200
    im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=380 if sq else 440;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,30 if sq else 44))
    y=(30 if sq else 44)+lg.size[1]+(10 if sq else 26)
    hs=74
    while d.textlength('WHAT COUNTIES ACTUALLY',font=f(hs,850))>W-2*M-30: hs-=2
    hf=f(hs,850);hy=y
    for ln in ["WHAT COUNTIES ACTUALLY","PAY FOR DEFENSE AI"]:
        d.text((M+30,y),ln,font=hf,fill=WH);y+=int(hf.size*1.12)
    d.rectangle((M,hy+6,M+10,y-10),fill=RED)
    y+=18 if sq else 44
    cx0,cx1=M,W-M;ctop=y;pad=40
    heights=[]
    bf=f(80 if sq else 96,850);cf=f(34 if sq else 38,700);df=f(30 if sq else 32,500);pf=f(36 if sq else 42,800)
    gap=10 if sq else 16
    cardH=0
    for p,num,cty,v,ex in rows: cardH+=bf.size+gap+cf.size+(df.size+8 if ex else 0)+(2*pad if not sq else 2*22)
    d.rounded_rectangle((cx0,ctop,cx1,ctop+cardH),12,fill=CARD)
    yy=ctop;pp=22 if sq else pad
    for i,(p,num,cty,v,ex) in enumerate(rows):
        if i: d.line((cx0+30,yy,cx1-30,yy),fill=RL,width=2)
        yy+=pp;x=cx0+32
        if p: d.text((x,yy+bf.size-pf.size-8),p,font=pf,fill=RED);x+=d.textlength(p,font=pf)
        d.text((x,yy),num,font=bf,fill=RED);x+=d.textlength(num,font=bf)
        d.text((x+8,yy+bf.size-pf.size-8),"/yr",font=pf,fill=MU)
        yy+=bf.size+gap
        d.text((cx0+32,yy),cty,font=cf,fill=DK);tx=cx0+32+d.textlength(cty,font=cf)
        d.text((tx,yy+(cf.size-df.size)//2+2),"  ·  "+v,font=df,fill=MU)
        assert tx+d.textlength("  ·  "+v,font=df)<cx1-20
        yy+=cf.size
        if ex: yy+=8;d.text((cx0+32,yy),ex,font=df,fill=MU);yy+=df.size
        yy+=pp
    y=ctop+cardH+(18 if sq else 30)
    d.text((M,y),"SOURCED FROM COUNTY BOARD RECORDS",font=f(26,700),fill=(170,176,186))
    d.rectangle((M,H-96,W-M,H-92),fill=RED)
    d.text((M,H-72),"DEFENSESTACKHQ.COM",font=f(34,800),fill=WH)
    assert y+40<H-96,(out,y)
    im.save(out);im.resize((360,int(360*H/W)),Image.LANCZOS).save('phone_'+out)
build(1350,'launch-4x5.png');build(1080,'launch-square.png')
