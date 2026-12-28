from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified live Nov 19, 2026 ~9:30 AM MT on https://defensestackhq.com/county-prices/ (data as of Oct 30, 2026), all "Verified (primary record)", no caveats on these rows:
# Monterey County CA, Axon (digital evidence management): $1,214,803; Jul 1, 2026 to Jul 31, 2035; BoS file A 26-333 (passed), Aug 11, 2026
# Stanislaus County CA, Axon Attorney Premier (incl. Transcription Assistant): $612,012 ($104,220 yr 1; $126,948/yr after); Jul 1, 2025 to Jun 30, 2030; BoS agenda item B13, May 20, 2025
# Ulster County NY, Axon: $216,688.80; 2026-2030 appropriations; County Legislature Resolution 591, Dec 16, 2025
ROWS=[("2035","MONTEREY COUNTY, CA: AXON DIGITAL EVIDENCE, $1,214,803. JUL 2026 TO JUL 2035."),
      ("2030","STANISLAUS COUNTY, CA: AXON, $612,012 OVER 5 YEARS. $104,220 IN YEAR 1, THEN $126,948 A YEAR."),
      ("2030","ULSTER COUNTY, NY: AXON, $216,688.80 IN 2026 TO 2030 APPROPRIATIONS.")]
FOOT=["FROM PUBLIC COUNTY BOARD RECORDS. EACH ENTRY LINKS TO ITS SOURCE.","PRICES CHANGE. CONFIRM WITH THE RECORD. NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["SIGNED ONCE.","PAID FOR YEARS."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"Multi-year county defense contracts, and the year each one runs through:",28 if sq else 30,600,SOFT)+(12 if sq else 22)
    nf=f(40 if sq else 46,900);lf=f(28 if sq else 30,750);pad=24 if sq else 34;gap=14 if sq else 22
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
