from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified live Nov 26, 2026 ~9:20 AM MT on https://defensestackhq.com/county-prices/ (data as of Oct 30, 2026), all "Verified (primary record)":
# DuPage County IL, JusticeText: Not to exceed $50,000; Jul 1, 2026 to Jun 30, 2027 (sole source); County Board JPS-P-0037-26 (adopted), Jun 23, 2026
# Franklin County OH, Axon Evidence: $953,672.80 NTE (initial PO $190,735); 5 years; Board of Commissioners Resolution R17276; date not stated
# Fresno County CA, Axon Justice Premier: NTE $1,400,544; Oct 6, 2026 to Oct 5, 2031; BoS file 26-0819. CAVEAT on site: Recommended action; final board vote not confirmed.
ROWS=[("1 YR","DUPAGE COUNTY, IL: JUSTICETEXT. NOT TO EXCEED $50,000, JUL 2026 TO JUN 2027 (SOLE SOURCE)."),
      ("5 YRS","FRANKLIN COUNTY, OH: AXON EVIDENCE. NOT TO EXCEED $953,672.80. INITIAL PURCHASE ORDER: $190,735."),
      ("5 YRS","FRESNO COUNTY, CA: AXON JUSTICE PREMIER. NOT TO EXCEED $1,400,544, OCT 2026 TO OCT 2031. RECOMMENDED; FINAL VOTE NOT CONFIRMED.")]
FOOT=["A NOT-TO-EXCEED FIGURE IS A CAP, NOT A RECORD OF ACTUAL SPEND.","FROM PUBLIC COUNTY RECORDS. CONFIRM WITH THE SOURCE. NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=300 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,22 if sq else 40))
    y=(22 if sq else 40)+lg.size[1]+(4 if sq else 24)
    y=headline(d,M,W,y,["THE CEILING,","NOT THE BILL."],64 if sq else 84)+(6 if sq else 16)
    y=para(d,M,W,y,"Three county contracts with a \"not to exceed\" cap. The cap is the most authorized, not necessarily what gets spent:",26 if sq else 30,600,SOFT)+(12 if sq else 22)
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
    ff=f(19 if sq else 22,700);assert all(d.textlength(l,font=ff)<W-2*M for l in FOOT);fy=H-(84 if sq else 104)
    ly=fy-(14 if sq else 18)-len(FOOT)*int(ff.size*1.35)
    assert y<ly-4,(out,y,ly)
    for l in FOOT: d.text((M,ly),l,font=ff,fill=SOFT);ly+=int(ff.size*1.35)
    d.rectangle((M,fy,W-M,fy+4),fill=RED);d.text((M,fy+(18 if sq else 22)),"DEFENSESTACKHQ.COM/COUNTY-PRICES",font=f(32 if sq else 36,850),fill=WH)
    im.save(out);im.resize((360,int(360*H/W)),Image.LANCZOS).save('phone_'+out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
