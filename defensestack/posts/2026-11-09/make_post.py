from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified live Nov 9, 2026 ~9:15 AM MT on https://defensestackhq.com/ (county price table), all "Verified (primary record)":
# Riverside County CA, JusticeText site-wide PD license (~200 attorneys + staff, up to 240 hrs media/person/yr): $175,000, Aug 2024-Jun 2025, Board of Supervisors item 3.55, Aug 27, 2024
# Santa Barbara County CA, JusticeText site-wide license (PD office): NTE $345,000, Mar 1 2026-Feb 28 2031, BoS file 26-00205 (passed), Mar 10, 2026
# Kane County IL, JusticeText 3-yr site-wide license (~40 attorneys + investigators, paralegals, staff): $43,650/yr incl 3% multi-year discount, Sep 1 2026-Aug 31 2029; County Board approved Oct 13, 2026 (Res. 26-476). Official minutes: https://www.kanecountyil.gov/MeetingMinutes/8012/26-10-13%20COB%20Minutes.pdf (consent agenda; only 26-482 pulled)
ROWS=[("AUG 2024","RIVERSIDE COUNTY, CA: $175,000 FOR AUG 2024 TO JUN 2025. ABOUT 200 ATTORNEYS PLUS STAFF."),
      ("MAR 2026","SANTA BARBARA COUNTY, CA: NOT TO EXCEED $345,000 FOR 5 YEARS, 2026 TO 2031. WHOLE PD OFFICE."),
      ("SEP 2026","KANE COUNTY, IL: $43,650 A YEAR FOR 3 YEARS. ABOUT 40 ATTORNEYS PLUS STAFF. COUNTY BOARD APPROVED OCT 13, 2026 (RES. 26-476).")]
FOOT=["FROM COUNTY BOARD RECORDS, 2024 TO 2026. EACH ENTRY LINKS TO ITS SOURCE.","CAVEATS ARE LISTED NEXT TO THE FIGURES. NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["ONE LICENSE.","WHOLE OFFICE."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"Site-wide JusticeText licenses in county records:",28 if sq else 30,600,SOFT)+(12 if sq else 22)
    nf=f(40 if sq else 44,900);lf=f(29 if sq else 30,750);pad=30 if sq else 34;gap=18 if sq else 22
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
