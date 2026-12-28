from PIL import Image,ImageDraw,ImageFont
import numpy as np
FP="/usr/share/fonts/truetype/sand-box/google/Inter/Inter-VariableFont_opsz,wght.ttf"
def f(sz,w):
    ft=ImageFont.truetype(FP,sz)
    try: ft.set_variation_by_axes([min(32,max(14,sz)),w])
    except Exception: pass
    return ft
BG=(31,31,31);RED=(214,40,40);RED2=(193,18,31);RL=(255,77,77);WH=(255,255,255);MU=(91,101,115);CARD=(244,244,244);DK=(30,30,30);LN=(214,214,214);SOFT=(170,176,186)
logo=Image.open('/workspace/brands/defensestack/stripe-logo.png').convert('RGB')
a=np.array(logo).astype(int);m=(np.abs(a-a[2,2]).sum(2)<18);a[m]=BG;logo=Image.fromarray(a.astype(np.uint8))
def wrap(d,t,ft,w):
    o=[];c=""
    for x in t.split():
        tr=(c+" "+x).strip()
        if d.textlength(tr,font=ft)<=w: c=tr
        else: o.append(c);c=x
    return o+[c]
def header(im,d,W,M,y0,lw=360):
    lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,y0))
    tf=f(24,800);t="FROM PUBLIC RECORDS";tw=d.textlength(t,font=tf)+36;th=tf.size+22
    tx=W-M-tw;ty=y0+lg.size[1]//2-th//2
    d.rounded_rectangle((tx,ty,tx+tw,ty+th),8,outline=RED,width=3);d.text((tx+tw/2,ty+th/2),t,font=tf,fill=WH,anchor='mm')
    return y0+lg.size[1]
def headline(d,M,W,y,lines,mx=80):
    hs=mx
    while max(d.textlength(l,font=f(hs,850)) for l in lines)>W-2*M-30: hs-=2
    hf=f(hs,850);hy=y
    for l in lines: d.text((M+30,y),l,font=hf,fill=WH);y+=int(hf.size*1.1)
    d.rectangle((M,hy+6,M+10,y-12),fill=RED);return y
def card(d,M,W,y,rows,big=74,pad=26):
    # rows: (label,num,unit,sub)
    lf=f(28,750);nf=f(big,850);sf=f(28,500)
    hs=[]
    for lab,num,u,sub in rows:
        sl=wrap(d,sub,sf,W-2*M-64) if sub else []
        hs.append(pad*2+lf.size+8+nf.size+(10+len(sl)*int(sf.size*1.3) if sl else 0))
    d.rounded_rectangle((M,y,W-M,y+sum(hs)),12,fill=CARD);yy=y
    for i,((lab,num,u,sub),h) in enumerate(zip(rows,hs)):
        if i: d.line((M+30,yy,W-M-30,yy),fill=LN,width=2)
        t=yy+pad;d.text((M+32,t),lab,font=lf,fill=MU);t+=lf.size+8
        n=nf
        while M+32+d.textlength(num,font=n)+(d.textlength(u,font=f(int(n.size*.42),800))+12 if u else 0)>W-M-24: n=f(n.size-2,850)
        d.text((M+32,t+(nf.size-n.size)),num,font=n,fill=RED2);x=M+32+d.textlength(num,font=n)
        if u: uf=f(int(n.size*0.42),800);d.text((x+8,t+nf.size-uf.size-int(n.size*.08)),u,font=uf,fill=MU)
        t+=nf.size
        if sub:
            t+=10
            for l in wrap(d,sub,sf,W-2*M-64): d.text((M+32,t),l,font=sf,fill=DK);t+=int(sf.size*1.3)
        yy+=h
    return yy
def para(d,M,W,y,text,sz=34,w=600,fill=WH,gap=1.3):
    ft=f(sz,w)
    for l in wrap(d,text,ft,W-2*M): d.text((M,y),l,font=ft,fill=fill);y+=int(sz*gap)
    return y
def bullets(d,M,W,y,items,sz=34):
    ft=f(sz,600);bf=f(sz,850)
    for head,body in items:
        d.rectangle((M,y+8,M+10,y+sz+2),fill=RED)
        d.text((M+30,y),head,font=bf,fill=WH);y+=int(sz*1.3)
        for l in wrap(d,body,f(sz-4,500),W-2*M-30): d.text((M+30,y),l,font=f(sz-4,500),fill=SOFT);y+=int((sz-4)*1.35)
        y+=int(sz*0.7)
    return y
