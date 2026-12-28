from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified Oct 22, 2026 on https://defensestackhq.com/county-prices/ ("29 of 32 entries, covering 16 tools in 4 categories,
# are verified against the county's own agenda, minutes or board document") and /calculator/ ("3 of the 32 are not verified...
# and are flagged"; "Every figure comes from a public contract and links to its source"; "a starting point for negotiation, not a quote").
STATS=[("32","PUBLIC CONTRACTS"),("16","TOOLS"),("4","CATEGORIES"),("29","VERIFIED AGAINST THE COUNTY'S OWN RECORDS")]
FOOT=["A STARTING POINT FOR NEGOTIATION, NOT A QUOTE.","NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=330 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,26 if sq else 40))
    y=(26 if sq else 40)+lg.size[1]+(8 if sq else 26)
    y=headline(d,M,W,y,["WHAT COUNTIES","ACTUALLY PAY FOR","DEFENSE AI."],70 if sq else 84)+(8 if sq else 18)
    y=para(d,M,W,y,"Real public defender contract prices, pulled from county agendas and board records. Every figure links to its source.",26 if sq else 30,500,SOFT)+(10 if sq else 22)
    nf=f(64 if sq else 80,900);lf=f(22 if sq else 25,750)
    pad=(18 if sq else 26);gap=16;cw=(W-2*M-gap)//2;chh=(nf.size+lf.size*2+pad*2+14)
    for i,(n,l) in enumerate(STATS):
        cx=M+(i%2)*(cw+gap);cy=y+(i//2)*(chh+gap)
        d.rounded_rectangle((cx,cy,cx+cw,cy+chh),12,fill=CARD)
        d.text((cx+26,cy+pad),n,font=nf,fill=RED2)
        words=l.split();lines=[];cur=""
        for w_ in words:
            t=(cur+" "+w_).strip()
            if d.textlength(t,font=lf)<cw-52: cur=t
            else: lines.append(cur);cur=w_
        lines.append(cur);assert len(lines)<=2,l
        ly=cy+pad+nf.size+14
        for ln in lines: d.text((cx+26,ly),ln,font=lf,fill=DK);ly+=lf.size+4
    y+=2*chh+gap+(10 if sq else 20)
    y=para(d,M,W,y,"The 3 not yet verified are flagged, not hidden.",24 if sq else 28,700,WH)
    ff=f(20 if sq else 22,700);fl=FOOT;assert all(d.textlength(l,font=ff)<W-2*M for l in fl);fy=H-(92 if sq else 104)
    ly=fy-18-len(fl)*int(ff.size*1.35)
    assert y<ly-6,(out,y,ly)
    for l in fl: d.text((M,ly),l,font=ff,fill=SOFT);ly+=int(ff.size*1.35)
    d.rectangle((M,fy,W-M,fy+4),fill=RED);d.text((M,fy+22),"DEFENSESTACKHQ.COM/COUNTY-PRICES",font=f(32 if sq else 36,850),fill=WH)
    im.save(out);im.resize((360,int(360*H/W)),Image.LANCZOS).save('phone_'+out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
