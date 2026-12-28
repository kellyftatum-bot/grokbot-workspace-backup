from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified live Dec 3, 2026 ~9:30 AM MT on https://defensestackhq.com/county-prices/ (+ /county-prices.csv; page says "Data as of Nov 30, 2026"), all "Verified (primary record)":
# Shasta County CA, Axon Justice Premier: NTE $565,535.85 (year 1 $82,287.71, including $15,000 deployment; about $73,404.78/yr after); 90 months from Aug 1, 2026; 45 users; BoS consent item C5, Jul 14, 2026
# Napa County CA, Axon Justice Premier Plus: $548,460 over 10 years; $161/user/mo net x 28 users (year 1 $52,557.06 including $7,500 deployment); Aug 2026 to Jul 2036; File 26-1479, A-270108B, passed 4-0 Jul 28, 2026
# Santa Cruz County CA, ZLS: NTE $372,624.60 implementation; software fee $119/month per user (discounted), +2%/yr; middleware $4,000/month; through Jun 30, 2036; 68 users + 10 clerks/interns; Res. 40-2026 approved 5-0 Mar 10, 2026.
#   CAVEAT: agenda title says the NTE covers implementation AND annual license fees; statement of work says NTE is implementation only, software fee separate.
ROWS=[("$15,000","SHASTA COUNTY, CA: AXON DEPLOYMENT, PART OF YEAR 1 ($82,287.71). NOT TO EXCEED $565,535.85 OVER 90 MONTHS."),
      ("$7,500","NAPA COUNTY, CA: AXON DEPLOYMENT, PART OF YEAR 1 ($52,557.06). $548,460 OVER 10 YEARS."),
      ("$372,624.60","SANTA CRUZ COUNTY, CA: ZLS IMPLEMENTATION CAP. STATEMENT OF WORK: $119/USER/MO SOFTWARE FEE IS EXTRA. AGENDA TITLE SAYS THE CAP ALSO COVERS LICENSE FEES.")]
FOOT=["FIGURES AS STATED IN EACH PUBLIC COUNTY RECORD.","CONFIRM WITH THE SOURCE. NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["SETUP IS","ON THE BILL."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"Three county contracts that price deployment or implementation in the record. Setup can be priced on top of the license:",27 if sq else 31,600,SOFT)+(12 if sq else 22)
    nf=f(33 if sq else 36,900);lf=f(29 if sq else 31,750);pad=20 if sq else 28;gap=12 if sq else 18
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
