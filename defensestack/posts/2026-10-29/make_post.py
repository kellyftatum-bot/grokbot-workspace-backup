from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified live Oct 29, 2026 ~9:05 AM MT on https://defensestackhq.com/about/ ("How we verify") and /county-prices/
# ("33 of 36 entries, covering 17 tools in 4 categories, are verified against the county's own agenda, minutes or board document";
# "Every price entry links to the public record it comes from"; "When a figure is ambiguous ... we say so in a caveat next to the number rather than guessing";
# "Rows with caveats are flagged in red"; "No vendor can pay to change our rankings, prices, sources or notes"; Submit a contract: send county, vendor, link to public record).
ROWS=[("33 OF 36","PRICES VERIFIED AGAINST THE COUNTY'S OWN AGENDA, MINUTES OR BOARD DOCUMENT."),
      ("EVERY","PRICE LINKS TO THE PUBLIC RECORD IT CAME FROM."),
      ("FLAGGED","WHEN A FIGURE IS AMBIGUOUS, A CAVEAT SITS NEXT TO IT. NO GUESSING.")]
FOOT=["KNOW A CONTRACT WE MISSED? SEND US THE PUBLIC RECORD.","NO VENDOR CAN PAY TO CHANGE PRICES OR SOURCES.","NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["EVERY PRICE","HAS A RECEIPT."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"How we check what counties pay for defense AI:",25 if sq else 30,500,SOFT)+(8 if sq else 22)
    nf=f(60 if sq else 76,900);lf=f(24 if sq else 27,750);pad=24 if sq else 32;gap=16 if sq else 22
    for n,l in ROWS:
        tx=M+26+max(d.textlength(r[0],font=nf) for r in ROWS)+30
        lines=wrap(d,l,lf,W-M-26-tx)
        th=len(lines)*(lf.size+5)-5;h=max(nf.size,th)+2*pad
        d.rounded_rectangle((M,y,W-M,y+h),12,fill=CARD)
        d.text((M+26,y+h/2),n,font=nf,fill=RED2,anchor='lm')
        ly=y+(h-th)/2
        for ln in lines: d.text((tx,ly),ln,font=lf,fill=DK);ly+=lf.size+5
        y+=h+gap
    ff=f(19 if sq else 22,700);assert all(d.textlength(l,font=ff)<W-2*M for l in FOOT);fy=H-(84 if sq else 104)
    ly=fy-(14 if sq else 18)-len(FOOT)*int(ff.size*1.35)
    assert y<ly-4,(out,y,ly)
    for l in FOOT: d.text((M,ly),l,font=ff,fill=SOFT);ly+=int(ff.size*1.35)
    d.rectangle((M,fy,W-M,fy+4),fill=RED);d.text((M,fy+(18 if sq else 22)),"DEFENSESTACKHQ.COM/ABOUT",font=f(32 if sq else 36,850),fill=WH)
    im.save(out);im.resize((360,int(360*H/W)),Image.LANCZOS).save('phone_'+out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