def footer(d,M,W,H,src,num=None,url="DEFENSESTACKHQ.COM/COUNTY-PRICES"):
    sf=f(24,500);sl=wrap(d,"Source: "+src,sf,W-2*M)
    fy=H-100;y=fy-18-len(sl)*32
    for l in sl: d.text((M,y),l,font=sf,fill=SOFT);y+=32
    d.rectangle((M,fy,W-M,fy+4),fill=RED)
    d.text((M,fy+24),url,font=f(34,850),fill=WH)
    if num: d.text((W-M,fy+24),num,font=f(30,700),fill=SOFT,anchor='ra')
    return fy-18-len(sl)*32
SRC_PAGE="DefenseStack county-prices table, compiled from county agendas, minutes and board documents (checked Oct 15, 2026)."
def slide(n,build_body,src):
    W,H=1080,1350;M=70;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    y=header(im,d,W,M,40)+30
    end=build_body(d,M,W,y)
    lim=footer(d,M,W,H,src,f"{n}/7")
    assert end<lim-10,(n,end,lim)
    im.save(f'slide-{n:02d}.png');return im
def s1(d,M,W,y):
    y=headline(d,M,W,y,["WE PULLED 28 PD","SOFTWARE CONTRACTS","FROM COUNTY RECORDS."],80)+30
    y=card(d,M,W,y,[("VERIFIED AGAINST THE COUNTY'S OWN RECORD","25 of 28","entries",""),("COVERAGE","14 tools","· 4 categories","")],big=96)+34
    return para(d,M,W,y,"Here's what defense AI and legal tech actually cost.  Swipe →",40,750)
def s2(d,M,W,y):
    y=headline(d,M,W,y,["RIVERSIDE COUNTY, CA","JUSTICETEXT"],74)+30
    y=card(d,M,W,y,[("FIRST YEAR (FY25/26)","$150,000","","Site-wide public defender license, Jul 2025 to Jun 2026"),
                     ("RENEWALS","up to $165,000","/yr","3 optional renewals to Jun 2029"),
                     ("TOTAL WITH ALL RENEWALS","$645,000","","")],big=80)
    return y
def s3(d,M,W,y):
    y=headline(d,M,W,y,["SAME TOOL,","VERY DIFFERENT PRICES"],78)+12
    y=para(d,M,W,y,"JusticeText, three verified county contracts:",32,500,SOFT)+16
    return card(d,M,W,y,[("WAYNE COUNTY, NY","$13,500","/yr","Office-wide renewal, Dec 2025 to Nov 2027"),
                          ("DUPAGE COUNTY, IL","$50,000","cap","Not to exceed, Jul 2025 to Jun 2026"),
                          ("RIVERSIDE COUNTY, CA","$150,000","FY25/26","Site-wide PD license")],big=72,pad=22)
def s4(d,M,W,y):
    y=headline(d,M,W,y,["AXON FOR DEFENDERS:","5-YEAR DEALS"],78)+30
    return card(d,M,W,y,[("STANISLAUS COUNTY, CA · ATTORNEY PREMIER","$612,012","total","$104,220 yr 1; $126,948/yr after. Jul 2025 to Jun 2030"),
                          ("INGHAM COUNTY, MI · JUSTICE PREMIER","$261,806.37","total","5 years, $46,950.37 in yr 1"),
                          ("ULSTER COUNTY, NY · AXON","$216,688.80","","2026-2030 appropriations")],big=70,pad=22)
def s5(d,M,W,y):
    y=headline(d,M,W,y,["HOW TO READ","THESE NUMBERS"],80)+40
    return bullets(d,M,W,y,[("A cap is not spend","\"Not to exceed\" is a ceiling. DuPage's JusticeText cap is $50,000; actual spend may be lower."),
                            ("An increase is not a price","Change orders and extensions add to a contract. Cook County's +$1,301,572.34 is an increase, not the full cost."),
                            ("Check what's shared","Warren County's Westlaw fee covers 30 licenses shared with other offices; the PD has 15."),
                            ("Check the term","Compare per year, not totals: Riverside's $645,000 spans up to 4 years.")],34)
