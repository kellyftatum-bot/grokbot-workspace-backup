from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified live Dec 7, 2026 ~9:20 AM MT on https://defensestackhq.com/county-prices.csv (unchanged from Dec 3 snapshot), all "Verified (primary record)":
# Lancaster County NE, Longeye: $0 (vendor product grant, $50,000 value); 5 felony attorney licenses; 12 months from Aug 17, 2026, auto-renewing; BoC minutes item 4L (C-26-0601), approved 5-0 Aug 25, 2026
# Alameda County CA, ZLS: $750,000 three-year total Jul 1, 2026-Jun 30, 2029; sole source; year 1 funded by Byrne JAG; BoS item 60 (C-30531) Jun 30, 2026
# Ingham County MI, Axon Justice Premier: $261,806.37 total over 5 years; MIDC funded; Res. 24-512 adopted Oct 22, 2024
ROWS=[("$0","LANCASTER COUNTY, NE: LONGEYE, 5 FELONY ATTORNEY LICENSES. A VENDOR PRODUCT GRANT VALUED AT $50,000. APPROVED 5-0, AUG 25, 2026."),
      ("$750,000","ALAMEDA COUNTY, CA: ZLS CASE MANAGEMENT, JUL 2026 TO JUN 2029. YEAR 1 FUNDED BY A BYRNE JAG GRANT."),
      ("$261,806.37","INGHAM COUNTY, MI: AXON JUSTICE PREMIER, 5 YEARS. MIDC FUNDED. RES. 24-512.")]
FOOT=["FIGURES AS STATED IN EACH PUBLIC COUNTY RECORD.","CONFIRM WITH THE SOURCE. NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["WHO PAYS ISN'T","ALWAYS THE COUNTY."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"Three public defender tech deals where the record names a grant or outside funding source:",27 if sq else 31,600,SOFT)+(12 if sq else 22)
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
