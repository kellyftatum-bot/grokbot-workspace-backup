from PIL import Image,ImageDraw
src=open('/workspace/defensestack/county-campaign/make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
# Verified Oct 19, 2026 on https://defensestackhq.com/categories/ (sum = 32; homepage: "Browse 32 tools")
CATS=[("AI legal assistants",5),("eDiscovery",5),("Practice management & billing",5),("Transcription & redaction",5),
      ("Legal research",4),("Public defender case management",3),("AI drafting (motions & discovery)",2),
      ("Body-cam, jail-call & digital evidence review",1),("Public defender AI platforms",1),("Transcript & deposition summaries",1)]
assert sum(c for _,c in CATS)==32
FOOT=["NO VENDOR CAN PAY TO CHANGE OUR RANKINGS, PRICES, SOURCES OR NOTES.","NOT LEGAL ADVICE."]
def build(H,out):
    W=1080;M=70;sq=H<1200;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    lw=330 if sq else 400;lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,26 if sq else 40))
    y=(26 if sq else 40)+lg.size[1]+(8 if sq else 26)
    y=headline(d,M,W,y,["32 TOOLS FOR CRIMINAL","DEFENSE. ONE INDEPENDENT","DIRECTORY."],64 if sq else 76)+(8 if sq else 18)
    y=para(d,M,W,y,"Search, filter, and compare tools built for criminal defense.",26 if sq else 30,500,SOFT)+(6 if sq else 18)
    lf=f(24 if sq else 28,750);rf=f(25 if sq else 30,500);cf=f(25 if sq else 30,800)
    rh=(40 if sq else 50);pad=(18 if sq else 26);ch=pad*2+lf.size+12+rh*len(CATS)
    d.rounded_rectangle((M,y,W-M,y+ch),12,fill=CARD);yy=y+pad
    d.text((M+30,yy),"ALL 10 CATEGORIES (32 TOOLS)",font=lf,fill=MU);yy+=lf.size+12
    for i,(n,c) in enumerate(CATS):
        if i: d.line((M+30,yy,W-M-30,yy),fill=LN,width=1)
        d.text((M+30,yy+rh/2),n,font=rf,fill=DK,anchor='lm');d.text((W-M-30,yy+rh/2),f"({c})",font=cf,fill=RED2,anchor='rm')
        assert M+30+d.textlength(n,font=rf)<W-M-90,n
        yy+=rh
    y+=ch
    ff=f(20 if sq else 22,700);fl=FOOT;assert all(d.textlength(l,font=ff)<W-2*M for l in fl);fy=H-(92 if sq else 104)
    ly=fy-18-len(fl)*int(ff.size*1.35)
    for l in fl: d.text((M,ly),l,font=ff,fill=SOFT);ly+=int(ff.size*1.35)
    assert y<fy-18-len(fl)*int(ff.size*1.35)-6,(out,y)
    d.rectangle((M,fy,W-M,fy+4),fill=RED);d.text((M,fy+22),"DEFENSESTACKHQ.COM",font=f(36 if sq else 38,850),fill=WH)
    im.save(out);im.resize((360,int(360*H/W)),Image.LANCZOS).save('phone_'+out)
build(1350,'post-4x5.png');build(1080,'post-square.png')
