from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified live Dec 10, 2026 ~9:20 AM MT on https://defensestackhq.com/county-prices/ (data as of Dec 7, 2026), all rows "Verified (primary record)".
# Site summary: "in the three Axon quotes where the county's own documents show both a list price and a net price per user (Shasta, Cortland and Napa), net is 10% below list."
# Cortland County NY, Axon Justice Premier Plus: $161.41 list, $145.27 net per user/mo x 8 users; $72,229.60 for 5 yrs prepaid; Res. 41-26 adopted 16-0 Feb 26, 2026
# Napa County CA, Axon Justice Premier Plus: $178.89 list, $161.00 net per user/mo x 28 users; $548,460 over 10 yrs; File 26-1479, passed 4-0 Jul 28, 2026
# Shasta County CA, Axon quote: Premier Plus $164.72 list, $148.25 net; Premier $111.18 list, $100.06 net; BoS consent item C5, Jul 14, 2026
ROWS=[("$145.27","CORTLAND COUNTY, NY: AXON JUSTICE PREMIER PLUS, NET PER USER PER MONTH. LIST $161.41. 8 USERS. RES. 41-26."),
      ("$161.00","NAPA COUNTY, CA: AXON JUSTICE PREMIER PLUS, NET PER USER PER MONTH. LIST $178.89. 28 USERS. FILE 26-1479."),
      ("$148.25","SHASTA COUNTY, CA: AXON PREMIER PLUS, NET PER USER PER MONTH. LIST $164.72. BOS ITEM C5, JUL 14, 2026.")]
FOOT=["PER-USER LIST AND NET AS SHOWN IN EACH COUNTY'S QUOTE.","CONFIRM WITH THE SOURCE. NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["THE LIST PRICE","ISN'T THE PRICE."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"Three county Axon quotes show list and net per user. In each, net is 10% below list:",27 if sq else 31,600,SOFT)+(12 if sq else 22)
    nf=f(33 if sq else 36,900);lf=f(27 if sq else 30,750);pad=18 if sq else 28;gap=10 if sq else 18
    tx=M+26+max(d.textlength(r[0],font=nf) for r in ROWS)+28
    for n,l in ROWS:
        lines=wrap(d,l,lf,W-M-26-tx)
        th=len(lines)*(lf.size+5)-5;h=max(nf.size,th)+2*pad
        d.rounded_rectangle((M,y,W-M,y+h),12,fill=CARD)
        d.text((M+26,y+h/2),n,font=nf,fill=RED2,anchor='lm')
        ly=y+(h-th)/2
        for ln in lines: d.text((tx,ly),ln,font=lf,fill=DK);ly+=lf.size+5
        y+=h+gap
    ff=f(23 if sq else 26,700);assert all(d.textlength(l,font=ff)<W-2*M for l in FOOT),'foot';fy=H-(84 if sq else 104)
    ly=fy-(14 if sq else 18)-len(FOOT)*int(ff.size*1.35)
    assert y<ly-4,(out,y,ly)
    for l in FOOT: d.text((M,ly),l,font=ff,fill=SOFT);ly+=int(ff.size*1.35)
    d.rectangle((M,fy,W-M,fy+4),fill=RED);d.text((M,fy+(18 if sq else 22)),"DEFENSESTACKHQ.COM/COUNTY-PRICES",font=f(32 if sq else 36,850),fill=WH)
    im.save(out);im.resize((390,int(390*H/W)),Image.LANCZOS).save('phone_'+out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
