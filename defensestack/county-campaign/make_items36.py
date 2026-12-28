from PIL import Image,ImageDraw,ImageFont
src=open('make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
def tag(d,x,y,sz=24,anchor_right=True):
    tf=f(sz,800);t="FROM PUBLIC RECORDS";tw=d.textlength(t,font=tf)+36;th=tf.size+22
    tx=x-tw if anchor_right else x
    d.rounded_rectangle((tx,y,tx+tw,y+th),8,outline=RED,width=3);d.text((tx+tw/2,y+th/2),t,font=tf,fill=WH,anchor='mm');return th
CALC_SRC="Public county contracts listed at defensestackhq.com/calculator (Tool filter: JusticeText; checked Oct 16, 2026)."
# 3) calculator promo
def calc(W,H,out,safe=None):
    x0,y0,x1,y1=safe or (0,0,W,H);CW=x1-x0;CH=y1-y0
    im=Image.new('RGB',(W,H),BG);cv=Image.new('RGB',(CW,CH),BG);d=ImageDraw.Draw(cv);M=60 if safe else 70;sq=CH<1330
    y=header(cv,d,CW,M,30 if sq else 40,330 if sq else 380)+(14 if sq else 26)
    fb=f(36,850);d.rounded_rectangle((M,y,M+d.textlength("FREE TOOL",font=fb)+40,y+fb.size+22),8,fill=RED);d.text((M+20,y+11),"FREE TOOL",font=fb,fill=WH);y+=fb.size+(36 if sq else 50)
    y=headline(d,M,CW,y,["WHAT SHOULD YOUR OFFICE","PAY FOR DEFENSE AI?"] if sq else ["WHAT SHOULD YOUR","OFFICE PAY FOR","DEFENSE AI?"],70 if sq else 80)+(12 if sq else 24)
    y=para(d,M,CW,y,"JusticeText, 8 public county contracts:",28,600,SOFT)+8
    y=card(d,M,CW,y,[("PRICE RANGE","$3,600 – $175,000","/yr",""),("MEDIAN","$31,150","/yr",""),("25-ATTORNEY OFFICE","~$21,875 – $30,000","/yr","")],big=58 if sq else 70,pad=14 if sq else 22)+(12 if sq else 22)
    y=para(d,M,CW,y,"Some figures are caps, not final spend; 3 aren't yet verified against a primary record. The calculator now covers 28 contracts across 14 tools.",24 if sq else 26,500,SOFT)
    lim=footer(d,M,CW,CH,CALC_SRC,None,"DEFENSESTACKHQ.COM/CALCULATOR")
    assert y<lim-6,(out,y,lim)
    im.paste(cv,(x0,y0));im.save(out);return im
calc(1080,1350,'calc-promo-4x5.png');calc(1080,1080,'calc-promo-square.png');calc(1080,1920,'calc-promo-tiktok.png',(40,220,960,1540))
# 4) OG v2
def og():
    W,H=1200,630;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    ic=Image.open('/workspace/brands/defensestack/stripe-icon.png').convert('RGB');a=np.array(ic).astype(int);m=np.abs(a-a[2,2]).sum(2)<18;a[m]=BG
    ic=Image.fromarray(a.astype(np.uint8)).crop((90,90,422,422)).resize((180,180),Image.LANCZOS);im.paste(ic,((W-180)//2,56))
    d.text((W/2,258),"DEFENSESTACK",font=f(74,850),fill=WH,anchor='mt');d.rectangle((W/2-60,362,W/2+60,370),fill=RED)
    tf=f(38,700)
    for i,l in enumerate(["Know what counties pay","for defense AI"]): d.text((W/2,392+i*48),l,font=tf,fill=(225,228,232),anchor='mt')
    d.text((W/2,508),"DEFENSESTACKHQ.COM",font=f(26,700),fill=(140,148,160),anchor='mt');d.rectangle((0,0,14,H),fill=RED)
    im.save('og-image-v2.png',optimize=True);return im
ogi=og()
# 5) LinkedIn banner + profile mark
def banner():
    W,H=1128,191;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    d.rectangle((0,H-6,W,H),fill=RED)
    x=650;d.rectangle((x-24,44,x-16,H-48),fill=RED)
    d.text((x,42),"KNOW WHAT COUNTIES PAY",font=f(30,850),fill=WH)
    d.text((x,88),"for defense AI, from public records",font=f(22,600),fill=(200,204,210))
    d.text((x,124),"DEFENSESTACKHQ.COM",font=f(20,800),fill=RL)
    assert x+d.textlength("KNOW WHAT COUNTIES PAY",font=f(30,850))<W-24
    im.save('linkedin-banner.png');return im
bn=banner()
def mark():
    S=400;im=Image.new('RGB',(S,S),BG)
    ic=Image.open('/workspace/brands/defensestack/stripe-icon.png').convert('RGB');a=np.array(ic).astype(int);m=np.abs(a-a[2,2]).sum(2)<18;a[m]=BG
    ic=Image.fromarray(a.astype(np.uint8)).crop((96,96,416,416)).resize((260,260),Image.LANCZOS);im.paste(ic,(70,70));im.save('profile-mark.png');return im
pm=mark()
# 6) newsletter header
def news(scale,out):
    W,H=1200*scale,300*scale;s=scale;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=380*s;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(40*s,(H-lg.size[1])//2))
    d.rectangle((470*s,70*s,476*s,230*s),fill=RED)
    d.text((505*s,78*s),"THE DEFENSESTACK WEEKLY",font=f(42*s,850),fill=WH)
    d.text((505*s,150*s),"Know what counties pay for defense AI",font=f(30*s,600),fill=(200,204,210))
    d.text((505*s,198*s),"DEFENSESTACKHQ.COM",font=f(24*s,800),fill=RL)
    assert 505*s+d.textlength("THE DEFENSESTACK WEEKLY",font=f(42*s,850))<W-30*s
    d.rectangle((0,H-6*s,W,H),fill=RED);im.save(out);return im
nh=news(1,'newsletter-header.png');news(2,'newsletter-header@2x.png')
# tests: banner with profile circles
t=bn.copy().convert('RGB');td=ImageDraw.Draw(t)
td.ellipse((24,40,24+200,240),outline=(0,200,255),width=3)   # desktop lower-left
td.ellipse((564-70,60,564+70,200),outline=(255,220,0),width=3)  # mobile center
t.save('banner-test.png')
pmc=pm.copy();mk=Image.new('L',(400,400),0);ImageDraw.Draw(mk).ellipse((0,0,399,399),fill=255);pmc.putalpha(mk)
# contact sheet
sheet=Image.new('RGB',(1600,1500),(255,255,255));sd=ImageDraw.Draw(sheet)
def put(fn,x,y,w):
    i=Image.open(fn) if isinstance(fn,str) else fn;h=int(i.height*w/i.width);i=i.convert('RGBA').resize((w,h),Image.LANCZOS);sheet.paste(i,(x,y),i);sd.text((x,y+h+4),fn if isinstance(fn,str) else 'profile-mark (circle crop)',fill='black');return h
put('calc-promo-4x5.png',20,20,360);put('calc-promo-square.png',400,20,360);put('calc-promo-tiktok.png',780,20,250)
put('og-image-v2.png',1060,20,520);put(ogi.crop((285,0,915,630)),1060,320,180);sd.text((1250,400),"og square-crop",fill='black')
put('banner-test.png',20,520,1128);put(pmc,1180,520,200)
put('newsletter-header.png',20,760,1200);put('linkedin-banner.png',20,1100,564);put('profile-mark.png',620,1100,100)
sheet.save('sheet-items3-6.png')
