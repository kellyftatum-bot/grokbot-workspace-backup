from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified live Nov 5, 2026 ~9:20 AM MT on https://defensestackhq.com/county-prices/ (page footer "Checked Oct 26, 2026"), all "Verified (primary record)":
# DuPage County IL, Journal Technologies eDefender / case mgmt: $372,680, Dec 1 2026-Nov 30 2027 (fourth renewal), County Board JPS-P-0048-26 (adopted), Oct 13, 2026
# Cook County IL, eDefender maintenance and support: Increase $1,004,022.22 (caveat: increase for an extension, not a full price), Oct 21 2026-Oct 20 2028, Board of Commissioners file 26-2213 (approved), Sep 24, 2026
# Lancaster County NE, Axon: NTE $876,900 (caveat: unclear if cap covers first 5 yrs or potential 10-yr term), 5-0, Board minutes item 7I (C-26-0642), Sep 8, 2026
ROWS=[("OCT 13","DUPAGE COUNTY, IL: EDEFENDER CASE MANAGEMENT. $372,680 FOR DEC 2026 TO NOV 2027. ADOPTED."),
      ("SEP 24","COOK COUNTY, IL: EDEFENDER MAINTENANCE. +$1,004,022.22 FOR OCT 2026 TO OCT 2028. AN INCREASE, NOT A FULL PRICE."),
      ("SEP 8","LANCASTER COUNTY, NE: AXON. NOT TO EXCEED $876,900. APPROVED 5-0. CAP MAY COVER 5 OR 10 YEARS.")]
FOOT=["FROM COUNTY BOARD RECORDS, 2026. EACH ENTRY LINKS TO ITS SOURCE.","CAVEATS ARE LISTED NEXT TO THE FIGURES. NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["THREE VOTES.","THREE RECEIPTS."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"Recent county board votes in the data, Sep to Oct 2026:",28 if sq else 30,600,SOFT)+(12 if sq else 22)
    nf=f(52 if sq else 56,900);lf=f(29 if sq else 30,750);pad=30 if sq else 34;gap=18 if sq else 22
    tx=M+26+max(d.textlength(r[0],font=nf) for r in ROWS)+28
    for n,l in ROWS:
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
    d.rectangle((M,fy,W-M,fy+4),fill=RED);d.text((M,fy+(18 if sq else 22)),"DEFENSESTACKHQ.COM/COUNTY-PRICES",font=f(32 if sq else 36,850),fill=WH)
    im.save(out);im.resize((360,int(360*H/W)),Image.LANCZOS).save('phone_'+out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
