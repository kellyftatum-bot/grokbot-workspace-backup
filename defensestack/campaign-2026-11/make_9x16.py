# 9:16 TikTok/Shorts versions (1080x1920). Safe zone: top 150, bottom 350, right rail 120 -> text in x[60,900], y[170,1570].
# Copy and figures identical to make_parity.py slide 3 and make_tools_card.py (final). No new numbers.
import sys;sys.path.insert(0,'.')
from ds_lib import *
import make_tools_card as T   # reuses approved copy (also rebuilds the link cards)
CW,CH=1080,1920;W,M,SB=960,60,1570   # W = logical right edge incl. margin (right rail excluded)
def badge(im,d,text):
    y0=170;lg=logo.resize((330,99),Image.LANCZOS);im.paste(lg,(M-20,y0))
    tf=f(22,800);tw=d.textlength(text,font=tf)+30;th=tf.size+20;tx=W-M-tw;ty=y0+50-th//2
    d.rounded_rectangle((tx,ty,tx+tw,ty+th),8,outline=RED,width=3);d.text((tx+tw/2,ty+th/2),text,font=tf,fill=WH,anchor='mm')
    return y0+99+50
def chk(im,y,top,out):
    assert y<top-4,(out,y,top);save(im,out)
# 1 parity
im=Image.new('RGB',(CW,CH),BG);d=ImageDraw.Draw(im);y=badge(im,d,"FROM PUBLIC RECORDS")
y=headline(d,M,W,y,["ONE OFFICE.","THREE","LINE ITEMS."],110)+30
y=para(d,M,W,y,"Wayne County, NY public defender, approved Oct 7, 2025:",30,600,SOFT)+18
y=card(d,M,W,y,[("JusticeText · AI transcription","$13,500","/yr","Office-wide license renewal, Dec 2025 to Nov 2027"),
                ("Westlaw · legal research","$126,181.08","total","Nov 1, 2025 to Oct 31, 2028"),
                ("NYSDA · case management","$28,265","one year","23 user licenses, Dec 5, 2025 to Dec 4, 2026")],big=70,pad=22)
top=footer(d,M,W,SB+30,"Wayne County, NY Public Safety Committee agenda, Oct 7, 2025 (PD10RES01, PD10RES03), via defensestackhq.com/county-prices.",None,"DEFENSESTACKHQ.COM/COUNTY-PRICES")
chk(im,y,top,'parity-9x16.png')
# 2 tools
im=Image.new('RGB',(CW,CH),BG);d=ImageDraw.Draw(im);y=badge(im,d,"FROM VENDOR PAGES")+20
y=headline(d,M,W,y,["FREE &","GRANT-FUNDED","TOOLS FOR","PD OFFICES."],110)+36
y=para(d,M,W,y,T.SUB,32,600,SOFT)+36;y=T.rows(d,M,W,y,36)
fy=SB-60;d.rectangle((M,fy,W-M,fy+4),fill=RED);us=40
while d.textlength(T.URL,font=f(us,850))>W-2*M: us-=1
d.text((M,fy+16),T.URL,font=f(us,850),fill=WH);nt="Confirm terms with the vendor. Not legal advice."
d.text((M,fy-46),nt,font=f(26,600),fill=SOFT);top=fy-46;chk(im,y,top,'tools-card-9x16.png')
