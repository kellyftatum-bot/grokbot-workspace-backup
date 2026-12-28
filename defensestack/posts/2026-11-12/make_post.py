from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified live Nov 12, 2026 ~9:00 AM MT on https://defensestackhq.com/ (county price table, data as of Oct 30, 2026), all "Verified (primary record)":
# Rensselaer County NY, Westlaw: ~$89.67 per user per month; 32 attorney passes (24 PD + 8 Conflict Defender); May 1 2025-Apr 2028; County Legislature contracts packet resolution, May 13, 2025 ($140,000 schedule figure carries a caveat; not used)
# Ingham County MI, Lexis+ with Protege: 35 users; "$380 the first year (after a ninety percent discount)", then approx $3,800/mo yr 2, $3,990 yr 3, $4,190 yr 4, $4,400 yr 5; Sep 1 2026-Aug 31 2031; BoC Resolution 26-334 (adopted), Jun 23, 2026
# El Dorado County CA, Karpel DEFENDERbyKarpel: hosting fee raised from $100 to $150 per user per year; user count not stated; BoS file 24-1719
ROWS=[("WESTLAW","RENSSELAER COUNTY, NY: ABOUT $89.67 PER USER PER MONTH. 32 ATTORNEY PASSES, 2025 TO 2028."),
      ("LEXIS+","INGHAM COUNTY, MI: 35 USERS. $380 THE FIRST YEAR AFTER A 90% DISCOUNT, THEN ABOUT $3,800 A MONTH IN YEAR 2."),
      ("KARPEL","EL DORADO COUNTY, CA: CASE SYSTEM HOSTING RAISED FROM $100 TO $150 PER USER PER YEAR. USER COUNT NOT STATED.")]
FOOT=["FROM PUBLIC COUNTY BOARD RECORDS. EACH ENTRY LINKS TO ITS SOURCE.","CAVEATS ARE LISTED NEXT TO THE FIGURES. NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["PRICED","PER USER."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"Per-seat pricing in county defense contracts:",28 if sq else 30,600,SOFT)+(12 if sq else 22)
    nf=f(36 if sq else 40,900);lf=f(28 if sq else 30,750);pad=26 if sq else 34;gap=16 if sq else 22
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
