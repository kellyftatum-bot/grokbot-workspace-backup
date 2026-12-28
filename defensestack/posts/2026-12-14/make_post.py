from PIL import Image,ImageDraw
# Verified live Dec 14, 2026 ~9:20 AM MT on https://defensestackhq.com/county-prices/ (data as of Dec 7, 2026), all rows "Verified (primary record)".
# Riverside CA JusticeText: $175,000 site-wide PD license Aug 2024-Jun 2025 (BoS item 3.55, Aug 27, 2024); $150,000 FY25/26 Jul 2025-Jun 2026 (BoS item 3.33, Aug 26, 2025)
# DuPage IL JusticeText NTE: $45,000 Jul 2024-Jun 2025; $50,000 Jul 2025-Jun 2026 (JPS-P-0026-25); $50,000 Jul 2026-Jun 2027 (JPS-P-0037-26); sole source
# Cuyahoga OH JusticeText: original $50,000 for 2025; amendment +$98,400 for 2026; combined $148,400; BC2026-50 approved unanimously Feb 9, 2026
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
ROWS=[("$150,000","RIVERSIDE COUNTY, CA: JUSTICETEXT SITE-WIDE PD LICENSE, FY25/26. PRIOR CONTRACT: $175,000 (AUG 2024 TO JUN 2025). BOS ITEMS 3.55 AND 3.33."),
      ("$50,000","DUPAGE COUNTY, IL: JUSTICETEXT CAP, JUL 2026 TO JUN 2027. SAME CAP IN 2025-26; $45,000 IN 2024-25. SOLE SOURCE."),
      ("+$98,400","CUYAHOGA COUNTY, OH: JUSTICETEXT 2026 AMENDMENT TO A $50,000 CONTRACT FOR 2025. COMBINED $148,400. BC2026-50.")]
FOOT=["CAPS ARE CEILINGS, NOT SPEND. CONFIRM WITH THE SOURCE.","PUBLIC RECORDS. NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["SAME COUNTY.","NEW CONTRACT."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"Same tool, back-to-back county records. Here's how the amount moved:",27 if sq else 31,600,SOFT)+(12 if sq else 22)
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