def s6(d,M,W,y):
    y=headline(d,M,W,y,["WHAT SHOULD YOUR","OFFICE PAY?"],84)+30
    y=para(d,M,W,y,"Try the free calculator. Enter your office size and see what comparable counties paid, with every figure linked to its public source.",38,600)+30
    d.rounded_rectangle((M,y,W-M,y+110),12,fill=RED);d.text((W/2,y+55),"DEFENSESTACKHQ.COM/CALCULATOR",font=f(42,850),fill=WH,anchor='mm');y+=140
    return para(d,M,W,y,"Starting point for negotiation, not a quote. Currently based on JusticeText contracts.",28,500,SOFT)
def s7(d,M,W,y):
    y=headline(d,M,W,y,["KNOW WHAT","COUNTIES PAY."],90)+30
    y=para(d,M,W,y,"See all 28 entries: 14 tools across AI legal assistants, transcription and digital evidence, case management and legal research, each linked to the county record.",36,600)+30
    d.rounded_rectangle((M,y,W-M,y+110),12,fill=RED);d.text((W/2,y+55),"DEFENSESTACKHQ.COM/COUNTY-PRICES",font=f(42,850),fill=WH,anchor='mm');y+=140
    return para(d,M,W,y,"Know of a public contract? Send it in with a link to the record.",30,500,SOFT)
slides=[slide(1,s1,SRC_PAGE),
 slide(2,s2,"Riverside County Board of Supervisors item 3.33, Aug 26, 2025."),
 slide(3,s3,"Wayne Co. Public Safety Committee agenda, Oct 7, 2025 (PD10RES03); DuPage Co. JPS Committee minutes, Jun 3, 2025 (JPS-P-0026-25); Riverside Co. BOS item 3.33, Aug 26, 2025."),
 slide(4,s4,"Stanislaus Co. BOS agenda item B13, May 20, 2025; Ingham Co. Resolution 24-512, Oct 22, 2024; Ulster Co. Resolution 591, Dec 16, 2025."),
 slide(5,s5,"DuPage JPS-P-0026-25; Cook Co. file 23-4243; Warren Co. Resolution 348 of 2025; Riverside BOS item 3.33."),
 slide(6,s6,"Calculator figures come from public county contracts listed at defensestackhq.com/calculator."),
 slide(7,s7,SRC_PAGE)]
slides[0].save('carousel.pdf',save_all=True,append_images=slides[1:],resolution=150)
# Riverside card
def riverside(W,H,out):
    im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im);wide=W>H;M=60 if wide else 70
    y=header(im,d,W,M,30 if wide else 40,300 if wide else 360)+(16 if wide else 40)
    d.text((M,y),"RIVERSIDE COUNTY, CA · JUSTICETEXT",font=f(30 if wide else 36,800),fill=SOFT);y+=(52 if wide else 70)
    bf=f(150 if wide else 170,850);d.text((M,y),"$150K",font=bf,fill=RL);x=M+d.textlength("$150K",font=bf)
    d.text((x+20,y+bf.size*0.22),"first year",font=f(44 if wide else 50,800),fill=WH)
    d.text((x+20,y+bf.size*0.22+(56 if wide else 64)),"FY25/26",font=f(32 if wide else 36,600),fill=SOFT)
    y+=bf.size+(18 if wide else 30)
    t2=f(56 if wide else 62,850);d.text((M,y),"Up to $645K total",font=t2,fill=WH);y+=t2.size+10
    y=para(d,M,W,y,"with 3 optional renewals (up to $165,000/yr) through Jun 2029",30 if wide else 32,500,SOFT)
    fy=H-(70 if wide else 100);sf=f(24,600)
    d.text((M,fy-46),"Source: Riverside County Board of Supervisors item 3.33, Aug 26, 2025",font=sf,fill=SOFT)
    assert y<fy-56,(out,y)
    d.rectangle((M,fy,W-M,fy+4),fill=RED);d.text((M,fy+(18 if wide else 24)),"DEFENSESTACKHQ.COM/COUNTY-PRICES",font=f(30 if wide else 34,850),fill=WH)
    im.save(out);return im
rv=riverside(1080,1080,'riverside-square.png');riverside(1200,675,'riverside-wide.png')
# TikTok: safe box x 40..960, y 220..1540
def tt(src,out):
    c=Image.new('RGB',(1080,1920),BG);bw=920;sh=int(src.height*bw/src.width)
    s=src.resize((bw,sh),Image.LANCZOS);c.paste(s,(40,220+(1320-sh)//2));c.save(out)
for i,s in enumerate(slides): tt(s,f'tt-slide-{i+1:02d}.png')
tt(rv,'tt-riverside.png')
