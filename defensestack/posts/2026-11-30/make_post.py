from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified live Nov 30, 2026 ~9:25 AM MT on https://defensestackhq.com/county-prices/ (data as of Oct 30, 2026), all "Verified (primary record)":
# Riverside County CA, JusticeText: $150,000 (FY25/26); renewals up to $165,000/yr; $645,000 total; site-wide PD license Jul 2025 to Jun 2026, 3 optional renewals to Jun 2029; BoS item 3.33, Aug 26, 2025
# Warren County NY, Westlaw: monthly fee for all 30 licenses $474.22 (to Jan 2027), then $3,816.00 to $4,627.86/month; PD pays 15 of 30 (shared with DA, County Attorney, DSS); Oct 17, 2025 to Jan 31, 2029 (+2-yr option to 2031); Res. 348 of 2025
# Lancaster County NE, Axon: NTE $876,900; 5 years from effective date (potential 5-year renewal); approved 5-0 Sep 8, 2026 (C-26-0642). CAVEAT: unclear whether cap covers first 5 yrs or potential 10-yr term.
ROWS=[("TO 2029","RIVERSIDE COUNTY, CA: JUSTICETEXT SITE-WIDE PD LICENSE. $150,000 FOR FY25/26; 3 OPTIONAL RENEWALS TO JUN 2029 AT UP TO $165,000/YR; $645,000 TOTAL."),
      ("TO 2031","WARREN COUNTY, NY: WESTLAW. OCT 2025 TO JAN 2029, PLUS A 2-YEAR OPTION TO 2031. 30 LICENSES SHARED WITH THE DA, COUNTY ATTORNEY AND DSS; THE PD HAS 15."),
      ("5 + 5","LANCASTER COUNTY, NE: AXON. NOT TO EXCEED $876,900; 5 YEARS WITH A POTENTIAL 5-YEAR RENEWAL. THE RECORD IS UNCLEAR IF THE CAP COVERS 5 OR 10 YEARS.")]
FOOT=["OPTIONAL YEARS MAY NOT BE EXERCISED. CHECK EACH RECORD.","FROM PUBLIC COUNTY RECORDS. CONFIRM WITH THE SOURCE. NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["THE OPTION YEARS","ARE IN THE DEAL."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"Three county contracts that spell out renewal or option years from day one. Read the whole term, not just the first price:",26 if sq else 30,600,SOFT)+(12 if sq else 22)
    nf=f(30 if sq else 34,900);lf=f(26 if sq else 30,750);pad=20 if sq else 32;gap=12 if sq else 22
    tx=M+26+max(d.textlength(r[0],font=nf) for r in ROWS)+28
    for n,l in ROWS:
        lines=wrap(d,l,lf,W-M-26-tx)
        th=len(lines)*(lf.size+5)-5;h=max(nf.size,th)+2*pad
        d.rounded_rectangle((M,y,W-M,y+h),12,fill=CARD)
        d.text((M+26,y+h/2),n,font=nf,fill=RED2,anchor='lm')
        ly=y+(h-th)/2
        for ln in lines: d.text((tx,ly),ln,font=lf,fill=DK);ly+=lf.size+5
        y+=h+gap
    ff=f(19 if sq else 22,700);assert all(d.textlength(l,font=ff)<W-2*M for l in FOOT),'foot';fy=H-(84 if sq else 104)
    ly=fy-(14 if sq else 18)-len(FOOT)*int(ff.size*1.35)
    assert y<ly-4,(out,y,ly)
    for l in FOOT: d.text((M,ly),l,font=ff,fill=SOFT);ly+=int(ff.size*1.35)
    d.rectangle((M,fy,W-M,fy+4),fill=RED);d.text((M,fy+(18 if sq else 22)),"DEFENSESTACKHQ.COM/COUNTY-PRICES",font=f(32 if sq else 36,850),fill=WH)
    im.save(out);im.resize((360,int(360*H/W)),Image.LANCZOS).save('phone_'+out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
