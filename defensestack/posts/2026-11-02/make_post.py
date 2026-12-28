from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified live Nov 2, 2026 ~9:10 AM MT on https://defensestackhq.com/county-prices/ (Data as of Oct 30, 2026), all "Verified (primary record)":
# Rensselaer County NY CoCounsel "$603/month first 12 months, +5% annually" (County Legislature contracts packet resolution, May 13, 2025)
# Wayne County NY Westlaw "$126,181.08 total ($3,401.95/month yr 1, +3%/yr)" (Public Safety Committee agenda PD10RES01, Oct 7, 2025)
# Warren County NY Lexis+ "$774/mo (2025), $813/mo (2026), $854/mo (2027)" (Board of Supervisors Resolution 456 of 2024)
ROWS=[("+5%/YR","COCOUNSEL, RENSSELAER COUNTY, NY: $603/MONTH IN YEAR ONE, THEN UP 5% EACH YEAR."),
      ("+3%/YR","WESTLAW, WAYNE COUNTY, NY: $3,401.95/MONTH IN YEAR ONE, UP 3% A YEAR. $126,181.08 OVER 3 YEARS."),
      ("$774 → $854","LEXIS+, WARREN COUNTY, NY: $774/MO IN 2025, $813 IN 2026, $854 IN 2027.")]
FOOT=["FROM COUNTY BOARD RECORDS. EACH ENTRY LINKS TO ITS SOURCE.","PRICES CHANGE. CONFIRM WITH THE SOURCE RECORD.","NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["YEAR ONE ISN'T","THE PRICE."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"Read the renewal terms. Three real contracts:",25 if sq else 30,500,SOFT)+(8 if sq else 22)
    nf=f(46 if sq else 58,900);lf=f(25 if sq else 31,750);pad=22 if sq else 36;gap=14 if sq else 22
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
