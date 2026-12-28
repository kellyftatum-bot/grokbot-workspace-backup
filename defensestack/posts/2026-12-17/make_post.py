from PIL import Image,ImageDraw
# Verified live Dec 17, 2026 ~9:20 AM MT on https://defensestackhq.com/county-prices/ (data as of Dec 7, 2026), both rows "Verified (primary record)".
# Eaton MI Axon Justice Premier Plus: $283,980 total for the public defender (2026 to 2035); year one $23,624.65; caveat: same resolution approved $496,500 for the Prosecuting Attorney; Res. #26-7-122 carried Jul 15, 2026
# North Carolina IDS (statewide) Axon Justice: about $70/person/month, up from $15 in 2022 (rate in commission minutes, not a contract); seats: 500-user request unfunded; 1,100 prosecutors licensed; IDS Commission minutes Nov 21, 2025; FY25 annual report
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
ROWS=[("$283,980","EATON COUNTY, MI: AXON JUSTICE PREMIER PLUS FOR THE PUBLIC DEFENDER, 2026 TO 2035. YEAR ONE $23,624.65. RES. #26-7-122."),
      ("$496,500","EATON COUNTY, MI: SAME RESOLUTION, CARRIED JUL 15, 2026. THIS AMOUNT IS FOR THE PROSECUTING ATTORNEY."),
      ("1,100","NORTH CAROLINA IDS: PROSECUTORS LICENSED. A 500-USER IDS REQUEST IS UNFUNDED. COMMISSION MINUTES, NOV 21, 2025.")]
FOOT=["FROM COUNTY AND STATE RECORDS. CONFIRM WITH THE SOURCE.","PUBLIC RECORDS. NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["DEFENSE. PROSECUTION.","SAME RECORDS."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"Where the defense and prosecution share a record:",27 if sq else 31,600,SOFT)+(12 if sq else 22)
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
