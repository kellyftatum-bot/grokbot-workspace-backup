from PIL import Image,ImageDraw,ImageFont
src=open('make_campaign.py').read();exec(src[:src.index('SRC_PAGE=')])
SRC="Public county contracts listed at defensestackhq.com/calculator (Tool filter: all; checked Oct 16, 2026)."
ROWS=[("PRICE RANGE","$3,600 – $245,240","/yr",""),("MEDIAN","$42,911.70","/yr",""),("25-ATTORNEY OFFICE","~$21,875 – $60,300","/yr","")]
NOTE="Some figures are caps or year-1 amounts, not final spend; 3 aren't yet verified against a primary record. Per-seat estimate uses the 5 contracts that state office size."
def calc(W,H,out,safe=None,big=False):
    x0,y0,x1,y1=safe or (0,0,W,H);CW=x1-x0;CH=y1-y0
    im=Image.new('RGB',(W,H),BG);cv=Image.new('RGB',(CW,CH),BG);d=ImageDraw.Draw(cv);M=50 if safe else 70;sq=(CH<1200) and not big
    y=header(cv,d,CW,M,30 if sq else 40,330 if sq else 380)+(14 if sq else 30)
    fb=f(36 if not big else 40,850);d.rounded_rectangle((M,y,M+d.textlength("FREE TOOL",font=fb)+40,y+fb.size+22),8,fill=RED);d.text((M+20,y+11),"FREE TOOL",font=fb,fill=WH);y+=fb.size+(36 if sq else (34 if big else 34))
    hl=["WHAT SHOULD YOUR OFFICE","PAY FOR DEFENSE AI?"] if sq else ["WHAT SHOULD YOUR","OFFICE PAY FOR","DEFENSE AI?"]
    y=headline(d,M,CW,y,hl,70 if sq else (76 if big else 80))+(12 if sq else (20 if big else 18))
    y=para(d,M,CW,y,"All tools, 16 comparable public county contracts:",28 if sq else (32 if big else 30),600,SOFT)+(8 if sq else 14)
    y=card(d,M,CW,y,ROWS,big=58 if sq else (66 if big else 70),pad=14 if sq else (20 if big else 18))+(12 if sq else (16 if big else 18))
    y=para(d,M,CW,y,NOTE,24 if sq else (26 if big else 26),500,SOFT)
    lim=footer(d,M,CW,CH,SRC,None,"DEFENSESTACKHQ.COM/CALCULATOR")
    assert y<lim-6,(out,y,lim);print(out,'gap',lim-y)
    im.paste(cv,(x0,y0));im.save(out)
calc(1080,1350,'calc-promo-4x5.png');calc(1080,1080,'calc-promo-square.png');calc(1080,1920,'calc-promo-tiktok.png',(40,220,960,1540),big=True)
